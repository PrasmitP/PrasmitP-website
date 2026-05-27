export interface Project {
  title: string
  description: string
  bullets: string[]
  tech: string[]
  github?: string
  live?: string
  accent: string
}

export const projects: Project[] = [
  {
    title: 'University Scheduling Web Application',
    description:
      'A full-stack scheduling web application built for university usage, handling course and room scheduling with collaborative tooling.',
    bullets: [
      'Developed a scheduling web application designed for university usage.',
      'Contributed to both frontend and backend functionality using modern web technologies.',
      'Worked collaboratively in a team-based environment using Git and GitHub.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Vue', 'Node.js', 'MySQL', 'AWS'],
    live: 'https://workerscheduling.eaglesoftwareteam.com/sev2026/t5/',
    accent: '#4da8ff',
  },
  {
    title: 'Civil Engineering Consulting Webapp',
    description:
      'A demo web application for a civil engineering consulting firm showcasing service offerings, a dynamic portfolio, and integrated client communication tools.',
    bullets: [
      'Built a demo web app to showcase service offerings and project portfolios.',
      'Designed an interactive frontend with dynamic content rendering and clean UI.',
      'Integrated EmailJS for client-side email and file-sharing requests.',
      'Implemented secure file uploads and retrieval using Supabase as the backend storage.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'EmailJS', 'Supabase'],
    live: 'https://main.d1olukwde3p7bh.amplifyapp.com/',
    accent: '#f0b429',
  },
  {
    title: 'Personal Portfolio Web Application',
    description:
      'A personal portfolio built with Next.js featuring a particle canvas hero, multi-page routing, sidebar navigation, and an esports highlight section.',
    bullets: [
      'Designed and developed a personal portfolio to showcase projects and professional background.',
      'Built a responsive, mobile-friendly UI with smooth navigation and dynamic content.',
      'Deployed the application with integrated contact functionality for professional outreach.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Next.js', 'Node.js'],
    accent: '#4ade80',
  },
]
