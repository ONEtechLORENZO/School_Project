import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollTop from '../components/ScrollTop'
import VideoTour from '../components/VideoTour'
import CinqueMilleBlock from '../components/CinqueMilleBlock'
import ContributiBlock from '../components/ContributiBlock'

export default function MontinialiDetailPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Navbar />

      {/* Content Section */}
      <section style={{ backgroundColor: '#001839', padding: '80px', minHeight: '600px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '80px', alignItems: 'center' }}>
          {/* Left Column */}
          <div style={{ position: 'relative' }}>
            {/* Decorative only — the same words are already in the <h1> below.
                "Montiniadi" is a long word, so the lead is sized down to fit. */}
            <div
              className="page-watermark"
              aria-hidden="true"
              style={{ '--wm-lead-size': 'clamp(46px, 6.4vw, 104px)', '--wm-tail-size': 'clamp(70px, 10.5vw, 172px)' }}
            >
              <div className="wm-top">
                <span className="wm-lead">Montiniadi</span>
              </div>
              <span className="wm-tail">2026</span>
            </div>

            <div className="page-watermark-content">
              <h1 style={{ fontSize: '48px', fontWeight: 900, color: 'white', margin: '0 0 30px 0', lineHeight: 1.2 }}>
                Montiniadi 2026
              </h1>
              <div style={{ fontSize: '14px', color: '#999' }}>
                <p style={{ margin: '0 0 8px 0' }}>Pubblicato il</p>
                <p style={{ margin: 0, fontSize: '16px', color: 'white', fontWeight: 600 }}>08/04/2026</p>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div>
            <h2 style={{ fontSize: '32px', fontWeight: 900, color: '#0078bd', margin: '0 0 40px 0', lineHeight: 1.3, textTransform: 'uppercase' }}>
              Le Olimpiadi dell'Istituto G.B. Montini
            </h2>

            <div style={{ fontSize: '16px', lineHeight: 1.8, color: 'white' }}>
              <p style={{ marginBottom: '30px', textAlign: 'justify' }}>
                Tornano anche quest'anno le attesissime <strong>Montiniadi 2026</strong>, l'evento sportivo e formativo che coinvolge tutti gli studenti dell'Istituto G.B. Montini in un'esperienza unica di gioco, crescita e condivisione.
              </p>

              <p style={{ marginBottom: '30px', textAlign: 'justify' }}>
                Le Montiniadi rappresentano molto più di una semplice competizione: sono un'occasione per valorizzare lo spirito di squadra, il rispetto reciproco e la sana rivalità sportiva. Attraverso diverse discipline, gli studenti si mettono alla prova non solo sul piano atletico, ma anche su quello umano.
              </p>

              <p style={{ marginBottom: '30px', textAlign: 'justify' }}>
                L'edizione 2026 si preannuncia ricca di emozioni, con nuove sfide, momenti di aggregazione e un'organizzazione pensata per coinvolgere tutte le classi. L'obiettivo non è solo vincere, ma partecipare e vivere insieme un'esperienza indimenticabile.
              </p>

              <hr style={{ borderColor: 'rgba(255,255,255,0.3)', margin: '40px 0' }} />

              <h2 style={{ fontSize: '24px', fontWeight: 900, color: 'white', margin: '40px 0 20px 0' }}>
                📍 Informazioni evento
              </h2>

              <ul style={{ fontSize: '16px', lineHeight: 2, paddingLeft: '22px' }}>
                <li><strong>Data:</strong> 05 maggio 2026</li>
                <li><strong>Orario:</strong> 08:30</li>
                <li><strong>Luogo:</strong> Campo Giuriati, Milano</li>
              </ul>

              <hr style={{ borderColor: 'rgba(255,255,255,0.3)', margin: '40px 0' }} />

              <h3 style={{ fontSize: '20px', fontWeight: 900, color: 'white', margin: '30px 0 20px 0' }}>
                📌 Dove si trova
              </h3>

              {/* Link instead of an embedded map: an embedded Google Map sets
                  third-party cookies, which the privacy policy (§8) excludes. */}
              <div style={{ marginBottom: '30px' }}>
                <p style={{ fontSize: '16px', margin: '0 0 16px 0' }}>Campo Giuriati, Milano</p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Campo%20Giuriati%20Milano"
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', backgroundColor: '#34b8fe', color: '#001839', padding: '14px 32px', borderRadius: '24px', textDecoration: 'none', fontWeight: 600, fontSize: '15px' }}
                >
                  <i className="fas fa-map-location-dot"></i> Apri in Google Maps
                </a>
              </div>

              <hr style={{ borderColor: 'rgba(255,255,255,0.3)', margin: '40px 0' }} />

              <p style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '16px', margin: 0 }}>
                Montiniadi 2026: sport, passione e spirito di squadra.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CinqueMilleBlock />
      <ContributiBlock />

      <VideoTour />
      <Footer />
      <ScrollTop />
    </>
  )
}
