import { useEffect, useState } from 'react'

const steps = [
  { title: 'Listen closely', description: 'Listen to Egyptian Arabic speech.' },
  { title: 'Identify the speaker', description: 'Choose a speaker alias or Unknown.' },
  { title: 'Compare with AI', description: 'Compare your answers with AI.' },
]

const bars = Array.from({ length: 45 }, (_, index) => {
  const x = (index - 22) / 22
  return 12 + 88 * Math.exp(-3 * x * x) *
    (0.35 + 0.65 * Math.abs(Math.sin(index * 1.47) * Math.cos(index * 0.28)))
})

function Brand() {
  return (
    <a href="#home" className="brand" aria-label="VoiceLineup home">
      <span className="brand-mark" aria-hidden="true">
        <i /><i /><i /><i /><i />
      </span>
      <span translate="no">Voice<span className="brand-accent">Lineup</span></span>
    </a>
  )
}

function Voiceprint() {
  return (
    <figure className="voiceprint" aria-label="Illustrative voice waveform">
      <div className="signal-guide" aria-hidden="true" />
      <div className="waveform" aria-hidden="true">
        {bars.map((height, index) => (
          <span key={index} style={{ height: height + '%' }} />
        ))}
      </div>
      <figcaption>Illustrative voice signal</figcaption>
    </figure>
  )
}

type Theme = 'light' | 'dark'

function getSavedTheme(): Theme | null {
  try {
    const saved = localStorage.getItem('voicelineup-theme')
    return saved === 'light' || saved === 'dark' ? saved : null
  } catch {
    return null
  }
}

function ThemeToggle() {
  const [selection, setSelection] = useState(getSavedTheme)
  const [systemDark, setSystemDark] = useState(
    () => window.matchMedia('(prefers-color-scheme: dark)').matches,
  )
  const theme = selection ?? (systemDark ? 'dark' : 'light')

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const update = () => setSystemDark(media.matches)
    media.addEventListener('change', update)
    update()
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content', theme === 'dark' ? '#0b0910' : '#f8f7fb',
    )
  }, [theme])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setSelection(next)
    try {
      localStorage.setItem('voicelineup-theme', next)
    } catch {
      // The selection still works for the current page.
    }
  }

  return (
    <button className="theme-toggle" type="button" onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Dark mode, switch to light mode' : 'Light mode, switch to dark mode'}>
      <span aria-hidden="true">{theme === 'dark' ? '☾' : '☀'}</span>
      {theme === 'dark' ? 'Dark' : 'Light'}
    </button>
  )
}

export default function App() {
  return (
    <div id="home">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="shell flex items-center justify-between">
          <Brand />
          <nav className="flex items-center gap-7" aria-label="Main navigation">
            <a href="#how-it-works">How it works</a>
            <a href="#project">About the project</a>
            <a href="#challenge">Start Challenge</a>
          </nav>
          <div className="header-tools">
            <ThemeToggle />
            <div className="university-logo">
              <img src="/ufe-logo.png" width="418" height="166" alt="Université Française d’Égypte" />
            </div>
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero shell grid items-center">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Human vs. AI</p>
            <h1>Every voice<br />has an identity.</h1>
            <p className="hero-description">
              Can you identify a speaker better than artificial intelligence?
            </p>
            <div className="flex items-center gap-6">
              <a className="primary-cta" href="#challenge">
                <span className="play-icon" aria-hidden="true">▶</span> Start Challenge
              </a>
              <a className="secondary-link" href="#how-it-works">How it works <span aria-hidden="true">↓</span></a>
            </div>
            <p className="hero-detail">Egyptian Arabic speech <span>·</span> Untimed challenge</p>
          </div>
          <Voiceprint />
        </section>

        <section id="how-it-works" className="how-section">
          <div className="shell">
            <h2>How it works</h2>
            <ol className="steps">
              {steps.map((step, index) => (
                <li key={step.title}>
                  <span className="step-number">0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="challenge" className="shell challenge-section">
          <div>
            <p className="eyebrow"><span /> Coming soon</p>
            <h2>Ready to put your ears to the test?</h2>
            <p>The single-player challenge is in development. Listen to 10 unseen clips and compare your answers with AI.</p>
          </div>
          <a href="#how-it-works" className="secondary-link">Review the rules <span aria-hidden="true">↑</span></a>
        </section>
        <section id="project" className="shell project-section">
          <h2>About the project</h2>
          <p>An NLP research project at the French University in Egypt exploring speaker recognition in Egyptian Arabic.</p>
        </section>
      </main>

      <footer className="shell flex items-center justify-between">
        <Brand />
        <p>French University in Egypt · NLP project</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  )
}
