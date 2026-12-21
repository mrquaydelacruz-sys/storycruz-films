import Link from 'next/link'
import type { SiteRoutes } from '../routes'
import s from '../site.module.css'
import p from '../paper.module.css'
import { EnvelopeInvite, PageHero, PaperEdge } from '../components/Stationery'
import { Photo } from '../components/ui'
import Reveal from '../components/Reveal'
import { getStory } from '../data'


export default async function StoryView({ routes }: { routes: SiteRoutes }) {
  const d = await getStory()
  return (
    <>
      <PageHero look="story" small crumbs={[{ label: routes.homeLabel, href: routes.home }, { label: 'Our Story' }]} title={d.aboutTitle ?? 'Our Story'}>
      </PageHero>

      <section className={`${s.section} ${p.torn}`} style={{ paddingTop: '2.5rem' }}>
        <PaperEdge tone="ivory" />
        <div className={`${s.wrap} ${s.split}`} style={{ alignItems: 'start' }}>
          <Reveal deal><div className={`${s.frame} ${p.mounted}`} style={{ rotate: '-1.4deg' }}><Photo src={d.aboutImageUrl} alt="Quay and Christine" sizes="(max-width: 52rem) 100vw, 40vw" priority /></div></Reveal>
          <div className={s.prose}>{d.aboutParagraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}</div>
        </div>
      </section>

      {d.christineParagraphs.length > 0 && (
        <section className={`${s.section} ${s.band} ${p.torn}`} style={{ paddingBottom: '10rem' }}>
          <PaperEdge tone="wash" />
          <div className={`${s.wrap} ${s.split}`} style={{ alignItems: 'start' }}>
            <div>
              <p className={s.eyebrow}>Our shared approach</p>
              <h2 className={s.h2} style={{ marginBottom: '1.6rem' }}>{d.christineTitle ?? 'Hello, Christine here…'}</h2>
              <div className={s.prose}>{d.christineParagraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}</div>
            </div>
            <Reveal deal><div className={`${s.frame} ${p.mounted}`} style={{ rotate: '1.4deg' }}><Photo src={d.christineImageUrl} alt="Christine" sizes="(max-width: 52rem) 100vw, 40vw" /></div></Reveal>
          </div>
        </section>
      )}

      <EnvelopeInvite id="scp-cta" title={<>Photo, film, <em>or both.</em></>}>
        <div className={p.letterBtns}>
          <Link href={routes.inquire} className={`${s.btn} ${s.btnSolid}`}>Inquire{routes.demoSuffix}</Link>
          <Link href={routes.experience} className={`${s.btn} ${s.btnGhost}`}>The experience</Link>
        </div>
      </EnvelopeInvite>
    </>
  )
}
