import type { SiteRoutes } from '../routes'
import s from '../site.module.css'
import p from '../paper.module.css'
import { PageHero, PaperEdge } from '../components/Stationery'
import { AlbumCard, WorkTabs } from '../components/ui'
import Reveal from '../components/Reveal'
import { getAlbums } from '../data'


export default async function PhotographyView({ routes }: { routes: SiteRoutes }) {
  const albums = await getAlbums()
  return (
    <>
      <PageHero look="photos" crumbs={[{ label: routes.homeLabel, href: routes.home }, { label: 'Our Work' }, { label: 'Photography' }]} title={'Photography'}>
        <p className={s.lede}>Candid, documentary, warm and moody.</p>
        <WorkTabs current="photography" routes={routes} />
      </PageHero>
      <div className={p.torn}><PaperEdge tone="ivory" />
      <section className={`${s.wrap} ${s.section}`} style={{ paddingTop: '2.5rem' }}>
        {albums.length === 0 ? (
          <p className={s.muted}>Albums could not be loaded right now.</p>
        ) : (
          <div className={`${s.cards} ${p.prints}`}>
            {albums.map((a, i) => (
              <Reveal key={a.slug} deal delay={(i % 3) * 110}><AlbumCard album={a} routes={routes} /></Reveal>
            ))}
          </div>
        )}
      </section>
      </div>
    </>
  )
}
