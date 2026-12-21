'use client'

import { useEffect, useRef } from 'react'
import s from '../site.module.css'
import p from '../paper.module.css'

/** Gentle fade/rise on scroll. Content is visible by default (no JS / reduced motion / already in view). */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  deal = false,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  /** Slide in like a sheet dealt onto the table instead of a plain fade. */
  deal?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return
    const armed = deal ? p.dealArmed : s.revealArmed
    const shown = deal ? p.dealIn : s.revealIn
    el.classList.add(armed)
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          if (delay) el.style.transitionDelay = `${delay}ms`
          el.classList.remove(armed)
          el.classList.add(shown)
          io.disconnect()
        }
      },
      // tall top margin: anything already scrolled past counts too, so a fast jump never leaves it hidden
      { rootMargin: '100000px 0px -8% 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [delay, deal])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
