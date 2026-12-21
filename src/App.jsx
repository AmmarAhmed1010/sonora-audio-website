import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useExperienceMotion } from './useExperienceMotion'
import { ArrowDown, ArrowDownRight, ArrowUp, AudioLines, CircleDot, Orbit, House, Waves, Palette, SlidersHorizontal, ChevronLeft, ChevronRight, LogOut } from 'lucide-react'
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/inter'

const finishes = [
  { name: 'Black', descriptor: 'Graphite Black', id: 'graphite', color: '#343840', glow: 'rgba(113, 139, 179, .19)' },
  { name: 'Silver', descriptor: 'Studio Silver', id: 'silver', color: '#bfc4ca', glow: 'rgba(197, 210, 227, .25)' },
  { name: 'Blue', descriptor: 'Midnight Blue', id: 'blue', color: '#24497c', glow: 'rgba(53, 111, 220, .28)' },
]

const navigation = [
  { label: 'Home', short: 'Home', href: '#top', Icon: House },
  { label: 'Sound', short: 'Sound', href: '#sound', Icon: AudioLines },
  { label: 'Noise cancellation', short: 'Noise', href: '#anc', Icon: Waves },
  { label: 'Finishes', short: 'Finishes', href: '#finishes', Icon: Palette },
  { label: 'Specifications', short: 'Specs', href: '#specs', Icon: SlidersHorizontal },
]

export function Mark() {
  return (
    <svg className="brand-mark" viewBox="0 0 38 32" fill="none" aria-hidden="true">
      <path d="M3 19v-6m6 11V8m6 21V3m6 23V6m6 16V10m6 9v-6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

function Brand({ onClick }) {
  return <a className="brand" href="#top" aria-label="SONORA home" onClick={onClick}><Mark /><span>SONORA</span></a>
}

function Header({ onSignOut }) {
  const [active, setActive] = useState('#top')
  const [signingOut, setSigningOut] = useState(false)
  const [signOutError, setSignOutError] = useState('')
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(entry.target.id === 'home' ? '#top' : `#${entry.target.id}`)
      }
    }, { rootMargin: '-20% 0px -60% 0px' })
    for (const id of ['home', 'sound', 'anc', 'finishes', 'specs']) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [])
  return (
    <>
      <header className="site-header">
        <div className="header-inner page-width">
          <Brand />
          <div className="header-actions">
            <a className="header-action" href="#finishes">Explore S1 <ArrowDownRight size={16} /></a>
            <button className="signout-button" disabled={signingOut} onClick={async () => {
              setSigningOut(true)
              setSignOutError('')
              try { await onSignOut() } catch {
                setSignOutError('Could not sign out. Please try again.')
                setSigningOut(false)
              }
            }}><LogOut size={16} /> <span>{signingOut ? 'Signing out…' : 'Sign out'}</span></button>
          </div>
          {signOutError && <p className="signout-error" role="alert">{signOutError}</p>}
        </div>
        <nav className="desktop-navbar" aria-label="Main navigation">
          {navigation.map(({ label, href }) => <a key={href} href={href} aria-current={active === href ? 'location' : undefined}>{label}</a>)}
        </nav>
      </header>
      <nav className="mobile-navbar" aria-label="Quick navigation">
        {navigation.map(({ short, label, href, Icon }) => <a key={href} href={href} aria-label={label} aria-current={active === href ? 'location' : undefined}>
          <Icon size={20} strokeWidth={1.7} /><span>{short}</span>
        </a>)}
      </nav>
    </>
  )
}

function ProductImage({ finish, className = '', priority = false }) {
  const reduced = useReducedMotion()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.img
        key={finish.id}
        className={className}
        src={`/images/${finish.id}.webp`}
        alt={`SONORA S1 wireless headphones in ${finish.descriptor}`}
        fetchPriority={priority ? 'high' : 'auto'}
        loading={priority ? 'eager' : 'lazy'}
        initial={{ opacity: 0, scale: reduced ? 1 : .97 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: reduced ? 1 : .98 }}
        transition={{ duration: reduced ? 0 : .24 }}
      />
    </AnimatePresence>
  )
}

function StudioRings() {
  return <div className="studio-rings" aria-hidden="true"><i /><i /><i /><i /></div>
}

