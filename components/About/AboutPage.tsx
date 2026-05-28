import Link from 'next/link'
import styles from './AboutPage.module.css'

const coursework = [
  'Frontend Development',
  'Backend Development',
  'Data Structures',
  'Algorithms',
  'Software Development',
]

const languages = [
  { lang: 'English', level: 'Professional' },
  { lang: 'Nepali', level: 'Professional' },
  { lang: 'Japanese', level: 'Limited' },
]

export default function AboutPage() {
  return (
    <div className="page">
      <div className="container">
        <p className="section-label">About</p>
        <h1 className="section-title">Who I am</h1>
        <p className="section-subtitle">
          CS graduate, full-stack developer, and lifelong problem-solver.
        </p>

        {/* Bio */}
        <div className={styles.bio} data-reveal>
          <p>
            I&apos;m <strong>Prasmit Pokhrel</strong>, a Computer Science graduate from{' '}
            <strong>Oklahoma Christian University</strong> (May 2026), based in Aldie, VA.
            I&apos;m passionate about building practical, scalable software — from scheduling
            platforms to client-facing web applications.
          </p>
          <p>
            I&apos;ve worked across the full stack using React, Vue, Node.js, and MySQL,
            collaborating in team environments with agile workflows and version control through
            Git and GitHub. I also have hands-on professional experience from my time as an
            IT Support Technician, where I troubleshot systems and supported faculty and students
            in a real-world technical environment.
          </p>
          <p>
            I&apos;m currently seeking software engineering internships and entry-level positions
            where I can contribute immediately, grow alongside a talented team, and help build
            things that matter.
          </p>
        </div>

        {/* Education */}
        <div className={styles.sectionBlock} data-reveal style={{ transitionDelay: '80ms' }}>
          <h2 className={styles.blockTitle}>Education</h2>
          <div className={styles.eduCard}>
            <div className={styles.eduLeft}>
              <div className={styles.eduIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>
            </div>
            <div className={styles.eduRight}>
              <h3 className={styles.eduDegree}>Bachelor of Science in Computer Science</h3>
              <p className={styles.eduSchool}>Oklahoma Christian University</p>
              <p className={styles.eduMeta}>Edmond, OK &nbsp;·&nbsp; Graduated May 2026</p>
            </div>
          </div>
        </div>

        {/* Coursework */}
        <div className={styles.sectionBlock} data-reveal style={{ transitionDelay: '160ms' }}>
          <h2 className={styles.blockTitle}>Relevant Coursework</h2>
          <div className={styles.chips}>
            {coursework.map((c) => (
              <span key={c} className={styles.chip}>{c}</span>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div className={styles.sectionBlock} data-reveal style={{ transitionDelay: '240ms' }}>
          <h2 className={styles.blockTitle}>Languages</h2>
          <div className={styles.langs}>
            {languages.map((l) => (
              <div key={l.lang} className={styles.langCard}>
                <span className={styles.langName}>{l.lang}</span>
                <span className={styles.langLevel}>{l.level}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Esports callout */}
        <Link href="/esports" className={styles.esportsCallout} data-reveal style={{ transitionDelay: '320ms' }}>
          <div className={styles.calloutContent}>
            <div className={styles.calloutBadge}>Esports</div>
            <div className={styles.calloutText}>
              <h3 className={styles.calloutTitle}>Beyond the code</h3>
              <p className={styles.calloutDesc}>
                I&apos;m also a competitive League of Legends player — Grandmaster rank on the
                NA ladder and a full-ride esports scholar at Oklahoma Christian University.
                The discipline and performance-under-pressure mindset from esports directly
                shapes how I approach engineering.
              </p>
              <span className={styles.calloutLink}>View my esports profile →</span>
            </div>
          </div>
        </Link>
      </div>
    </div>
  )
}
