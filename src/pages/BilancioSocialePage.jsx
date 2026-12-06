import DocumentPage from '../components/DocumentPage'

// To publish the document: put the PDF in /Public and set `href` below,
// e.g. href: '/Bilancio-sociale-2025.pdf'
export default function BilancioSocialePage() {
  return (
    <DocumentPage
      eyebrow="Trasparenza · Cooperativa Milano 15"
      highlight="Bilancio"
      title="sociale 2025"
      heroImage="/Cooperativa%20Milano%2015.png"
      intro={[
        'Il bilancio sociale 2025 della Milano 15 – Società Cooperativa Sociale, ente gestore dell\'Istituto G.B. Montini, pubblicato ai sensi dell\'art. 9, comma 2, del D.Lgs. 112/2017.',
      ]}
      documents={[
        { title: 'Bilancio sociale 2025 – Milano 15 Società Cooperativa Sociale', href: null },
      ]}
    />
  )
}
