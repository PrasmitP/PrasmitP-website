'use client'
import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

export default function RevealObserver() {
  const pathname = usePathname()
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    observerRef.current?.disconnect()

    const timer = setTimeout(() => {
      observerRef.current = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('revealed')
              observerRef.current?.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.08 }
      )
      document.querySelectorAll('[data-reveal]').forEach((el) => {
        observerRef.current?.observe(el)
      })
    }, 80)

    return () => {
      clearTimeout(timer)
      observerRef.current?.disconnect()
    }
  }, [pathname])

  return null
}
