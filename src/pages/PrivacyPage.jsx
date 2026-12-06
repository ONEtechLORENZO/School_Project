import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollTop from '../components/ScrollTop'

// Text: "MONTINI INFORMATIVA PRIVACY E COOKIE _SITO DEF.docx" (verbatim).
// Block types: string = paragraph; { alpha: [...] } = A), B)... list; { list: [...] } = bullet list.
const sections = [
  {
    title: 'Titolare del trattamento e modalità di contatto',
    blocks: [
      'La presente informativa è resa ai sensi dell’art. 13 del Regolamento UE n. 679/2016 (di seguito “GDPR”) da Milano 15 Società Cooperativa Sociale (di seguito, la “Cooperativa”), con sede in Milano, C.so di Porta Romana n. 105, che gestisce l’Istituto G. B. Montini (di seguito, l’“Istituto”) e il Centro Culturale Carlo Calori (di seguito, il “Centro”).',
      'La Cooperativa è il titolare del trattamento dei dati personali raccolti tramite questo sito (di seguito, il “Titolare”). L’informativa riguarda i dati di chi naviga sul sito, di chi presenta la domanda di iscrizione all’Istituto (genitori e alunni), di chi prenota gli open day dell’Istituto, di chi si iscrive ai corsi del Centro e di chi invia richieste di informazioni via e-mail.',
      'Il Titolare fornisce ai soggetti interessati ulteriori e più specifiche informative sul trattamento dei dati personali laddove diverse finalità sottostanti il trattamento dei dati lo richiedano.',
      'Per qualunque informazione relativa al trattamento dei dati personali o per esercitare i diritti previsti dal GDPR è possibile contattare il Titolare ai seguenti indirizzi e-mail: segreteria@istitutomontini.it, oppure segreteria@istitutomontinilcll.com.',
      'Il Responsabile della Protezione dei Dati (DPO) è contattabile ai seguenti indirizzi e-mail: dpo@istitutomontini.it, oppure dpo@istitutomontinilcll.com.',
    ],
  },
  {
    title: 'Tipologia dei dati trattati',
    blocks: [
      'Il Titolare tratta le seguenti tipologie di dati personali:',
      {
        alpha: [
          'dati di navigazione e cookie tecnici raccolti automaticamente quando si accede al sito “www.istitutomontini.it”. Durante la navigazione sul sito, vengono raccolte delle informazioni che, seppur non direttamente, potrebbero - attraverso elaborazioni e associazioni con dati detenuti da terzi - permettere l’identificazione dell’utente. Tra questi dati rientrano gli indirizzi IP, gli identificativi a dominio del PC utilizzato e altre informazioni relative al sistema operativo e all’ambiente informatico dell’utente. Per le informazioni sui cookie tecnici si rinvia al successivo paragrafo 8;',
          'dati forniti per la presentazione della domanda di iscrizione all’Istituto, attraverso il modulo online al quale si accede dal sito tramite un link esterno gestito dalla piattaforma “ScuolaPay”. Si tratta di: (i) dati identificativi, anagrafici e di contatto dei genitori o di chi esercita la responsabilità genitoriale; (ii) dati identificativi e anagrafici dell’alunno, per il quale è presentata la domanda; (iii) dati relativi alla salute dell’alunno;',
          'dati forniti per la partecipazione agli open day dell’Istituto, attraverso il modulo presente sul sito, con cui sono raccolti i dati identificativi (nome e cognome) e di contatto (indirizzo e-mail) della persona maggiorenne che esegue la prenotazione;',
          'dati forniti per l’iscrizione ai corsi del Centro, attraverso il modulo online al quale si accede dal sito e che rinvia alla piattaforma “Luma”, tramite la quale l’iscrizione avviene con l’acquisto del biglietto. Si tratta di: (i) dati identificativi e di contatto di chi si iscrive; (ii) dati relativi al corso scelto;',
          'dati forniti con l’invio di richieste di informazioni via e-mail agli indirizzi di posta elettronica presenti sul sito.',
        ],
      },
    ],
  },
  {
    title: 'Finalità del trattamento:',
    blocks: [
      'Il Titolare tratta i dati personali di cui al punto 2 A) per:',
      {
        list: [
          'garantire il corretto funzionamento tecnico del sito;',
          'consentire la normale navigazione e fruizione delle relative funzionalità;',
          'consentire il presidio e la sicurezza del sito rispetto ad attacchi informatici di terzi.',
        ],
      },
      'Il Titolare tratta i dati personali di cui al punto 2 B) per:',
      {
        list: [
          'ricevere e gestire la domanda di iscrizione dell’alunno all’Istituto, comprese le verifiche e le comunicazioni connesse;',
          'conoscere le condizioni di salute dell’alunno, informazione necessaria per l’adozione di specifiche misure di sostegno o strumenti di ausilio per gli alunni con disabilità, con disturbi specifici di apprendimento o con Bisogni Educativi Speciali; per la gestione delle assenze per malattia; per l’insegnamento domiciliare e ospedaliero a favore degli alunni affetti da gravi patologie; per la partecipazione alle attività sportive, alle visite guidate e ai viaggi di istruzione; in presenza di un regime alimentare differenziato dovuto a intolleranze, allergie o specifiche patologie; per predisporre gli interventi di assistenza e di primo soccorso necessari a tutelare la salute e l’incolumità degli alunni durante le attività scolastiche.',
        ],
      },
      'Il Titolare tratta i dati personali di cui ai punti 2 C) ed E) per:',
      {
        list: [
          'gestire la partecipazione agli open day ;',
          'rispondere a richieste di informazioni via e-mail;',
        ],
      },
      'Il Titolare tratta i dati personali di cui al punto 2 D) per:',
      {
        list: [
          'gestire l’iscrizione e la partecipazione ai corsi del Centro e inviare eventuali comunicazioni di servizio ai partecipanti.',
        ],
      },
    ],
  },
  {
    title: 'Base giuridica del trattamento',
    blocks: [
      'La base giuridica che rende legittimo il trattamento di dati personali per le sopra indicate finalità è:',
      {
        list: [
          'per i dati di cui al punto 2 A), inclusi i dati raccolti mediante cookie tecnici, la base giuridica è il perseguimento del legittimo interesse del Titolare ai sensi dell’art. 6, par. 1, lett. f) GDPR, volto ad assicurare il corretto funzionamento, la sicurezza e la fruibilità del sito web;',
          'punto 2 B), n. (i) e (ii), l’esecuzione di misure precontrattuali adottate su richiesta dell’interessato (art. 6, comma 1, lett. b, GDPR), essendo la domanda di iscrizione presentata dai genitori (o da chi esercita la responsabilità genitoriale) nell’interesse dell’alunno;',
          'punto 2 B), n. (iii), per i dati relativi alla salute degli alunni, il trattamento è effettuato per motivi di rilevante interesse pubblico nel settore dell\'istruzione e della formazione in ambito scolastico ai sensi dell\'art. 9, par. 2, lett. g) GDPR e dell\'art. 2-sexies, comma 2, lett. bb), del D.lgs. 196/2003. Il trattamento avviene inoltre in conformità alla normativa di settore relativa all\'inclusione scolastica degli alunni con disabilità (D. Lgs. 66/2017), con disturbi specifici dell\'apprendimento (Legge 170/2010 e D.M. 12/7/2011) e con bisogni educativi speciali (Direttiva MIUR 27/12/2012), nonché alla normativa diretta a garantire la tutela della salute e della sicurezza degli studenti nell\'ambito delle attività scolastiche. Ai sensi dell\'art. 6, par. 1, lett. c), GDPR, il trattamento è inoltre necessario per adempiere agli obblighi legali cui è soggetto il Titolare.',
          'punti 2 C) ed E), per le richieste di informazioni e per la partecipazione agli open day dell’Istituto, l’esecuzione di misure precontrattuali adottate su richiesta dell’interessato (art. 6, comma 1, lett. b, GDPR);',
          'punto 2 D), l’esecuzione del contratto di iscrizione al corso di cui l’interessato è parte (art. 6, comma 1, lett. b, GDPR).',
        ],
      },
    ],
  },
  {
    title: 'Natura del conferimento dei dati',
    blocks: [
      'Il conferimento dei dati di cui al punto 2 A) è connesso al funzionamento tecnico del sito: tali dati sono acquisiti automaticamente dai sistemi informatici e la loro mancata acquisizione impedisce la navigazione.',
      'Il conferimento dei dati di cui al punto 2 B), n. (i) e (ii), è necessario per ricevere e gestire la domanda di iscrizione: il mancato conferimento dei dati indicati come obbligatori nel modulo ne impedisce la gestione.',
      'Il conferimento dei dati di cui al punto 2 B), n. (iii) relativi alla salute dell’alunno è facoltativo (salvo i casi in cui sia necessario in base alla normativa di settore); tuttavia, la mancata comunicazione delle informazioni necessarie all\'adozione di misure di inclusione scolastica, assistenza, tutela della salute o sicurezza dell\'alunno potrebbe impedire alla scuola di predisporre gli interventi e gli accorgimenti richiesti dalla normativa applicabile o necessari per la corretta gestione delle attività scolastiche.',
      'Per i dati relativi alla salute dell’alunno, il Titolare adotta le seguenti garanzie specifiche:',
      {
        list: [
          'vengono raccolti esclusivamente i dati pertinenti e limitati a quanto necessario rispetto alle finalità perseguite, nel rispetto del principio di minimizzazione di cui all\'art. 5, comma 1, lett. c), GDPR;',
          'i dati sono accessibili solo al personale appositamente autorizzato e istruito che ne ha necessità per le finalità indicate;',
          'i dati non sono diffusi e non sono utilizzati ai fini della valutazione della domanda di iscrizione;',
          'i dati sono trattati con misure di sicurezza tecniche e organizzative adeguate ai sensi dell’art. 32 GDPR, anche da parte del Responsabile del trattamento;',
          'i dati sono conservati per il tempo strettamente necessario e cancellati in caso di mancato perfezionamento dell’iscrizione.',
        ],
      },
      'Il conferimento dei dati di cui ai punti 2 C) ed E) è facoltativo; tuttavia, il mancato conferimento dei dati indicati come obbligatori nei form (o comunque necessari a dare seguito alla richiesta) rende impossibile rispondere alla richiesta e gestire la partecipazione all’evento.',
      'Il conferimento dei dati di cui al punto 2 D) è necessario per l’iscrizione ai corsi: il mancato conferimento ne rende impossibile la conclusione.',
    ],
  },
  {
    title: 'Tempo di conservazione dei dati personali',
    blocks: [
      'I dati potranno essere trattati attraverso strumenti manuali e informatici e solo per il raggiungimento delle finalità di trattamento indicate. In ogni caso, i dati saranno trattati in modo da garantirne la sicurezza e la riservatezza.',
      'Il Titolare conserva i dati personali solo per il tempo strettamente necessario a perseguire, nel rispetto della pertinente base giuridica, le finalità sopra individuate.',
      'In particolare, il Titolare conserva:',
      {
        list: [
          'i dati di navigazione, per un periodo di 12 mesi;',
          'i dati personali relativi alle richieste di informazioni inviate via e-mail per il tempo necessario a dare riscontro alla richiesta e, successivamente, per un periodo non superiore a 12 mesi',
          'i dati personali relativi alla domanda di iscrizione all’Istituto: in caso di accoglimento, per il tempo indicato nell’informativa specifica resa al momento dell’iscrizione dell’alunno; in caso di mancato perfezionamento dell’iscrizione, per un periodo non superiore a 1 mese dalla comunicazione di mancata accettazione della domanda;',
          'i dati personali relativi all’iscrizione ai corsi del Centro, per la durata del corso e, successivamente, per un periodo non superiore a 12 mesi, fatti salvi gli obblighi di conservazione contabile e fiscale previsti dalla legge;',
          'i dati personali degli iscritti alle giornate di Open Day per massimo di 12 mesi dalla data dell’evento.',
        ],
      },
    ],
  },
  {
    title: 'Soggetti autorizzati al trattamento e trasferimento dei dati',
    blocks: [
      'I dati saranno trattati dal personale del Titolare appositamente autorizzato al trattamento e sulla base delle istruzioni operative impartite dal Titolare stesso.',
      'Inoltre, il Titolare potrà comunicare i dati a soggetti terzi debitamente nominati Responsabili del trattamento ex art. 28 GDPR, che li tratteranno sulla base delle istruzioni impartite al fine di garantirne riservatezza e sicurezza. I dati vengono trattati all’interno dello Spazio Economico Europeo (SEE), ad eccezione dei dati di cui al punto 2 D), che possono essere trasferiti verso paesi terzi da Luma HQ Inc. Tale trasferimento avviene sulla base delle Clausole Contrattuali Standard approvate dalla Commissione europea. Qualora il Titolare dovesse decidere in futuro di effettuare ulteriori trasferimenti di dati al di fuori del SEE, il trasferimento avverrà nel pieno rispetto di quanto stabilito dal GDPR e sarà regolato da adeguate garanzie quali le Clausole Contrattuali Standard (SCC) approvate dalla Commissione Europea o le decisioni di adeguatezza.',
      'I dati di cui al punto 2 B) sono inseriti e gestiti tramite la piattaforma “ScuolaPay”, fornita da School Mission S.r.l., alla quale l’utente è rinviato dal sito. Per il trattamento dei dati necessari a formalizzare l’iscrizione, School Mission S.r.l. agisce in qualità di Responsabile del trattamento ai sensi dell’art. 28 GDPR, esclusivamente per conto del Titolare e secondo le istruzioni da questo impartite. Attraverso la stessa piattaforma le famiglie possono effettuare i pagamenti alla scuola: per il trattamento dei dati relativi ai pagamenti, School Mission S.r.l. agisce in qualità di autonomo titolare del trattamento, secondo la propria informativa privacy, alla quale si rinvia (https://gw-sp-v2.s3.eu-west-1.amazonaws.com/Informativa_Privacy_ScuolaPay_Consumer_Piattaforma_Web.pdf)',
      'I dati di cui al punto 2 D) relativi all’iscrizione ai corsi del Centro sono inseriti e gestiti tramite la piattaforma “Luma”, fornita da Luma HQ Inc., alla quale l’utente è rinviato dal sito. Tale società agisce in qualità di Responsabile del trattamento ai sensi dell’art. 28 GDPR per la gestione delle iscrizioni ai corsi del Centro e tratta i dati esclusivamente per conto del Titolare e secondo le istruzioni da questo impartite. Per il pagamento del biglietto la stessa società agisce, invece, in qualità di autonomo titolare del trattamento, secondo la propria informativa privacy (disponibile al link: https://luma.com/privacy-policy)',
      'Il Titolare non adotta processi decisionali automatizzati, compresa la profilazione, di cui all’art. 22 GDPR.',
    ],
  },
  {
    title: 'Cookie e altri strumenti di tracciamento',
    blocks: [
      'Il sito utilizza esclusivamente cookie tecnici, necessari al corretto funzionamento del sito, alla navigazione e alla gestione della sessione.',
      'Il sito non utilizza cookie di profilazione né altri strumenti di tracciamento non tecnici.',
      'Poiché il sito utilizza esclusivamente cookie tecnici, non è richiesto il consenso dell’utente per la loro installazione e non viene mostrato alcun banner cookie.',
      'L’utente può comunque gestire, bloccare o eliminare i cookie attraverso le impostazioni del proprio browser. La disattivazione dei cookie tecnici potrebbe compromettere o rendere non disponibili alcune funzionalità del sito.',
      'Quando l’utente è rinviato alle piattaforme esterne “ScuolaPay” e “Luma”, i cookie eventualmente installati da tali piattaforme sono disciplinati dalle informative dei rispettivi gestori, richiamate al punto 7.',
    ],
  },
  {
    title: 'Diritti dell’interessato',
    blocks: [
      'Ai sensi del GDPR l’interessato è titolare dei seguenti diritti, che può esercitare nei limiti e nelle forme previste dagli artt. 15 a 22 del GDPR:',
      {
        list: [
          'chiedere l’accesso ai dati personali, la rettifica di quelli che dovessero risultare inesatti nonché l’integrazione dei dati personali incompleti;',
          'ottenere la cancellazione dei dati personali, salvo che il trattamento sia necessario per l’adempimento di un obbligo legale previsto dalla normativa nazionale o dell’Unione europea o per l’accertamento, l’esercizio o la difesa di un diritto in sede giudiziaria;',
          'ottenere la limitazione del trattamento dei dati personali che lo riguardano;',
          'chiedere al Titolare la portabilità dei dati, ossia ricevere in un formato strutturato e di uso comune i dati personali che lo riguardano, e ottenerne la trasmissione a un altro titolare del trattamento senza impedimenti (ove ricorrano i presupposti di cui all’art. 20 GDPR);',
          'opporsi in qualsiasi momento, per motivi connessi alla propria situazione particolare, al trattamento dei dati personali fondato sul legittimo interesse del Titolare (punto 2 A));',
          'proporre reclamo all’autorità di controllo competente ossia il Garante per la Protezione dei dati Personali.',
        ],
      },
      'Per esercitare tali diritti, l’interessato può contattare direttamente il Titolare, scrivendo ai recapiti sopra indicati. I diritti relativi ai dati personali degli alunni minorenni sono esercitati dai genitori o da chi ne esercita la responsabilità genitoriale.',
      'Il Titolare si impegna a fornire all’interessato le informazioni relative all’azione intrapresa riguardo a una richiesta di esercizio dei diritti senza ingiustificato ritardo e comunque entro un mese dal ricevimento della richiesta, prorogabile di due mesi in caso di particolare complessità o numero delle richieste (art. 12, par. 3, GDPR).',
      'Qualora ravvisasse una violazione dei suoi diritti, l’interessato può rivolgersi all’autorità di controllo competente ai sensi dell’art. 77 GDPR. Resta salva la possibilità di rivolgersi direttamente all’autorità giudiziaria.',
    ],
  },
]

