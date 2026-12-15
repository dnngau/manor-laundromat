'use client'

import Script from 'next/script'
import { useEffect } from 'react'

declare global {
  interface Window {
    dataLayer: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

// Loads the Google tag and reports the three actions that matter for a
// laundromat site: tapping the phone number, opening directions, and opening
// the review form. Each is sent as a named event that Google Ads can turn
// into a conversion.
export default function GoogleTag({
  tagId,
  conversions,
}: {
  tagId: string
  conversions?: { phoneTap?: string; directionsClick?: string }
}) {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a[href]')
      const href = link?.getAttribute('href') ?? ''

      let name: string | null = null
      // The matching Google Ads conversion action, if one is configured.
      let conversion: string | undefined
      if (href.startsWith('tel:')) {
        name = 'phone_call_click'
        conversion = conversions?.phoneTap
      } else if (/\/review(\b|$)/.test(href) && href.includes('g.page')) {
        name = 'review_click'
      } else if (/maps\.app\.goo\.gl|google\.[a-z.]+\/maps/.test(href)) {
        name = 'get_directions_click'
        conversion = conversions?.directionsClick
      }

      if (name) window.gtag?.('event', name, { link_url: href, page_path: window.location.pathname })
      if (conversion) window.gtag?.('event', 'conversion', { send_to: conversion })
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [conversions?.phoneTap, conversions?.directionsClick])

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${tagId}`} strategy='afterInteractive' />
      <Script id='google-tag' strategy='afterInteractive'>
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${tagId}');`}
      </Script>
    </>
  )
}
