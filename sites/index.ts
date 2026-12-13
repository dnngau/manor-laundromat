import { manor } from './manor'
import type { Site } from './types'

// Every location this codebase can build. To add one, create sites/<id>/
// and register it here.
const sites: Record<string, Site> = { manor }

// Each deployment builds exactly one location, chosen by the NEXT_PUBLIC_SITE
// environment variable (set per Vercel project). Unset means Manor.
const siteId = process.env.NEXT_PUBLIC_SITE || 'manor'
const active = sites[siteId]

if (!active) {
  throw new Error(
    `NEXT_PUBLIC_SITE is "${siteId}", which is not a known site. Known sites: ${Object.keys(sites).join(', ')}.`
  )
}

export const site = active.config
export const siteContent = active.content
export const llmsTxt = active.llmsTxt
