import type { Metadata } from 'next'
import PhotosClient from './photos-client'
import { site } from '@/sites'

export const metadata: Metadata = {
  ...site.seo.pages.photos,
  alternates: { canonical: `${site.url}/photos` },
}

export default function PhotosPage() {
  return <PhotosClient />
}
