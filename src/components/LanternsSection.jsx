export default function LanternsSection() {
  return (
    <section className="relative z-10 max-w-5xl mx-auto px-5 py-10 text-center">
      <h2
        className="font-[Dancing_Script,cursive] mb-8"
        style={{
          fontSize: 'clamp(2rem,5vw,3.2rem)',
          background: 'linear-gradient(135deg,#ffd700,#ff6eb4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          filter: 'drop-shadow(0 0 10px rgba(255,215,0,.35))',
        }}
      >
        🏮 A Thousand Wishes Into The Sky 🏮
      </h2>

      <img
        src="/sky_lanterns.png"
        alt="Sky lanterns floating into the night sky"
        className="lantern-img animate-glow-pulse scroll-hidden"
        onError={e => {
          e.target.src = '/bday_bg_magic.png'
        }}
      />

      <p className="mt-5 text-white/70 italic" style={{ fontSize: '1.05rem' }}>
        Every lantern carries a wish — every single one, for you 💛
      </p>

      {/* Lantern poem */}
      <div className="letter-card scroll-hidden mt-8 text-center max-w-xl mx-auto">
        <p
          className="text-white/88 leading-loose italic"
          style={{ fontSize: 'clamp(.95rem,2.3vw,1.1rem)' }}
        >
          "If I could put every wish into a lantern
          <br />
          and send them all up into the sky for you —
          <br />
          the sky wouldn't be dark enough to hold them all.
          <br />
          <strong style={{ color: '#ffd700' }}>
            That's how many good things I want for you, Billa. 🏮✨"
          </strong>
        </p>
      </div>
    </section>
  )
}
