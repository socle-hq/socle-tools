import type { LucideIcon } from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type RefObject } from 'react'
import { cn } from '@/lib/cn'

export interface SegmentedOption<T extends string> {
  value: T
  label: string
  icon?: LucideIcon
}

interface SegmentedProps<T extends string> {
  label: string
  value: T
  options: readonly SegmentedOption<T>[]
  onChange: (value: T) => void
}

export function Segmented<T extends string>({ label, value, options, onChange }: SegmentedProps<T>) {
  const buttons = useRef<Array<HTMLButtonElement | null>>([])
  const current = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  )

  function select(index: number): void {
    onChange(options[index].value)
    buttons.current[index]?.focus()
  }

  function move(step: number): void {
    select((current + step + options.length) % options.length)
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>): void {
    if (options.length === 0) {
      return
    }
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        event.preventDefault()
        move(1)
        break
      case 'ArrowLeft':
      case 'ArrowUp':
        event.preventDefault()
        move(-1)
        break
      case 'Home':
        event.preventDefault()
        select(0)
        break
      case 'End':
        event.preventDefault()
        select(options.length - 1)
        break
      default:
        break
    }
  }

  const { box, sliding } = useHighlight(buttons, current)

  return (
    // eslint-disable-next-line jsx-a11y/interactive-supports-focus -- roving focus: the selected radio inside the group is the tab stop.
    <div
      role="radiogroup"
      aria-label={label}
      className="relative isolate flex w-full flex-wrap items-center gap-0.5 rounded-lg border border-border p-[3px]"
      onKeyDown={onKeyDown}
    >
      {/* One highlight slides to the picked option, as on the website; it is placed before it may slide. */}
      {box ? (
        <span
          aria-hidden
          className={cn(
            'absolute top-0 left-0 -z-10 rounded-[calc(var(--radius-lg)-4px)] bg-primary-soft',
            sliding &&
              'transition-[transform,width,height] duration-(--duration-slide) ease-out motion-reduce:transition-none',
          )}
          style={{
            width: box.width,
            height: box.height,
            transform: `translate(${box.x}px, ${box.y}px)`,
          }}
        />
      ) : null}
      {options.map((option, index) => {
        const selected = option.value === value
        const Icon = option.icon
        return (
          <button
            key={option.value}
            ref={(element) => {
              buttons.current[index] = element
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => {
              onChange(option.value)
            }}
            className={cn(
              'inline-flex h-8 flex-auto items-center justify-center gap-1.5 rounded-sm px-3 text-sm font-medium transition-colors duration-(--duration-base) focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none',
              selected
                ? 'font-semibold text-primary-soft-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {Icon ? <Icon className="size-[15px]" aria-hidden /> : null}
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

interface HighlightBox {
  x: number
  y: number
  width: number
  height: number
}

// Follows the picked button, also when the group wraps or resizes. The slide is switched on only
// after the first position is drawn, so nothing slides on first render.
function useHighlight(
  buttons: RefObject<Array<HTMLButtonElement | null>>,
  current: number,
): { box: HighlightBox | null; sliding: boolean } {
  const [box, setBox] = useState<HighlightBox | null>(null)
  const [sliding, setSliding] = useState(false)

  useLayoutEffect(() => {
    const button = buttons.current[current]
    if (!button) {
      return
    }
    const place = () => {
      setBox({
        x: button.offsetLeft,
        y: button.offsetTop,
        width: button.offsetWidth,
        height: button.offsetHeight,
      })
    }
    place()
    const observer = new ResizeObserver(place)
    observer.observe(button)
    return () => {
      observer.disconnect()
    }
  }, [buttons, current])

  useEffect(() => {
    if (!box || sliding) {
      return
    }
    const frame = requestAnimationFrame(() => {
      setSliding(true)
    })
    return () => {
      cancelAnimationFrame(frame)
    }
  }, [box, sliding])

  return { box, sliding }
}
