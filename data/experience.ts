export interface ExperienceItem {
  company: string
  role: string
  location: string
  period: string
  bullets: string[]
}

export const experiences: ExperienceItem[] = [
  {
    company: 'Oklahoma Christian University – IT Services',
    role: 'IT Support Technician',
    location: 'Edmond, OK',
    period: 'Aug. 2023 – Dec. 2023',
    bullets: [
      'Provided IT support services for faculty and students to improve user experience and resolve technical issues.',
      'Troubleshot campus technology issues to help maintain operational efficiency.',
      'Rebooted computers and installed required frameworks on Windows and Linux systems to ensure proper functionality.',
      'Collaborated with students, faculty, and staff to diagnose and resolve technical problems efficiently.',
    ],
  },
]
