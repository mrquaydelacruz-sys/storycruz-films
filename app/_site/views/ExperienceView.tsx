import Link from 'next/link'
import type { SiteRoutes } from '../routes'
import s from '../site.module.css'
import p from '../paper.module.css'
import { EnvelopeInvite, PageHero, PaperEdge } from '../components/Stationery'
import Reveal from '../components/Reveal'
import { getStory } from '../data'


export default async function ExperienceView({ routes }: { routes: SiteRoutes }) {
  const d = await getStory()
  const OFFERS = [
    { t: 'Photography', d: 'Candid, documentary-style coverage with a warm, moody aesthetic.', href: routes.photos },
    { t: 'Films', d: 'Wedding highlight films and trailers.', href: routes.films },
    { t: 'Photography + Film', d: 'Both of us on your day — one cohesive story in stills and motion.', href: routes.inquire },
    { t: 'Elopements & micro-weddings', d: 'Smaller days, offered as photo, film, or both.', href: routes.inquire },
  ]
  return (
    <>
      <PageHero look="experience" crumbs={[{ label: routes.homeLabel, href: routes.home }, { label: 'Experience' }]} title={<>The <em>experience.</em></>}>
        {d.inquireParagraphs[0] && <p className={s.lede} style={{ fontSize: 'clamp(1.15rem,1.7vw,1.4rem)' }}>{d.inquireParagraphs[0]}</p>}
      </PageHero>

      <div className={p.torn}><PaperEdge tone="ivory" />
      <section className={`${s.wrap} ${s.section}`} style={{ paddingTop: '2.5rem' }}>
        <Reveal deal>
          <p className={s.eyebrow}>How it works</p>
          <ol className={p.steps}>
            <li><span className={p.stepNo}>First</span><h3 className={s.h3}>Connect</h3><p>Reach out and we’ll get to know each other.</p></li>
            <li><span className={p.stepNo}>Then</span><h3 className={s.h3}>Share your day</h3><p>We learn about your day and what matters to you.</p></li>
            <li><span className={p.stepNo}>Next</span><h3 className={s.h3}>Investment guide</h3><p>We send our guide with the services we offer and pricing.</p></li>
          </ol>
        </Reveal>
      </section>
      </div>

      <section className={`${s.section} ${s.band} ${p.torn}`} style={{ paddingBottom: '10rem' }}>
        <PaperEdge tone="wash" />
        <div className={s.wrap}>
          <p className={s.eyebrow}>What we offer</p>
          <div className={s.offers}>
            {OFFERS.map((o) => (
              <Reveal key={o.t}>
                <div className={s.offer}>
                  <h3 className={s.h3}>{o.t}</h3>
                  <p>{o.d}</p>
                  <p><Link href={o.href} className={s.arrowLink}>{o.href === routes.inquire ? `Inquire${routes.demoSuffix}` : 'See the work'}</Link></p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className={`${s.muted} ${s.small}`} style={{ marginTop: '1.5rem' }}>Pricing is shared in our investment guide after we connect.</p>
        </div>
      </section>

      <EnvelopeInvite id="scp-cta" title={d.inquireTitle ?? 'Your next chapter begins'}>
        <div className={p.letterBtns}>
          <Link href={routes.inquire} className={`${s.btn} ${s.btnSolid}`}>Start an inquiry{routes.demoSuffix}</Link>
        </div>
      </EnvelopeInvite>
    </>
  )
}
