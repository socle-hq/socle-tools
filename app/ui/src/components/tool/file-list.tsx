import { File, FileImage, FileText, GripVertical, Plus, X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import type { FileKind } from '@/lib/api/api'
import { useFluent } from '@/lib/i18n/context'
import { cn } from '@/lib/cn'
import { fileMeta, fileName, type ToolFile } from './file-meta'
import { TruncatedText } from '@/components/ui/truncated-text'

const ICONS: Partial<Record<FileKind, typeof File>> = {
  pdf: FileText,
  image: FileImage,
}

interface FileListProps {
  files: readonly ToolFile[]
  empty: string
  addLabel: string
  onAdd(): void
  onRemove(path: string): void
  onMove?(from: number, to: number): void
  /** Why a file cannot be used yet; shown instead of its details. */
  unsupportedMessage?(file: ToolFile): string | null
}

export function FileList({
  files,
  empty,
  addLabel,
  onAdd,
  onRemove,
  onMove,
  unsupportedMessage,
}: FileListProps) {
  const translator = useFluent()
  const { t } = translator
  const [drag, setDrag] = useState<Drag | null>(null)
  const [announcement, setAnnouncement] = useState('')
  const moveHintId = useId()
  const rows = useRef<Array<HTMLDivElement | null>>([])
  const dragFrom = drag?.from ?? null
  const startY = drag?.startY ?? 0
  const rowHeight = drag?.height ?? 0
  const count = files.length

  // Reordering follows the pointer, not HTML5 drag and drop: Tauri's file drop turns the
  // webview's HTML5 drag events off on Windows (PDF-01, ARCHITECTURE §7.2). The held row follows
  // the pointer and the rows it passes slide aside; the order changes when it is let go.
  useEffect(() => {
    if (dragFrom === null || !onMove) {
      return
    }
    const from = dragFrom
    let target = from
    const follow = (event: PointerEvent) => {
      const offset = event.clientY - startY
      const steps = rowHeight > 0 ? Math.round(offset / rowHeight) : 0
      target = Math.min(count - 1, Math.max(0, from + steps))
      setDrag({ from, startY, height: rowHeight, offset, target })
    }
    const drop = () => {
      if (target !== from) {
        onMove(from, target)
      }
      setDrag(null)
    }
    const cancel = () => {
      setDrag(null)
    }
    window.addEventListener('pointermove', follow)
    window.addEventListener('pointerup', drop)
    window.addEventListener('pointercancel', cancel)
    return () => {
      window.removeEventListener('pointermove', follow)
      window.removeEventListener('pointerup', drop)
      window.removeEventListener('pointercancel', cancel)
    }
  }, [dragFrom, startY, rowHeight, count, onMove])

  function moveWithKeyboard(from: number, to: number): void {
    const moved = files[from]
    if (!onMove || !moved) {
      return
    }
    onMove(from, to)
    setAnnouncement(t('file-moved', { name: fileName(moved.path), position: to + 1, total: files.length }))
  }

  return (
    <div className="flex flex-col gap-3">
      {onMove ? (
        <p id={moveHintId} className="sr-only">
          {t('move-file-hint')}
        </p>
      ) : null}
      {files.length === 0 ? (
        <p className="rounded-lg border border-dashed border-input p-4 text-center text-sm text-muted-foreground">
          {empty}
        </p>
      ) : (
        <div className="flex flex-col">
          {files.map((file, index) => {
            const Icon = ICONS[file.kind] ?? File
            const meta = fileMeta(file, translator)
            const unsupported = unsupportedMessage?.(file) ?? null
            return (
              <div
                key={file.path}
                ref={(element) => {
                  rows.current[index] = element
                }}
                data-testid="file-row"
                onPointerDown={(event) => {
                  // The whole row can be picked up; its Remove button keeps its click.
                  if (!onMove || event.button !== 0 || (event.target as Element).closest('[data-remove]')) {
                    return
                  }
                  event.preventDefault()
                  const height = rows.current[index]?.offsetHeight ?? 0
                  setDrag({ from: index, startY: event.clientY, height, offset: 0, target: index })
                }}
                style={drag ? { transform: `translateY(${rowShift(drag, index)}px)` } : undefined}
                className={cn(
                  'flex items-center gap-3 border-t border-border bg-surface py-2.5 first:border-t-0',
                  onMove && 'cursor-grab touch-none select-none',
                  drag?.from === index && 'cursor-grabbing',
                  drag?.from === index && 'relative z-10 rounded-md shadow-lg',
                  drag &&
                    drag.from !== index &&
                    'transition-transform duration-(--duration-slide) ease-out motion-reduce:transition-none',
                )}
              >
                {onMove ? (
                  <button
                    type="button"
                    aria-label={t('move-file', { name: fileName(file.path) })}
                    aria-describedby={moveHintId}
                    aria-keyshortcuts="ArrowUp ArrowDown"
                    onKeyDown={(event) => {
                      if (event.key === 'ArrowUp' && index > 0) {
                        event.preventDefault()
                        moveWithKeyboard(index, index - 1)
                      }
                      if (event.key === 'ArrowDown' && index < files.length - 1) {
                        event.preventDefault()
                        moveWithKeyboard(index, index + 1)
                      }
                    }}
                    className="cursor-grab touch-none rounded-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing"
                  >
                    <GripVertical className="size-4" aria-hidden />
                  </button>
                ) : null}
                <span className="flex size-8 flex-none items-center justify-center rounded-md bg-primary-soft text-primary-soft-foreground">
                  <Icon className="size-4" aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <b className="block font-medium">
                    <TruncatedText className="block">{fileName(file.path)}</TruncatedText>
                  </b>
                  {unsupported ? (
                    <span className="text-sm text-muted-foreground">{unsupported}</span>
                  ) : meta ? (
                    <span className="text-sm tabular-nums text-muted-foreground">{meta}</span>
                  ) : null}
                </div>
                <button
                  type="button"
                  data-remove
                  aria-label={t('remove-file', { name: fileName(file.path) })}
                  onClick={() => {
                    onRemove(file.path)
                  }}
                  className="cursor-pointer rounded-sm p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X className="size-4" aria-hidden />
                </button>
              </div>
            )
          })}
        </div>
      )}
      <button
        type="button"
        onClick={onAdd}
        className={cn(
          'flex items-center justify-center gap-2 rounded-lg border-[1.5px] border-dashed border-input p-3 font-medium text-muted-foreground',
          'transition-colors hover:border-ring hover:text-foreground',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          'disabled:pointer-events-none disabled:opacity-45',
        )}
      >
        <Plus className="size-4" aria-hidden />
        {addLabel}
      </button>
      <div aria-live="polite" aria-atomic="true" className="sr-only" data-testid="file-move-announcer">
        {announcement}
      </div>
    </div>
  )
}

interface Drag {
  from: number
  startY: number
  height: number
  offset: number
  target: number
}

/** How far a row is drawn from its place while another one is held. */
function rowShift(drag: Drag, index: number): number {
  if (index === drag.from) {
    return drag.offset
  }
  if (drag.from < drag.target && index > drag.from && index <= drag.target) {
    return -drag.height
  }
  if (drag.target < drag.from && index >= drag.target && index < drag.from) {
    return drag.height
  }
  return 0
}
