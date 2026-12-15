import HomeContent from '@/components/pages/home-content'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata('en', '/')

export default function HomePage() {
  return <HomeContent />
}
