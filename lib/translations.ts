import { siteContent } from '@/sites'
import { uiStrings } from './ui-strings'

type Section = Record<string, unknown>

// Shared labels and the active site's copy use the same section names
// (pricing, faq, ...). Merge them one section at a time so components can
// keep reading everything from a single `t` object.
function compose<U extends Section, C extends Section>(ui: U, content: C): U & C {
  const merged: Section = { ...ui }
  for (const [key, value] of Object.entries(content)) {
    const shared = merged[key]
    merged[key] =
      shared && typeof shared === 'object' && !Array.isArray(shared) ? { ...shared, ...(value as Section) } : value
  }
  return merged as U & C
}

export const translations = {
  en: compose(uiStrings.en, siteContent.en),
  es: compose(uiStrings.es, siteContent.es),
}
