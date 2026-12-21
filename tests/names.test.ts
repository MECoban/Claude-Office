/**
 * names.test.ts - what a character is called on screen (src/names.ts): the
 * English default names are identities in the data and are translated only
 * where they are drawn.
 */
import { afterEach, describe, expect, it, vi } from 'vitest'
import { readFileSync } from 'node:fs'

afterEach(() => {
  vi.resetModules()
})

const DEFAULT_NAMES = ['Boss', 'Debugger', 'Reviewer', 'Frontend', 'Fullstack', 'Tester', 'Security', 'Architect',
  'PerfEng', 'DevOps', 'DBA', 'TS Pro', 'AI Eng', 'Prompts', 'General', 'Agent', 'Explorer', 'Worker']

describe('shownName', () => {
  it('leaves every default name as it is in English', async () => {
    const i18n = await import('../src/i18n')
    const { shownName } = await import('../src/names')
    i18n.applyLanguage('en')
    for (const name of DEFAULT_NAMES) expect(shownName(name)).toBe(name)
  })

  it('gives the Turkish name in Turkish, and a different one for each character', async () => {
    const i18n = await import('../src/i18n')
    const { shownName } = await import('../src/names')
    i18n.applyLanguage('tr')
    expect(shownName('Boss')).toBe('Patron')
    expect(shownName('Reviewer')).toBe('Denetçi')
    expect(shownName('General')).toBe('Yardımcı')
    const shown = DEFAULT_NAMES.map(shownName)
    expect(new Set(shown).size).toBe(DEFAULT_NAMES.length)
    for (const name of DEFAULT_NAMES) expect(shownName(name)).not.toBe(name)
  })

  it('falls back to the English name in a language that has not translated it', async () => {
    const i18n = await import('../src/i18n')
    const { shownName } = await import('../src/names')
    i18n.applyLanguage('de')
    expect(shownName('Reviewer')).toBe('Reviewer')
  })

  it('shows any other name unchanged: a configured boss, a session, Claude, an MCP server', async () => {
    const i18n = await import('../src/i18n')
    const { shownName } = await import('../src/names')
    i18n.applyLanguage('tr')
    for (const name of ['Mehmet', 'Claude', 'GitHub', 'my-project', '']) expect(shownName(name)).toBe(name)
  })

  it('covers every title a subagent role can carry (src/types.ts) and every name the hook sends', async () => {
    const { AGENT_CONFIGS } = await import('../src/types')
    const subagentRoles = ['debugger', 'code-reviewer', 'frontend-developer', 'fullstack-developer', 'test-engineer',
      'security-auditor', 'architect-reviewer', 'performance-engineer', 'devops-engineer', 'database-architect',
      'typescript-pro', 'ai-engineer', 'prompt-engineer', 'general-purpose', 'Explore', 'default']
    for (const role of subagentRoles) expect(DEFAULT_NAMES).toContain(AGENT_CONFIGS[role].title)
    const hook = readFileSync(new URL('../hooks/agent-tracker.py', import.meta.url), 'utf8')
    const block = hook.slice(hook.indexOf('NAME_MAP = {'), hook.indexOf('}', hook.indexOf('NAME_MAP = {')))
    const hookNames = [...block.matchAll(/:\s*'([^']+)',/g)].map(m => m[1])
    expect(hookNames.length).toBeGreaterThan(10)
    for (const name of hookNames) expect(DEFAULT_NAMES).toContain(name)
  })
})

describe('shownStatus', () => {
  const LINES = ['reading App.tsx', 'writing notes.md', 'editing index.ts', 'running: npm test', "searching for 'jwt'",
    'finding files: **/*.ts', 'using /deploy', 'using WebFetch']

  it('gives back every hook status line byte for byte in English', async () => {
    const i18n = await import('../src/i18n')
    const { shownStatus } = await import('../src/names')
    i18n.applyLanguage('en')
    for (const line of LINES) expect(shownStatus(line)).toBe(line)
  })

  it('puts the verb in Turkish and keeps the file, command or tool as sent', async () => {
    const i18n = await import('../src/i18n')
    const { shownStatus } = await import('../src/names')
    i18n.applyLanguage('tr')
    expect(shownStatus('reading App.tsx')).toBe('okuyor: App.tsx')
    expect(shownStatus('running: npm test')).toBe('çalıştırıyor: npm test')
    expect(shownStatus("searching for 'jwt'")).toBe("arıyor: 'jwt'")
    expect(shownStatus('using WebFetch')).toBe('kullanıyor: WebFetch')
    for (const line of LINES) expect(shownStatus(line)).not.toBe(line)
  })

  it('leaves any other line alone, in every language', async () => {
    const i18n = await import('../src/i18n')
    const { shownStatus } = await import('../src/names')
    i18n.applyLanguage('tr')
    for (const line of ['', 'tests failed in api', 'Reading the docs', 'done: 3']) expect(shownStatus(line)).toBe(line)
  })

  it('covers every line the hook can send (hooks/agent-tracker.py status_map)', async () => {
    const hook = readFileSync(new URL('../hooks/agent-tracker.py', import.meta.url), 'utf8')
    const start = hook.indexOf('status_map = {')
    const block = hook.slice(start, hook.indexOf("'tool': str(tool_name)", start))
    const prefixes = [...block.matchAll(/f"([a-z]+(?: [a-z]+)*:? )\{?/g)].map(m => m[1])
    expect(prefixes.length).toBeGreaterThanOrEqual(8)
    const i18n = await import('../src/i18n')
    const { shownStatus } = await import('../src/names')
    i18n.applyLanguage('tr')
    for (const prefix of prefixes) expect(shownStatus(`${prefix}x`), prefix).not.toBe(`${prefix}x`)
  })
})

