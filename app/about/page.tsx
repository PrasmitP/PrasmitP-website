import type { Metadata } from 'next'
import AboutPage from '@/components/About/AboutPage'

export const metadata: Metadata = {
  title: 'About — Prasmit Pokhrel',
}

export default function Page() {
  return <AboutPage />
}
