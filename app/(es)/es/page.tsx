import HomeContent from '@/components/pages/home-content'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata('es', '/')

export default function HomePage() {
  return <HomeContent />
}
