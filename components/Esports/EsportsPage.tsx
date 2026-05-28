import styles from './EsportsPage.module.css'

const stats = [
  { value: 'Grandmaster', label: 'Peak Rank', sub: 'NA Ladder' },
  { value: 'Full Ride', label: 'Scholarship', sub: '100% Tuition' },
  { value: 'Mid Lane', label: 'Main Role', sub: 'OC Eagles' },
  { value: 'Top 1%', label: 'NA Ranking', sub: 'All Ranked Players' },
]

export default function EsportsPage() {
  return (
    <div className="page">
      <div className="container">
        <p className={`section-label ${styles.goldLabel}`}>Esports</p>
        <h1 className="section-title">League of Legends</h1>
        <p className="section-subtitle">
          Varsity esports athlete at Oklahoma Christian University — Grandmaster rank on the North America ladder.
        </p>

        {/* Stats */}
        <div className={styles.statsGrid}>
          {stats.map((s, i) => (
            <div key={s.label} className={styles.statCard} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
              <span className={styles.statSub}>{s.sub}</span>
            </div>
          ))}
        </div>

        {/* Story */}
        <div className={styles.story}>
          <div className={styles.storyBlock} data-reveal>
            <h2 className={styles.storyTitle}>The Scholarship</h2>
            <p>
              I earned a <strong>full-ride scholarship</strong> — covering full tuition — to compete
              for the Oklahoma Christian University varsity esports program. As the starting mid laner
              for the OC Eagles, I was responsible for leading team coordination in the mid lane and
              driving early-game advantages for my team.
            </p>
          </div>

          <div className={styles.storyBlock} data-reveal style={{ transitionDelay: '100ms' }}>
            <h2 className={styles.storyTitle}>Reaching Grandmaster</h2>
            <p>
              On the individual ladder, I peaked <strong>Grandmaster</strong> rank on the North
              American server — placing in the top fraction of all ranked players across millions of
              accounts. Getting there required thousands of hours of deliberate practice, deep study
              of the game&apos;s meta, and the ability to perform consistently under high-pressure conditions.
            </p>
          </div>

          <div className={styles.storyBlock} data-reveal style={{ transitionDelay: '200ms' }}>
            <h2 className={styles.storyTitle}>How It Shapes My Engineering</h2>
            <p>
              Competing at a high level in esports has directly shaped how I approach software
              engineering. The strategic thinking required to win in a complex, dynamic game
              translates naturally to breaking down technical problems. The composure needed to
              perform under pressure maps to debugging and delivery deadlines. And the constant
              drive to improve — reviewing replays, adapting to patches — mirrors how I approach
              learning new technologies and iterating on projects.
            </p>
          </div>
        </div>

        {/* Profile link */}
        <div className={styles.profileSection} data-reveal>
          <h2 className={styles.profileTitle}>Career Profile</h2>
          <a
            href="https://lol.fandom.com/wiki/Sawashi"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.profileCard}
          >
            <div className={styles.profileLeft}>
              <div className={styles.profileIcon}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
                </svg>
              </div>
              <div>
                <p className={styles.profileName}>Sawashi</p>
                <p className={styles.profileSite}>lol.fandom.com / Leaguepedia</p>
              </div>
            </div>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.profileArrow}>
              <path d="M7 17L17 7" /><path d="M7 7h10v10" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  )
}
