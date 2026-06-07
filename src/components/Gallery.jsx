import { useState } from 'react'
import { createPortal } from 'react-dom'

const CARDS = [
  {
    src: '/ghost_flowers.png',
    alt: 'Cute ghost with flowers',
    caption: "That's you — sweet, soft & a lil spooky 👻🌸",
    wish: "May you always stay as soft and gentle as a flower, even when the world gets scary. You have the sweetest heart! 🌸👻",
    delay: '0.1s',
  },
  {
    src: '/cat_monkey_friends.png',
    alt: 'Cat and Monkey best friends',
    caption: 'Us 🐱🐵 — different species, one soul!',
    wish: "No matter where life takes us, or how different things get, we will always be this iconic duo. Besties forever! 🐱🐵💖",
    delay: '0.2s',
  },
  {
    src: '/bday_cake_pretty.png',
    alt: 'Birthday cake',
    caption: 'Your cake is as beautiful as you 🎂💕',
    wish: "May your year be as sweet, beautiful, and full of joy as this cake. You deserve every slice of happiness! 🎂✨",
    delay: '0.3s',
  },
  {
    src: '/mocha_birthday.png',
    alt: 'Birthday surprise',
    caption: 'Today is YOUR day, Queen! 🎀👑',
    wish: "This is your moment to shine! Step out, grab the crown, and own the day. You are the absolute queen! 👑🎀",
    delay: '0.4s',
  },
]

export default function Gallery() {
  const [selectedCard, setSelectedCard] = useState(null)

  return (
    <section className="relative z-10 max-w-5xl mx-auto px-5 py-16">
      <h2
        className="text-center font-[Dancing_Script,cursive] mb-10"
        style={{
          fontSize: 'clamp(2rem,5vw,3.2rem)',
          background: 'linear-gradient(135deg,#ffd700,#ff6eb4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          filter: 'drop-shadow(0 0 10px rgba(255,215,0,.35))',
        }}
      >
        ✨ Just Like You — Adorable &amp; Precious ✨
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {CARDS.map((card) => (
          <div
            key={card.src}
            className="glass-card scroll-hidden cursor-pointer transform hover:scale-[1.03] transition-transform"
            style={{ animationDelay: card.delay }}
            onClick={() => setSelectedCard(card)}
          >
            <img
              src={card.src}
              alt={card.alt}
              className="w-full block object-cover"
              style={{ maxHeight: '280px' }}
              onError={e => { e.target.parentElement.style.display = 'none' }}
            />
            <p className="px-3 py-3 text-sm text-white/70 text-center leading-snug pointer-events-none">
              {card.caption}
            </p>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedCard && createPortal(
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          style={{ animation: 'fadeUp 0.3s ease-out forwards' }}
          onClick={() => setSelectedCard(null)}
        >
          <div
            className="max-w-md w-full p-8 relative animate-pop-in rounded-3xl border-2 border-[#ffd700]/50 shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, #1e0a28, #3c0f32)',
              boxShadow: '0 0 50px rgba(255,110,180,0.4)'
            }}
            onClick={e => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-5 text-2xl text-white/60 hover:text-white transition-colors"
              onClick={() => setSelectedCard(null)}
            >
              ✕
            </button>
            <img
              src={selectedCard.src}
              alt={selectedCard.alt}
              className="w-32 h-32 object-cover rounded-full mx-auto mb-6 border-4 border-[#ff6eb4]/50 shadow-lg"
            />
            <h3
              className="text-center font-[Dancing_Script,cursive] mb-4 text-[#ffd700]"
              style={{ fontSize: '2rem' }}
            >
              Surprise Wish! 🎀
            </h3>
            <p className="text-center text-white/90 text-lg leading-relaxed">
              {selectedCard.wish}
            </p>
            <div className="text-center mt-6">
              <button
                onClick={() => setSelectedCard(null)}
                className="px-6 py-2 bg-[#ff6eb4]/20 hover:bg-[#ff6eb4]/40 rounded-full transition-colors border border-[#ff6eb4]/50 text-white font-semibold"
              >
                Close Surprise
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  )
}
