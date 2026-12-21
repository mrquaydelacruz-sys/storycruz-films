import Link from 'next/link'
import type { SiteRoutes } from '../routes'
import s from '../site.module.css'
import p from '../paper.module.css'
import Reveal from '../components/Reveal'
import { Arrow, Photo, PlayIcon } from '../components/ui'
import FilmLoop from '../components/FilmLoop'
import Scene from '../components/Scene'
import { EnvelopeInvite, PaperEdge, PreloadSheet, Prop, move } from '../components/Stationery'
import { getAlbums, getFilms, getHome, getStory, matchPairs, formatDate } from '../data'

/** Silent montage of several weddings, playing in the opening print. */
const LOOP = { src: '/film/montage.mp4', poster: '/film/montage.webp' }

export default async function HomeView({ routes }: { routes: SiteRoutes }) {
  const [home, albums, films, story] = await Promise.all([getHome(), getAlbums(), getFilms(), getStory()])
  const pairs = matchPairs(albums, films)
  const album = albums[0]
  const film = films[0]
  const quotes = home.testimonials.filter((t) => t.quote).slice(0, 3)

  return (
    <>
      {/* OPENING — an invitation suite laid out on the table; the layers slide apart on scroll */}
      <Scene mode="hero" className={`${p.table} ${p.groundOlive} ${p.hero}`} aria-labelledby="scp-h1">
        <PreloadSheet phone="paper-ivory-tall" />
        <div className={p.heroStage}>
          <Prop art="paper-sage" className={p.bgSage} eager r={-7} sx={-90} sy={-30} sr={-7} d={5} i={0} />
          <Prop art="paper-blush" className={p.bgBlush} eager r={6} sx={90} sy={50} sr={7} d={6} i={1} />
          <Prop art="eucalyptus" className={p.fEuc} eager r={-12} sx={-60} sy={-150} sr={-12} d={16} i={5} />
          <Prop art="cosmos" className={p.fCos} eager r={-16} sx={70} sy={-120} sr={12} d={15} i={6} />

          {album && (
            <Link href={routes.photos} className={`${p.print} ${p.printL}`} style={move({ r: -6, sx: -110, sy: 40, sr: -9, d: 10, i: 2 })}>
              <span className={p.printCard}>
                <span className={`${s.frame} ${s.kenburns}`} style={{ display: 'block' }}>
                  <Photo src={album.coverUrl ?? home.heroUrl} alt={`Wedding photograph — ${album.couple}`} sizes="(max-width: 62rem) 45vw, 22vw" priority />
                </span>
                <span className={p.printNote}>{album.couple}, in photographs</span>
              </span>
            </Link>
          )}
          <div className={`${p.print} ${p.printR}`} style={move({ r: 2.5, sx: 90, sy: 60, sr: 5, d: 12, i: 3 })}>
            <div className={`${p.printCard} ${p.printWide}`}>
              <div className={s.frame}>
                <FilmLoop src={LOOP.src} poster={LOOP.poster} alt="A bride and groom dancing in a field, from our wedding films" sizes="(max-width: 62rem) 92vw, 38vw" />
              </div>
              <Link href={routes.films} className={`${p.printNote} ${p.printLink}`}>Our couples, on film</Link>
            </div>
          </div>

          <div className={`${p.sheet} ${p.heroSheet}`} style={move({ r: -0.6, sy: -70, sr: 1.5, d: 3, i: 2 })}>
            <p className={s.eyebrow}>{story.location}</p>
            <h1 id="scp-h1" className={s.h1}>
              Wedding photography &amp; films that <em>feel like you.</em>
            </h1>
            <p className={s.lede}>Honest moments. Meaningful stories.</p>
            <div className={p.heroBtns}>
              <Link href={routes.photos} className={`${s.btn} ${s.btnSolid}`}>Explore Photography</Link>
              <Link href={routes.films} className={`${s.btn} ${s.btnGhost}`}>Watch Our Films</Link>
            </div>
          </div>

          <Prop art="rose" className={p.fRose} eager r={-10} sx={-40} sy={-210} sr={24} d={24} i={7} />
          <Prop art="ranunculus" className={p.fRan} eager r={10} sx={50} sy={-190} sr={-26} d={22} i={8} />
          <Prop art="rings" className={p.fRings} eager r={-8} sx={-20} sy={-260} sr={10} d={30} i={9} />
        </div>
      </Scene>

      {/* TWO DOORS — equal weight, each mounted on its own sheet */}
      <Scene className={`${s.section} ${p.torn}`} aria-labelledby="scp-two">
        <PaperEdge tone="ivory" />
        <div className={s.wrap}>
          <Reveal>
            <p className={s.eyebrow}>Two ways we tell your story</p>
            <h2 id="scp-two" className={s.h2} style={{ maxWidth: '40rem' }}>
              One team. <em>Stills and motion,</em> side by side.
            </h2>
          </Reveal>
          <div className={p.doors} style={{ marginTop: 'clamp(4.5rem,6vw,5rem)', marginBottom: '4rem' }}>
            <Prop art="bow" className={p.dBow} r={-4} sy={-50} sr={9} d={8} />
            <Reveal deal>
              <Link href={routes.photos} className={`${p.door} ${p.doorSage}`}>
                <div className={`${s.frame} ${s.zoom} ${p.doorPhoto}`}>
                  <Photo src={albums[1]?.coverUrl ?? album?.coverUrl ?? null} alt="A recent wedding photograph" sizes="(max-width: 48rem) 100vw, 45vw" />
                </div>
                <h3 className={s.h3}>Photography</h3>
                <p>Candid, documentary-style wedding photographs with a warm, moody feel.</p>
                <span className={s.arrowLink}>Explore Photography <Arrow /></span>
              </Link>
            </Reveal>
            <Reveal deal delay={140}>
              <Link href={routes.films} className={`${p.door} ${p.doorBlush}`}>
                <div className={`${s.frame} ${s.zoom} ${p.doorPhoto}`}>
                  <Photo src={films[2]?.thumbUrl ?? film?.thumbUrl ?? null} alt="A recent wedding film still" sizes="(max-width: 48rem) 100vw, 45vw" />
                  <span className={s.playBadge} aria-hidden="true"><PlayIcon /></span>
                </div>
                <h3 className={s.h3}>Films</h3>
                <p>Wedding highlight films and trailers that let you feel the day again.</p>
                <span className={s.arrowLink}>Watch Our Films <Arrow /></span>
              </Link>
            </Reveal>
            <Prop art="eucalyptus" className={p.dEuc} r={24} sy={110} sr={-12} d={12} />
            <Prop art="rose" className={p.dRose} r={8} sy={-90} sr={26} d={18} />
          </div>
        </div>
      </Scene>

      {/* SAME-WEDDING PAIRS — rendered only when genuine matches exist */}
      {pairs.length > 0 && (
        <section className={`${s.section} ${s.band}`} aria-labelledby="scp-pairs">
          <div className={s.wrap}>
            <p className={s.eyebrow}>Same wedding, both ways</p>
            <h2 id="scp-pairs" className={s.h2}>Photographs and film from <em>one day.</em></h2>
            <div className={s.pairGrid} style={{ marginTop: '2.5rem' }}>
              {pairs.slice(0, 2).map(({ album: a, film: f }) => (
                <div key={a.slug}>
                  <div className={s.pair}>
                    <Link href={routes.photo(a.slug)} className={`${s.frame} ${s.zoom}`}>
                      <span className={s.tag}>Photos</span>
                      <Photo src={a.coverUrl} alt={`Photographs: ${a.couple}`} sizes="25vw" />
                    </Link>
                    <Link href={routes.film(f.slug)} className={`${s.frame} ${s.zoom}`}>
                      <span className={s.tag}>Film</span>
                      <Photo src={f.thumbUrl} alt={`Film: ${f.couple}`} sizes="25vw" />
                      <span className={s.playBadge} aria-hidden="true"><PlayIcon /></span>
                    </Link>
                  </div>
                  <p className={s.caption}>{a.couple}{formatDate(a.date) ? ` · ${formatDate(a.date)}` : ''}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* OUR APPROACH — existing approved copy, with a fine-art collage */}
      <Scene className={`${s.section} ${s.band} ${p.torn}`} aria-labelledby="scp-approach">
        <PaperEdge tone="wash" />
        <Prop art="ribbon" className={p.sRib} r={-6} sy={70} sr={9} d={8} />
        <div className={`${s.wrap} ${s.split} ${s.above}`}>
          <Reveal deal>
            <div className={s.collage}>
              <div className={`${s.frame} ${s.collageMain} ${p.mounted}`}>
                <Photo src={story.christineImageUrl ?? story.aboutImageUrl} alt="Christine of Story Cruz Films" sizes="(max-width: 52rem) 80vw, 32vw" />
              </div>
              {story.christineImageUrl && story.aboutImageUrl && (
                <div className={`${s.frame} ${s.collageInset}`}>
                  <Photo src={story.aboutImageUrl} alt="About Story Cruz Films" sizes="(max-width: 52rem) 40vw, 16vw" />
                </div>
              )}
              <Prop art="cosmos" className={p.sCos} r={-20} sy={-70} sr={14} d={16} />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className={s.eyebrow}>Quay &amp; Christine</p>
            <h2 id="scp-approach" className={s.h2}>Photo and film, <em>together.</em></h2>
            <p className={s.pull}>
              We’re all about those candid moments, a documentary vibe, and a warm, moody aesthetic.
            </p>
            <div className={s.prose}>
              <p>
                We believe freezing memories in a snapshot is just as vital as capturing the magic on video. Book both of
                us and Christine is your main photographer; Quay is right alongside — and the same goes for film.
              </p>
            </div>
            <Link href={routes.story} className={s.arrowLink}>Read our story <Arrow /></Link>
          </Reveal>
        </div>
      </Scene>

      {/* REAL REVIEWS from the existing site content */}
      {quotes.length > 0 && (
        <section className={`${s.section} ${p.torn}`} style={{ paddingBottom: '11rem' }} aria-labelledby="scp-kind">
          <PaperEdge tone="ivory" />
          <div className={s.wrap}>
            <p className={s.eyebrow}>Kind words from couples</p>
            <h2 id="scp-kind" className={s.h2} style={{ marginBottom: '2.5rem' }}>In their <em>own words.</em></h2>
            <div className={p.letters}>
              {quotes.map((q, n) => (
                <Reveal key={q.couple + q.quote.slice(0, 12)} deal delay={n * 130}>
                  <figure className={`${p.sheetTall} ${p.letterCard}`}>
                    <blockquote>“{q.quote.length > 260 ? q.quote.slice(0, 257).trimEnd() + '…' : q.quote}”</blockquote>
                    <figcaption>{q.couple}{q.location ? ` · ${q.location}` : ''}</figcaption>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/art/seal.webp" alt="" width={420} height={415} loading="lazy" className={p.waxSeal} />
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <EnvelopeInvite id="scp-cta" title={<>Let’s talk about <em>your day.</em></>}>
        <p>We’d love to hear your story.</p>
        <div className={p.letterBtns}>
          <Link href={routes.inquire} className={`${s.btn} ${s.btnSolid}`}>Start an inquiry{routes.demoSuffix}</Link>
          <Link href={routes.experience} className={`${s.btn} ${s.btnGhost}`}>The experience</Link>
        </div>
      </EnvelopeInvite>
    </>
  )
}
