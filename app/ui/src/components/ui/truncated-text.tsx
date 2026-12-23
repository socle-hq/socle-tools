import * as TooltipPrimitive from '@radix-ui/react-tooltip'
import { useRef, useState, type ReactNode } from 'react'
import { TooltipContent } from '@/components/ui/tooltip'
import { cn } from '@/lib/cn'

type TruncatedTextProps = {
  children: ReactNode
  className?: string
  id?: string
}

/**
 * One line cut with an ellipsis when space runs out. Hovering it shows the whole text, only when
 * it is cut: whether it overflows is measured when the tooltip is about to open.
 */
export function TruncatedText({ children, className, id }: TruncatedTextProps) {
  const text = useRef<HTMLSpanElement>(null)
  const [open, setOpen] = useState(false)

  function changeOpen(next: boolean) {
    const element = text.current
    setOpen(next && element !== null && element.scrollWidth > element.clientWidth)
  }

  // Its own provider, so the text works on every screen and in tests without the app shell.
  return (
    <TooltipPrimitive.Provider delayDuration={300}>
      <TooltipPrimitive.Root open={open} onOpenChange={changeOpen}>
        <TooltipPrimitive.Trigger asChild>
          <span ref={text} id={id} className={cn('truncate', className)}>
            {children}
          </span>
        </TooltipPrimitive.Trigger>
        <TooltipContent className="max-w-sm break-words">{children}</TooltipContent>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  )
}
