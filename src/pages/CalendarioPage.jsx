import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollTop from '../components/ScrollTop'
import VideoTour from '../components/VideoTour'
import CinqueMilleBlock from '../components/CinqueMilleBlock'
import ContributiBlock from '../components/ContributiBlock'

export default function CalendarioPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // `when` = full date line; `details` = optional timed items; `link` optional.
  const events = [
    {
      date: 'Dic',
      day: '1',
      when: 'Martedì 1 dicembre',
      title: 'Consigli di classe di metà periodo',
      details: [
        '14.30 V classico A',
        '15.45 Incontro con i rappresentanti dei genitori e degli studenti',
        '16.00 V classico B',
        '17.15 Incontro con i rappresentanti dei genitori e degli studenti',
      ],
    },
    {
      date: 'Dic',
      day: '2',
      when: 'Mercoledì 2 dicembre',
      title: 'Consigli di classe di metà periodo',
      details: [
        '14.30 V linguistico',
        '15.45 Incontro con i rappresentanti dei genitori e degli studenti',
      ],
    },
    {
      date: 'Dic',
      day: '2–3',
      when: 'Mercoledì 2 e giovedì 3 dicembre',
      title: 'Scuola fuori per le I classi',
    },
    {
      date: 'Dic',
      day: '7–8',
      when: 'Lunedì 7 – martedì 8 dicembre',
      title: 'Vacanza',
    },
    {
      date: 'Dic',
      day: '12',
      when: 'Sabato 12 dicembre',
      title: 'Fine dei colloqui con i genitori',
    },
    {
      date: 'Dic',
      day: '19',
      when: 'Sabato 19 dicembre',
      title: 'Open lesson, incontro con Don Paolo Alliata e Santa Messa di Natale',
      details: [
        '8.00 Open lesson',
        '9.30 Incontro di Don Paolo Alliata coi genitori in San Francesco di Sales',
        '11.00 Santa Messa di Natale',
      ],
    },
    {
      date: 'Dic',
      day: '21',
      when: 'Lunedì 21 dicembre – mercoledì 6 gennaio',
      title: 'Vacanze di Natale',
    },
    {
      date: 'Gen',
      day: '9',
      when: 'Sabato 9 gennaio, dalle 10.00 alle 12.00 circa',
      title: 'Open Day',
      details: ['Istituto Montini, Corso di Porta Romana 105. Iscrizione obbligatoria tramite il modulo.'],
      link: 'https://docs.google.com/forms/d/e/1FAIpQLSe0lfGdvyu3sh5iOHxQ_UswKFEjBK-2S7-H80Ku-F7iUpC6LA/viewform',
      linkLabel: 'Prenota il tuo posto',
    },
    {
      date: 'Lug',
      day: '26',
      title: 'Esperienza estiva in Terra Santa',
      allDay: true,
      link: '/eventi/esperienza-estiva-terra-santa'
    }
  ]

  return (
    <>
      <Navbar />

      {/* Hero Section with Background Image */}
      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.35) 100%), url(/calender.png)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 50%',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="hero-content" style={{ maxWidth: '900px' }}>
          <p className="hero-eyebrow">Istituto G.B. Montini</p>
          <h1 style={{ fontSize: '52px' }}>
            <span style={{ backgroundColor: '#001839', color: 'white', padding: '12px 24px', display: 'inline-block', marginRight: '8px' }}>Calendario &</span> Notizie
          </h1>
        </div>
      </section>

      {/* Comunicazioni Section */}
      <section style={{ backgroundColor: 'white', padding: '120px 80px 0 80px', minHeight: 'auto' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '32px', fontWeight: 900, color: '#001839', marginBottom: '20px', marginTop: 0, textTransform: 'uppercase' }}>
            Comunicazioni
          </h2>
          <p style={{ fontSize: '16px', color: '#333', lineHeight: 1.8, marginBottom: '30px', maxWidth: '800px' }}>
            Hai bisogno di informazioni o supporto? Contattaci: ti risponderemo il prima possibile.
          </p>
          <Link
            to="/contattaci"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', backgroundColor: '#34b8fe', color: '#001839', padding: '12px 28px', borderRadius: '24px', textDecoration: 'none', fontWeight: 600, fontSize: '15px', cursor: 'pointer' }}
          >
            Contattaci
          </Link>
        </div>
      </section>

      {/* Events Section */}
      <section style={{ backgroundColor: 'white', padding: '120px 80px', minHeight: 'auto' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '32px', fontWeight: 900, color: '#001839', marginBottom: '60px', marginTop: 0, textTransform: 'uppercase' }}>
            Prossimi eventi
          </h2>

          <a
            href="https://docs.google.com/document/d/1-adVi_9L5ps8qPD81Dl91wjAZ02HZxl7ziRFnhSfIwc/edit?hl=it&tab=t.0"
            target="_blank"
            rel="noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', backgroundColor: '#001839', color: 'white', padding: '14px 32px', borderRadius: '30px', textDecoration: 'none', fontWeight: 700, fontSize: '15px', margin: '-30px 0 50px 0' }}
          >
            Apri il calendario completo <i className="fas fa-arrow-up-right-from-square"></i>
          </a>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {events.map((event, index) => (
              <div
                key={index}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '120px 1fr',
                  gap: '40px',
                  alignItems: 'center',
                  backgroundColor: '#f8f9fa',
                  padding: '30px 40px',
                  borderRadius: '12px',
                }}
              >
                {/* Date Box */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                  <div style={{ fontSize: '18px', fontWeight: 600, color: '#0078bd', textTransform: 'uppercase', marginBottom: '8px' }}>
                    {event.date}
                  </div>
                  <div style={{ fontSize: '48px', fontWeight: 900, color: '#001839' }}>
                    {event.day}
                  </div>
                </div>

                {/* Event Content */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
                    <svg style={{ width: '20px', height: '20px', color: '#0078bd' }} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00-.293.707l-.001.003a1 1 0 101.414 1.414L10.414 9.5a1 1 0 00.293-.707V6z" clipRule="evenodd" />
                    </svg>
                    <span style={{ fontSize: '14px', color: '#666', fontWeight: 600 }}>
                      {event.when || (event.allDay ? 'Tutto il giorno' : event.time)}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '24px', fontWeight: 900, color: '#001839', margin: event.details || event.link ? '0 0 16px 0' : 0 }}>
                    {event.title}
                  </h3>
                  {event.details && (
                    <ul style={{ listStyle: 'none', padding: 0, margin: event.link ? '0 0 16px 0' : 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {event.details.map((d, i) => (
                        <li key={i} style={{ fontSize: '15px', color: '#333', lineHeight: 1.6 }}>{d}</li>
                      ))}
                    </ul>
                  )}
                  {event.link && <a
                    href={event.link}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      color: '#0078bd',
                      textDecoration: 'none',
                      fontWeight: 600,
                      fontSize: '14px',
                      cursor: 'pointer'
                    }}
                  >
                    {event.linkLabel || 'Scopri di più'}
                    <span style={{ fontSize: '18px' }}>→</span>
                  </a>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notizie Section */}
      <section style={{ backgroundColor: '#001839', padding: '120px 80px', minHeight: 'auto' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ marginBottom: '60px' }}>
            <h2 style={{ fontSize: '32px', fontWeight: 900, color: 'white', margin: 0, textTransform: 'uppercase' }}>
              Notizie
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px' }}>
            {[
              { title: 'Montiniadi 2026', date: '08/04/2026', readTime: '1 min read', image: 'Montiniadi 2026.png', link: '/montiniadi-2026' },
              { title: 'Centro Culturale Don Carlo Calori - 50 Anni di Montini', date: '08/04/2026', readTime: '1 min read', image: 'Centro Culturale Don Carlo Calori - 50 Anni di Montini.png', link: '/centro-culturale-50-anni' },
            ].map((article, index) => (
              <Link key={index} to={article.link} style={{ textDecoration: 'none', cursor: 'pointer' }}>
                <div
                  style={{
                    height: '480px',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    backgroundImage: `url("/${encodeURIComponent(article.image)}")`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    marginBottom: '20px'
                  }}
                ></div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', marginBottom: '8px' }}>
                  {article.date} · {article.readTime}
                </div>
                <h3 style={{ fontSize: '18px', fontWeight: 900, color: 'white', margin: 0, lineHeight: 1.4 }}>
                  {article.title}
                </h3>
              </Link>
            ))}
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
