import './App.css'

const primaryLinks = [
  {
    title: 'Telegram',
    subtitle: '@in_crease',
    href: 'https://t.me/in_crease',
    badge: 'Быстро',
  },
  {
    title: 'Instagram',
    subtitle: '@azizbek___saydullayev',
    href: 'https://instagram.com/azizbek___saydullayev',
    badge: 'Профиль',
  },
  {
    title: 'Phone',
    subtitle: '+998 (99) 012-73-31',
    href: 'tel:+998990127331',
    badge: 'Звонок',
  },
]

function App() {
  return (
    <main className="page">
      <div className="bg-orb orb-one" aria-hidden="true" />
      <div className="bg-orb orb-two" aria-hidden="true" />

      <section className="bio-card">
        <div className="cover-card">
          <div className="cover-photo" role="img" aria-label="Azizbek style photo" />
          <div className="cover-chip">AZIZBEK</div>
        </div>

        <div className="profile-block">
          <div className="avatar-ring">
            <div className="avatar-core">AS</div>
          </div>

          <p className="handle">@in_crease</p>
          <h1>Azizbek Saydullayev</h1>
          <p className="bio-text">Личные ссылки: Telegram, Instagram и телефон.</p>
        </div>

        <div className="quick-stats">
          <div className="stat-pill">Telegram</div>
          <div className="stat-pill">Instagram</div>
          <div className="stat-pill">Phone</div>
        </div>

        <div className="link-stack">
          {primaryLinks.map((link) => (
            <a
              key={link.title}
              className="link-card"
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
            >
              <span className="link-copy">
                <strong>{link.title}</strong>
                <small>{link.subtitle}</small>
              </span>
              <span className="link-badge">{link.badge}</span>
            </a>
          ))}
        </div>

        <p className="footer-note">Official links</p>
      </section>
    </main>
  )
}

export default App
