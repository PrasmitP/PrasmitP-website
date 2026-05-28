import type { Metadata } from 'next'
import { Raleway, Inter } from 'next/font/google'
import Sidebar from '@/components/Sidebar/Sidebar'
import RevealObserver from '@/components/RevealObserver/RevealObserver'
import './globals.css'

const raleway = Raleway({
  subsets: ['latin'],
  variable: '--font-raleway',
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Prasmit Pokhrel — Full-Stack Developer',
  description:
    'Computer Science graduate from Oklahoma Christian University. Full-stack developer experienced in React, Next.js, Vue, and Node.js. Seeking software engineering opportunities.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${raleway.variable} ${inter.variable}`}>
      <body>
        <div className="layout">
          <Sidebar />
          <main className="main">{children}</main>
        </div>
        <RevealObserver />
      </body>
    </html>
  )
}
