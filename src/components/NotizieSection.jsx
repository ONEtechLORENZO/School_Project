import { Link } from 'react-router-dom'

const news = [
  {
    title: 'Calendario',
    subtitle: 'GLI APPUNTAMENTI DELLA SCUOLA',
    subtitleUppercase: true,
    href: 'https://docs.google.com/document/d/1-adVi_9L5ps8qPD81Dl91wjAZ02HZxl7ziRFnhSfIwc/edit?hl=it&tab=t.0',
  },
  {
    title: 'Centro Culturale Don Carlo Calori',
    subtitle: 'I corsi 2026-2027',
    subtitleUppercase: false,
    link: '/centro-culturale-don-carlo-calori',
  },
]

export default function NotizieSection() {
  return (
    <section className="notizie">
      <h2 className="notizie-title">Notizie in Evidenza</h2>
      <div className="notizie-grid">
        {news.map((item) => {
          const body = (
            <>
              <h3 className="notizie-card-title">{item.title}</h3>
              <div className="notizie-card-bottom">
                <p className={item.subtitleUppercase ? 'notizie-sub-upper' : 'notizie-sub'}>
                  {item.subtitle}
                </p>
                <i className="fas fa-arrow-right notizie-arrow-icon"></i>
              </div>
            </>
          )
          // External links (e.g. the Google Docs calendar) open in a new tab.
          return item.href ? (
            <a href={item.href} target="_blank" rel="noreferrer" className="notizie-card" key={item.title}>{body}</a>
          ) : (
            <Link to={item.link} className="notizie-card" key={item.title}>{body}</Link>
          )
        })}
      </div>
    </section>
  )
}
