import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollTop from '../components/ScrollTop'
import VideoTour from '../components/VideoTour'

// Materials for the current year (files in /Public, from the Centro's Drive folder).
// An entry without `href` is shown as "in arrivo".
const allegati = [
  { title: 'Libretto dei corsi 2026-2027', meta: 'PDF · 1,8 MB', icon: 'fa-file-pdf', href: '/Libretto-Centro-Culturale-2026-2027.pdf' },
  { title: 'Locandina 2026-2027', meta: 'Immagine PNG · 2,2 MB', icon: 'fa-file-image', href: '/Locandina-Centro-Culturale-2026-2027.png' },
]

// Online enrolment (Luma) — the same link as the QR code on the locandina.
const ISCRIZIONE_URL = 'https://luma.com/sbvh3wbb'

// Packages, from the libretto's "Modalità di iscrizione".
const pacchetti = [
  { nome: 'Un corso', prezzo: '40', nota: '1 corso a scelta' },
  { nome: 'Tre corsi', prezzo: '100', nota: '3 corsi a scelta' },
  { nome: 'Tutti i corsi', prezzo: '180', nota: 'Tutti i 14 corsi' },
]

const cardStyle = {
  backgroundColor: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: '16px',
  padding: '40px',
}
const cardEyebrow = { fontSize: '13px', fontWeight: 700, letterSpacing: '2px', color: '#34b8fe', textTransform: 'uppercase', margin: '0 0 10px 0' }
const cardTitle = { fontSize: '28px', fontWeight: 900, color: 'white', margin: '0 0 12px 0', lineHeight: 1.2 }

const buttonStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '12px',
  padding: '14px 36px',
  borderRadius: '24px',
  textDecoration: 'none',
  fontWeight: 600,
  fontSize: '15px',
}


