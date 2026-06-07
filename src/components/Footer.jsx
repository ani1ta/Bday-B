export default function Footer() {
  return (
    <footer
      className="relative z-10 text-center py-12 px-4"
      style={{
        background: 'linear-gradient(0deg, rgba(0,0,0,.6), transparent)',
      }}
    >
      {/* Divider */}
      <div className="text-2xl tracking-widest opacity-50 mb-5">
        ✨ 🌸 💛 🌸 ✨
      </div>

      <p
        className="font-[Dancing_Script,cursive] text-white/65 mb-2"
        style={{ fontSize: '1.6rem' }}
      >
        Made with{' '}
        <span style={{ color: '#ff6eb4', fontSize: '2rem' }}>♥</span>
        {' '}by Annie — just for Billa 🌻
      </p>

      <p className="text-white/35 mt-2" style={{ fontSize: '1rem' }}>
        Happy Birthday, my limited edition bestie 💛
      </p>

      <p className="text-white/20 mt-5" style={{ fontSize: '0.8rem' }}>
        (You better not skip reading all of this 🙂)
      </p>
    </footer>
  )
}
