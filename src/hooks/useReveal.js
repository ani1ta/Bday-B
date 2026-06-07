import { useState } from 'react'

export function useReveal() {
  const [revealed, setRevealed] = useState(false)
  const reveal = () => {
    setRevealed(true)
    setTimeout(() => {
      document.getElementById('surprise-content')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 100)
  }
  return { revealed, reveal }
}
