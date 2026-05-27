import { skillCategories } from '@/data/skills'
import styles from './Skills.module.css'

function Dots({ level }: { level: number }) {
  return (
    <div className={styles.dots}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={`${styles.dot} ${i < level ? styles.dotFilled : ''}`} />
      ))}
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className={`section ${styles.skills}`}>
      <div className="container">
        <p className="section-label">Skills</p>
        <h2 className="section-title">What I work with</h2>
        <div className={styles.grid}>
          {skillCategories.map((cat) => (
            <div key={cat.name} className={styles.card} style={{ borderTopColor: cat.accent }}>
              <h3 className={styles.catName} style={{ color: cat.accent }}>{cat.name}</h3>
              <div className={styles.skillList}>
                {cat.skills.map((skill) => (
                  <div key={skill.name} className={styles.skillRow}>
                    <span className={styles.skillName}>{skill.name}</span>
                    <Dots level={skill.level} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
