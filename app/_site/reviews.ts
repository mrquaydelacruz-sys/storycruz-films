/**
 * Reviews left on our Google listing, newest first. Wording is the reviewer's own.
 * To add one: copy it in at the top and update GOOGLE.count (and rating, if it changes).
 * Reviews kept in Sanity (Homepage > Love Notes) are shown after these automatically.
 */
import type { Album, Film, HomeData } from './data'
import type { SiteRoutes } from './routes'

/** As shown on the listing on 25 December 2026. */
export const GOOGLE = {
  rating: '5.0',
  count: 12,
  url: 'https://www.google.com/maps?cid=17880997764472676936',
}

type Review = {
  name: string
  /** What we did for them. */
  kind: string
  /** A few of their words, set large. */
  headline?: string
  /** The part shown on the letter. Word for word from `full`, bar a capital at the start. */
  excerpt?: string
  /** The whole review; blank line = new paragraph. */
  full: string
  /** Slug of their gallery or film on this site, when we have one. */
  album?: string
  film?: string
}

const GOOGLE_REVIEWS: Review[] = [
  {
    name: 'Ann Haakonson',
    kind: 'Wedding',
    headline: 'No regrets, just book them!',
    excerpt:
      'I feel at ease shooting with them as they exude such good aura all through out shoots, they surely know how to bring out your smile in the most natural ways!',
    full: `NO REGRETS, JUST BOOK THEM! ❤️

I found them because my wedding photographer cancelled on me! 🥲
Turned out as a blessing in disguise that i had them instead.

From our pre-nup shoot to the wedding day
They really conferred a lot about my vision and they really took it to heart to deliver it,
Also they are detail oriented, organize from contracts to questionaires ect very professional, they really know what they're doing. I feel at ease shooting with them as they exude such good aura all through out shoots, they surely know how to bring out your smile in the most natural ways! Even my MIL raved on their great work ethics and fun personalities.

this husband and wife duo will surely capture your best moments, 100%.
Again thank you to Storycruz Films
Christine and Quay for capturing our wedding! God bless you and your business
-Mr and Mrs. Haakonson`,
  },
  {
    name: 'Victoria Ouellette',
    kind: 'Wedding',
    headline: 'Like reliving every moment',
    excerpt:
      "They didn't just capture the day; they captured the love, the laughter, the quiet in-between moments you didn't even realize mattered.",
    full: `Quay and Christine were our wedding photographers this past September and we are so grateful to have found them. If you want photographers who make you feel comfortable, seen, and beautifully captured, they are it. They didn't just capture the day; they captured the love, the laughter, the quiet in-between moments you didn't even realize mattered. Looking back at the photos is like reliving every moment and I seriously can't recommend them enough! Thank you both so much from the bottom of our hearts.`,
    album: 'victoria-and-ridge-or-calgary-alberta',
  },
  {
    name: 'Jessica Yonkman',
    kind: 'Family photos',
    headline: 'She’s absolutely amazing!',
    excerpt:
      'She’s so patient and wonderful with our kids, and she captures their personalities perfectly every time.',
    full: `We’ve had our family photos taken by Christine two years in a row, and she’s absolutely amazing! She’s so patient and wonderful with our kids, and she captures their personalities perfectly every time. We couldn’t be happier with our photos and look forward to working with her again!`,
  },
  {
    name: 'April Q',
    kind: 'Couple’s session',
    headline: 'Def one for the books!',
    excerpt:
      'The couple were very warm and amazing to work with and they knew how to make us look natural despite us always laughing & teasing throughout the shoot.',
    full: `Quay & Christine were a remarkable duo! Professional and Efficient yet Chill and Youthful! I told Christine I wanted a “Korean feels” pictorial so she sent me her portfolio of Korean inspos and right away I knew I picked the right team! She then suggested we also do a video to complete “the feels” but the hubbs and I were hesitant because we were definitely not the “artistahin” ones, told her we’d look weird and awkward in a video but Christine assured me it’s going to be fun and that they will guide us through the process.

So we decided to go for it and alas! the one hour session was indeed a blast; the couple were very warm and amazing to work with and they knew how to make us look natural despite us always laughing & teasing throughout the shoot. Def one for the books! Now we’ve found the perfect photographer/videographer for us! Will definitely hire them again for our future shoots! Thank you Qruz Studios! Kamsahamnida!!!`,
  },
  {
    name: 'Nathaly Ocampo',
    kind: 'Wedding film',
    headline: 'Awesome to work with',
    excerpt: 'They made a highlight reel of our wedding and it turned out great.',
    full: `Christine and Quay are awesome to work with. They made a highlight reel of our wedding and it turned out great. They were punctual arriving at the church and with the delivery of the video. Also, they are a super nice and professional couple. I highly recommend them!`,
  },
]

/** Galleries and films belonging to couples whose reviews live in Sanity. */
const CMS_WORK: Record<string, Pick<Review, 'album' | 'film'>> = {
  'Pat + Nico': { film: 'nico-pat-or-tied-the-knot-at-wayfarers-chapel-rancho-palos-verdes-california' },
  'Ella + Braden': { album: 'ella-and-braden-or-foothills-county-alberta' },
}

export type LetterData = {
  name: string
  meta: string
  headline?: string
  excerpt: string
  full: string[]
  /** True when the letter shows only part of the review. */
  more: boolean
  print?: { src: string; href: string; note: string; film?: boolean }
}

/** Whole sentences up to about `max` characters. */
function firstSentences(text: string, max: number): string {
  if (text.length <= max) return text
  const cut = text.slice(0, max)
  const end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '))
  return end > 60 ? cut.slice(0, end + 1) : cut.slice(0, cut.lastIndexOf(' ')) + '…'
}

const key = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 60)

/** Google reviews, then any Sanity ones we do not already have, each paired with that couple's own work. */
export function getLetters(cms: HomeData['testimonials'], albums: Album[], films: Film[], routes: SiteRoutes): LetterData[] {
  const known = new Set(GOOGLE_REVIEWS.map((r) => key(r.full)))
  const rest: Review[] = cms
    .filter((t) => t.quote && !known.has(key(t.quote)))
    .map((t) => ({ name: t.couple, kind: t.location ?? 'Wedding', full: t.quote, ...CMS_WORK[t.couple] }))

  return [...GOOGLE_REVIEWS, ...rest].map((r) => {
    const album = r.album ? albums.find((a) => a.slug === r.album) : undefined
    const film = r.film ? films.find((f) => f.slug === r.film) : undefined
    const excerpt = r.excerpt ?? firstSentences(r.full, 260)
    return {
      name: r.name,
      meta: r.kind,
      headline: r.headline,
      excerpt,
      full: r.full.split(/\n\s*\n/),
      more: excerpt.length < r.full.length,
      print: album?.coverUrl
        ? { src: album.coverUrl, href: routes.photo(album.slug), note: 'See their photographs' }
        : film?.thumbUrl
          ? { src: film.thumbUrl, href: routes.film(film.slug), note: 'Watch their film', film: true }
          : undefined,
    }
  })
}
