import DocumentPage from '../components/DocumentPage'

export default function PN2127Page() {
  return (
    <DocumentPage
      eyebrow="Bandi e progetti"
      highlight="PN 2021-2027"
      title="Scuola e competenze"
      heroImage="/hero-pn-2021-2027.jpg"
      split
      introTitle="PN Scuola e competenze 2021-2027"
      intro={[
        'In questa pagina sono pubblicati i materiali relativi al progetto realizzato dall\'Istituto G.B. Montini nell\'ambito del Programma Nazionale "Scuola e competenze" 2021-2027.',
      ]}
      documents={[
        { title: 'Materiali del progetto PN 2021-2027' },
      ]}
    />
  )
}
