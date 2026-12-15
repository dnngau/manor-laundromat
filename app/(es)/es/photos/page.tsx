import PhotosContent from '@/components/pages/photos-content'
import { pageMetadata, seoFor } from '@/lib/seo'

export const metadata = pageMetadata('es', '/photos', seoFor('es').pages.photos)

export default function Page() {
  return <PhotosContent />
}
