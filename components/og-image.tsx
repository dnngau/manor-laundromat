import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { site } from '@/sites'

// The social-share image (the logo on white). Each language's root layout has
// its own opengraph-image.tsx route that calls this.
export const ogImageSize = { width: 1200, height: 630 }

export async function renderOgImage() {
  const logoBuffer = await readFile(path.join(process.cwd(), 'public', site.logo.src))
  const logoSrc = `data:image/png;base64,${logoBuffer.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          background: 'white',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '80px',
        }}
      >
        {/* Rendered to a PNG by next/og, which needs a plain <img>. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} alt="" style={{ maxWidth: '900px', objectFit: 'contain' }} />
      </div>
    ),
    ogImageSize,
  )
}
