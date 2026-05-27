import type { Metadata } from 'next'
import SkillsPage from '@/components/Skills/SkillsPage'

export const metadata: Metadata = {
  title: 'Skills — Prasmit Pokhrel',
}

export default function Page() {
  return <SkillsPage />
}
