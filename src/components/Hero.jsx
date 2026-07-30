import { Link } from 'react-router-dom'
import heroBg from '../assets/hero-bg.png'

// Open Day dates shown as plain labels (no links).
const openDayDates = ['7 Novembre', '28 Novembre', '09 Gennaio']

export default function Hero() {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.45) 40%, rgba(0,0,0,0.05) 100%), url(${heroBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center 35%',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="hero-content">
        <p className="hero-eyebrow">Istituto G.B. Montini</p>
        <h1>
          <span>Dove il sapere</span><br />
          prende forma
        </h1>
        <p className="hero-sub">
          Scegli tra Liceo Classico e Liceo Linguistico Economico Giuridico: la tua formazione,
          la nostra missione.
        </p>
        <Link to="/iscrizioni" className="btn-crimson" style={{ fontSize: '17px', padding: '16px 34px' }}>
          Iscriviti al Montini &nbsp;<i className="fas fa-arrow-up-right-from-square" style={{ fontSize: '13px' }}></i>
        </Link>
      </div>

      <aside className="hero-openday">
        <h2 className="hero-openday-title">Montini Open Day</h2>
        <p className="hero-openday-lead">Iscriviti all’Open Day dell’Istituto Montini.</p>
        <ul className="hero-openday-list">
          <li>Quando? Dalle ore 10.00 indicativamente fino alle 12.00.</li>
          <li>Dove? In Corso di Porta Romana 105.</li>
          <li>
            Chi incontrerete? Il Rettore, il Presidente della Cooperativa, la Presidenza,
            i professori, gli alunni e gli ex studenti.
          </li>
          <li>Vogliamo raccontarvi il nostro sogno: VI ASPETTIAMO!</li>
          <li>Per iscriversi è necessario compilare il modulo per una delle date disponibili:</li>
        </ul>
        <div className="hero-openday-dates">
          <span className="hero-openday-dates-label">Iscrizione</span>
          {openDayDates.map((label) => (
            <span key={label} className="hero-openday-date">
              {label}
            </span>
          ))}
        </div>
      </aside>
    </section>
  )
}
