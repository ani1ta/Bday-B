import { useEffect, useRef } from 'react'

const COLORS = ['#ff6eb4','#ffd700','#c77dff','#ff3d7f','#7ee8fa','#80ff72','#ff9de2','#ffe87c']

function makePiece(burst = false) {
  const el = document.createElement('div')
  el.className = 'cp'
  el.style.left             = Math.random() * 100 + 'vw'
  el.style.width            = (Math.random() * (burst ? 11 : 8) + 5) + 'px'
  el.style.height           = (Math.random() * (burst ? 13 : 9) + 6) + 'px'
  el.style.background       = COLORS[Math.floor(Math.random() * COLORS.length)]
  el.style.animationDuration = (Math.random() * (burst ? 3.5 : 6) + (burst ? 1.5 : 5)) + 's'
  el.style.animationDelay   = (Math.random() * (burst ? 1.5 : 9)) + 's'
  el.style.borderRadius     = Math.random() > 0.5 ? '50%' : '3px'
  el.style.opacity          = '0.35'
  return el
}

export default function Confetti({ burst }) {
  const wrapRef = useRef(null)
  const burstDone = useRef(false)

  useEffect(() => {
    const wrap = wrapRef.current
    // base confetti
    for (let i = 0; i < 55; i++) wrap.appendChild(makePiece(false))
  }, [])

  useEffect(() => {
    if (burst && !burstDone.current) {
      burstDone.current = true
      const wrap = wrapRef.current
      for (let i = 0; i < 110; i++) wrap.appendChild(makePiece(true))
    }
  }, [burst])

  return (
    <div
      ref={wrapRef}
      className="fixed inset-0 z-[1] pointer-events-none overflow-hidden"
    />
  )
}
