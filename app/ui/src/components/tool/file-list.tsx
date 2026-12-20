import { File, FileImage, FileText, GripVertical, Plus, X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import type { FileKind } from '@/lib/api/api'
import { useFluent } from '@/lib/i18n/context'
import { cn } from '@/lib/cn'
import { fileMeta, fileName, type ToolFile } from './file-meta'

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
  const [dragging, setDragging] = useState<number | null>(null)
  const [over, setOver] = useState<number | null>(null)
  const [announcement, setAnnouncement] = useState('')
  const moveHintId = useId()
  const rows = useRef<Array<HTMLDivElement | null>>([])

  // Reordering follows the pointer, not HTML5 drag and drop: Tauri's file drop turns the
  // webview's HTML5 drag events off on Windows (PDF-01, ARCHITECTURE §7.2).
  useEffect(() => {
    if (dragging === null || !onMove) {
      return
    }
    const from = dragging
    let target = from
    const follow = (event: PointerEvent) => {
      target = rowAt(rows.current, event.clientY, target)
      setOver(target)
    }
    const drop = () => {
      if (target !== from) {
        onMove(from, target)
      }
      setDragging(null)
      setOver(null)
    }
    const cancel = () => {
      setDragging(null)
      setOver(null)
    }
    window.addEventListener('pointermove', follow)
    window.addEventListener('pointerup', drop)
    window.addEventListener('pointercancel', cancel)
    return () => {
      window.removeEventListener('pointermove', follow)
      window.removeEventListener('pointerup', drop)
      window.removeEventListener('pointercancel', cancel)
    }
  }, [dragging, onMove])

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
                className={cn(
                  'flex items-center gap-3 border-t border-border py-2.5 first:border-t-0',
                  dragging === index && 'opacity-60',
                  over === index && dragging !== index && 'bg-accent',
                )}
              >
                {onMove ? (
                  <button
                    type="button"
                    aria-label={t('move-file', { name: fileName(file.path) })}
                    aria-describedby={moveHintId}
                    aria-keyshortcuts="ArrowUp ArrowDown"
                    onPointerDown={(event) => {
                      if (event.button !== 0) {
                        return
                      }
                      event.preventDefault()
                      setDragging(index)
                      setOver(index)
                    }}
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
                  <b className="block truncate font-medium">{fileName(file.path)}</b>
                  {unsupported ? (
                    <span className="text-sm text-muted-foreground">{unsupported}</span>
                  ) : meta ? (
                    <span className="text-sm tabular-nums text-muted-foreground">{meta}</span>
                  ) : null}
                </div>
                <button
                  type="button"
                  aria-label={t('remove-file', { name: fileName(file.path) })}
                  onClick={() => {
                    onRemove(file.path)
                  }}
                  className="rounded-sm p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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

/** The row under the pointer; above the first row or below the last, the nearest end. */
function rowAt(rows: ReadonlyArray<HTMLElement | null>, y: number, fallback: number): number {
  let index = fallback
  rows.forEach((row, rowIndex) => {
    if (!row) {
      return
    }
    const box = row.getBoundingClientRect()
    if (y >= box.top) {
      index = rowIndex
    }
  })
  return index
}
