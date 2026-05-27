export interface Skill {
  name: string
  level: number
}

export interface SkillCategory {
  name: string
  accent: string
  skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    name: 'Languages',
    accent: '#4da8ff',
    skills: [
      { name: 'JavaScript', level: 4 },
      { name: 'HTML5 / CSS3', level: 5 },
      { name: 'Java', level: 3 },
      { name: 'C++', level: 3 },
      { name: 'SQL', level: 3 },
    ],
  },
  {
    name: 'Frameworks & Libraries',
    accent: '#f0b429',
    skills: [
      { name: 'React', level: 4 },
      { name: 'Next.js', level: 4 },
      { name: 'Vue', level: 3 },
      { name: 'Node.js', level: 3 },
      { name: 'MySQL', level: 3 },
    ],
  },
  {
    name: 'Tools & Platforms',
    accent: '#4ade80',
    skills: [
      { name: 'Git / GitHub', level: 4 },
      { name: 'VS Code', level: 5 },
      { name: 'XAMPP', level: 3 },
      { name: 'Eclipse', level: 3 },
      { name: 'AWS (Amplify)', level: 2 },
    ],
  },
  {
    name: 'Concepts',
    accent: '#c084fc',
    skills: [
      { name: 'Full-Stack Development', level: 4 },
      { name: 'OOP', level: 4 },
      { name: 'Data Structures', level: 3 },
      { name: 'Algorithms', level: 3 },
      { name: 'Agile Methodologies', level: 3 },
    ],
  },
]
