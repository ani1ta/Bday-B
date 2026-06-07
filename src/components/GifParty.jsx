const GIFS = [
  { src: '/Happy Birthday GIF by Sappy Seals.gif',              alt: 'Happy Birthday' },
  { src: '/Happy Birthday Dance GIF by Pudgy Penguins.gif',     alt: 'Birthday Dance' },
  { src: '/Heart Love GIF by sendwishonline.com.gif',           alt: 'Love' },
  { src: '/Happy Birthday GIF by Zhotcita.gif',                 alt: 'Birthday Zhotcita' },
  { src: '/Celebrate Happy Birthday GIF by Pudgy Penguins.gif', alt: 'Celebrate' },
  { src: '/Happy Birthday Party GIF.gif',                       alt: 'Birthday Party' },
]

export default function GifParty() {
  return (
    <section className="relative z-10 max-w-5xl mx-auto px-5 py-10">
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
        🎉 Birthday Vibes Just For You 🎉
      </h2>

      <div className="flex flex-wrap gap-4 justify-center">
        {GIFS.map((g, i) => (
          <div
            key={g.src}
            className="gif-item scroll-hidden flex-1"
            style={{
              minWidth: '160px',
              maxWidth: '210px',
              animationDelay: `${i * 0.1}s`,
            }}
          >
            <img
              src={g.src}
              alt={g.alt}
              className="w-full block"
              onError={e => {
                // fallback: hide if gif not found
                e.target.parentElement.style.display = 'none'
              }}
            />
          </div>
        ))}
      </div>
    </section>
  )
}
