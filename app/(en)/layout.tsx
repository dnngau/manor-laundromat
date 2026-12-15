import type { ReactNode } from 'react'
import RootShell from '@/components/root-shell'
import { layoutMetadata } from '@/lib/seo'

export const metadata = layoutMetadata('en')

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <RootShell language='en'>{children}</RootShell>
}
