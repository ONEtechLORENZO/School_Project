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

      {/* One block per bando/progetto */}
      {progetti.map((p, index) => {
        const light = index % 2 === 0
        return (
          <section key={p.path} style={{ backgroundColor: light ? 'white' : '#001839', padding: '80px' }}>
            <div style={{ maxWidth: '100%' }}>
              <h2 style={{ fontSize: '40px', fontWeight: 900, color: light ? '#001839' : 'white', margin: '0 0 30px 0', lineHeight: 1.2 }}>
                {p.title}
              </h2>
              <p style={{ fontSize: '16px', lineHeight: 1.8, color: light ? '#333' : 'white', marginBottom: '40px' }}>
                {p.description}
              </p>
              <Link
                to={p.path}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  backgroundColor: '#34b8fe',
                  color: '#001839',
                  padding: '14px 36px',
                  borderRadius: '24px',
                  textDecoration: 'none',
                  fontWeight: 600,
                  fontSize: '15px',
                }}
              >
                Vai al progetto
                <span style={{ fontSize: '20px' }}>→</span>
              </Link>
            </div>
          </section>
        )
      })}

      <CinqueMilleBlock />
      <ContributiBlock />

      <VideoTour />
      <Footer />
      <ScrollTop />
    </>
  )
}
