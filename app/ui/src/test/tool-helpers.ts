import { fireEvent, screen } from '@testing-library/react'
import { vi } from 'vitest'
import { api, type Job, type StartJobInput } from '@/lib/api/api'
import { renderApp, resetStores } from './render-app'

export function openTool(categoryId: string, toolId: string) {
  resetStores()
  return renderApp(`/tools/${categoryId}/${toolId}`)
}

export async function addImages(): Promise<void> {
  fireEvent.click(await screen.findByRole('button', { name: 'Add images' }))
  await screen.findByText('IMG_4012.HEIC')
}

/** Adds the named pictures instead of the sample ones. */
export async function addImagesNamed(...names: string[]): Promise<void> {
  vi.spyOn(api, 'pick_files').mockResolvedValue(names.map((name) => `/home/you/Pictures/${name}`))
  fireEvent.click(await screen.findByRole('button', { name: 'Add images' }))
  await screen.findByText(names[0])
}

export async function addPdfs(label: 'Add PDFs' | 'Add a PDF' = 'Add PDFs'): Promise<void> {
  fireEvent.click(await screen.findByRole('button', { name: label }))
  await screen.findByText('report-2026.pdf')
}

export function mockStartJob(state: 'running' | 'done' | 'failed' = 'running', error: Job['error'] = null) {
  return vi.spyOn(api, 'start_job').mockImplementation(async (input: StartJobInput): Promise<Job> => ({
    id: `test-${input.toolId}`,
    toolId: input.toolId,
    state,
    origin: input.origin ?? 'user',
    skipped: 0,
    createdAt: new Date().toISOString(),
    error,
    items: input.files.map((path) => ({
      path,
      state,
      progress: state === 'running' ? 40 : 100,
      speed: null,
      eta: null,
      finishing: false,
      output: state === 'done' ? `${path}-out` : null,
      outputs: state === 'done' ? [{ path: `${path}-out`, size: 250_000, keptOriginal: false }] : [],
      keptOriginal: false,
      largerThanOriginal: false,
      inputSize: 1_000_000,
      outputSize: state === 'done' ? 250_000 : null,
      notice: null,
      error: null,
    })),
  }))
}

export function startInput(spy: ReturnType<typeof mockStartJob>): StartJobInput {
  const input = spy.mock.calls.at(-1)?.[0]
  if (!input) {
    throw new Error('start_job was not called')
  }
  return input
}

export function fileNames(): string[] {
  return screen.getAllByTestId('file-row').map((row) => row.querySelector('b')?.textContent ?? '')
}

// Drags a row by its handle with the mouse, as on Windows: pointer events, rows 40 px tall.
export function dragRow(from: number, to: number): void {
  const rows = screen.getAllByTestId('file-row')
  rows.forEach((row) => {
    Object.defineProperty(row, 'offsetHeight', { configurable: true, value: 40 })
  })
  const handle = rows[from].querySelector('button')
  if (!handle) {
    throw new Error('the row has no move handle')
  }
  fireEvent.pointerDown(handle, { button: 0, clientY: from * 40 + 20 })
  fireEvent.pointerMove(window, { clientY: to * 40 + 20 })
  fireEvent.pointerUp(window, { clientY: to * 40 + 20 })
}
