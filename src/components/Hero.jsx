export default function Hero({ onReveal, revealed }) {
  return (
    <section
      className="hero-bg relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-5 py-12"
    >
      {/* Title */}
      <h1
        className="gradient-text animate-pop-in font-[Pacifico,cursive] leading-tight mb-2"
        style={{ fontSize: 'clamp(2.6rem,7vw,5.5rem)' }}
      >
        ✨ Happy Birthday ✨
      </h1>

      {/* Name */}
      <h1
        className="gold-text font-[Pacifico,cursive] leading-tight"
        style={{ fontSize: 'clamp(4rem,11vw,8rem)' }}
      >
        Billa! 🎂
      </h1>

      {/* Subtitle */}
      <p
        className="animate-fade-up mt-4 text-white/70 tracking-wide"
        style={{ fontSize: 'clamp(1rem,2.5vw,1.35rem)', animationDelay: '0.6s' }}
      >
        A little something from your biggest fan… 💛
      </p>

      {/* Main GIF */}
      <div
        className="animate-fade-up animate-float mt-8 rounded-2xl overflow-hidden mx-auto"
        style={{
          maxWidth: 'min(300px, 78vw)',
          boxShadow: '0 0 40px rgba(255,110,180,.5), 0 0 90px rgba(199,125,255,.3)',
          animationDelay: '0.9s',
        }}
      >
        <img
          src="/Happy Birthday GIF by Chubbiverse.gif"
          alt="Happy Birthday"
          className="w-full block"
          onError={e => { e.target.style.display = 'none' }}
        />
      </div>

      {/* Reveal Button */}
      {!revealed && (
        <button
          id="reveal-btn"
          onClick={onReveal}
          className="reveal-btn animate-heartbeat mt-9 px-10 py-4 text-xl rounded-full"
        >
          🎁 Open Your Surprise! 🎁
        </button>
      )}

      {revealed && (
        <p className="mt-6 text-2xl animate-bounce-soft">
          🎊 Surprise! Scroll down Billa! 🎊
        </p>
      )}

      {/* Scroll arrow */}
      {!revealed && (
        <div className="animate-bounce-soft mt-6 text-[var(--color-gold)] text-3xl cursor-pointer">↓</div>
      )}
    </section>
  )
}
