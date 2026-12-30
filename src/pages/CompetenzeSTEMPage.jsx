import DocumentPage from '../components/DocumentPage'

export default function CompetenzeSTEMPage() {
  return (
    <DocumentPage
      eyebrow="Bandi e progetti"
      highlight="Competenze STEM"
      title="e multilinguistiche"
      heroImage="/hero-competenze-stem.jpg"
      heroSize="48px"
      split
      introTitle="Competenze STEM e multilinguistiche"
      intro={[
        <>Scarica il resoconto sul bando <strong>Competenze STEM e multilinguistiche nelle scuole paritarie non commerciali (D.M. 65/2023)</strong></>,
      ]}
      documents={[
        { title: 'Competenze STEM', href: 'https://www.istitutomontini.it/wp-content/uploads/2026/03/Competenze-STEM.docx' },
      ]}
    />
  )
}
