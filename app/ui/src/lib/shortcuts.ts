import type { Translator } from './i18n/messages'

export function isMac(): boolean {
  const platform = navigator.platform || navigator.userAgent
  return /Mac|iPhone|iPad/.test(platform)
}

export function shortcutModifier(t: Translator['t']): string {
  return isMac() ? '⌘' : t('shortcut-key-control')
}
