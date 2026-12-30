import logoNuvola from '../assets/logo1.png'
import logoChiesaMilano from '../assets/logo2.png'
import logoMim from '../assets/logo-mim.png'
import logoUnica from '../assets/logo-unica.svg'

const links = [
  {
    src: logoNuvola,
    alt: 'Nuvola – Registro elettronico',
    // nuvola.madisoft.it starts the login itself. The long link in the request had a
    // one-time "state" value in it, which can fail with an error once it is stale.
    href: 'https://nuvola.madisoft.it/',
  },
  { src: logoChiesaMilano, alt: 'Chiesa di Milano', href: 'https://www.chiesadimilano.it/' },
  { src: logoMim, alt: "MIM – Ministero dell'Istruzione e del Merito", href: 'https://www.mim.gov.it/web/guest/home' },
  { src: logoUnica, alt: 'UNICA – Piattaforma del Ministero', href: 'https://unica.istruzione.gov.it/portale/it/home' },
]

export default function LogoBar() {
  return (
    <div className="logo-bar">
      {links.map((l) => (
        <a className="logo-bar-item" key={l.alt} href={l.href} target="_blank" rel="noreferrer" aria-label={l.alt}>
          <img src={l.src} alt={l.alt} />
        </a>
      ))}
    </div>
  )
}
