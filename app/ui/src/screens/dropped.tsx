import { useNavigate } from '@tanstack/react-router'
import { X } from 'lucide-react'
import { DroppedFilesRow } from '@/components/dropped-files-row'
import { ToolCard } from '@/components/tool-card'
import { Button } from '@/components/ui/button'
import type { ClassifiedFile, FileKind } from '@/lib/api/api'
import { TOOLS, toolAccepts } from '@/lib/catalog'
import { errorMessageKey } from '@/lib/errors'
import { fileName } from '@/lib/file-drop'
import { formatName } from '@/lib/format-name'
import { useFluent } from '@/lib/i18n/context'
import { useDroppedFilesStore } from '@/lib/stores/dropped-files'

const KIND_ORDER: readonly FileKind[] = ['pdf', 'image', 'video', 'audio']
const VISIBLE_NAMES = 2

/** The detected formats of a group, once each, in the order the files appear. */
function formatsOf(files: ClassifiedFile[]): string[] {
  const formats: string[] = []
  for (const file of files) {
    if (file.format !== null && !formats.includes(file.format)) {
      formats.push(file.format)
    }
  }
  return formats
}

export function DroppedScreen() {
  const { t } = useFluent()
  const navigate = useNavigate()
  const files = useDroppedFilesStore((state) => state.files)
  const error = useDroppedFilesStore((state) => state.error)
  const openInTool = useDroppedFilesStore((state) => state.openInTool)
  const clear = useDroppedFilesStore((state) => state.clear)

  const groups = KIND_ORDER.map((kind) => {
    const kindFiles = files.filter((file) => file.kind === kind)
    return { kind, files: kindFiles, formats: formatsOf(kindFiles) }
  }).filter((group) => group.files.length > 0)
  const ready = groups.flatMap((group) => group.files)
  const unreadable = files.filter((file) => file.error !== null)
  const unsupported = files.filter((file) => file.kind === 'other' && file.error === null)

  /** Two names at most, then how many more, so a large drop does not fill the screen. */
  function shortNames(list: ClassifiedFile[]): string {
    const names = list
      .slice(0, VISIBLE_NAMES)
      .map((file) => fileName(file.path))
      .join(', ')
    const hidden = list.length - VISIBLE_NAMES
    return hidden > 0 ? `${names} ${t('queue-and-more', { count: hidden })}` : names
  }

  const summary = groups
    .map((group) => {
      const label = t(`dropped-kind-${group.kind}`, { count: group.files.length })
      // Several kinds are only counted, so the line always fits; "3 PDFs (PDF)" would say it twice.
      if (groups.length > 1 || group.kind === 'pdf' || group.formats.length === 0) {
        return label
      }
      return t('dropped-summary-formats', {
        summary: label,
        formats: group.formats.map((format) => formatName(format, t)).join(', '),
      })
    })
    .join(' · ')

  function cancel(): void {
    clear()
    void navigate({ to: '/' })
  }

  return (
    <div className="flex max-w-[712px] flex-col gap-[22px] px-9 pt-7 pb-10">
      <header className="flex items-center gap-3.5">
        <h1 className="text-xl font-bold tracking-tight">{t('dropped-title')}</h1>
        <span className="flex-1" />
        <Button variant="ghost" onClick={cancel}>
          <X className="size-4" aria-hidden />
          {t('dropped-cancel')}
        </Button>
      </header>

      {files.length === 0 ? (
        <div className="flex flex-col gap-1 rounded-2xl border-[1.5px] border-dashed border-border-strong bg-surface px-7 py-[26px]">
          <b className="text-base font-semibold">{t('dropped-empty')}</b>
          <span className="text-muted-foreground">{t('dropped-supported')}</span>
        </div>
      ) : (
        <DroppedFilesRow files={ready} summary={summary} />
      )}

      {unsupported.length > 0 ? (
        <p role="status" className="rounded-lg bg-warning/10 px-4 py-3 text-sm text-warning-text">
          {t('dropped-unsupported', {
            names: shortNames(unsupported),
          })}
        </p>
      ) : null}

      {unreadable.length > 0 ? (
        <p role="status" className="rounded-lg bg-warning/10 px-4 py-3 text-sm text-warning-text">
          {t('dropped-unreadable', {
            names: shortNames(unreadable),
          })}
        </p>
      ) : null}

      {error !== null ? (
        <p role="status" className="rounded-lg bg-warning/10 px-4 py-3 text-sm text-warning-text">
          {t(errorMessageKey(error))}
        </p>
      ) : null}

      {groups.map((group) => {
        const kindLabel = t(`dropped-kind-${group.kind}`, { count: group.files.length })
        const tools = TOOLS.filter((entry) => toolAccepts(entry.tool, group.kind))
        return (
          <section key={group.kind} className="flex flex-col gap-2.5">
            {/* With one kind, the row above already says which files the tools are for. */}
            <h2 className={groups.length > 1 ? 'text-sm font-semibold text-muted-foreground' : 'sr-only'}>
              {t('dropped-for-kind', { count: group.files.length, kind: kindLabel })}
            </h2>
            <div className="flex flex-col overflow-hidden rounded-lg bg-surface shadow-[0_0_0_1px_var(--border)]">
              {tools.map((entry) => (
                <ToolCard
                  key={entry.tool.id}
                  category={entry.category}
                  tool={entry.tool}
                  variant="row"
                  onSelect={() => openInTool(entry.tool.id)}
                />
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
