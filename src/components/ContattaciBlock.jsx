import { useState } from 'react'
import { Link } from 'react-router-dom'

// ─────────────────────────────────────────────────────────────
//  Delivery: FormSubmit (https://formsubmit.co) relays submissions by email —
//  no account, no keys, works from static hosting. ONE-TIME ACTIVATION: the
//  very first submission sends an activation email to the recipient below;
//  after they click "Activate", every submission is delivered to their inbox.
// ─────────────────────────────────────────────────────────────
// Production recipient. NOTE: a new recipient must click FormSubmit's one-time
// "Activate Form" email (sent on the first submission) before delivery starts.
const FORM_RECIPIENT = 'fabrizio.fassini@istitutomontinilcll.com'
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${FORM_RECIPIENT}`

// Fallback if the relay is unreachable (opens the visitor's mail app).
const RECIPIENTS = FORM_RECIPIENT

export default function ContattaciBlock() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefono: '',
    messaggio: '',
    spam: ''
  })
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    if (error) setError('')
  }

  const resetForm = () =>
    setFormData({ nome: '', email: '', telefono: '', messaggio: '', spam: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    // Anti-spam: must be exactly 5, otherwise do NOT send.
    if (formData.spam.trim() !== '5') {
      setError('Verifica anti-spam non corretta: la risposta a 3+2 è 5.')
      return
    }
    setError('')

    // Preferred path: FormSubmit relays the submission straight to the inbox.
    setSending(true)
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          'Nome e Cognome': formData.nome,
          // FormSubmit uses the "email" field as the Reply-To address.
          email: formData.email,
          Telefono: formData.telefono || '—',
          Messaggio: formData.messaggio,
          _subject: `Richiesta di contatto dal sito - ${formData.nome || 'Sito web'}`,
          _template: 'table',
          _captcha: 'false', // the form has its own anti-spam question above
        }),
      })
      if (!res.ok) throw new Error(`FormSubmit HTTP ${res.status}`)
      // FormSubmit can answer 200 with success:"false" (e.g. before activation) —
      // treat that as a failure too, so the visitor is never shown a false "sent".
      const out = await res.json()
      if (String(out.success) !== 'true') throw new Error(`FormSubmit: ${out.message || 'not delivered'}`)
      setSubmitted(true)
      resetForm()
      setSending(false)
      return
    } catch (err) {
      console.error('FormSubmit error:', err)
      setSending(false)
      // fall through to the mailto fallback below
    }

    // Fallback (relay unreachable): open the visitor's mail app.
    const subject = `Richiesta di contatto dal sito - ${formData.nome || 'Sito web'}`
    const body =
      `Nome e Cognome: ${formData.nome}\n` +
      `Email: ${formData.email}\n` +
      `Telefono: ${formData.telefono || '—'}\n\n` +
      `Messaggio:\n${formData.messaggio}\n`
    window.location.href =
      `mailto:${RECIPIENTS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSubmitted(true)
    resetForm()
  }

  return (
    <>
      {/* CONTATTACI INFO BLOCK */}
      <div className="contattaci-info-block">
        <h3 className="contattaci-main-title">Restiamo in contatto</h3>

        <div className="contattaci-info">
          <div className="contattaci-column">
            <div className="contattaci-item">
              <h4 className="contattaci-label">Numero di telefono</h4>
              <p className="contattaci-value">+39 025453975</p>
            </div>

            <div className="contattaci-item">
              <h4 className="contattaci-label">Lunedì-Venerdì:</h4>
              <p className="contattaci-value">8:00 – 16:00</p>
              <h4 className="contattaci-label">Sabato:</h4>
              <p className="contattaci-value">8:00 – 12:00</p>
            </div>

            <div className="contattaci-item">
              <h3 className="contattaci-section-title">Indirizzo</h3>
              <p className="contattaci-address">C.so di Porta Romana, 105 20122 Milano</p>
            </div>

            <div className="contattaci-item">
              <h3 className="contattaci-section-title">Social media</h3>
              <p className="contattaci-social">
                <a href="https://www.instagram.com/istitutomontini/" target="_blank" rel="noreferrer">Instagram: @istitutomontini</a>
              </p>
              <p className="contattaci-social">
                <a href="https://www.facebook.com/Istituto.Montini/?locale=it_IT" target="_blank" rel="noreferrer">Facebook: Istituto G.B. Montini</a>
              </p>
            </div>
          </div>

          <div className="contattaci-column">
            <div className="contattaci-item">
              <h4 className="contattaci-label">E-mail</h4>
              <a href="mailto:segreteria@istitutomontini.it" className="contattaci-value">segreteria@istitutomontini.it</a>
            </div>

            <div className="contattaci-item">
              <p className="contattaci-subtitle">Coordinatore didattico</p>
              <a href="mailto:salvatore.dambrosio@istitutomontini.it" className="contattaci-value">salvatore.dambrosio@istitutomontini.it</a>
            </div>

            <div className="contattaci-item">
              <p className="contattaci-subtitle">Preside Vicario (delegato ai nuovi inserimenti)</p>
              <a href="mailto:fabrizio.fassini@istitutomontini.it" className="contattaci-value" style={{ display: 'block' }}>fabrizio.fassini@istitutomontini.it</a>
            </div>

            <div className="contattaci-item">
              <p className="contattaci-subtitle">Per nuovi inserimenti</p>
              <a href="mailto:fabrizio.fassini@istitutomontinilcll.com" className="contattaci-value" style={{ display: 'block' }}>fabrizio.fassini@istitutomontinilcll.com</a>
            </div>

            <div className="contattaci-item">
              <p className="contattaci-subtitle">Vicepreside Giussani (responsabile educativo)</p>
              <a href="mailto:barbara.giussani@istitutomontini.it" className="contattaci-value">barbara.giussani@istitutomontini.it</a>
            </div>
          </div>
        </div>
      </div>

      {/* CONTATTACI FORM BLOCK */}
      <div className="contattaci-form-block">
        <div className="contattaci-form-wrapper">
          {submitted ? (
            <div className="contattaci-thankyou" style={{ textAlign: 'center', padding: '40px 20px', color: 'white' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>
                <i className="fas fa-circle-check" style={{ color: '#34b8fe' }}></i>
              </div>
              <h3 style={{ fontSize: '26px', fontWeight: 900, margin: '0 0 12px 0', color: 'white' }}>
                Grazie per averci contattato!
              </h3>
              <p style={{ fontSize: '16px', lineHeight: 1.7, margin: '0 auto 28px', maxWidth: '520px', color: 'rgba(255,255,255,0.85)' }}>
                Abbiamo ricevuto la tua richiesta. Ti risponderemo il prima possibile.
                Se la tua app di posta si è aperta, ricordati di premere <strong>Invia</strong> per completare l'invio.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                style={{ backgroundColor: '#34b8fe', color: '#001839', border: 'none', padding: '12px 28px', borderRadius: '30px', fontWeight: 700, fontSize: '15px', cursor: 'pointer' }}
              >
                Invia un altro messaggio
              </button>
            </div>
          ) : (
          <form onSubmit={handleSubmit} className="contattaci-form">
            <div className="form-row-two">
              <div className="form-group">
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Email*"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  placeholder="Numero di telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-group">
              <input
                type="text"
                id="nome"
                name="nome"
                placeholder="Nome e Cognome*"
                value={formData.nome}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <textarea
                id="messaggio"
                name="messaggio"
                placeholder="Messaggio*"
                value={formData.messaggio}
                onChange={handleChange}
                required
                className="form-textarea"
              ></textarea>
            </div>

            <div className="form-group">
              <p className="form-question">Verifica anti-spam: Quanto fa 3+2?*</p>
              <input
                type="text"
                name="spam"
                placeholder="La tua risposta"
                value={formData.spam}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>

            {error && (
              <p style={{ color: '#ffd2d2', backgroundColor: 'rgba(220,0,0,0.25)', padding: '10px 14px', borderRadius: '8px', fontSize: '14px', margin: '0 0 8px 0' }}>
                {error}
              </p>
            )}

            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.8)', lineHeight: 1.6, margin: '0 0 12px 0' }}>
              I dati inviati sono trattati secondo l'<Link to="/privacy-e-cookie-policy" style={{ color: '#34b8fe', textDecoration: 'underline' }}>informativa privacy</Link>.
            </p>

            <button type="submit" className="form-button" disabled={sending}>
              {sending ? 'Invio in corso…' : 'Invia'}
            </button>
          </form>
          )}
        </div>
      </div>
    </>
  )
}
