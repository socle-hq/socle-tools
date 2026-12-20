import { useEffect, useState } from 'react'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => window.matchMedia(REDUCED_MOTION_QUERY).matches)

  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION_QUERY)
    const onChange = () => {
      setReduced(query.matches)
    }
    query.addEventListener('change', onChange)
    return () => {
      query.removeEventListener('change', onChange)
    }
  }, [])

  return reduced
}

const LEAVING = {
  // Content swapped by a selector fades out before the new content fades up (.swap-in).
  swap: { duration: '--duration-swap-out', keyframes: [{ opacity: 1 }, { opacity: 0 }] },
  // A menu lifts away towards its trigger, the reverse of .menu-drop-in.
  menu: {
    duration: '--duration-pop-out',
    keyframes: [
      { opacity: 1, transform: 'none' },
      { opacity: 0, transform: 'translateY(-4px) scale(0.98)' },
    ],
  },
} satisfies Record<string, { duration: string; keyframes: Keyframe[] }>

/**
 * Plays the way out of `element`, as on the website, then applies `change`. Durations and easing
 * come from the motion tokens. With reduced motion, or without the Web Animations API (tests),
 * `change` applies at once.
 */
export function leaveThen(
  element: HTMLElement | null,
  motion: keyof typeof LEAVING,
  change: () => void,
): void {
  if (!element || typeof element.animate !== 'function' || window.matchMedia(REDUCED_MOTION_QUERY).matches) {
    change()
    return
  }
  const tokens = getComputedStyle(document.documentElement)
  const { duration, keyframes } = LEAVING[motion]
  const animation = element.animate(keyframes, {
    duration: Number.parseFloat(tokens.getPropertyValue(duration)),
    easing: tokens.getPropertyValue('--ease-in').trim(),
    fill: 'forwards',
  })
  // A cancelled animation (the element left the page) still applies the change.
  animation.finished.then(change, change)
}
