import { Link } from 'react-router-dom'

// Open Day dates. Edit here to add/remove/adjust — the layout follows the data.
const openDays = [
  { day: '07', month: 'Novembre', year: '2026' },
  { day: '28', month: 'Novembre', year: '2026' },
  { day: '09', month: 'Gennaio', year: '2027' },
]

export default function OpenDaysSection() {
  return (
    <section className="openday">
      <div className="openday-inner">
        <p className="openday-eyebrow">Vieni a conoscerci</p>
        <h2 className="openday-title">Open Day al Montini</h2>
        <p className="openday-sub">
          Tre appuntamenti per scoprire il Liceo Classico e il Liceo Linguistico Economico
          Giuridico: incontra docenti e studenti, visita la scuola e vivi da vicino la nostra
          proposta educativa.
        </p>

        <div className="openday-grid">
          {openDays.map((d) => (
            <div className="openday-card" key={`${d.day}-${d.month}-${d.year}`}>
              <span className="openday-day">{d.day}</span>
              <span className="openday-month">{d.month}</span>
              <span className="openday-year">{d.year}</span>
            </div>
          ))}
        </div>

        <Link to="/contattaci" className="openday-btn">
          Prenota la tua visita <i className="fas fa-arrow-right"></i>
        </Link>
      </div>
    </section>
  )
}
