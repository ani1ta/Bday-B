export default function CakeSection() {
  return (
    <section className="relative z-10 max-w-3xl mx-auto px-5 py-10 text-center">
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
        🕯️ Make a Wish! 🕯️
      </h2>

      <img
        src="/birthday_cake_gif.gif"
        alt="Birthday cake with glowing candles"
        className="animate-float rounded-2xl mx-auto block mb-5"
        style={{
          maxWidth: '270px',
          boxShadow: '0 0 35px rgba(255,110,180,.5), 0 0 70px rgba(199,125,255,.3)',
        }}
        onError={e => { e.target.src = '/bday_cake_pretty.png' }}
      />

      <p className="text-white/85 mb-2" style={{ fontSize: '1.1rem' }}>
        Close your eyes… blow the candles…
      </p>
      <p style={{ fontSize: '1.2rem' }}>
        and{' '}
        <strong style={{ color: '#ffd700', fontSize: '1.3rem' }}>wish BIG!</strong>
        {' '}🎂✨
      </p>

      <div
        className="wish-box scroll-hidden mt-8 p-6"
        style={{ maxWidth: '560px', margin: '2rem auto 0' }}
      >
        <p
          className="text-white/88 leading-loose"
          style={{ fontSize: 'clamp(.95rem,2vw,1.08rem)' }}
        >
          Whatever you just wished for —{' '}
          <strong style={{ color: '#ffd700' }}>I hope it comes true</strong>.
          <br />
          And if it doesn't come today, I hope it comes at exactly the right moment.
          <br />
          <strong style={{ color: '#ff6eb4' }}>
            Because you, Billa, are someone the universe looks out for. 💛
          </strong>
        </p>
      </div>
    </section>
  )
}
