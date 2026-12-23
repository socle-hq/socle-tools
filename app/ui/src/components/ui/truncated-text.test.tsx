import { act, fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { TruncatedText } from './truncated-text'

/** jsdom lays nothing out, so each test sets the widths a browser would measure. */
function setWidths(element: HTMLElement, scrollWidth: number, clientWidth: number) {
  Object.defineProperty(element, 'scrollWidth', { configurable: true, value: scrollWidth })
  Object.defineProperty(element, 'clientWidth', { configurable: true, value: clientWidth })
}

describe('TruncatedText', () => {
  it('a cut text shows the whole text in a tooltip', async () => {
    render(<TruncatedText>C:\Users\ada\Documents\Exports</TruncatedText>)
    const text = screen.getByText('C:\\Users\\ada\\Documents\\Exports')
    setWidths(text, 240, 120)

    fireEvent.focus(text)

    expect((await screen.findByRole('tooltip')).textContent).toBe('C:\\Users\\ada\\Documents\\Exports')
  })

  it('a text that fits shows no tooltip', async () => {
    render(<TruncatedText>Saved next to the originals</TruncatedText>)
    const text = screen.getByText('Saved next to the originals')
    setWidths(text, 120, 120)

    fireEvent.focus(text)
    await act(() => new Promise((resolve) => setTimeout(resolve, 400)))

    expect(screen.queryByRole('tooltip')).toBeNull()
  })
})
