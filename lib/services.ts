import { siteContent } from '@/sites'
import type { Language } from './language-context'

// A location's service pages (sites/<id>/content.ts). Locations without any
// get no services section, no nav link, and no /services routes.
export const getServices = (language: Language) => siteContent[language].services

export const servicePages = siteContent.en.services?.pages ?? []

export const hasServices = servicePages.length > 0

export const getHomeIntro = (language: Language) => siteContent[language].home?.intro
