import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Coming Soon - Streamer Tips',
  description: 'We\'re still cooking in the kitchen. Coming soon with amazing streamer tips!',
}

type RootLayoutProps = {
  children: React.ReactNode
}

const RootLayout = ({ children }: RootLayoutProps) => {
  return (
    <html lang="en">
      <body className="bg-primary text-white min-h-screen">
        {children}
      </body>
    </html>
  )
}

export default RootLayout 