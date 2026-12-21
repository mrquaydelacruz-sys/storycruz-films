'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import p from '../paper.module.css'
import { PlayIcon } from './ui'

/**
 * Silent film loop that fills its (relative) parent. The still shows first; the video is only
 * fetched once the page has loaded and the frame is on screen, and pauses when it leaves.
 * Reduced motion / data saver / blocked autoplay: the still stays, with a play button.
 */
export default function FilmLoop({ src, poster, alt, sizes }: { src: string; poster: string; alt: string; sizes: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const wants = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [started, setStarted] = useState(false)

  const play = () => {
    const v = ref.current
    if (!v) return
    v.muted = true
    if (!v.src) v.src = src
    v.play().catch(() => setPlaying(false))
  }

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    wants.current = !saver && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let io: IntersectionObserver | undefined
    const watch = () => {
      io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) v.pause()
        else if (wants.current) play()
      }, { threshold: 0.2 })
      io.observe(v)
    }
    if (document.readyState === 'complete') watch()
    else window.addEventListener('load', watch, { once: true })
    return () => {
      window.removeEventListener('load', watch)
      io?.disconnect()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src])

  return (
    <>
      <Image src={poster} alt={alt} fill sizes={sizes} />
      <video
        ref={ref}
        className={p.loop}
        style={{ opacity: started ? 1 : 0 }}
        muted
        loop
        playsInline
        disablePictureInPicture
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => { setStarted(true); setPlaying(true) }}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className={p.loopBtn}
        aria-label={playing ? 'Pause film' : 'Play film'}
        onClick={() => {
          wants.current = !playing
          if (playing) ref.current?.pause()
          else play()
        }}
      >
        <span>
          {playing ? <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /></svg> : <PlayIcon />}
        </span>
      </button>
    </>
  )
}
