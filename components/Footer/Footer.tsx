import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.text}>© {new Date().getFullYear()} Prasmit Pokhrel</p>
        <p className={styles.sub}>Built with Next.js · Deployed on Vercel</p>
      </div>
    </footer>
  )
}
