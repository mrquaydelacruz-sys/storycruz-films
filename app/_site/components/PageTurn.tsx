'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import p from '../paper.module.css'

/**
 * Three sheets of paper sweep off the screen when the visitor moves to another page.
 * Skipped on the first load (the page's own entrance plays instead) and under reduced motion.
 */
export default function PageTurn() {
  const pathname = usePathname()
  const [seen, setSeen] = useState({ path: pathname, turns: 0 })
  if (seen.path !== pathname) setSeen({ path: pathname, turns: seen.turns + 1 })
  if (seen.turns === 0) return null
  return (
    <div key={seen.turns} className={p.turn} aria-hidden="true">
      <i /><i /><i />
    </div>
  )
}
