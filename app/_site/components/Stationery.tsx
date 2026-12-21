import type { CSSProperties } from 'react'
import p from '../paper.module.css'
import s from '../site.module.css'
import Scene from './Scene'
import { Crumbs } from './ui'

/**
 * Photographic cut-outs in /public/art (shadows are baked in, so nothing is filtered while moving).
 * Each has a phone-size twin of the same name in /public/art/sm.
 */
const ART = {
  rose: [640, 630],
  eucalyptus: [860, 759],
  ranunculus: [600, 593],
  cosmos: [640, 709],
  dahlia: [640, 641],
  rings: [760, 452],
  seal: [420, 415],
  ribbon: [1000, 680],
  bow: [760, 562],
  'paper-ivory': [1682, 1161],
  'paper-sage': [1242, 855],
  'paper-blush': [1242, 850],
  'paper-sage-tall': [800, 1162],
  'paper-blush-tall': [800, 1169],
  envelope: [860, 800],
} as const
export type ArtName = keyof typeof ART

/** Same breakpoint as the phone rules in paper.module.css. */
const PHONE = '(max-width: 47.99rem)'

/** The title sheet is the largest thing on screen but lives in CSS, so the browser would find it last. Ask for it first. */
export function PreloadSheet({ phone }: { phone: 'paper-ivory' | 'paper-ivory-tall' }) {
  return (
    <>
      <link rel="preload" as="image" href={`/art/sm/${phone}.webp`} media={PHONE} fetchPriority="high" />
      <link rel="preload" as="image" href="/art/paper-ivory.webp" media="(min-width: 48rem)" fetchPriority="high" />
    </>
  )
}

export type Move = {
  /** resting rotation (deg) */
  r?: number
  /** scroll travel in px, vertical / horizontal */
  sy?: number
  sx?: number
  /** scroll rotation (deg) */
  sr?: number
  /** pointer depth (px) */
  d?: number
  /** entrance order */
  i?: number
}

export const move = ({ r = 0, sy = 0, sx = 0, sr = 0, d = 0, i = 0 }: Move): CSSProperties =>
  ({ '--r': r, '--sy': sy, '--sx': sx, '--sr': sr, '--d': d, '--i': i }) as CSSProperties

/** One decorative object on the table. Position and size come from `className`. */
export function Prop({ art, className = '', eager = false, ...m }: { art: ArtName; className?: string; eager?: boolean } & Move) {
  const [w, h] = ART[art]
  return (
    <span aria-hidden="true" className={`${p.prop} ${className}`} style={move(m)}>
      <picture>
        <source media={PHONE} srcSet={`/art/sm/${art}.webp`} />
        {/* Low priority: decoration must never hold up the title sheet, photos or script. */}
        <img src={`/art/${art}.webp`} alt="" width={w} height={h} loading={eager ? 'eager' : 'lazy'} fetchPriority="low" decoding="async" draggable={false} />
      </picture>
    </span>
  )
}

/** Full-width torn deckle edge; sits on top of the section above the one it belongs to. */
export function PaperEdge({ tone }: { tone: 'ivory' | 'wash' | 'olive' | 'paper' }) {
  return <span aria-hidden="true" className={p.edge} style={{ '--edge': `url(/art/edge-${tone}.webp)`, '--edge-sm': `url(/art/sm/edge-${tone}.webp)` } as CSSProperties} />
}

export type HeroLook = 'photos' | 'films' | 'story' | 'experience' | 'inquire'

