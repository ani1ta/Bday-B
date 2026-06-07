import './index.css'
import { useEffect } from 'react'
import Starfield from './components/Starfield'
import Confetti from './components/Confetti'
import Floaters from './components/Floaters'
import Hero from './components/Hero'
import Gallery from './components/Gallery'
import Letters from './components/Letters'
import WishesSection from './components/WishesSection'
import GifParty from './components/GifParty'
import LanternsSection from './components/LanternsSection'
import CakeSection from './components/CakeSection'
import Footer from './components/Footer'
import { useReveal } from './hooks/useReveal'

export default function App() {
  const { revealed, reveal } = useReveal()

  /* scroll-fade observer */
  useEffect(() => {
    if (!revealed) return
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('scroll-visible')
      }),
      { threshold: 0.12 }
    )
    setTimeout(() => {
      document.querySelectorAll('.scroll-hidden').forEach(el => obs.observe(el))
    }, 100)
    return () => obs.disconnect()
  }, [revealed])

  return (
    <>
      <Starfield />
      <Confetti burst={revealed} />
      <Floaters />

      <main className="relative z-10">
        <Hero onReveal={reveal} revealed={revealed} />

        {revealed && (
          <div id="surprise-content">
            <Gallery />
            <Letters />
            <WishesSection />
            <GifParty />
            <LanternsSection />
            <CakeSection />
          </div>
        )}
      </main>

      <Footer />
    </>
  )
}
