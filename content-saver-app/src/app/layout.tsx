import './globals.css'
import { Providers } from '@/components/Providers'

export const metadata = {
  title: 'Content Saver',
  description: 'Save your favorite social media content',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
