'use client'

import { useEffect, useRef } from 'react'

/**
 * Drives the layered-paper motion. Publishes CSS variables on its root element; the pieces inside
 * turn them into movement (see paper.module.css). One rAF loop per scene, and only while on screen.
 *   --p  scroll position: hero 0 → 1 as it leaves; elsewhere 1 (below) → 0 (centred) → -1 (above)
 *   --q  entrance progress 0 → 1 (1 by the time the scene is comfortably in view)
 *   --mx / --my  pointer position, -1 → 1 (mouse only)
 * Defaults are the finished, resting composition, so no-JS and reduced-motion visitors see everything.
 */
export default function Scene({
  children,
  className = '',
  mode = 'section',
  as: Tag = 'section',
  ...rest
}: {
  children: React.ReactNode
  className?: string
  mode?: 'hero' | 'section'
  as?: 'section' | 'div'
  'aria-labelledby'?: string
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const fine = window.matchMedia('(pointer: fine)').matches
    const cur = { p: 0, q: 1, mx: 0, my: 0 }
    const goal = { ...cur }
    let raf = 0
    let live = false
    let first = true

    const measure = () => {
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      goal.p = mode === 'hero'
        ? Math.min(1, Math.max(0, -r.top / r.height))
        : Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)))
      goal.q = Math.min(1, Math.max(0, (vh - r.top) / (Math.min(r.height, vh) * 0.72)))
    }
    const tick = () => {
      raf = 0
      let moving = false
      for (const k of ['p', 'q', 'mx', 'my'] as const) {
        const d = goal[k] - cur[k]
        if (first || Math.abs(d) < 0.0008) cur[k] = goal[k]
        else {
          cur[k] += d * (k === 'mx' || k === 'my' ? 0.06 : 0.14)
          moving = true
        }
        el.style.setProperty(`--${k}`, cur[k].toFixed(4))
      }
      first = false
      if (moving && live) raf = requestAnimationFrame(tick)
    }
    const kick = () => {
      if (live && !raf) raf = requestAnimationFrame(tick)
    }
    const onScroll = () => {
      if (!live) return
      measure()
      kick()
    }
    const onPointer = (e: PointerEvent) => {
      if (!live) return
      goal.mx = (e.clientX / window.innerWidth) * 2 - 1
      goal.my = (e.clientY / window.innerHeight) * 2 - 1
      kick()
    }
    const io = new IntersectionObserver(([entry]) => {
      live = entry.isIntersecting
      if (live) onScroll()
    }, { rootMargin: '15% 0px' })

    io.observe(el)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    if (fine) window.addEventListener('pointermove', onPointer, { passive: true })
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('pointermove', onPointer)
    }
  }, [mode])

  return (
    <Tag ref={ref as React.RefObject<HTMLDivElement>} className={className} {...rest}>
      {children}
    </Tag>
  )
}
