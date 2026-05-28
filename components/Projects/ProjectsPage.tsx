import { projects } from '@/data/projects'
import styles from './ProjectsPage.module.css'

export default function ProjectsPage() {
  return (
    <div className="page">
      <div className="container">
        <p className="section-label">Work</p>
        <h1 className="section-title">Projects</h1>
        <p className="section-subtitle">
          Full-stack applications built across web development coursework and personal projects.
        </p>

        <div className={styles.list}>
          {projects.map((project, i) => (
            <article key={project.title} className={styles.card} data-reveal style={{ transitionDelay: `${i * 120}ms` }}>
              <div className={styles.cardAccent} style={{ background: project.accent }} />
              <div className={styles.cardInner}>
                <div className={styles.cardHeader}>
                  <div className={styles.headerLeft}>
                    <span className={styles.num}>0{i + 1}</span>
                    <h2 className={styles.title}>{project.title}</h2>
                  </div>
                  <div className={styles.links}>
                    {project.github && project.github !== '#' && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className={styles.linkBtn} aria-label="GitHub">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                        </svg>
                        GitHub
                      </a>
                    )}
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer" className={`${styles.linkBtn} ${styles.linkBtnPrimary}`} style={{ borderColor: project.accent, color: project.accent }} aria-label="Live demo">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>

                <p className={styles.desc}>{project.description}</p>

                <ul className={styles.bullets}>
                  {project.bullets.map((b, j) => (
                    <li key={j} className={styles.bullet}>
                      <span className={styles.bulletDot} style={{ background: project.accent }} aria-hidden />
                      {b}
                    </li>
                  ))}
                </ul>

                <div className={styles.tags}>
                  {project.tech.map((t) => (
                    <span key={t} className={styles.tag} style={{ color: project.accent, borderColor: `${project.accent}30`, background: `${project.accent}0d` }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
