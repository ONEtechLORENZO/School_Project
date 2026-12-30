import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import iscrizioneBg from '../assets/iscrizione-primo.png'

// Homepage slides. To change a slide, edit its entry here:
//   image  – picture behind the text (a file in /Public, or an import from ../assets)
//   eyebrow, title, text – the words on the slide
//   cta    – button label, and the page it opens (`to` for pages of this site)
const slides = [
  {
    image: '/hero-classico.jpg', // brighter copy of Liceo Classico Montini.png
    position: 'center 40%',
    eyebrow: 'Istituto G.B. Montini',
    title: 'Liceo Classico',
    text: 'Studiare per capire, capire per cambiare: la tradizione classica come chiave per leggere il presente.',
    cta: { label: 'Scopri il Liceo Classico', to: '/liceo-classico-montini' },
  },
  {
    // Compressed copy of "Teacher's Warm Smile in Class.png", so the homepage loads fast
    image: '/hero-linguistico-2.jpg',
    position: 'center 30%', // teacher is in the middle of the photo
    eyebrow: 'Istituto G.B. Montini',
    title: 'Liceo Linguistico',
    text: 'Indirizzo economico-giuridico: lingue, cultura e strumenti per abitare un mondo senza confini.',
    cta: { label: 'Scopri il Liceo Linguistico', to: '/linguistico-economico-giuridico' },
  },
  {
    image: iscrizioneBg,
    position: 'center 35%',
    eyebrow: 'Anno scolastico 2027/2028',
    title: 'Iscriviti al Montini',
    text: 'Le iscrizioni sono aperte: scopri come entrare a far parte della nostra scuola.',
    cta: { label: 'Iscriviti', to: '/iscrizioni' },
  },
]

const INTERVAL_MS = 6000

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)

  const goTo = useCallback((i) => setCurrent((i + slides.length) % slides.length), [])

  useEffect(() => {
    // No automatic movement for visitors who ask their system for reduced motion.
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (paused || reduceMotion) return undefined
    const id = setTimeout(() => goTo(current + 1), INTERVAL_MS)
    return () => clearTimeout(id)
  }, [current, paused, goTo])

  return (
    <section
      className="hero hero-carousel"
      aria-roledescription="carousel"
      aria-label="In evidenza"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {slides.map((s, i) => (
        <div
          key={s.title}
          className={`hero-slide${i === current ? ' is-active' : ''}`}
          role="group"
          aria-roledescription="slide"
          aria-label={`${i + 1} di ${slides.length}: ${s.title}`}
          aria-hidden={i !== current}
          style={{
            backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.6) 35%, rgba(0,0,0,0.1) 100%), url(${s.image})`,
            backgroundPosition: s.position,
          }}
        >
          <div className="hero-content">
            <p className="hero-eyebrow">{s.eyebrow}</p>
            <h1><span>{s.title}</span></h1>
            <p className="hero-sub">{s.text}</p>
            <Link to={s.cta.to} className="btn-crimson" tabIndex={i === current ? 0 : -1} style={{ fontSize: '17px', padding: '16px 34px' }}>
              {s.cta.label} &nbsp;<i className="fas fa-arrow-right" style={{ fontSize: '13px' }}></i>
            </Link>
          </div>
        </div>
      ))}

      <button type="button" className="hero-arrow hero-arrow-prev" onClick={() => goTo(current - 1)} aria-label="Slide precedente">
        <i className="fas fa-chevron-left"></i>
      </button>
      <button type="button" className="hero-arrow hero-arrow-next" onClick={() => goTo(current + 1)} aria-label="Slide successiva">
        <i className="fas fa-chevron-right"></i>
      </button>

      <div className="hero-dots">
        {slides.map((s, i) => (
          <button
            key={s.title}
            type="button"
            className={`hero-dot${i === current ? ' is-active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Vai alla slide ${i + 1}: ${s.title}`}
            aria-current={i === current}
          />
        ))}
      </div>
    </section>
  )
}
