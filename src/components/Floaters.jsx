import { useEffect, useRef } from 'react'

const EMOJIS = ['💛','❤️','💕','🌸','✨','💖','🎀','🌟','🎊','🎉','🍰','🥳']

export default function Floaters() {
  const wrapRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    for (let i = 0; i < 22; i++) {
      const el = document.createElement('div')
      el.className = 'floater'
      el.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)]
      el.style.left             = Math.random() * 100 + 'vw'
      el.style.fontSize         = (Math.random() * 1.4 + 0.9) + 'rem'
      el.style.animationDuration = (Math.random() * 9 + 7) + 's'
      el.style.animationDelay   = (Math.random() * 14) + 's'
      wrap.appendChild(el)
    }
  }, [])

  return (
    <div
      ref={wrapRef}
      className="fixed inset-0 z-[1] pointer-events-none overflow-hidden"
    />
  )
}
