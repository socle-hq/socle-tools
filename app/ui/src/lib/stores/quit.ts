import { create } from 'zustand'
import { api } from '../api/api'

interface QuitState {
  /** How many jobs are running or waiting, shown in the dialog; null when there is nothing to ask. */
  count: number | null
  /** Whether the dialog is open. */
  open: boolean
  warn(count: number): void
  keepWorking(): void
  quitAnyway(): Promise<void>
  reset(): void
}

export const useQuitStore = create<QuitState>((set) => ({
  count: null,
  open: false,

  warn(count) {
    set({ count, open: true })
  },

  keepWorking() {
    set({ open: false })
  },

  async quitAnyway() {
    await api.quit_anyway()
  },

  reset() {
    set({ count: null, open: false })
  },
}))
