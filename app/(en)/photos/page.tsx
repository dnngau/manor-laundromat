import PhotosContent from '@/components/pages/photos-content'
import { pageMetadata, seoFor } from '@/lib/seo'

export const metadata = pageMetadata('en', '/photos', seoFor('en').pages.photos)

export default function Page() {
  return <PhotosContent />
}
