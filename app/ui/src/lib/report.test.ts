import { describe, expect, it } from 'vitest'
import template from '../../../../.github/ISSUE_TEMPLATE/bug_report.yml?raw'
import { reportUrl, whatsNewUrl } from './report'

describe('FEED-04 report link', () => {
  it('report_link_has_the_version_system_and_error_code', () => {
    const url = reportUrl({ version: '0.1.0', system: 'windows x86_64', error: 'pdf-encrypted' })

    expect(url).toBe(
      `https://github.com/socle-hq/socle-tools/issues/new?template=bug_report.yml&version=0.1.0&system=${encodeURIComponent(
        'windows x86_64',
      )}&error=pdf-encrypted`,
    )
  })

  it('leaves the error parameter out when there is no error', () => {
    const url = reportUrl({ version: '0.1.0', system: 'windows x86_64' })

    expect(url).not.toContain('error=')
  })

  it('report_link_has_no_file_name_path_or_content', () => {
    // An error from a failed item knows its file name and path; the link must never carry them.
    const file = '/home/me/Documents/contract.pdf'
    const url = reportUrl({ version: '0.1.0', system: 'windows x86_64', error: 'pdf-encrypted' })

    expect(url).not.toContain(file)
    expect(url).not.toContain('contract.pdf')
    expect(url).not.toContain('Documents')
    expect(url).not.toContain('password')
  })

  it('template_field_ids_match_the_link_parameters', () => {
    for (const id of ['version', 'system', 'error']) {
      expect(template).toMatch(new RegExp(`\\bid:\\s*${id}\\b`))
    }
  })
})

describe('UPD-09: what is new opens in the language of the app', () => {
  it('opens the website page of the version in each app language', () => {
    expect(whatsNewUrl('0.2.0', 'en')).toBe('https://socle.heyramzy.com/whats-new/#0.2.0')
    expect(whatsNewUrl('0.2.0', 'fr')).toBe('https://socle.heyramzy.com/fr/whats-new/#0.2.0')
    expect(whatsNewUrl('0.2.0', 'pt-BR')).toBe('https://socle.heyramzy.com/pt-br/whats-new/#0.2.0')
    expect(whatsNewUrl('0.2.0', 'de')).toBe('https://socle.heyramzy.com/whats-new/#0.2.0')
  })
})
