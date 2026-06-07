const WISHES = [
  {
    emoji: '🌙',
    title: 'Dream Without Limits',
    text: 'May every dream you ever whispered to the ceiling at 3 AM finally start knocking on your door in broad daylight. You deserve every single one of them — and then some.',
  },
  {
    emoji: '😂',
    title: 'Laugh Until It Hurts',
    text: "May laughter follow you into every room, down every hallway, and into the most random moments — the kind that makes milk come out of your nose and you don't even care.",
  },
  {
    emoji: '💛',
    title: 'Unbothered & Glowing',
    text: "May this year bring you the kind of peace that makes drama bounce off you like rain on a raincoat. Unbothered. Moisturized. Thriving. That's your vibe this year.",
  },
  {
    emoji: '🌸',
    title: 'Bloom In Every Season',
    text: 'May you bloom exactly where you are — not just in the sunshine, but especially in the storms. Because your kind of magic doesn\'t need perfect conditions to shine.',
  },
  {
    emoji: '🎯',
    title: 'Everything Falls Into Place',
    text: 'May every plan that didn\'t work out reveal itself to have been protecting you all along. May this year be the one where it all clicks — beautifully, perfectly, exactly on time.',
  },
  {
    emoji: '❤️',
    title: 'Loved Beyond Measure',
    text: "May you always feel how loved you are — not just today, not just on birthdays, but on ordinary Tuesdays, in the middle of a bad day, when you least expect it but need it most.",
  },
  {
    emoji: '✨',
    title: 'Your Year of Magic',
    text: "This year, may something so incredibly good happen to you that you pinch yourself to check it's real. You've been patient. You've been kind. Now it's your turn, Billa. 💛",
  },
  {
    emoji: '🏆',
    title: 'Win Every Room You Walk Into',
    text: "May your confidence walk in five seconds before you do. May people feel your energy before they even see your face. Queen behavior only — starting today.",
  },
  {
    emoji: '🥂',
    title: 'Celebrate Everything',
    text: "May you find a reason to celebrate even the smallest wins. Got out of bed? Celebrate. Survived a Monday? Celebrate. You deserve all the hype, all the time.",
  },
  {
    emoji: '🌻',
    title: 'Stay Sunshine',
    text: "No matter how much the world tries to dim it, may you never lose your bright, chaotic, beautiful sunshine energy. It's what makes you, you.",
  },
  {
    emoji: '💫',
    title: 'Zero Regrets',
    text: "May you take chances, make memories, and live so fully that when you look back, the only thing you say is, 'Wow, what a ride.'",
  },
  {
    emoji: '👑',
    title: 'Main Character Energy',
    text: "May you walk through this year knowing exactly who you are and what you're worth. Main character energy all 365 days. Accept nothing less.",
  },
]

function WishCard({ emoji, title, text, delay }) {
  return (
    <div
      className="glass-card scroll-hidden p-6 flex flex-col gap-3 text-left"
      style={{ animationDelay: delay }}
    >
      <div className="text-4xl">{emoji}</div>
      <h3
        className="font-extrabold tracking-wide"
        style={{
          fontFamily: "'Nunito', sans-serif",
          fontSize: '1.15rem',
          background: 'linear-gradient(135deg,#ffd700,#ff6eb4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        {title}
      </h3>
      <p className="text-white/75 text-sm leading-relaxed">{text}</p>
    </div>
  )
}

export default function WishesSection() {
  return (
    <section className="relative z-10 max-w-5xl mx-auto px-5 py-10">
      {/* Big wish box */}
      <div className="wish-box p-8 text-center mb-12 scroll-hidden">
        <h2
          className="font-[Dancing_Script,cursive] text-[#ffd700] mb-4"
          style={{ fontSize: 'clamp(1.9rem,4vw,2.9rem)' }}
        >
          🌟 All My Wishes For You 🌟
        </h2>
        <div className="text-2xl tracking-widest opacity-70 mb-5">
          🌸 🎂 ✨ 🎀 💛
        </div>
        <p
          className="text-white/85 leading-loose mx-auto"
          style={{ fontSize: 'clamp(.95rem,2vw,1.1rem)', maxWidth: '640px' }}
        >
          You know what's wild? Every single good thing in the universe — I want it for you.
          <br />
          The big stuff, the tiny stuff, the stuff you haven't even thought to wish for yet.
          <br />
          <strong style={{ color: '#ffd700' }}>
            All of it. Every last bit. Just for you, Billa. 💛
          </strong>
        </p>
      </div>

      {/* Wish cards grid */}
      <h2
        className="text-center font-[Dancing_Script,cursive] mb-8"
        style={{
          fontSize: 'clamp(1.8rem,4vw,2.8rem)',
          background: 'linear-gradient(135deg,#ffd700,#ff6eb4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          filter: 'drop-shadow(0 0 10px rgba(255,215,0,.35))',
        }}
      >
        ✨ 12 Wishes, All For You ✨
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {WISHES.map((w, i) => (
          <WishCard
            key={w.title}
            {...w}
            delay={`${i * 0.08}s`}
          />
        ))}
      </div>

      {/* Personal closing note */}
      <div className="letter-card scroll-hidden mt-10 text-center">
        <p
          className="text-white/90 leading-loose italic"
          style={{ fontSize: 'clamp(1rem,2.3vw,1.15rem)' }}
        >
          "Billa, wishing you is easy — because you deserve everything good this world has to offer.
          <br />
          The real miracle is that someone as chaotic and loveable as you even exists.
          <br />
          <strong style={{ color: '#ffd700' }}>
            Tera hona hi duniya ka ek alag hi gift hai. Happy birthday, meri jaan. 💛"
          </strong>
        </p>
        <p
          className="mt-5 font-[Dancing_Script,cursive] text-[#ff6eb4]"
          style={{ fontSize: '1.6rem' }}
        >
          — Annie, always 🌻
        </p>
      </div>
    </section>
  )
}
