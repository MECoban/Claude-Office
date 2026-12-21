/**
 * names.ts - what a character is called on screen.
 *
 * A character's English name ("Reviewer", "Boss", "Agent") is an identity in
 * the office's data: the hook's NAME_MAP sends it, the server stores it in
 * chat rows and agent records, and the reducer matches on it. So the data
 * keeps the English name and only what is drawn goes through shownName(),
 * which gives the name in the office's language (locales/<code>.json,
 * ui.names.*). A name that is not one of the defaults below is shown as it
 * is: a boss named in office.config.json, a session's own name, an MCP
 * server, "Claude".
 *
 * shownStatus() does the same for the line the hook sends with each tool
 * call ("reading App.tsx", "running: npm test"). That line is data too: the
 * server and the room read its English prefix to tell a Read from a Bash
 * call, so the agent's statusText stays as sent and only the text that is
 * drawn is put in the office's language.
 */

import { t } from './i18n'

/**
 * The name to draw for a character's English default name.
 * Why a switch with literal keys: the locale check can only verify keys
 * written out in full.
 */
export function shownName(name: string): string {
  switch (name) {
    case 'Boss':      return t('ui.names.boss')
    case 'Debugger':  return t('ui.names.debugger')
    case 'Reviewer':  return t('ui.names.reviewer')
    case 'Frontend':  return t('ui.names.frontend')
    case 'Fullstack': return t('ui.names.fullstack')
    case 'Tester':    return t('ui.names.tester')
    case 'Security':  return t('ui.names.security')
    case 'Architect': return t('ui.names.architect')
    case 'PerfEng':   return t('ui.names.perfEng')
    case 'DevOps':    return t('ui.names.devOps')
    case 'DBA':       return t('ui.names.dba')
    case 'TS Pro':    return t('ui.names.tsPro')
    case 'AI Eng':    return t('ui.names.aiEng')
    case 'Prompts':   return t('ui.names.prompts')
    case 'General':   return t('ui.names.general')
    case 'Agent':     return t('ui.names.agent')
    case 'Explorer':  return t('ui.names.explorer')
    case 'Worker':    return t('ui.names.worker')
    default:          return name
  }
}

/**
 * The line to draw for one of the hook's status lines (hooks/agent-tracker.py
 * status_map). Anything that is not one of them is shown as it is.
 * In English every branch gives back the line it was given, byte for byte.
 */
export function shownStatus(status: string): string {
  if (status.startsWith('reading '))        return t('ui.status.reading', { what: status.slice(8) })
  if (status.startsWith('writing '))        return t('ui.status.writing', { what: status.slice(8) })
  if (status.startsWith('editing '))        return t('ui.status.editing', { what: status.slice(8) })
  if (status.startsWith('running: '))       return t('ui.status.running', { what: status.slice(9) })
  if (status.startsWith('searching for '))  return t('ui.status.searching', { what: status.slice(14) })
  if (status.startsWith('finding files: ')) return t('ui.status.finding', { what: status.slice(15) })
  if (status.startsWith('using '))          return t('ui.status.using', { what: status.slice(6) })
  return status
}
