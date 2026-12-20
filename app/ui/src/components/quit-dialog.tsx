import { useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { useFluent } from '@/lib/i18n/context'
import { useQuitStore } from '@/lib/stores/quit'

export function QuitDialog() {
  const { t } = useFluent()
  const count = useQuitStore((state) => state.count)
  const open = useQuitStore((state) => state.open)
  const keepWorking = useQuitStore((state) => state.keepWorking)
  const quitAnyway = useQuitStore((state) => state.quitAnyway)
  const keepRef = useRef<HTMLButtonElement>(null)

  if (count === null) {
    return null
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) {
          keepWorking()
        }
      }}
    >
      <DialogContent
        onOpenAutoFocus={(event) => {
          event.preventDefault()
          keepRef.current?.focus()
        }}
      >
        <div className="p-5 pe-12">
          <DialogTitle>{t('quit-title')}</DialogTitle>
          <DialogDescription className="mt-1.5 text-sm">{t('quit-body', { count })}</DialogDescription>
        </div>
        <div className="flex justify-end gap-2 border-t border-border bg-surface-sunken px-5 py-3.5">
          <Button variant="destructive" onClick={() => void quitAnyway()}>
            {t('quit-anyway')}
          </Button>
          <Button ref={keepRef} onClick={keepWorking}>
            {t('quit-keep-working')}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
