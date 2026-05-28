import { skillCategories } from '@/data/skills'
import styles from './SkillsPage.module.css'

function Dots({ level, accent }: { level: number; accent: string }) {
  return (
    <div className={styles.dots}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={styles.dot}
          style={i < level ? { background: accent, borderColor: accent } : {}}
        />
      ))}
    </div>
  )
}

const softSkills = [
  'Problem Solving',
  'Analytical Thinking',
  'Teamwork',
  'Communication',
  'Time Management',
]

export default function SkillsPage() {
  return (
    <div className="page">
      <div className="container">
        <p className="section-label">Skills</p>
        <h1 className="section-title">What I work with</h1>
        <p className="section-subtitle">
          Technical skills built through coursework, personal projects, and professional experience.
        </p>

        <div className={styles.grid}>
          {skillCategories.map((cat, i) => (
            <div key={cat.name} className={styles.card} data-reveal style={{ borderTopColor: cat.accent, transitionDelay: `${i * 80}ms` }}>
              <h2 className={styles.catName} style={{ color: cat.accent }}>{cat.name}</h2>
              <div className={styles.skillList}>
                {cat.skills.map((skill) => (
                  <div key={skill.name} className={styles.skillRow}>
                    <span className={styles.skillName}>{skill.name}</span>
                    <Dots level={skill.level} accent={cat.accent} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Soft skills */}
        <div className={styles.softSection} data-reveal>
          <h2 className={styles.softTitle}>Soft Skills</h2>
          <div className={styles.softPills}>
            {softSkills.map((s) => (
              <span key={s} className={styles.softPill}>{s}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
