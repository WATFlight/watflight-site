import { Fragment, type ReactNode } from 'react'
import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import localFont from 'next/font/local'
import { Analytics } from '@vercel/analytics/next'
import { SkipLink } from '@/components/layout/skip-link'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { MotionBoot } from '@/components/motion/motion-boot'
import { MotionController } from '@/components/motion/motion-controller'
import { siteName, siteUrl, socialImage } from '@/lib/seo'
import './globals.css'
import './motion.css'

// Geist covers navigation, buttons and body text (decision D17).
const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' })

// Bunken Tech Sans (Buntype) covers display type: SC Wide for the hero and page titles, Std Wide for
// the technical headings. The owner confirmed web-embedding rights; the files are the unmodified
// originals in app/fonts, and next/font self-hosts them (with a metric-adjusted fallback to limit
// layout shift). They feed the --font-bunken-* variables that globals.css reads.
const bunkenSC = localFont({
  src: './fonts/BunkenTechSansSCWide-Med.otf',
  weight: '500',
  style: 'normal',
  variable: '--font-bunken-sc',
  display: 'swap',
})

const bunkenStd = localFont({
  src: './fonts/BunkenTechSansStdWide-Med.otf',
  weight: '500',
  style: 'normal',
  variable: '--font-bunken-std',
  display: 'swap',
})

export const metadata: Metadata = {
  // Resolves every relative metadata URL (canonical, Open Graph and Twitter images) against the production origin.
  metadataBase: new URL(siteUrl),
  title: {
    default: 'WATFlight | Building the Future of Aerospace',
    template: '%s | WATFlight',
  },
  description:
    'WATFlight is a University of Waterloo student design team advancing sustainable aviation through aerial robotics research.',
  // Defaults for pages that do not set their own (the News samples, the 404 page). Indexable pages set the full
  // set through `pageMetadata` in lib/seo.ts.
  openGraph: { type: 'website', siteName, locale: 'en_CA', images: [socialImage] },
  twitter: { card: 'summary_large_image', images: [socialImage.url] },
  // The WATFlight mark on the site's near-black. One set serves light and dark browser themes. /favicon.ico (in
  // public/) answers the browsers and crawlers that ask for it directly.
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {
  return (
    // suppressHydrationWarning: MotionBoot sets <html data-motion> before React hydrates (see components/motion).
    <html lang="en" suppressHydrationWarning className={`dark ${geist.variable} ${bunkenSC.variable} ${bunkenStd.variable}`}>
      <head>
        <MotionBoot />
      </head>
      <body className="font-sans antialiased">
        {/* Stacking layers are documented in app/globals.css: content, then the sticky header. */}
        <div className="relative isolate flex min-h-dvh flex-col">
          <SkipLink />
          <SiteHeader />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {/* Do not unwrap. When <main> holds the page directly and the page's code is still loading, React
                19.3 canary (bundled with Next 16.0) restarts <main> without rewinding its hydration position and
                re-renders the whole page (error #418). A keyed Fragment takes the wait instead and adds no markup. */}
            <Fragment key="page">{children}</Fragment>
          </main>
          <SiteFooter />
        </div>
        <MotionController />
        <Analytics />
      </body>
    </html>
  )
}