export default function CentroCulturalePage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Navbar />

      {/* CORSI 2026-2027: programma, iscrizione, materiali */}
      <section style={{ backgroundColor: '#001839', padding: '80px' }}>
        <div className="cc-wrap" style={{ maxWidth: '100%', paddingLeft: '60px', paddingRight: '60px' }}>
          {/* The poster and the courses come first; don Carlo has his own section below and on /il-fondatore */}
          {/* Intro (left) + poster (right) */}
          <div className="cc-intro">
            <div className="cc-intro-text">
              <p style={{ fontSize: '14px', fontWeight: 600, color: '#34b8fe', textTransform: 'uppercase', margin: '0 0 12px 0' }}>
                Centro Culturale Don Carlo Calori · Anno accademico 2026-2027
              </p>
              <h1 style={{ fontSize: '48px', fontWeight: 900, color: 'white', margin: '0 0 24px 0', lineHeight: 1.2 }}>
                I corsi del Centro
              </h1>
              <p style={{ fontSize: '17px', lineHeight: 1.8, color: 'rgba(255,255,255,0.9)', margin: '0 0 12px 0', maxWidth: '800px' }}>
                Un viaggio pieno di incontri attraverso arte, letteratura, musica, cinema e soprattutto passione: quattordici corsi tenuti da docenti del Montini e da ospiti.
              </p>
              <p style={{ fontSize: '16px', lineHeight: 1.8, color: 'rgba(255,255,255,0.9)', margin: 0 }}>
                <strong>Quando:</strong> il lunedì e il mercoledì, dalle 18.00 alle 19.30 · <strong>Dove:</strong> Istituto Montini, Corso di Porta Romana 105, Milano
              </p>
            </div>
            <a href="/Centro-Culturale-Corsi.png" target="_blank" rel="noreferrer" className="cc-poster">
              <img
                src="/Centro-Culturale-Corsi.png"
                alt="Programma dei corsi 2026-2027 del Centro Culturale Don Carlo Calori: titoli, relatori e date"
              />
            </a>
          </div>

          {/* Iscrizione (left) + Materiali e contatti (right) */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '32px', alignItems: 'stretch' }}>
            {/* ISCRIZIONE */}
            <div className="cc-card" style={{ ...cardStyle, display: 'flex', flexDirection: 'column' }}>
              <p style={cardEyebrow}>Iscrizioni</p>
              <h3 style={cardTitle}>Modalità di iscrizione</h3>
              <p style={{ fontSize: '16px', lineHeight: 1.7, color: 'rgba(255,255,255,0.8)', margin: '0 0 28px 0' }}>
                Scegli il pacchetto e completa l'iscrizione online sulla piattaforma Luma.
              </p>

              <div className="cc-packages" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px', marginBottom: '32px' }}>
                {pacchetti.map((p) => (
                  <div key={p.nome} className="cc-package">
                    <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', marginBottom: '14px' }}>
                      {p.nome}
                    </div>
                    <div style={{ color: 'white', lineHeight: 1, marginBottom: '12px' }}>
                      <span className="cc-price" style={{ fontSize: '40px', fontWeight: 900 }}>{p.prezzo}</span>
                      <span style={{ fontSize: '20px', fontWeight: 700, marginLeft: '4px' }}>€</span>
                    </div>
                    <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)' }}>{p.nota}</div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
                <a href={ISCRIZIONE_URL} target="_blank" rel="noreferrer" className="cc-cta">
                  Iscriviti ai corsi
                  <i className="fas fa-arrow-right"></i>
                </a>
                <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)' }}>
                  <i className="fas fa-lock" style={{ marginRight: '6px' }}></i>
                  Iscrizione e pagamento su Luma
                </span>
              </div>
            </div>

            {/* MATERIALI + CONTATTI */}
            <div className="cc-card" style={{ ...cardStyle, display: 'flex', flexDirection: 'column' }}>
              <p style={cardEyebrow}>Materiali</p>
              <h3 style={{ ...cardTitle, marginBottom: '20px' }}>Scarica i documenti</h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '32px' }}>
                {allegati.map((a) =>
                  a.href ? (
                    <a key={a.title} href={a.href} target="_blank" rel="noreferrer" className="cc-dl-row">
                      <span className="cc-dl-icon"><i className={`fas ${a.icon}`}></i></span>
                      <span style={{ flex: 1, minWidth: 0 }}>
                        <span style={{ display: 'block', fontSize: '15px', fontWeight: 700, color: 'white' }}>{a.title}</span>
                        <span style={{ display: 'block', fontSize: '13px', color: 'rgba(255,255,255,0.6)', marginTop: '2px' }}>{a.meta}</span>
                      </span>
                      <i className="fas fa-download" style={{ color: '#34b8fe', fontSize: '16px' }}></i>
                    </a>
                  ) : (
                    <span key={a.title} className="cc-dl-row" style={{ opacity: 0.6, cursor: 'default' }}>
                      <span className="cc-dl-icon"><i className={`fas ${a.icon}`}></i></span>
                      <span style={{ flex: 1, fontSize: '15px', fontWeight: 700, color: 'white' }}>{a.title} <em style={{ fontWeight: 400 }}>(in arrivo)</em></span>
                    </span>
                  )
                )}
              </div>

              <div style={{ marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: '24px' }}>
                <p style={{ ...cardEyebrow, marginBottom: '14px' }}>Informazioni</p>
                <a href="mailto:centroculturale@istitutomontinilcll.com" className="cc-contact">
                  <i className="fas fa-envelope"></i> centroculturale@istitutomontinilcll.com
                </a>
                <a href="tel:+39025453975" className="cc-contact">
                  <i className="fas fa-phone"></i> 02 545 3975
                </a>
              </div>
            </div>
          </div>

          {/* REGALA UN CORSO */}
          <div className="cc-card cc-gift" style={{ ...cardStyle, marginTop: '32px', display: 'flex', alignItems: 'center', gap: '28px', flexWrap: 'wrap' }}>
            <span className="cc-dl-icon" style={{ width: '56px', height: '56px', fontSize: '22px', flexShrink: 0 }}>
              <i className="fas fa-gift"></i>
            </span>
            <div style={{ flex: '1 1 320px' }}>
              <p style={{ ...cardEyebrow, marginBottom: '6px' }}>Un'idea regalo</p>
              <h3 style={{ ...cardTitle, margin: '0 0 8px 0' }}>Regala un corso a un amico</h3>
              <p style={{ fontSize: '16px', lineHeight: 1.7, color: 'rgba(255,255,255,0.8)', margin: 0 }}>
                Vuoi regalare un corso del Centro Culturale? Scrivici a{' '}
                <a href="mailto:centroculturale@istitutomontinilcll.com" style={{ color: '#34b8fe', fontWeight: 600 }}>centroculturale@istitutomontinilcll.com</a>
                {' '}indicando il corso che vuoi regalare.
              </p>
            </div>
            <a
              href={`mailto:centroculturale@istitutomontinilcll.com?subject=${encodeURIComponent('Regalo di un corso del Centro Culturale')}`}
              className="cc-cta"
            >
              Regala un corso
              <i className="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </section>

      <section className="intervista-qa">
        <div className="qa-block qa-block-navy qa-block-sacerdote">
          <div className="qa-icon">
            <i className="fas fa-comments"></i>
          </div>
          <div className="qa-content">
            <h3 className="qa-question">Il Centro Culturale Don Carlo Calori oggi</h3>
            <p className="qa-answer">
              Non si tratta solo di un luogo, ma di uno spazio di incontro, confronto e crescita, capace di mettere in relazione studenti, famiglie, docenti e realtà del territorio. Attraverso conferenze, incontri con testimoni, percorsi di approfondimento culturale e momenti di dialogo aperto, il Centro promuove una cultura attenta alla persona, al senso critico e alle grandi domande del presente.
            </p>
          </div>
        </div>

        <div className="qa-block qa-block-futuro" style={{ background: 'linear-gradient(rgba(0,92,170,0.72), rgba(0,40,95,0.82)), url(/Guardando%20al%20futuro.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
          <div className="qa-icon">
            <i className="fas fa-lightbulb"></i>
          </div>
          <div className="qa-content">
            <h3 className="qa-question">Uno sguardo al futuro</h3>
            <p className="qa-answer">
              Il prossimo anno scolastico si annuncia ricco di grandi iniziative: progetti innovativi, ospiti di rilievo, nuove collaborazioni e occasioni stimolanti per allargare lo sguardo e accendere la curiosità. Un programma pensato per coinvolgere, provocare e accompagnare i ragazzi nel loro percorso di crescita, dentro e fuori l'aula.
            </p>
            <p className="qa-answer">
              Il Centro Culturale Don Carlo Calori continua così la sua missione: essere un motore culturale sul territorio milanese e un laboratorio di idee, dove la scuola diventa luogo vivo di esperienza, dialogo e futuro.
            </p>
          </div>
        </div>
      </section>

      {/* Link al fondatore */}
      <section style={{ backgroundColor: 'white', padding: '80px' }}>
        <div className="cc-wrap" style={{ maxWidth: '100%', paddingLeft: '60px', paddingRight: '60px' }}>
          <h2 style={{ fontSize: '32px', fontWeight: 900, color: '#001839', margin: '0 0 20px 0' }}>
            Chi era don Carlo Calori
          </h2>
          <p style={{ fontSize: '16px', lineHeight: 1.8, color: '#333', marginBottom: '30px' }}>
            Sacerdote, educatore e fondatore dell'Istituto G. B. Montini, a cui il Centro Culturale è intitolato.
          </p>
          <Link to="/il-fondatore" style={{ ...buttonStyle, backgroundColor: '#001839', color: 'white' }}>
            Scopri il fondatore
            <span style={{ fontSize: '20px' }}>→</span>
          </Link>
        </div>
      </section>

      <VideoTour />
      <Footer />
      <ScrollTop />
    </>
  )
}
