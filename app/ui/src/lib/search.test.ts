import { describe, expect, it } from 'vitest'
import { TOOLS } from './catalog'
import { createTranslator } from './i18n/messages'
import { LOCALE_CODES } from './i18n/locales'
import { ACTIONS, searchActions, searchTools } from './search'

const english = createTranslator('en')

function toolIds(query: string): string[] {
  return searchTools(query, english.t).map((entry) => entry.tool.id)
}

describe('START-03 criterion 2: the matcher understands everyday words in every language', () => {
  it('ignores case and accents', () => {
    expect(toolIds('VIDEO')).toEqual(toolIds('vidéo'))
    expect(toolIds('vidéo')).toEqual(toolIds('video'))
  })

  it('accepts a straight or a curly apostrophe', () => {
    const { t } = createTranslator('fr')
    expect(searchTools("l'audio", t)).toEqual(searchTools('l’audio', t))
    expect(searchTools("l'audio", t)[0]?.tool.id).toBe('extract-audio')
  })

  it('finds a tool for each word the Home field and the empty results suggest, in every language', () => {
    for (const locale of LOCALE_CODES) {
      const { t } = createTranslator(locale)
      const placeholderWords = (t('home-search-placeholder').split('?')[1] ?? '').split(',')
      const quotedWords = ['home-search-no-results', 'palette-empty'].flatMap((key) =>
        [...t(key).matchAll(/[“„«]([^”“»]+)[”“»]/g)].map((match) => match[1] ?? ''),
      )
      expect(placeholderWords.length, locale).toBeGreaterThan(1)
      expect(quotedWords, locale).toHaveLength(6)
      for (const word of [...placeholderWords, ...quotedWords]) {
        const query = word.replace('…', '').trim()
        expect(query, locale).not.toBe('')
        expect(searchTools(query, t).length, `${locale}: ${query}`).toBeGreaterThan(0)
      }
    }
  })

  it('needs every word to match', () => {
    const results = toolIds('compress pdf')
    const videoTools: readonly string[] = TOOLS.filter((entry) => entry.category.id === 'video').map(
      (entry) => entry.tool.id,
    )

    expect(results[0]).toBe('compress-pdf')
    expect(results.filter((id) => videoTools.includes(id))).toEqual([])
  })

  it('ranks a name match before a keyword match before a description match', () => {
    function fakeTranslate(id: string): string {
      if (id === 'tool-merge-pdf-name' || id === 'tool-split-pdf-keywords') {
        return 'zebra'
      }
      if (id === 'tool-compress-pdf-description') {
        return 'zebra'
      }
      return ''
    }

    expect(searchTools('zebra', fakeTranslate).map((entry) => entry.tool.id)).toEqual([
      'merge-pdf',
      'split-pdf',
      'compress-pdf',
    ])
  })

  it('lists every tool in catalog order when the query is empty', () => {
    expect(toolIds('')).toEqual(TOOLS.map((entry) => entry.tool.id))
  })
})

describe('START-03 criterion 3: the palette finds actions the same way', () => {
  it('lists Queue, Report a problem and Settings in the prototype order', () => {
    expect(ACTIONS.map((action) => action.id)).toEqual(['queue', 'report', 'settings'])
    expect(searchActions('', english.t).map((action) => action.id)).toEqual(['queue', 'report', 'settings'])
  })
})

describe('DL-08 criterion 1: Download media is found by audio words too', () => {
  it('is named Download media, described as a video or audio link, and found by audio, music, mp3 and podcast', () => {
    expect(english.t('tool-download-video-name')).toBe('Download media')
    expect(english.t('tool-download-video-description')).toBe('From a video or audio link')
    for (const word of ['audio', 'music', 'mp3', 'podcast']) {
      expect(toolIds(word)).toContain('download-video')
    }
    expect(toolIds('musique')).toEqual([])
    expect(searchTools('musique', createTranslator('fr').t).map((entry) => entry.tool.id)).toContain(
      'download-video',
    )
  })
})
