'use client'

import { useEffect, useState } from 'react'
import styles from './Hero.module.css'

const ROLES = [
  'Full-Stack Developer',
  'CS Graduate',
  'Software Engineer',
  'Problem Solver',
]

export default function TypedText() {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [phase, setPhase] = useState<'typing' | 'deleting'>('typing')

  useEffect(() => {
    const current = ROLES[index]
    if (phase === 'typing') {
      if (text.length < current.length) {
        const t = setTimeout(() => setText(current.slice(0, text.length + 1)), 75)
        return () => clearTimeout(t)
      }
      const t = setTimeout(() => setPhase('deleting'), 2400)
      return () => clearTimeout(t)
    }
    if (text.length > 0) {
      const t = setTimeout(() => setText(text.slice(0, -1)), 38)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => {
      setIndex((i) => (i + 1) % ROLES.length)
      setPhase('typing')
    }, 300)
    return () => clearTimeout(t)
  }, [text, phase, index])

  return (
    <span className={styles.typed}>
      {text}
      <span className={styles.cursor} aria-hidden>|</span>
    </span>
  )
}
