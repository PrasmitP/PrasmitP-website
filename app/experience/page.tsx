import type { Metadata } from 'next'
import ExperiencePage from '@/components/Experience/ExperiencePage'

export const metadata: Metadata = {
  title: 'Experience — Prasmit Pokhrel',
}

export default function Page() {
  return <ExperiencePage />
}