const STILL_LIFE: Record<HeroLook, { ground: string; items: ({ art: ArtName; at: string } & Move)[] }> = {
  photos: {
    ground: p.groundSage,
    items: [
      { art: 'paper-blush', at: p.hA, r: 9, sy: 40, sr: 5, d: 6, i: 0 },
      { art: 'eucalyptus', at: p.hB, r: 4, sy: -50, sr: -7, d: 13, i: 2 },
      { art: 'rose', at: p.hC, r: -8, sy: -110, sr: 12, d: 20, i: 3 },
      { art: 'rings', at: p.hD, r: 6, sy: -150, sr: -5, d: 26, i: 4 },
    ],
  },
  films: {
    ground: p.groundWine,
    items: [
      { art: 'paper-sage', at: p.hA, r: -7, sy: 40, sr: -5, d: 6, i: 0 },
      { art: 'ribbon', at: p.hB, r: 6, sy: -40, sr: 6, d: 12, i: 2 },
      { art: 'dahlia', at: p.hC, r: 0, sy: -110, sr: -14, d: 20, i: 3 },
      { art: 'ranunculus', at: p.hD, r: 20, sy: -160, sr: 16, d: 26, i: 4 },
    ],
  },
  story: {
    ground: p.groundClay,
    items: [
      { art: 'paper-ivory', at: p.hA, r: 8, sy: 40, sr: 5, d: 6, i: 0 },
      { art: 'cosmos', at: p.hC, r: 14, sy: -70, sr: -8, d: 16, i: 2 },
      { art: 'rings', at: p.hD, r: -8, sy: -140, sr: 6, d: 26, i: 3 },
    ],
  },
  experience: {
    ground: p.groundOlive,
    items: [
      { art: 'paper-blush', at: p.hA, r: -8, sy: 40, sr: -5, d: 6, i: 0 },
      { art: 'bow', at: p.hB, r: 5, sy: -40, sr: 6, d: 12, i: 2 },
      { art: 'ranunculus', at: p.hC, r: 0, sy: -110, sr: 14, d: 20, i: 3 },
      { art: 'seal', at: p.hE, r: -10, sy: -160, sr: -12, d: 26, i: 4 },
    ],
  },
  inquire: {
    ground: p.groundOlive,
    items: [
      { art: 'eucalyptus', at: p.hB, r: -14, sy: 30, sr: -6, d: 8, i: 0 },
      { art: 'envelope', at: p.hF, r: 7, sy: -30, sr: 5, d: 13, i: 1 },
      { art: 'rose', at: p.hG, r: 0, sy: -120, sr: 12, d: 22, i: 3 },
    ],
  },
}

/** Title sheet laid on a coloured table with a small wedding still life, used at the top of every inner page. */
export function PageHero({
  look,
  crumbs,
  title,
  children,
  small = false,
}: {
  look: HeroLook
  crumbs: { label: string; href?: string }[]
  title: React.ReactNode
  children?: React.ReactNode
  small?: boolean
}) {
  const { ground, items } = STILL_LIFE[look]
  return (
    <Scene mode="hero" className={`${p.table} ${p.pageHero} ${ground}`}>
      <PreloadSheet phone="paper-ivory" />
      <div className={p.stage}>
        <div className={p.still}>
          {items.map(({ at, ...it }) => <Prop key={it.art} {...it} className={at} eager />)}
        </div>
        <div className={`${p.sheet} ${p.titleSheet}`} style={move({ r: -1.1, sy: -36, d: 3, i: 1 })}>
          <Crumbs items={crumbs} />
          <h1 className={s.h1} style={{ fontSize: small ? 'clamp(2.1rem,4.4vw,3.6rem)' : 'clamp(2.6rem,5.4vw,4.6rem)' }}>{title}</h1>
          {children}
        </div>
      </div>
    </Scene>
  )
}

/** Closing invitation: the letter rises out of the envelope as the section scrolls into view. */
export function EnvelopeInvite({ id, title, children }: { id: string; title: React.ReactNode; children: React.ReactNode }) {
  return (
    <Scene className={`${p.table} ${p.groundOlive} ${p.invite}`} aria-labelledby={id}>
      <PaperEdge tone="olive" />
      <Prop art="eucalyptus" className={p.iLeft} r={-6} sy={90} sr={10} d={12} />
      <Prop art="ranunculus" className={p.iLeft2} r={10} sy={-60} sr={-18} d={20} />
      <Prop art="cosmos" className={p.iRight} r={18} sy={70} sr={-10} d={14} />
      <Prop art="rings" className={p.iRings} r={-6} sy={-50} sr={8} d={24} />
      <div className={p.envelope}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/art/envelope.webp" srcSet="/art/sm/envelope.webp 720w, /art/envelope.webp 860w" sizes="(max-width: 47.99rem) 240px, 860px" alt="" width={860} height={800} loading="lazy" className={p.envBack} />
        <div className={`${p.sheetTall} ${p.letter}`}>
          <h2 id={id} className={s.h2}>{title}</h2>
          {children}
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/art/envelope.webp" srcSet="/art/sm/envelope.webp 720w, /art/envelope.webp 860w" sizes="(max-width: 47.99rem) 240px, 860px" alt="" width={860} height={800} loading="lazy" className={p.envFront} />
      </div>
    </Scene>
  )
}
