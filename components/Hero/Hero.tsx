import HeroCanvas from './HeroCanvas'
import TypedText from './TypedText'
import Globe from '@/components/Globe/Globe'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <HeroCanvas />
      <div className={styles.overlay} aria-hidden />
      <div className={styles.heroInner}>
        <div className={styles.textSide}>
          <p className={styles.greeting}>Hello, I&apos;m</p>
          <h1 className={styles.name}>Prasmit Pokhrel</h1>
          <p className={styles.roleRow}>
            <TypedText />
          </p>
          <p className={styles.sub}>
            Computer Science graduate with hands-on experience building full-stack
            web applications. Based in Aldie, VA — open to new opportunities.
          </p>
          <div className={styles.actions}>
            <a href="/projects" className={styles.btnPrimary}>View Projects</a>
            <a href="/about" className={styles.btnGhost}>About Me</a>
          </div>
          <a href="#highlights" className={styles.scrollHint} aria-label="Scroll down">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </a>
        </div>
        <div className={styles.globeSide}>
          <Globe />
        </div>
      </div>
    </section>
  )
}
