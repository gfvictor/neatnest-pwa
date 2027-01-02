import type { Metadata, Viewport } from 'next'
import { KoHo } from 'next/font/google'
import './globals.css'
import { TabBar } from '@neatnest/components/TabBar'
import { Toast } from '@neatnest/components/Toast'
import { themeScript } from '@neatnest/lib/themeScript'
import { AppProvider } from '@neatnest/providers/AppProvider'

const koho = KoHo({
  variable: '--font-koho',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
  themeColor: '#fafafa',
}

export const metadata: Metadata = {
  title: 'NeatNest',
  description: 'Casa e trabalho organizados',
  applicationName: 'NeatNest',
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    apple: '/assets/icons/icon-180x180.png',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'NeatNest',
  },
  formatDetection: { telephone: false },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${koho.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans">
        <AppProvider>
          {children}
          <TabBar />
          <Toast />
        </AppProvider>
      </body>
    </html>
  )
}
