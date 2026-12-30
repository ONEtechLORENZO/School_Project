import DocumentPage from '../components/DocumentPage'

// The school publishes circulars on its own by uploading them to a shared Google Drive folder.
// Paste the folder's sharing link here. While it is empty, the button shows "(in arrivo)".
const CIRCOLARI_FOLDER_URL = ''

export default function CircolariPage() {
  return (
    <DocumentPage
      eyebrow="Comunicazioni"
      highlight="Circolari"
      title="dell'Istituto"
      heroImage="/circolari-hero.jpg" // compressed copy of calender2.png
      split
      introTitle="Le circolari per studenti e famiglie"
      intro={[
        'In questa pagina trovate le circolari dell\'Istituto G.B. Montini rivolte a studenti e famiglie.',
        'Le nuove circolari vengono pubblicate di volta in volta nella cartella qui sotto.',
      ]}
      documents={[
        { title: 'Apri la cartella delle circolari', href: CIRCOLARI_FOLDER_URL || undefined },
      ]}
    />
  )
}
