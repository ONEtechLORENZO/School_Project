const regolamenti = [
  { label: 'Regolamento Scolastico', file: '/Regolamento-Scolastico-Istituto-G.B.-Montini_DEF.pdf' },
  { label: 'Regolamento organi collegiali', file: '/Regolamento%20di%20Istituto.pdf' },
]

export default function DocumentiSection() {
  return (
    <section className="documenti-section" style={{ flexWrap: 'wrap' }}>
      <h2>Documenti</h2>
      {regolamenti.map((r) => (
        <a key={r.label} className="documenti-button" href={r.file} target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
          <i className="fas fa-file-pdf"></i>
          {r.label}
        </a>
      ))}
    </section>
  )
}
