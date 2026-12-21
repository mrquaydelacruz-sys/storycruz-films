'use client'

import { useEffect, useRef } from 'react'
import p from '../paper.module.css'

/** Loose petals that fall down the page margins as the visitor scrolls. Decorative, never clickable. */
const PETALS = [
  { n: 1, side: 'left', x: 1.2, w: 46, base: 0.18, speed: 0.34, spin: 0.09 },
  { n: 4, side: 'right', x: 1.6, w: 54, base: 0.62, speed: 0.46, spin: -0.07 },
  { n: 3, side: 'left', x: 3.6, w: 34, base: 0.86, speed: 0.58, spin: 0.13 },
  { n: 5, side: 'right', x: 3.4, w: 38, base: 0.3, speed: 0.27, spin: 0.1 },
] as const

export default function Petals() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const els = [...root.children] as HTMLElement[]
    let raf = 0
    const draw = () => {
      raf = 0
      const y = window.scrollY
      const span = window.innerHeight + 160
      els.forEach((el, i) => {
        const c = PETALS[i]
        el.style.transform = `translate3d(0, ${((c.base * span + y * c.speed) % span) - 100}px, 0) rotate(${(y * c.spin + i * 70).toFixed(1)}deg)`
      })
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(draw)
    }
    draw()
    root.dataset.on = ''
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div ref={ref} className={p.petals} aria-hidden="true">
      {PETALS.map((c) => (
        <span key={c.n} style={{ [c.side]: `${c.x}vw`, width: c.w }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/art/petal-${c.n}.webp`} alt="" width={180} height={175} loading="lazy" decoding="async" />
        </span>
      ))}
    </div>
  )
}
