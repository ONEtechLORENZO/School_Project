import { useEffect } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollTop from './ScrollTop'
import VideoTour from './VideoTour'
import CinqueMilleBlock from './CinqueMilleBlock'
import ContributiBlock from './ContributiBlock'

// Generic page: hero + intro text + list of downloadable documents.
// A document without `href` is shown as "in arrivo" (not yet uploaded).
// split: intro text (with optional introTitle) on the left, "Documenti" and its buttons on the right (stacks on phones).
export default function DocumentPage({ eyebrow = 'Istituto G.B. Montini', highlight, title, heroImage, intro = [], documents = [], split = false, introTitle, heroSize = '52px' }) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Navbar />

      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.35) 100%), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 25%',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="hero-content" style={{ maxWidth: '900px' }}>
          <p className="hero-eyebrow">{eyebrow}</p>
          <h1 style={{ fontSize: heroSize }}>
            <span style={{ backgroundColor: '#001839', color: 'white', padding: '12px 24px', display: 'inline-block', marginRight: '8px' }}>{highlight}</span> {title}
          </h1>
        </div>
      </section>

      {split ? (
        <section className="docsplit">
          <div className="docsplit-inner">
            <div className="docsplit-text">
              {introTitle && <h2 className="docsplit-title">{introTitle}</h2>}
              <p>{intro.map((line, i) => <span key={i}>{i > 0 && <br />}{line}</span>)}</p>
            </div>

            <div>
              <h2 className="docsplit-title">Documenti</h2>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '15px' }}>
                {documents.map((doc, i) =>
                  doc.href ? (
                    <a
                      key={i}
                      href={doc.href}
                      target="_blank"
                      rel="noreferrer"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', backgroundColor: '#001839', color: 'white', padding: '14px 36px', borderRadius: '6px', textDecoration: 'none', fontWeight: 600, fontSize: '15px' }}
                    >
                      📄 {doc.title}
                      <span style={{ fontSize: '20px' }}>→</span>
                    </a>
                  ) : (
                    <span
                      key={i}
                      style={{ display: 'inline-block', backgroundColor: '#e9ecef', color: '#666', padding: '14px 28px', borderRadius: '6px', fontWeight: 600, fontSize: '15px', lineHeight: 1.5 }}
                    >
                      📄 {doc.title} <em style={{ fontWeight: 400 }}>(in arrivo)</em>
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </section>
      ) : (
      <section style={{ backgroundColor: 'white', padding: '80px', minHeight: '400px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', color: '#333', fontSize: '16px', lineHeight: 1.8 }}>
          {intro.map((p, i) => (
            <p key={i} style={{ marginBottom: '24px', textAlign: 'justify' }}>{p}</p>
          ))}

          <h2 style={{ fontSize: '24px', fontWeight: 900, color: '#001839', margin: '40px 0 20px 0' }}>
            Documenti
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '15px' }}>
            {documents.map((doc, i) =>
              doc.href ? (
                <a
                  key={i}
                  href={doc.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', backgroundColor: '#001839', color: 'white', padding: '14px 36px', borderRadius: '6px', textDecoration: 'none', fontWeight: 600, fontSize: '15px' }}
                >
                  📄 {doc.title}
                  <span style={{ fontSize: '20px' }}>→</span>
                </a>
              ) : (
                <span
                  key={i}
                  style={{ display: 'inline-block', backgroundColor: '#e9ecef', color: '#666', padding: '14px 28px', borderRadius: '6px', fontWeight: 600, fontSize: '15px', lineHeight: 1.5 }}
                >
                  📄 {doc.title} <em style={{ fontWeight: 400 }}>(in arrivo)</em>
                </span>
              )
            )}
          </div>
        </div>
      </section>
      )}

      <CinqueMilleBlock />
      <ContributiBlock />
      <VideoTour />
      <Footer />
      <ScrollTop />
    </>
  )
}
