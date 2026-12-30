import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollTop from '../components/ScrollTop'
import VideoTour from '../components/VideoTour'
import CinqueMilleBlock from '../components/CinqueMilleBlock'
import ContributiBlock from '../components/ContributiBlock'

// "Bandi e progetti": one entry per bando/progetto (pubblico o privato),
// each with its own dedicated page.
const progetti = [
  {
    title: 'PN Scuola e competenze 2021-2027',
    description: 'Il progetto dell\'Istituto nell\'ambito del Programma Nazionale "Scuola e competenze" 2021-2027: materiali e documentazione.',
    path: '/bandi-e-progetti/pn-2021-2027',
  },
  {
    title: 'Competenze STEM e multilinguistiche nelle scuole paritarie non commerciali (D.M. 65/2023)',
    description: 'Scarica il resoconto sul bando Competenze STEM e multilinguistiche nelle scuole paritarie non commerciali (D.M. 65/2023).',
    path: '/bandi-e-progetti/competenze-stem',
  },
  {
    title: 'Riduzione dei divari negli apprendimenti e contrasto alla dispersione scolastica',
    description: 'Scarica il resoconto sul bando Riduzione dei divari negli apprendimenti e contrasto alla dispersione scolastica.',
    path: '/bandi-e-progetti/riduzione-dei-divari',
  },
]

export default function BandiEuropeiPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.35) 100%), url(/Bandi%20Europei.png)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 25%',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="hero-content" style={{ maxWidth: '900px' }}>
          <p className="hero-eyebrow">Istituto G.B. Montini</p>
          <h1 style={{ fontSize: '52px' }}>
            <span style={{ backgroundColor: '#001839', color: 'white', padding: '12px 24px', display: 'inline-block', marginRight: '8px' }}>Bandi</span> e progetti
          </h1>
        </div>
      </section>

      {/* One block per bando/progetto: text on the left, link on the right (same layout as Circolari) */}
      {progetti.map((p, index) => (
        <section key={p.path} className="docsplit" style={index > 0 ? { borderTop: '1px solid #e6e9ee' } : undefined}>
          <div className="docsplit-inner">
            <div className="docsplit-text">
              <h2 className="docsplit-title">{p.title}</h2>
              <p>{p.description}</p>
            </div>

            <div>
              <h2 className="docsplit-title">Documenti</h2>
              <Link
                to={p.path}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', backgroundColor: '#001839', color: 'white', padding: '14px 36px', borderRadius: '6px', textDecoration: 'none', fontWeight: 600, fontSize: '15px' }}
              >
                Vai al progetto
                <span style={{ fontSize: '20px' }}>→</span>
              </Link>
            </div>
          </div>
        </section>
      ))}

      <CinqueMilleBlock />
      <ContributiBlock />

      <VideoTour />
      <Footer />
      <ScrollTop />
    </>
  )
}
