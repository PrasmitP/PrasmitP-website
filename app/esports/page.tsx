import type { Metadata } from 'next'
import EsportsPage from '@/components/Esports/EsportsPage'

export const metadata: Metadata = {
  title: 'Esports — Prasmit Pokhrel',
  description:
    'Grandmaster League of Legends player and full-ride esports scholar at Oklahoma Christian University.',
}

export default function Page() {
  return <EsportsPage />
}
