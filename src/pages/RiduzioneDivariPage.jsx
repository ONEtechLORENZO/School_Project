import DocumentPage from '../components/DocumentPage'

export default function RiduzioneDivariPage() {
  return (
    <DocumentPage
      eyebrow="Bandi e progetti"
      highlight="Riduzione dei divari"
      title="negli apprendimenti"
      heroImage="/hero-riduzione-divari.jpg"
      heroSize="48px"
      split
      introTitle="Riduzione dei divari negli apprendimenti"
      intro={[
        <>Scarica il resoconto sul bando <strong>Riduzione dei divari negli apprendimenti e contrasto alla dispersione scolastica</strong></>,
      ]}
      documents={[
        { title: 'Riduzione dei divari', href: 'https://www.istitutomontini.it/wp-content/uploads/2026/03/Riduzione-dei-divari-negli-apprendimenti.docx' },
      ]}
    />
  )
}
