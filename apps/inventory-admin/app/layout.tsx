import './globals.css'
import './admin/products/products.css'
import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { AuthProvider } from './components/AuthProvider'
import ConditionalNavbar from './components/ConditionalNavbar'

export const metadata: Metadata = {
  title: 'Inventory Admin - 33 Pearl Atelier',
  description: 'Inventory management system for 33 Pearl Atelier',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <ConditionalNavbar />
          {children}
        </AuthProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