function Hero({ finish }) {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-stage page-width">
        <div className="hero-copy">
          <div className="model-label"><span className="signal-dot" /> S1 Wireless Headphones</div>
          <h1 id="hero-title">Hear Every<br />{' '}Detail<span className="period">.</span></h1>
          <p>Immersive sound. Adaptive silence. Designed for the way you listen.</p>
          <div className="hero-actions">
            <a className="primary-button" href="#sound">Explore the sound <ArrowDownRight size={19} /></a>
            <a className="text-button" href="#finishes">View finishes <ArrowDown size={16} /></a>
          </div>
        </div>
        <div className="hero-visual" style={{ '--glow': finish.glow }}>
          <StudioRings />
          <div className="hero-product">
            <div className="float-product"><ProductImage finish={finish} priority /></div>
          </div>
          <div className="visual-caption" aria-hidden="true"><span className="caption-line" /> S1 / {finish.descriptor}</div>
        </div>
      </div>
      <div className="hero-bottom page-width">
        <a href="#sound" className="scroll-cue"><span className="scroll-icon"><ArrowDown size={16} /></span> Scroll to explore</a>
        <div className="hero-metrics">
          <div><strong>40<span> mm</span></strong><small>Dynamic drivers</small></div>
          <div><strong>50<span> hrs</span></strong><small>Battery life</small></div>
          <div><strong>ANC</strong><small>Adaptive control</small></div>
        </div>
      </div>
    </section>
  )
}

function SoundSection() {
  return (
    <section className="sound-section section-space" id="sound" tabIndex={-1}>
      <div className="page-width sound-grid">
        <div className="section-copy">
          <div className="section-label"><span /> Sound technology</div>
          <h2>Precision in every frequency.</h2>
          <p>Custom 40 mm dynamic drivers bring depth to the low end and clarity to the smallest details.</p>
          <div className="feature-list">
            <div><CircleDot size={19} aria-hidden="true" /><strong>40 mm dynamic drivers</strong></div>
            <div><AudioLines size={19} aria-hidden="true" /><strong>Hi-res audio tuning</strong></div>
            <div><Orbit size={19} aria-hidden="true" /><strong>Spatial soundscape</strong></div>
          </div>
        </div>
        <div className="detail-visual">
          <img src="/images/detail.webp" alt="Close-up of the brushed metal earcup and padded headband" loading="lazy" />
          <div className="detail-tag"><span className="signal-dot" /> Brushed aluminum housing</div>
        </div>
      </div>
    </section>
  )
}

