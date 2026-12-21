import type { SiteRoutes } from '../routes'
import s from '../site.module.css'
import p from '../paper.module.css'
import { PageHero, PaperEdge } from '../components/Stationery'
import { getStory } from '../data'

/**
 * Shared inquiry page frame. The form itself is injected:
 *  - public site: the existing, unmodified `components/ContactForm` (inside a dark panel)
 *  - /preview: the local-only `InquiryDemo`
 */
export default async function InquireView({ routes, form }: { routes: SiteRoutes; form: React.ReactNode }) {
  const d = await getStory()
  const live = routes.mode === 'live'
  return (
    <>
      <PageHero look="inquire" small crumbs={[{ label: routes.homeLabel, href: routes.home }, { label: 'Inquire' }]} title={d.inquireTitle ?? 'Your next chapter begins'}>
        <div className={s.prose} style={{ marginTop: '1.2rem' }}>
          {d.inquireParagraphs.map((x) => <p key={x.slice(0, 24)}>{x}</p>)}
        </div>
      </PageHero>
      <section className={`${s.section} ${p.torn}`} style={{ paddingTop: '2.5rem' }}>
        <PaperEdge tone="ivory" />
        <div className={s.wrap}>{live ? <div className={s.darkPanel}>{form}</div> : form}</div>
      </section>
    </>
  )
}
