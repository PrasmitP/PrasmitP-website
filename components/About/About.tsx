import styles from './About.module.css'

const stats = [
  { value: 'GM', label: 'Peak Rank' },
  { value: '100%', label: 'Tuition Covered' },
  { value: 'Mid', label: 'Main Role' },
  { value: 'Top 1%', label: 'NA Ladder' },
]

export default function About() {
  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className="container">
        <p className="section-label">About</p>
        <h2 className="section-title">A bit about me</h2>

        <div className={styles.grid}>
          <div className={styles.bio}>
            <p>
              I&apos;m a Computer Science student at{' '}
              <strong>Oklahoma Christian University</strong>, passionate about building
              software that solves real problems. I enjoy working across the full stack —
              from crafting clean user interfaces to designing backend systems.
            </p>
            <p>
              Outside of code, I draw heavily on lessons from high-performance competitive
              environments. The discipline, quick decision-making under pressure, and
              ability to perform at a high level that esports demands all carry directly
              into engineering work.
            </p>
            <p>
              I&apos;m actively looking for internship and project opportunities where I
              can contribute, learn fast, and work alongside talented teams.
            </p>
          </div>

          <div className={styles.esportsCard}>
            <div className={styles.cardGlow} aria-hidden />
            <div className={styles.cardHeader}>
              <span className={styles.badge}>Esports</span>
              <span className={styles.rank}>Grandmaster</span>
            </div>
            <h3 className={styles.cardTitle}>League of Legends</h3>
            <p className={styles.cardRole}>Starting Mid Laner · OC Eagles</p>
            <p className={styles.cardDesc}>
              Earned a <strong>full-ride scholarship</strong> (full tuition coverage) to
              Oklahoma Christian University to compete on the varsity esports team as the
              starting mid laner. Peaked <strong>Grandmaster</strong> on the North America
              ladder — ranking in the top fraction of all players worldwide.
            </p>
            <a
              href="https://lol.fandom.com/wiki/Sawashi"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cardLink}
            >
              View Leaguepedia profile →
            </a>
          </div>
        </div>

        <div className={styles.stats}>
          {stats.map((s) => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
