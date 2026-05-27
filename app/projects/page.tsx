import type { Metadata } from 'next'
import ProjectsPage from '@/components/Projects/ProjectsPage'

export const metadata: Metadata = {
  title: 'Projects — Prasmit Pokhrel',
}

export default function Page() {
  return <ProjectsPage />
}
