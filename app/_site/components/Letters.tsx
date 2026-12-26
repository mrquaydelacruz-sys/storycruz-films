'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import l from '../letters.module.css'
import type { LetterData } from '../reviews'

const EVERY = 7000
const BLOOMS = ['cosmos', 'rose', 'eucalyptus', 'ranunculus', 'dahlia']

/**
 * A pile of letters. The top one slides away to show the next, on its own while the pile is on
 * screen, until the visitor picks one, swipes or pauses. Reduced motion: never moves by itself.
 */
export default function Letters({ letters, children }: { letters: LetterData[]; children: React.ReactNode }) {
  const [at, setAt] = useState(0)
  const [left, setLeft] = useState<number | null>(null)
  const [auto, setAuto] = useState(false)
  const [held, setHeld] = useState(false)
  const [seen, setSeen] = useState(false)
  const [reading, setReading] = useState(false)
  const pile = useRef<HTMLDivElement>(null)
  const sheet = useRef<HTMLDialogElement>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const count = letters.length
  const running = auto && seen && !held && !reading && count > 1

  const show = (n: number) => {
    const next = (n + count) % count
    if (next === at) return
    setLeft(at)
    setAt(next)
  }
  const pick = (n: number) => {
    setAuto(false)
    show(n)
  }

  const read = () => {
    setReading(true)
    sheet.current?.showModal()
    // the browser focuses the Close button, which would open a long letter part-way down
    if (sheet.current) sheet.current.scrollTop = 0
  }

  useEffect(() => {
    const el = pile.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    // eslint-disable-next-line react-hooks/set-state-in-effect -- only knowable in the browser
    setAuto(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!running) return
    const t = setTimeout(() => {
      setLeft(at)
      setAt((at + 1) % count)
    }, EVERY)
    return () => clearTimeout(t)
  }, [running, at, count])

  const open = letters[at]

  return (
    <div className={l.layout}>
      <div className={l.intro}>{children}</div>

      <div
        ref={pile}
        className={l.pile}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
        onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } }}
        onTouchEnd={(e) => {
          const from = touch.current
          touch.current = null
          if (!from) return
          const dx = e.changedTouches[0].clientX - from.x
          const dy = e.changedTouches[0].clientY - from.y
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) pick(at + (dx < 0 ? 1 : -1))
        }}
      >
        <span aria-hidden="true" className={`${l.under} ${l.underSage}`} />
        <span aria-hidden="true" className={`${l.under} ${l.underBlush}`} />
        {letters.map((t, n) => (
          <div
            key={t.name + n}
            className={`${l.slide} ${n === at ? l.on : ''} ${n === left && n !== at ? l.off : ''}`}
            inert={n !== at}
          >
            <figure className={l.letter}>
              {t.headline && <p className={l.headline}>{t.headline}</p>}
              <blockquote className={t.headline ? undefined : l.large}>“{t.excerpt}”</blockquote>
              <figcaption>
                <strong>{t.name}</strong>
                <span>{t.meta}</span>
              </figcaption>
              {t.more && (
                <button type="button" className={l.read} onClick={read}>
                  Read the whole letter
                </button>
              )}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/art/sm/seal.webp" alt="" width={420} height={415} loading="lazy" className={l.seal} />
            </figure>
            {t.print ? (
              <Link href={t.print.href} className={`${l.print} ${t.print.film ? l.still : ''}`} aria-label={`${t.print.note}: ${t.name}`}>
                <span className={l.photo}>
                  <Image src={t.print.src} alt="" fill sizes="(max-width: 62rem) 40vw, 18rem" />
                </span>
                <span className={l.note}>{t.print.note}</span>
              </Link>
            ) : (
              <span className={l.bloom} aria-hidden="true"><picture>
                <source media="(max-width: 47.99rem)" srcSet={`/art/sm/${BLOOMS[n % BLOOMS.length]}.webp`} />
                <img src={`/art/${BLOOMS[n % BLOOMS.length]}.webp`} alt="" loading="lazy" draggable={false} />
              </picture></span>
            )}
          </div>
        ))}
      </div>

      <div className={l.controls}>
        <ul className={l.names} aria-label="Choose a letter">
          {letters.map((t, n) => (
            <li key={t.name + n}>
              <button type="button" aria-current={n === at ? 'true' : undefined} onClick={() => pick(n)}>
                {t.name}
                {n === at && running && <i key={at} aria-hidden="true" style={{ animationDuration: `${EVERY}ms` }} />}
              </button>
            </li>
          ))}
        </ul>
        <div className={l.steps}>
          <button type="button" aria-label="Previous letter" onClick={() => pick(at - 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <span className={l.tally} aria-hidden="true">{at + 1} / {count}</span>
          <button type="button" aria-label="Next letter" onClick={() => pick(at + 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
          <button type="button" aria-label={auto ? 'Pause letters' : 'Play letters'} onClick={() => setAuto(!auto)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={auto ? 'M9 6v12M15 6v12' : 'M8 5l11 7-11 7z'} /></svg>
          </button>
        </div>
      </div>

      <dialog
        ref={sheet}
        className={l.dialog}
        aria-label={`Review from ${open.name}`}
        data-lenis-prevent
        onClose={() => setReading(false)}
        onClick={(e) => e.target === e.currentTarget && sheet.current?.close()}
      >
        <div className={l.whole}>
          {open.full.map((para, n) => <p key={n}>{para}</p>)}
          <p className={l.signed}><strong>{open.name}</strong><span>{open.meta}</span></p>
          <button type="button" className={l.read} onClick={() => sheet.current?.close()}>Close</button>
        </div>
      </dialog>
    </div>
  )
}
