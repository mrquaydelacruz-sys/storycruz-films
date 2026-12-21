import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { SiteRoutes } from '../routes'
import s from '../site.module.css'
import p from '../paper.module.css'
import { PageHero, PaperEdge } from '../components/Stationery'
import { Arrow } from '../components/ui'
import { formatDate, getAlbum, getAlbums, getFilms, matchPairs } from '../data'

export default async function AlbumView({ slug, routes }: { slug: string; routes: SiteRoutes }) {
  const [album, albums, films] = await Promise.all([getAlbum(slug), getAlbums(), getFilms()])
  if (!album) notFound()
  const i = albums.findIndex((a) => a.slug === slug)
  const next = albums.length > 1 ? albums[(i + 1) % albums.length] : null
  const pair = matchPairs(albums, films).find((p) => p.album.slug === slug)

  return (
    <>
      <PageHero look="photos" small crumbs={[{ label: routes.homeLabel, href: routes.home }, { label: 'Photography', href: routes.photos }, { label: album.couple }]} title={album.couple}>
        <p className={s.lede}>{[album.place, formatDate(album.date)].filter(Boolean).join(' · ')}</p>
        {pair && (
          <p style={{ margin: '1.2rem 0 0' }}>
            <Link href={routes.film(pair.film.slug)} className={s.arrowLink}>Watch the film from this wedding <Arrow /></Link>
          </p>
        )}
      </PageHero>
      <div className={p.torn}><PaperEdge tone="ivory" />
      <section className={`${s.wrap} ${s.section}`} style={{ paddingTop: '2.5rem' }}>
        <div className={s.masonry}>
          {album.images.map((im, n) => (
            <figure key={im.url} className={p.mounted}>
              <Image src={im.url} alt={`${album.couple} — photograph ${n + 1}`} width={im.width} height={im.height} sizes="(max-width: 48rem) 100vw, 33vw" priority={n < 2} />
            </figure>
          ))}
        </div>
        <div className={s.pager}>
          <Link href={routes.photos} className={s.arrowLink} style={{ flexDirection: 'row-reverse' }}>All photography</Link>
          {next && <Link href={routes.photo(next.slug)} className={s.arrowLink}>Next: {next.couple} <Arrow /></Link>}
        </div>
      </section>
      </div>
    </>
  )
}
