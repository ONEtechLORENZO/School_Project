import DocumentPage from '../components/DocumentPage'

export default function BilancioPage() {
  return (
    <DocumentPage
      eyebrow="Cooperativa Milano 15"
      highlight="Bilancio"
      title="della Cooperativa"
      heroImage="/Cooperativa%20Milano%2015.png"
      intro={[
        'Il bilancio di esercizio della Milano 15 – Società Cooperativa Sociale, ente gestore dell\'Istituto G.B. Montini.',
      ]}
      documents={[
        { title: 'Bilancio Cooperativa Milano 15', href: 'https://drive.google.com/file/d/1B_AMhMkgpPxQcfqwbdJBx9ex7iCSyucs/view?usp=sharing' },
      ]}
    />
  )
}
