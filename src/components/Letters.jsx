function SectionTitle({ children }) {
  return (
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
      {children}
    </h2>
  )
}

function LetterCard({ imgSrc, lines, signature }) {
  return (
    <div className="letter-card scroll-hidden mb-8">
      {imgSrc && (
        <img
          src={imgSrc}
          alt="Birthday card"
          className="w-full block rounded-2xl mb-6 mx-auto"
          style={{ maxWidth: '340px', boxShadow: '0 8px 30px rgba(0,0,0,.4)' }}
          onError={e => { e.target.style.display = 'none' }}
        />
      )}

      <div
        className="space-y-4 text-white/90 leading-loose"
        style={{ fontSize: 'clamp(.96rem,2.4vw,1.12rem)' }}
      >
        {lines.map((line, i) => (
          <p
            key={i}
            dangerouslySetInnerHTML={{ __html: line }}
          />
        ))}
      </div>

      <p
        className="mt-6 text-right font-[Dancing_Script,cursive] text-[#ff6eb4]"
        style={{ fontSize: '1.65rem' }}
      >
        {signature}
      </p>
    </div>
  )
}

const LETTER1_LINES = [
  '<strong style="color:#ffd700">Happy Birthday Billa 👑✨</strong>',
  'Kabhi kabhi lagta hai tu insaan kam, musibat zyada hai 😭😂',
  'Par phir yaad aata hai ki meri <strong style="color:#ffd700">sabse pyaari musibat</strong> bhi tu hi hai 💛',
  'Teri ajeeb si harkatein aur befizool ke natak,<br/>Pata nahi kaise mere din ka best part ban gaye 🤦‍♀️😂',
  'Tu jab saath hoti hai to khamoshi bhi mazedaar lagti hai,<br/>Aur tu na ho to poori mehfil bhi bekaar lagti hai 😇✨',
  'Tujhse ladne ka maza bhi alag hai,<br/>Aur tujhe manaane ka sukoon bhi alag hai ❤️',
  'Dua hai ki teri zindagi me itni khushiyan aayein,<br/>Jitni bakwaas tu ek din me kar jaati hai 🤭',
  'Bas aise hi rehna meri Billa,<br/><strong style="color:#ffd700">Limited edition piece hai tu… dobara nahi milegi 😌💛</strong>',
  'Love you loads ❤️',
]

const LETTER2_LINES = [
  '<strong style="color:#ffd700">Billa,</strong>',
  'Tu meri life ka wo chapter hai,<br/><strong style="color:#ffd700">jise main kabhi skip nahi karna chahti 💛</strong>',
  'Tere saath hansi bhi asli lagti hai,<br/>aur pareshaniyan bhi chhoti lagti hain 🥺',
  'Tu kabhi kabhi dimaag kharab karti hai,<br/>lekin phir wahi dimaag theek bhi kar deti hai 😭😂',
  '<strong style="color:#ffd700">Rab kare teri zindagi me itni khushiyan aayein,<br/>jitni baar tune mujhe bina wajah hasaya hai ❤️</strong>',
  'Happy Birthday meri Billa 🎊',
]

const LETTER3_LINES = [
  'And one more thing...',
  '<strong style="color:#ffd700">Thank you for being you.</strong>',
  'For every late-night chat, every random meme, and every time you listened to my rants without judgment.',
  'Life is just significantly better with a Billa in it. ✨',
  'Here’s to another year of us being an absolute menace to society together. 🥂',
]

export default function Letters() {
  return (
    <section className="relative z-10 max-w-3xl mx-auto px-5 py-4">
      <SectionTitle>💌 Letters From Annie</SectionTitle>

      <LetterCard
        imgSrc="/bday_card1.png"
        lines={LETTER1_LINES}
        signature="— Annie 🌻"
      />

      <LetterCard
        lines={LETTER2_LINES}
        signature="— Annie ✨"
      />

      <LetterCard
        lines={LETTER3_LINES}
        signature="— Always, Annie 💖"
      />
    </section>
  )
}
