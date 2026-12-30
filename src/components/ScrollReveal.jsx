import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Site-wide "fade up as you scroll" effect.
// It marks the blocks inside each page section, then reveals each one the first time it enters the screen.
// Content is only hidden once this script has run, so the page still shows everything without JavaScript,
// and nothing animates for visitors who ask their system for reduced motion.
const TARGETS = [
  'section > *',
  '.notizie-card',
  '.docenti-grid > *',
  '.cc-card',
  '.qa-block',
  '.contact-bar',
].join(',')

// Blocks that must never be hidden or moved: the homepage carousel, fixed/floating UI, the navbar and footer.
const SKIP = '.hero, .hero *, .topbar, .topbar *, footer, footer *, .fab-search, .fab-contact, .scroll-top'

export default function ScrollReveal() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-in')
            observer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0 }
    )

    // Wait a frame so the new page has rendered.
    const raf = requestAnimationFrame(() => {
      const vh = window.innerHeight
      document.querySelectorAll(TARGETS).forEach((el) => {
        if (el.matches(SKIP) || el.classList.contains('reveal')) return
        const pos = getComputedStyle(el).position
        if (pos === 'absolute' || pos === 'fixed' || pos === 'sticky') return
        // Already on screen at load: leave it alone so nothing flickers.
        if (el.getBoundingClientRect().top < vh) return
        // Stagger items that sit side by side in the same row of a grid.
        const siblings = el.parentElement ? Array.from(el.parentElement.children) : []
        const index = siblings.indexOf(el)
        if (index > 0) el.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 70}ms`)
        el.classList.add('reveal')
        observer.observe(el)
      })
    })

    // Printing or saving the page: show everything, even what was never scrolled to.
    const revealAll = () => document.querySelectorAll('.reveal').forEach((el) => el.classList.add('reveal-in'))
    window.addEventListener('beforeprint', revealAll)

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener('beforeprint', revealAll)
    }
  }, [pathname])

  return null
}
