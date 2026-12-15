// Languages and the URL scheme: English lives at the site root, Spanish under /es.

export type Language = 'en' | 'es'

export const languages: Language[] = ['en', 'es']

// "/faq" -> "/es/faq" in Spanish, "/" -> "/es". A "#hash" or "?query" is kept.
export function localePath(language: Language, href: string) {
  if (language === 'en') return href
  const split = href.search(/[?#]/)
  const path = split === -1 ? href : href.slice(0, split)
  const rest = split === -1 ? '' : href.slice(split)
  return (path === '/' ? '/es' : `/es${path}`) + rest
}

// The reverse: "/es/faq" -> "/faq", so code can compare paths without caring about language.
export function stripLocale(pathname: string) {
  if (pathname === '/es') return '/'
  return pathname.startsWith('/es/') ? pathname.slice(3) : pathname
}
