import { act, fireEvent, screen, waitFor, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { api } from '@/lib/api/api'
import { mockApi } from '@/lib/api/mock'
import { useDroppedFilesStore } from '@/lib/stores/dropped-files'
import { fileNames } from '@/test/tool-helpers'
import { renderApp, resetStores } from '@/test/render-app'

const HOME_HEADING = /^Home$/

function dropFiles(...names: string[]): void {
  const paths = names.map((name) => `C:\\Users\\you\\Documents\\${name}`)
  act(() => {
    mockApi.simulateFileDrag({ type: 'enter' })
    mockApi.simulateFileDrag({ type: 'drop', paths })
  })
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe('START-04 criterion 1: three PDFs dropped on Home suggest PDF tools, and choosing one opens it with the three files', () => {
  it('suggests PDF tools for three PDFs and opens one with the three files', async () => {
    resetStores()
    renderApp('/')
    await screen.findByRole('heading', { name: HOME_HEADING })

    dropFiles('scan.pdf', 'report.pdf', 'invoice.pdf')

    expect(await screen.findByRole('heading', { name: 'What do you want to do?' })).toBeTruthy()
    expect(screen.getByText('3 files ready')).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'For the 3 PDFs' })).toBeTruthy()

    fireEvent.click(screen.getByRole('link', { name: /Merge PDF/ }))

    expect(await screen.findByRole('heading', { name: 'Merge PDF' })).toBeTruthy()
    expect(fileNames()).toEqual(['scan.pdf', 'report.pdf', 'invoice.pdf'])
    // Every file was added: the list shows them, no notice is needed.
    expect(screen.queryByText(/added to Merge PDF/)).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: 'Back to Home' }))
    expect(await screen.findByRole('heading', { name: HOME_HEADING })).toBeTruthy()
  })
})

describe('START-04 criterion 2: a mix of images and videos suggests tools for each kind with the number of files', () => {
  it('suggests tools for each kind with the number of files concerned', async () => {
    resetStores()
    renderApp('/')
    await screen.findByRole('heading', { name: HOME_HEADING })

    dropFiles('sea.jpg', 'logo.png', 'phone.heic', 'clip.mp4', 'holiday.mov')

    expect(await screen.findByRole('heading', { name: 'What do you want to do?' })).toBeTruthy()
    expect(screen.getByText('3 images · 2 videos')).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'For the 3 images' })).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'For the 2 videos' })).toBeTruthy()
    expect(screen.getByRole('link', { name: /Convert images/ })).toBeTruthy()
    expect(screen.getByRole('link', { name: /Compress video/ })).toBeTruthy()
  })
})

describe('START-04: choosing a tool for dropped files shows no notice', () => {
  it('opens the tool with the files it accepts and announces nothing', async () => {
    resetStores()
    renderApp('/')
    await screen.findByRole('heading', { name: HOME_HEADING })

    dropFiles('scan.pdf', 'photo.png')
    await screen.findByRole('heading', { name: 'What do you want to do?' })
    fireEvent.click(screen.getByRole('link', { name: /Compress PDF/ }))

    expect(await screen.findByRole('heading', { name: 'Compress PDF' })).toBeTruthy()
    expect(fileNames()).toEqual(['scan.pdf'])
    expect(screen.queryByRole('status')).toBeNull()
  })
})

describe('START-04: many dropped files', () => {
  it('keeps the names folded, then lists them all on demand', async () => {
    resetStores()
    renderApp('/')
    await screen.findByRole('heading', { name: HOME_HEADING })

    const names = Array.from({ length: 24 }, (_, index) => `scan-${index + 1}.pdf`)
    dropFiles(...names)

    expect(await screen.findByText('24 files ready')).toBeTruthy()
    expect(screen.queryByRole('list', { name: 'Files' })).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: 'Show files' }))
    const list = screen.getByRole('list', { name: 'Files' })
    expect(within(list).getAllByRole('listitem')).toHaveLength(24)

    fireEvent.click(screen.getByRole('button', { name: 'Hide files' }))
    expect(screen.queryByRole('list', { name: 'Files' })).toBeNull()
  })

  it('shows the name of a single file under the count, with no list to open', async () => {
    resetStores()
    renderApp('/')
    await screen.findByRole('heading', { name: HOME_HEADING })

    dropFiles('scan.pdf')

    expect(await screen.findByText('1 file ready')).toBeTruthy()
    expect(screen.getByText('scan.pdf')).toBeTruthy()
    expect(screen.queryByRole('button', { name: 'Show files' })).toBeNull()
  })

  it('names two unsupported files, then counts the others', async () => {
    resetStores()
    renderApp('/')
    await screen.findByRole('heading', { name: HOME_HEADING })

    dropFiles('a.txt', 'b.txt', 'c.txt', 'd.txt', 'scan.pdf', 'report.pdf')

    expect(await screen.findByText(/not supported yet: a\.txt, b\.txt and 2 more\./)).toBeTruthy()
    expect(screen.getByText('2 files ready')).toBeTruthy()
  })
})

