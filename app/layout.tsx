import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Client Website Starter',
  description: 'Modern AI-assisted website scaffold for client projects.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}
