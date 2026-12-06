import { Link } from 'react-router-dom'
import heroBg from '../assets/hero-bg.png'

// Open Day dates, each linked to its own Google Form (public "viewform" links).
const openDayDates = [
  { label: '31 Ottobre', form: 'https://docs.google.com/forms/d/e/1FAIpQLScK9z92J6ht2ZoLi-H3OEA-xNiMlY_EPocGSBZ-PHwHC_pTQw/viewform' },
  { label: '28 Novembre', form: 'https://docs.google.com/forms/d/e/1FAIpQLSc28hYXe-YfqrMXeZSg62QZ5v20HqDi3AxXwcEp_FxCsZfCgA/viewform' },
  { label: '9 Gennaio', form: 'https://docs.google.com/forms/d/e/1FAIpQLSe0lfGdvyu3sh5iOHxQ_UswKFEjBK-2S7-H80Ku-F7iUpC6LA/viewform' },
]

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
      <div className="hero-content hero-openday-hero">
        <p className="hero-eyebrow">Istituto G.B. Montini</p>
        <h1 className="hero-openday-h1">
          <span>Montini Open Day</span>
        </h1>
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
          <span className="hero-openday-dates-label">Iscrizione -</span>
          {openDayDates.map((d) => (
            <a
              key={d.label}
              href={d.form}
              target="_blank"
              rel="noreferrer"
              className="hero-openday-date"
              title={`Prenota l'Open Day del ${d.label}`}
              style={{ textDecoration: 'underline', textUnderlineOffset: '4px' }}
            >
              {d.label}
            </a>
          ))}
        </div>
        <Link to="/iscrizioni" className="btn-crimson" style={{ fontSize: '17px', padding: '16px 34px' }}>
          Iscriviti al Montini &nbsp;<i className="fas fa-arrow-up-right-from-square" style={{ fontSize: '13px' }}></i>
        </Link>
      </div>
    </section>
  )
}
