import ServicePage, { serviceMetadata, serviceStaticParams } from '@/components/pages/service-page'

type Props = { params: Promise<{ slug: string }> }

// One static page per service in sites/<id>/content.ts; any other slug is a 404.
export const dynamicParams = false
export const generateStaticParams = serviceStaticParams

export async function generateMetadata({ params }: Props) {
  return serviceMetadata('es', (await params).slug)
}

export default async function Page({ params }: Props) {
  return <ServicePage language='es' slug={(await params).slug} />
}
