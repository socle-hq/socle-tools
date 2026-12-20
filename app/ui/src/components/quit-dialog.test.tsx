import { act, fireEvent, screen, waitFor, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { api } from '@/lib/api/api'
import { mockApi } from '@/lib/api/mock'
import { resetStores, renderApp } from '@/test/render-app'

async function openDialog(count: number): Promise<void> {
  // The quit listener is wired when the shell mounts; wait for it before the event.
  await screen.findByRole('link', { name: 'Home' })
  act(() => {
    mockApi.simulateQuitWarning(count)
  })
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe('JOB-16 criterion 1: the dialog says how many jobs are still running or waiting', () => {
  it('shows the count from the event, with the plural form for several jobs', async () => {
    resetStores()
    renderApp('/')

    await openDialog(3)
    expect(await screen.findByRole('dialog')).toBeTruthy()
    expect(screen.getByText('Quit Socle Tools?')).toBeTruthy()
    expect(screen.getByText(/3 jobs are still running or waiting/)).toBeTruthy()
  })

  it('uses the singular form for one job', async () => {
    resetStores()
    renderApp('/')

    await openDialog(1)
    expect(await screen.findByRole('dialog')).toBeTruthy()
    expect(screen.getByText(/1 job is still running or waiting/)).toBeTruthy()
  })
})

describe('JOB-16 criterion 2: Keep working, Esc and the close button close the dialog and change nothing', () => {
  it('Keep working closes the dialog and does not quit', async () => {
    const quitAnyway = vi.spyOn(api, 'quit_anyway').mockResolvedValue(undefined)
    resetStores()
    renderApp('/')
    await openDialog(2)

    fireEvent.click(await screen.findByRole('button', { name: 'Keep working' }))

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull()
    })
    expect(quitAnyway).not.toHaveBeenCalled()
  })

  it('Esc closes the dialog and does not quit', async () => {
    const quitAnyway = vi.spyOn(api, 'quit_anyway').mockResolvedValue(undefined)
    resetStores()
    renderApp('/')
    await openDialog(2)

    fireEvent.keyDown(await screen.findByRole('dialog'), { key: 'Escape' })

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull()
    })
    expect(quitAnyway).not.toHaveBeenCalled()
  })

  it('the close button closes the dialog and does not quit', async () => {
    const quitAnyway = vi.spyOn(api, 'quit_anyway').mockResolvedValue(undefined)
    resetStores()
    renderApp('/')
    await openDialog(2)

    const dialog = await screen.findByRole('dialog')
    fireEvent.click(within(dialog).getByRole('button', { name: 'Close' }))

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull()
    })
    expect(quitAnyway).not.toHaveBeenCalled()
  })
})

describe('JOB-16 criterion 3: Quit anyway cancels every job and quits', () => {
  it('Quit anyway calls quit_anyway', async () => {
    const quitAnyway = vi.spyOn(api, 'quit_anyway').mockResolvedValue(undefined)
    resetStores()
    renderApp('/')
    await openDialog(4)

    fireEvent.click(await screen.findByRole('button', { name: 'Quit anyway' }))

    await waitFor(() => {
      expect(quitAnyway).toHaveBeenCalledOnce()
    })
  })
})
