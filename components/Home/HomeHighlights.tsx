import Link from 'next/link'
import styles from './HomeHighlights.module.css'

const highlights = [
  {
    label: 'Education',
    title: 'B.S. Computer Science',
    sub: 'Oklahoma Christian University · May 2026',
    href: '/about',
    accent: '#4da8ff',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
  {
    label: 'Experience',
    title: 'IT Support Technician',
    sub: 'OC IT Services · Aug – Dec 2023',
    href: '/experience',
    accent: '#f0b429',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
      </svg>
    ),
  },
  {
    label: 'Projects Built',
    title: '3 Web Applications',
    sub: 'React · Vue · Next.js · Node.js',
    href: '/projects',
    accent: '#4ade80',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
]

export default function HomeHighlights() {
  return (
    <section id="highlights" className={styles.section}>
      <div className={styles.grid}>
        {highlights.map((h, i) => (
          <Link key={h.label} href={h.href} className={styles.card} data-reveal style={{ transitionDelay: `${i * 100}ms` }}>
            <div className={styles.iconWrap} style={{ color: h.accent, background: `${h.accent}12`, borderColor: `${h.accent}25` }}>
              {h.icon}
            </div>
            <div className={styles.text}>
              <p className={styles.cardLabel}>{h.label}</p>
              <p className={styles.cardTitle}>{h.title}</p>
              <p className={styles.cardSub}>{h.sub}</p>
            </div>
            <svg className={styles.arrow} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7" /><path d="M7 7h10v10" />
            </svg>
          </Link>
        ))}
      </div>
    </section>
  )
}