describe('dropped summary names the formats', () => {
  it('names one format, and lists mixed formats in the order they appear', async () => {
    resetStores()
    const single = renderApp('/')
    await screen.findByRole('heading', { name: HOME_HEADING })

    dropFiles('IMG_4012.HEIC', 'IMG_4013.HEIC')

    expect(await screen.findByText('2 images (HEIC)')).toBeTruthy()
    single.unmount()

    resetStores()
    renderApp('/')
    await screen.findByRole('heading', { name: HOME_HEADING })

    dropFiles('sea.jpg', 'logo.png', 'phone.heic')

    expect(await screen.findByText('3 images (JPG, PNG, HEIC)')).toBeTruthy()
  })
})

describe('START-04 criterion 3: a file no tool supports says which kinds of files are supported', () => {
  it('says which kinds of files are supported', async () => {
    resetStores()
    renderApp('/')
    await screen.findByRole('heading', { name: HOME_HEADING })

    dropFiles('notes.txt')

    expect(await screen.findByRole('heading', { name: 'What do you want to do?' })).toBeTruthy()
    expect(screen.getByText(/These files are not supported yet: notes\.txt/)).toBeTruthy()
    expect(screen.getByText(/Socle Tools opens PDFs, images, video and audio/)).toBeTruthy()
    expect(screen.queryByRole('heading', { name: /^For the/ })).toBeNull()
  })

  it('lists a dropped folder with the files that could not be read', async () => {
    vi.spyOn(api, 'classify_files').mockResolvedValue([
      { path: 'C:\\Users\\you\\Documents\\Holidays', kind: 'other', format: null, error: 'file-not-regular' },
    ])
    resetStores()
    renderApp('/')
    await screen.findByRole('heading', { name: HOME_HEADING })

    dropFiles('Holidays')

    expect(await screen.findByRole('heading', { name: 'What do you want to do?' })).toBeTruthy()
    expect(screen.getByText(/Socle Tools could not open Holidays/)).toBeTruthy()
    expect(screen.queryByText(/These files are not supported yet/)).toBeNull()
  })
})

describe('START-04 criterion 4: files dropped on a tool screen add the compatible ones and list the others as skipped', () => {
  it('adds compatible files and lists incompatible ones as skipped', async () => {
    resetStores()
    renderApp('/tools/pdf/compress-pdf')
    await screen.findByRole('heading', { name: 'Compress PDF' })

    dropFiles('scan.pdf', 'report.pdf', 'photo.png')

    const notice = await screen.findByRole('status')
    expect(notice.textContent).toContain('2 files added to Compress PDF')
    expect(notice.textContent).toContain('1 skipped: photo.png')
    expect(fileNames()).toEqual(['scan.pdf', 'report.pdf'])
    expect(screen.getByRole('heading', { name: 'Compress PDF' })).toBeTruthy()
  })

  it('keeps the first file on a one-file tool and skips the rest', async () => {
    resetStores()
    renderApp('/tools/pdf/split-pdf')
    await screen.findByRole('heading', { name: 'Split PDF' })

    dropFiles('scan.pdf', 'report.pdf')

    const notice = await screen.findByRole('status')
    expect(notice.textContent).toContain('1 file added to Split PDF')
    expect(notice.textContent).toContain('1 skipped: report.pdf')
    expect(fileNames()).toEqual(['scan.pdf'])
  })
})

describe('START-04: a classification failure is reported, never swallowed', () => {
  it('more than 1000 dropped files say to choose fewer files', async () => {
    vi.spyOn(api, 'classify_files').mockRejectedValue('too-many-paths')
    resetStores()
    const dropped = renderApp('/')
    await screen.findByRole('heading', { name: HOME_HEADING })

    dropFiles('scan.pdf')

    expect(await screen.findByRole('heading', { name: 'What do you want to do?' })).toBeTruthy()
    expect(
      screen.getByText('Too many files were chosen at once. Choose fewer files, then try again.'),
    ).toBeTruthy()
    expect(screen.getByText('Drop files anywhere in the window to see the tools that fit them.')).toBeTruthy()
    dropped.unmount()

    resetStores()
    renderApp('/tools/pdf/compress-pdf')
    await screen.findByRole('heading', { name: 'Compress PDF' })

    dropFiles('scan.pdf')

    const notice = await screen.findByRole('status')
    expect(notice.textContent).toContain(
      'Too many files were chosen at once. Choose fewer files, then try again.',
    )
  })
})

describe('MEDIA-06: an audio file dropped on Home offers Convert audio', () => {
  it('suggests Convert audio for an audio file', async () => {
    resetStores()
    renderApp('/')
    await screen.findByRole('heading', { name: HOME_HEADING })

    dropFiles('episode.mp3')

    expect(await screen.findByRole('heading', { name: 'For 1 audio file' })).toBeTruthy()
    expect(screen.getByRole('link', { name: /Convert audio/ })).toBeTruthy()
  })
})

describe('START-04: dropped files are delivered to a tool once', () => {
  it('a remounted tool screen does not add the dropped files twice', async () => {
    resetStores()
    const first = renderApp('/tools/pdf/compress-pdf')
    await screen.findByRole('heading', { name: 'Compress PDF' })

    dropFiles('scan.pdf', 'report.pdf')
    await waitFor(() => {
      expect(fileNames()).toEqual(['scan.pdf', 'report.pdf'])
    })
    first.unmount()

    renderApp('/tools/pdf/compress-pdf')
    await screen.findByRole('heading', { name: 'Compress PDF' })

    expect(useDroppedFilesStore.getState().delivered).toBe(true)
    expect(screen.queryAllByTestId('file-row')).toHaveLength(0)
  })
})