function WaveGraphic() {
  const waves = Array.from({ length: 23 }, (_, i) => {
    const points = Array.from({ length: 301 }, (_, j) => {
      const x = j * 4
      const envelope = .1 + .9 * (1 - Math.exp(-Math.pow((x - 600) / 205, 2)))
      const y = 130 + (i - 11) * 6 * envelope + Math.sin(x / 65 + i * .2) * 28 * envelope
      return `${j === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
    })
    return points.join(' ')
  })
  return (
    <div className="wave-panel" aria-hidden="true">
      <div className="wave-grid" />
      <svg viewBox="0 0 1200 260" preserveAspectRatio="none">
        <defs>
          <linearGradient id="wave-color" x1="0" x2="1">
            <stop offset="0%" stopColor="#508bff" stopOpacity=".25" />
            <stop offset="50%" stopColor="#8cbbff" />
            <stop offset="100%" stopColor="#508bff" stopOpacity=".3" />
          </linearGradient>
        </defs>
        {waves.map((d, i) => <path key={i} d={d} fill="none" stroke="url(#wave-color)" strokeWidth="1.4" className="wave-path" style={{ animationDelay: `${i * -.13}s` }} />)}
      </svg>
      <div className="wave-labels"><span>Ambient noise</span><span>Noise reduced</span><span>Ambient noise</span></div>
      <span className="wave-center" />
    </div>
  )
}

function AncSection() {
  return (
    <section id="anc" className="anc-section section-space" tabIndex={-1}>
      <div className="page-width">
        <div className="anc-heading">
          <div>
            <div className="section-label"><span /> Noise cancellation</div>
            <h2>Find your quiet.</h2>
          </div>
          <div className="section-copy">
            <p>Adaptive active noise cancellation continuously adjusts to your surroundings, keeping your music in focus.</p>
            <div className="anc-note"><span className="signal-dot" /> Adaptive ANC + transparency mode</div>
          </div>
        </div>
        <WaveGraphic />
      </div>
    </section>
  )
}

function FinishDial({ finish, setFinish }) {
  const drag = useRef(null)
  const index = finishes.findIndex(item => item.id === finish.id)
  function select(value) {
    setFinish(finishes[Math.max(0, Math.min(2, value))])
  }
  function startDrag(event) {
    if (event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { x: event.clientX, y: event.clientY, index, moved: false }
  }
  function moveDrag(event) {
    if (!drag.current) return
    const distance = event.clientX - drag.current.x - (event.clientY - drag.current.y)
    if (Math.abs(distance) > 8) drag.current.moved = true
    if (drag.current.moved) select(drag.current.index + Math.round(distance / 48))
  }
  function endDrag(event) {
    if (!drag.current) return
    if (!drag.current.moved) {
      const rect = event.currentTarget.getBoundingClientRect()
      const angle = Math.atan2(event.clientX - rect.left - rect.width / 2, rect.top + rect.height / 2 - event.clientY) * 180 / Math.PI
      select(Math.round((angle + 55) / 55))
    }
    drag.current = null
  }
  return (
    <div className="dial-control">
      <div className="dial-face" aria-hidden="true" onPointerDown={startDrag} onPointerMove={moveDrag}
        onPointerUp={endDrag} onPointerCancel={() => { drag.current = null }}>
        <svg viewBox="0 0 120 120" className="dial-ticks">
          {Array.from({ length: 29 }, (_, i) => <line key={i} x1="60" y1="5" x2="60" y2={i % 11 === 3 ? 14 : 10}
            transform={`rotate(${-70 + i * 5} 60 60)`} />)}
        </svg>
        <span className="dial-knob" style={{ '--dial-angle': `${(index - 1) * 55}deg`, '--knob-color': finish.color }}><i /></span>
      </div>
      <input className="dial-input" type="range" min="0" max="2" step="1" value={index}
        aria-label="Headphone finish" aria-valuetext={finish.descriptor} onChange={event => select(Number(event.target.value))} />
      <div className="dial-readout">
        <span className="dial-position">Finish {String(index + 1).padStart(2, '0')} / 03</span>
        <strong aria-live="polite">{finish.descriptor}</strong>
        <span className="dial-hint">Drag the dial to change</span>
        <div className="dial-buttons">
          <button type="button" aria-label="Previous finish" disabled={index === 0} onClick={() => select(index - 1)}><ChevronLeft size={18} /></button>
          <button type="button" aria-label="Next finish" disabled={index === 2} onClick={() => select(index + 1)}><ChevronRight size={18} /></button>
        </div>
      </div>
    </div>
  )
}

function FinishesSection({ finish, setFinish }) {
  return (
    <section id="finishes" className="finishes-section section-space" tabIndex={-1}>
      <div className="page-width finishes-grid">
        <div className="finish-visual" style={{ '--glow': finish.glow }}>
          <StudioRings />
          <ProductImage finish={finish} className="finish-product" />
        </div>
        <div className="section-copy">
          <div className="section-label"><span /> Studio finishes</div>
          <h2>Choose your finish.</h2>
          <p>Three distinct finishes. The same precision in every detail.</p>
          <FinishDial finish={finish} setFinish={setFinish} />
        </div>
      </div>
    </section>
  )
}

const specs = [
  ['Driver size', '40 mm dynamic'],
  ['Frequency response', '20 Hz – 40 kHz'],
  ['Battery life', 'Up to 50 hours'],
  ['Wireless', 'Bluetooth 5.3'],
  ['Noise control', 'Adaptive ANC'],
  ['Charging', 'USB-C'],
  ['Weight', '250 g'],
  ['Fit', 'Over-ear, memory foam'],
]

function SpecsSection() {
  return (
    <section id="specs" className="specs-section section-space" tabIndex={-1}>
      <div className="page-width">
        <div className="section-label"><span /> Technical details</div>
        <h2>Specifications.</h2>
        <dl className="specs-grid">
          {specs.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
        </dl>
        <p className="spec-note">Battery life varies with volume and noise cancellation settings.</p>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="page-width">
        <div className="footer-heading"><Mark /><span>SONORA S1<br />Wireless audio</span></div>
        <a className="footer-wordmark" href="#top" aria-label="SONORA, return to start">SONORA</a>
        <div className="footer-inner">
          <span>© {new Date().getFullYear()} SONORA Audio</span>
          <a href="#top">Return to start <ArrowUp size={15} /></a>
        </div>
      </div>
    </footer>
  )
}

export default function App({ onSignOut }) {
  const [finish, setFinish] = useState(finishes[0])
  const root = useRef(null)
  useExperienceMotion(root)
  return (
    <div id="top" ref={root} tabIndex={-1}>
      <Header onSignOut={onSignOut} />
      <main>
        <Hero finish={finish} />
        <SoundSection />
        <AncSection />
        <FinishesSection finish={finish} setFinish={setFinish} />
        <SpecsSection />
      </main>
      <Footer />
    </div>
  )
}

