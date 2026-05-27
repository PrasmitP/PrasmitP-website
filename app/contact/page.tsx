import type { Metadata } from 'next'
import ContactPage from '@/components/Contact/ContactPage'

export const metadata: Metadata = {
  title: 'Contact — Prasmit Pokhrel',
}

export default function Page() {
  return <ContactPage />
}
