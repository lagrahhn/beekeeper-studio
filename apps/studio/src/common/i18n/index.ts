import zhCN from '@/locales/zh-CN.json'

type MessageTree = { [key: string]: string | MessageTree }

const messages: MessageTree = zhCN as MessageTree

function lookup(path: string): string | undefined {
  const parts = path.split('.')
  let cur: string | MessageTree | undefined = messages
  for (const part of parts) {
    if (cur == null || typeof cur === 'string') return undefined
    cur = cur[part]
  }
  return typeof cur === 'string' ? cur : undefined
}

function interpolate(template: string, values?: Record<string, string | number>): string {
  if (!values) return template
  return template.replace(/\{(\w+)\}/g, (_, key: string) => {
    const v = values[key]
    return v === undefined || v === null ? `{${key}}` : String(v)
  })
}

/**
 * Shared translator for main + renderer. Locale is fixed to zh-CN (no switching).
 * Prefer vue-i18n `$t` in Vue templates; use this in Electron menus and non-Vue code.
 */
export function t(key: string, values?: Record<string, string | number>): string {
  const found = lookup(key)
  if (found === undefined) {
    if (process.env.NODE_ENV === 'development') {
      console.warn(`[i18n] missing key: ${key}`)
    }
    return key
  }
  return interpolate(found, values)
}

export const locale = 'zh-CN'
export { zhCN }
