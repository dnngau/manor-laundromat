'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { type MouseEvent, useEffect, useState, useSyncExternalStore } from 'react'
import { ClockIcon, FacebookIcon, GlobeIcon, InstagramIcon, MapPinIcon, PhoneIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { stripLocale } from '@/lib/language'
import { useLanguage } from '@/lib/language-context'
import { navigationData } from '@/lib/navigation'
import { hasServices } from '@/lib/services'
import { translations } from '@/lib/translations'
import { site } from '@/sites'

const hours = site.hours
const navItems = navigationData.filter(item => item.href !== '/services' || hasServices)

const Navbar = () => {
  // The path without its language prefix, so the checks below work in both languages.
  const pathname = stripLocale(usePathname())
  const [currentHash, setCurrentHash] = useState('')
  const isMounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )
  const { language, toggleLanguage, href: localized } = useLanguage()
  const t = translations[language]

  useEffect(() => {
    const syncHash = () => setCurrentHash(window.location.hash)

    syncHash()
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [pathname])

  const isActiveLink = (href: string) => {
    if (href.startsWith('/#')) {
      return pathname === '/' && currentHash === href.replace('/', '')
    }

    return pathname === href || pathname.startsWith(`${href}/`)
  }

  const handleLogoClick = () => {
    setCurrentHash('')

    if (pathname === '/') {
      window.history.replaceState(null, '', localized('/'))
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }
  }

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    const [targetPath, targetHash] = href.split('#')
    const normalizedTargetPath = targetPath || '/'
    const currentPath = pathname || '/'

    if (normalizedTargetPath !== currentPath) {
      return
    }

    event.preventDefault()

    if (!targetHash) {
      setCurrentHash('')
      window.history.replaceState(null, '', localized(normalizedTargetPath))
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      return
    }

    const anchorId = decodeURIComponent(targetHash)
    const anchorHash = `#${anchorId}`
    const target =
      anchorId === 'machines' || anchorId === 'pricing' || anchorId === 'machines-pricing-heading'
        ? document.getElementById('machines-pricing-heading')
        : document.getElementById(anchorId)

    const stickyHeader = document.querySelector('header.sticky') as HTMLElement | null
    const headerOffset = stickyHeader ? stickyHeader.getBoundingClientRect().height + 16 : 0
    const targetTop = target ? target.getBoundingClientRect().top + window.scrollY - headerOffset : 0

    setCurrentHash(anchorHash)
    window.history.replaceState(null, '', localized(`/${anchorHash}`))
    window.scrollTo({ top: Math.max(targetTop, 0), left: 0, behavior: 'auto' })
  }

  const getNavTitle = (item: { title: string; href: string }) =>
    t.nav[item.href as keyof typeof t.nav] ?? item.title

  return (
    <header className='bg-background sticky top-0 z-50'>
      <div className='relative flex w-full items-center gap-4 bg-brand px-4 py-3 text-[#f5fbff] sm:gap-8 sm:px-6'>
        <div className='flex items-center gap-2 text-sm font-bold sm:text-base md:absolute md:left-1/2 md:-translate-x-1/2'>
          <ClockIcon className='size-4 shrink-0' aria-hidden='true' />
          <span className='flex flex-col sm:flex-row sm:gap-1'>
            <span>{t.hoursLabel}</span>
            <span>
              <time dateTime={hours.startTime}>
                <span className='sm:hidden'>{hours.startLabelShort ?? hours.startLabel}</span>
                <span className='hidden sm:inline'>{hours.startLabel}</span>
              </time>
              {' '}–{' '}
              <time dateTime={hours.endTime}>
                <span className='sm:hidden'>{hours.endLabelShort ?? hours.endLabel}</span>
                <span className='hidden sm:inline'>{hours.endLabel}</span>
              </time>
            </span>
          </span>
        </div>

        <div className='ml-auto flex items-center gap-4'>
          <button
            onClick={toggleLanguage}
            className='flex items-center gap-1.5 text-sm font-semibold text-[#f5fbff] hover:text-white transition-colors'
            aria-label={language === 'en' ? 'Switch to Spanish' : 'Switch to English'}
          >
            <GlobeIcon className='size-4' aria-hidden='true' />
            {t.languageToggle}
          </button>
          <Separator orientation='vertical' className='!h-4 bg-white/30' />
          <a
            href={site.maps.directionsUrl}
            className='text-[#f5fbff] hover:text-white'
            aria-label='Open in Maps'
            target='_blank'
            rel='noopener noreferrer'
          >
            <MapPinIcon className='size-5' />
          </a>
          <a
            href={`tel:${site.phone.tel}`}
            className='flex items-center gap-1.5 text-sm font-semibold text-[#f5fbff] hover:text-white'
            aria-label={`Call ${site.name} at ${site.phone.display}`}
          >
            <PhoneIcon className='size-5' />
            <span className='hidden lg:inline'>{site.phone.display}</span>
          </a>
          {site.instagram && (
            <a
              href={site.instagram.url}
              className='text-[#f5fbff] hover:text-white'
              aria-label={`${site.name} on Instagram`}
              target='_blank'
              rel='noopener noreferrer'
            >
              <InstagramIcon className='size-5' />
            </a>
          )}
          {site.facebook && (
            <a
              href={site.facebook.url}
              // The top bar has no room for a fourth icon on phones; the link is also on /contact.
              className='text-[#f5fbff] hover:text-white max-sm:hidden'
              aria-label={`${site.name} on Facebook`}
              target='_blank'
              rel='noopener noreferrer'
            >
              <FacebookIcon className='size-5' />
            </a>
          )}
        </div>
      </div>

      <Separator className='bg-white/20' />

      <div className='flex w-full items-center justify-between gap-8 px-4 py-7 sm:px-6'>
        <Link href={localized('/')} onClick={handleLogoClick}>
          <div className='flex items-center'>
            <Image
              src={site.logo.src}
              alt={site.name}
              width={site.logo.width}
              height={site.logo.height}
              className='hidden h-14 w-auto md:block'
              priority
            />
            <Image
              src={site.logo.src}
              alt={site.name}
              width={site.logo.width}
              height={site.logo.height}
              className='h-10 w-auto max-w-[220px] md:hidden'
              priority
            />
          </div>
        </Link>

        <div className='flex items-center gap-6'>
          <div className='text-muted-foreground flex items-center gap-5 font-medium max-md:hidden'>
            {navItems.map((item, index) => (
              <div key={index} className='text-muted-foreground flex items-center gap-6 font-medium max-md:hidden'>
                <Link
                  href={localized(item.href)}
                  onClick={event => handleNavClick(event, item.href)}
                  className={cn('hover:text-primary', {
                    'text-primary font-semibold': isActiveLink(item.href)
                  })}
                >
                  {getNavTitle(item)}
                </Link>

                {index < navItems.length - 1 && (
                  <Separator orientation='vertical' className='!h-6 max-md:hidden' />
                )}
              </div>
            ))}
          </div>

          {isMounted && (
            <DropdownMenu>
              <DropdownMenuTrigger className='md:hidden' asChild>
                <Button variant='outline' className='px-4 font-semibold'>
                  {t.menuLabel}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className='w-56' align='end'>
                {navItems.map((item, index) => (
                  <DropdownMenuGroup key={index}>
                    <DropdownMenuItem
                      asChild
                      className={cn({
                        'bg-muted font-semibold': isActiveLink(item.href)
                      })}
                    >
                      <Link href={localized(item.href)} onClick={event => handleNavClick(event, item.href)}>
                        {getNavTitle(item)}
                      </Link>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>

      <Separator />
    </header>
  )
}

export default Navbar
