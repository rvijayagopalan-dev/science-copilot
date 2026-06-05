import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Science Copilot — AI-Powered Science Learning',
  description: 'Learn Physics, Chemistry, Biology, and Mathematics with intelligent AI agents',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
