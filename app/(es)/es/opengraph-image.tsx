import { ogImageSize, renderOgImage } from '@/components/og-image'
import { seoFor } from '@/lib/seo'

export const alt = seoFor('es').ogImageAlt
export const size = ogImageSize
export const contentType = 'image/png'

export default function Image() {
  return renderOgImage()
}