const linkStyle = { color: '#0078bd', textDecoration: 'underline', wordBreak: 'break-all' }

// Turns e-mail addresses and URLs inside the text into clickable links.
function withLinks(text) {
  const parts = text.split(/(https?:\/\/[^\s)]+|[\w.-]+@[\w-]+\.[\w.-]*\w)/g)
  return parts.map((part, i) => {
    if (/^https?:\/\//.test(part)) {
      return <a key={i} href={part} target="_blank" rel="noreferrer" style={linkStyle}>{part}</a>
    }
    if (/^[\w.-]+@[\w-]+\.[\w.-]*\w$/.test(part)) {
      return <a key={i} href={`mailto:${part}`} style={linkStyle}>{part}</a>
    }
    return part
  })
}

const pStyle = { fontSize: '16px', lineHeight: 1.8, color: '#333', margin: '0 0 16px 0', textAlign: 'justify' }

function Block({ block }) {
  if (typeof block === 'string') return <p style={pStyle}>{withLinks(block)}</p>
  const isAlpha = Boolean(block.alpha)
  const items = block.alpha || block.list
  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 16px 0' }}>
      {items.map((item, i) => (
        <li key={i} style={{ ...pStyle, display: 'flex', gap: '12px', margin: '0 0 12px 0' }}>
          <span style={{ flexShrink: 0, fontWeight: 700, color: '#001839', minWidth: isAlpha ? '24px' : '12px' }}>
            {isAlpha ? `${String.fromCharCode(65 + i)}.` : '–'}
          </span>
          <span>{withLinks(item)}</span>
        </li>
      ))}
    </ul>
  )
}

export default function PrivacyPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Navbar />

      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.35) 100%), url(/Chi%20Siamo%20333.png)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 15%',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="hero-content" style={{ maxWidth: '900px' }}>
          <p className="hero-eyebrow">Trasparenza</p>
          <h1 style={{ fontSize: '52px' }}>
            <span style={{ backgroundColor: '#001839', color: 'white', padding: '12px 24px', display: 'inline-block', marginRight: '8px' }}>Privacy</span> e Cookie Policy
          </h1>
        </div>
      </section>

      <section style={{ backgroundColor: 'white', padding: '80px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '28px', fontWeight: 900, color: '#001839', margin: '0 0 40px 0', lineHeight: 1.3 }}>
            Informativa sul trattamento dei dati personali e sui cookie – Sito internet
          </h2>

          {sections.map((s, i) => (
            <div key={i} id={`sezione-${i + 1}`} style={{ marginBottom: '40px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 900, color: '#001839', margin: '0 0 16px 0' }}>
                {i + 1}. {s.title}
              </h3>
              {s.blocks.map((b, j) => <Block key={j} block={b} />)}
            </div>
          ))}
        </div>
      </section>

      <Footer />
      <ScrollTop />
    </>
  )
}
