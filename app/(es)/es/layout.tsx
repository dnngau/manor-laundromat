import type { ReactNode } from 'react'
import RootShell from '@/components/root-shell'
import { layoutMetadata } from '@/lib/seo'

export const metadata = layoutMetadata('es')

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <RootShell language='es'>{children}</RootShell>
}
