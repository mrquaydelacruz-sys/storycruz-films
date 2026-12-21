import type { SiteRoutes } from '../routes'
import s from '../site.module.css'
import p from '../paper.module.css'
import { PageHero, PaperEdge } from '../components/Stationery'
import { FilmCard, WorkTabs } from '../components/ui'
import Reveal from '../components/Reveal'
import { getFilms } from '../data'


export default async function FilmsView({ routes }: { routes: SiteRoutes }) {
  const films = await getFilms()
  return (
    <>
      <PageHero look="films" crumbs={[{ label: routes.homeLabel, href: routes.home }, { label: 'Films' }]} title={'Films'}>
        <p className={s.lede}>Wedding highlight films and trailers.</p>
        <WorkTabs current="films" routes={routes} />
      </PageHero>
      <div className={p.torn}><PaperEdge tone="ivory" />
      <section className={`${s.wrap} ${s.section}`} style={{ paddingTop: '2.5rem' }}>
        {films.length === 0 ? (
          <p className={s.muted}>Films could not be loaded right now.</p>
        ) : (
          <div className={`${s.cards} ${p.prints}`}>
            {films.map((f, i) => (
              <Reveal key={f.slug} deal delay={(i % 3) * 110}><FilmCard film={f} routes={routes} /></Reveal>
            ))}
          </div>
        )}
      </section>
      </div>
    </>
  )
}
