import EmberCanvas from './components/EmberCanvas'
import './App.css'

function App() {
  return (
    <div className="page-shell">
      <div className="ambient-grid" aria-hidden="true" />
      <EmberCanvas />

      <header className="site-header">
        <div className="brand-lockup">
          <img
            src="/CSEA_Logo.png"
            alt="CSEA — Computer Science and Engineering Association logo"
            className="csea-logo"
          />
          <span className="brand-divider" aria-hidden="true" />
          <div className="brand-meta">
            <span className="brand-org">CSEA Presents</span>
            <span className="brand-sub">Annual Technical Symposium</span>
          </div>
        </div>

        <div className="status-pill" aria-label="Status: Coming Soon">
          <span className="status-dot" aria-hidden="true" />
          <span>Coming Soon</span>
        </div>
      </header>

      <main className="hero-main">
        <div className="emblem-stage">
          <div className="emblem-halo" aria-hidden="true" />
          <img
            src="/abacus.png"
            alt="ABACUS Symposium Emblem"
            className="abacus-logo"
            fetchPriority="high"
          />
        </div>

        <section className="hero-copy" aria-labelledby="symposium-title">
          <h1 id="symposium-title" className="hero-title">
            ABACUS
          </h1>
          <p className="eyebrow">Ignis / Pyra Edition</p>
          <p className="hero-subtitle">
            Where logic meets combustion. Organized by <strong>CSEA</strong>, ABACUS returns to
            ignite breakthroughs in code, systems, and engineering craft.
          </p>
        </section>
      </main>
    </div>
  )
}

export default App
