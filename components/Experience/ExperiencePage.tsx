import { experiences } from '@/data/experience'
import styles from './ExperiencePage.module.css'

export default function ExperiencePage() {
  return (
    <div className="page">
      <div className="container">
        <p className="section-label">Experience</p>
        <h1 className="section-title">Work History</h1>
        <p className="section-subtitle">
          Professional experience in IT and technology support.
        </p>

        <div className={styles.timeline}>
          {experiences.map((exp, i) => (
            <div key={exp.role} className={styles.entry} data-reveal style={{ transitionDelay: `${i * 120}ms` }}>
              <div className={styles.entryLeft}>
                <div className={styles.dot} />
                <div className={styles.line} />
              </div>
              <div className={styles.entryRight}>
                <div className={styles.card}>
                  <div className={styles.cardHeader}>
                    <div>
                      <h2 className={styles.role}>{exp.role}</h2>
                      <p className={styles.company}>{exp.company}</p>
                    </div>
                    <div className={styles.meta}>
                      <span className={styles.period}>{exp.period}</span>
                      <span className={styles.location}>{exp.location}</span>
                    </div>
                  </div>
                  <ul className={styles.bullets}>
                    {exp.bullets.map((b, i) => (
                      <li key={i} className={styles.bullet}>
                        <span className={styles.bulletDot} aria-hidden />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Education inline */}
        <div className={styles.eduSection} data-reveal>
          <h2 className={styles.eduHeading}>Education</h2>
          <div className={styles.entry}>
            <div className={styles.entryLeft}>
              <div className={styles.dot} />
            </div>
            <div className={styles.entryRight}>
              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <div>
                    <h2 className={styles.role}>Bachelor of Science in Computer Science</h2>
                    <p className={styles.company}>Oklahoma Christian University</p>
                  </div>
                  <div className={styles.meta}>
                    <span className={styles.period}>May 2026</span>
                    <span className={styles.location}>Edmond, OK</span>
                  </div>
                </div>
                <div className={styles.chips}>
                  {['Frontend Dev', 'Backend Dev', 'Data Structures', 'Algorithms', 'Software Dev'].map((c) => (
                    <span key={c} className={styles.chip}>{c}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
