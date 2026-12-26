import { ChevronDown, FileText } from 'lucide-react'
import { useId, useState } from 'react'
import { Button } from '@/components/ui/button'
import { TruncatedText } from '@/components/ui/truncated-text'
import type { ClassifiedFile } from '@/lib/api/api'
import { cn } from '@/lib/cn'
import { fileName } from '@/lib/file-drop'
import { useFluent } from '@/lib/i18n/context'
import { KIND_ICONS } from '@/lib/kind-icons'

// What was dropped, in one row of the same height for one file or a thousand: the names open on
// demand and scroll inside, so the tools under it stay in view (START-04).
export function DroppedFilesRow({ files, summary }: { files: ClassifiedFile[]; summary: string }) {
  const { t } = useFluent()
  const [open, setOpen] = useState(false)
  const listId = useId()

  const [first] = files
  if (!first) {
    return null
  }
  const single = files.length === 1
  const sameKind = files.every((file) => file.kind === first.kind)
  const Icon = sameKind ? KIND_ICONS[first.kind] : FileText
  const title = single ? fileName(first.path) : t('dropped-files-ready', { count: files.length })

  return (
    <div
      data-testid="dropped-ready"
      className="overflow-hidden rounded-lg bg-surface shadow-[0_0_0_1px_var(--border)]"
    >
      <div className="flex items-center gap-3 p-3">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary-soft text-primary-soft-foreground">
          <Icon className="size-4" aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <b className="block font-semibold">
            <TruncatedText className="block">{title}</TruncatedText>
          </b>
          <TruncatedText className="block text-sm text-muted-foreground">{summary}</TruncatedText>
        </span>
        {single ? null : (
          <Button
            variant="ghost"
            size="sm"
            aria-expanded={open}
            aria-controls={listId}
            onClick={() => setOpen(!open)}
            className="shrink-0 text-muted-foreground hover:text-foreground"
          >
            {t(open ? 'dropped-hide-files' : 'dropped-show-files')}
            <ChevronDown
              className={cn('size-4 transition-transform duration-150', open && 'rotate-180')}
              aria-hidden
            />
          </Button>
        )}
      </div>
      {open ? (
        <ul
          id={listId}
          aria-label={t('files-title')}
          // WebKit does not focus a scrolling area by itself: without this, the keyboard cannot scroll it.
          // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
          tabIndex={0}
          className="max-h-[212px] overflow-y-auto border-t border-border py-1.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset"
        >
          {files.map((file) => {
            const FileIcon = KIND_ICONS[file.kind]
            return (
              <li key={file.path} className="flex h-9 items-center gap-5 pe-3.5 ps-5 text-sm">
                <FileIcon className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                <TruncatedText className="block min-w-0 flex-1 font-medium">
                  {fileName(file.path)}
                </TruncatedText>
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}
