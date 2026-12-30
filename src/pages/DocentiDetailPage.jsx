import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollTop from '../components/ScrollTop'
import VideoTour from '../components/VideoTour'

const docentiData = {
  'gianotti-patrizia': {
    name: 'Gianotti Patrizia',
    image: '/Gianotti-768x768.jpg',
    bio: [
      "Frequento il Liceo classico G.B. Montini e rimango affascinata sia dalla proposta educativa offerta da un uomo e sacerdote di rara cultura e lungimiranza, don Carlo Calori, fondatore nel 1976 dell’Istituto Superiore Milanese di Educazione e Cultura Cattolica e nel 1977 del Liceo Classico Giovanni Battista Montini, sia dalla scoperta della complessità e bellezza del mondo classico, l’amore per il quale mi accompagnerà negli anni a venire, così come l’esempio della passione profusa dai miei insegnanti per la trasmissione del sapere.",
      "Ottenuto il diploma di maturità, mi iscrivo all’Università degli Studi di Milano e frequento la Facoltà di Lettere Classiche, conseguendo la Laurea Magistrale con una tesi in Letteratura Greca, di cui è relatore il professor Dario Del Corno, dal titolo “Le Metamorfosi di Antonino Liberale”.",
      "Nel frattempo coltivo il mio sogno di poter finalmente dedicarmi anch’io all’educazione ed alla formazione culturale ed umana dei giovani, trasmettendo loro quelle conoscenze e quei valori che mi sono stati donati e che mi sento in dovere di condividere.",
      "Ottengo l’abilitazione all’insegnamento e, dopo una supplenza presso l’Istituto Maria Ausiliatrice di via Bonvesin de la Riva come Docente di italiano, storia e geografia presso la Scuola Secondaria di Primo Grado, vengo chiamata da don Carlo all’Istituto G.B. Montini con l’incarico di Docente di italiano, latino, greco, storia e geografia per il biennio della Scuola Secondaria di Secondo Grado.",
      "Credo fermamente nella validità del progetto educativo di questa scuola, sono profondamente grata per tutte le opportunità che mi sono state offerte e poiché – come ha affermato il Cardinal Angelo Scola – “Nella gratitudine la memoria trova una potente alleata. Difficilmente, infatti, perdiamo le cose di cui siamo veramente grati”, scelgo di non accettare la nomina in ruolo presso la scuola statale e sposo la causa del Montini. Qui attualmente insegno come Docente di lingua e letteratura latina e greca per il triennio della Scuola Secondaria di Secondo Grado, portando impresse nella mente e nel cuore le parole del nostro fondatore: “Dobbiamo educare i nostri ragazzi al senso critico e alla libertà; ma per arrivare alla libertà, occorre avere il coraggio dell’onestà e del sacrificio. Dobbiamo educarli a queste cose!”",
    ]
  },
  'emide-federica': {
    name: 'Emide Federica',
    image: '/Emide.jpg',
    bio: [
      "Dopo aver conseguito la maturità classica presso il liceo Montini, decido di intraprendere lo studio universitario di quelle lingue antiche che ho imparato a conoscere e amare fra i banchi di scuola.",
      "Inizia così il mio percorso accademico che culminerà con due lauree con lode in Lettere Antiche presso l’università degli studi di Pavia e in Scienze dell’Antichità presso l’università Cattolica del Sacro Cuore di Milano. A questo si aggiunge anche l’abilitazione all’insegnamento di materie letterarie presso le scuole secondarie di secondo grado nel mese di novembre 2025.",
      "Negli anni della mia formazione ho coltivato una passione totalizzante per le lingue antiche e per le loro letterature, al punto che subito dopo la laurea magistrale ho deciso di intraprendere la strada dell’insegnamento per accompagnare le future generazioni nella complessità e nella bellezza di queste discipline, che non sono altro che le nostre profonde radici identitarie.",
    ]
  },
  'manenti-diego': {
    name: 'Manenti Diego',
    image: '/Manenti.jpeg',
    bio: [
      "Dopo la maturità scientifica, mi laureo nel 2000 in Ingegneria delle Telecomunicazioni al Politecnico di Milano e, terminato il servizio civile con Caritas Ambrosiana, inizio il mio percorso professionale in azienda. Mi occupo del design e dei servizi di rete telefoniche private e pubbliche in tecnologia VoIP in qualità di Solution Engineer per società private di medie e grandi dimensioni, finché vinco un concorso per l’Università degli Studi di Milano ed entro nella Direzione ICT di Ateneo, assumendo la responsabilità dell’ufficio servizi di comunicazione voce e video. Al giro di boa dei primi vent’anni di azienda, avverto forte il richiamo di una piccola esperienza che avevo fatto appena dopo la laurea, quando insegnai matematica in un liceo saronnese in attesa del primo impiego. Ho pensato così di rimettermi in gioco in un contesto dove contassero le relazioni più delle mansioni e dove portare ai più giovani l’esperienza maturata nel tempo. Dal 2022 ho così scoperto grazie al Montini una seconda vita professionale, cui forse per troppo tempo non avevo lasciato spazio. Sono sposato con Marta e ho due bimbi, Pietro e Ester. Amo leggere e camminare, ritagliarmi spazi di silenzio e coltivare relazioni sincere.",
    ]
  },
  'pelullo-andreina': {
    name: 'Pelullo Andreina',
    image: '/Pelullo.jpeg',
    bio: [
      'Quaerite quod quaeritis, sed cum inveneritis, quaerite. Questa parafrasi della sensibilità agostiniana ha sempre animato la mia ricerca, sin dai sedici anni, quando ho letto le prime pagine di Filosofia; così dopo la maturità classica, presso il Liceo Manzoni di Milano, ho conseguito la laurea magistrale in Filosofia (110/110 con lode), presso l\'Università degli Studi, di Milano, dedicando la tesi a una lettura spirituale del Commento di Tommaso d\'Aquino ai "Nomi divini" dello Pseudo Dionigi Areopagita.',
      'Con il dulce pondus di colei che è ancilla Theologiae, ho varcato la soglia della Facoltà Teologica dell\'Italia Settentrionale, preparando la tesi di Baccellierato, sull\'azione e la passione del morire in Karl Rahner e la tesi di Licenza in Teologia morale, sulla mediazione culturale dell\'agire in Paul Ricoeur (30/30 Summa cum laude probatus).',
      'L\'insegnamento al Montini riflette la dinamica del Contemplata aliis tradere tomista. Collaboro inoltre con l\'Università Cattolica del Sacro Cuore di Milano, come cultrice della materia per gli esami di Teologia, con la Comunità Giovanni XXIII per le attività pastorali e con la Comunità Paolo VI per la segreteria amministrativa. Sono responsabile del SAE di Milano (Segretariato Attività Ecumeniche a partire dal dialogo ebraico cristiano).',
      'La passione per lo studio della Parola di Dio e la preghiera sono il cuore e il respiro (nel senso ebraico dei termini) del mio cammino.',
    ]
  },
  'mussi-luca': {
    name: 'Mussi Luca',
    image: '/Mussi.jpg',
    bio: [
      'Sono docente di fisica e matematica dal 2012, ma prima ancora sono uno che si fa molte domande (e non solo sugli esercizi). Dopo la laurea in Astrofisica ho iniziato a lavorare nella consulenza finanziaria, salvo capire in fretta che preferivo le leggi dell\'universo — e soprattutto le persone che cercano di capirle. Da qui nasce il mio modo di insegnare: rigoroso nei contenuti ma umano e leggero nell\'approccio, perché dietro ogni difficoltà c\'è quasi sempre più paura che mancanza di capacità.',
      'Nel mio percorso hanno avuto un ruolo importante anche diverse esperienze di volontariato in Africa. Dal 2015 collaboro con l\'associazione UnAltroMondo, con cui ho svolto due periodi di insegnamento in Mali: esperienze che continuano a influenzare il mio modo di stare in classe e di concepire la scuola come spazio di relazione, oltre che di apprendimento.',
      'Nel 2016 ho fondato PerCorsi, un centro di supporto allo studio. L\'esperienza extra-scolastica mi ha insegnato quanto contino la fiducia, l\'ascolto e la personalizzazione del percorso educativo. In classe e fuori cerco di trasmettere questo messaggio, alternando serietà e ironia, formule e metafore, calcoli e buon senso.',
      'Accanto ai contenuti disciplinari, considero centrale lo sviluppo di competenze trasversali, in particolare l\'uso consapevole della tecnologia e degli strumenti digitali. Credo che la scuola abbia il compito non solo di insegnare cosa usare, ma soprattutto come e perché farlo: aiutare gli studenti a orientarsi tra strumenti sempre più potenti, mantenendo spirito critico, autonomia e responsabilità, è per me una delle sfide educative più importanti per le generazioni future.',
    ]
  },
  'mastropietro-gianluca': {
    name: 'Mastropietro Gianluca',
    image: '/Mastropietro.png',
    bio: [
      'Dopo la maturità scientifica conseguita nel 2014 presso il liceo V. Sereni di Luino (Va), frequenta la facoltà di Lettere Classiche dell\'Università Cattolica del Sacro Cuore, che lo porta alla laurea triennale nel 2018.',
      'Seguirà due anni dopo, presso lo stesso ateneo, la laurea magistrale in Scienze dell\'Antichità (tesi finale: "Filippesi 2, 6 – l\'esegesi dei Padri greci dal I al IV secolo").',
      'Dopo una breve esperienza nella scuola statale (Liceo G. Parini di Seregno), approda al Liceo Montini, presso il quale insegna ininterrottamente dal settembre 2021.',
      'Negli anni ha unito allo studio e all\'insegnamento l\'impegno in oratorio e in parrocchia.',
    ]
  },
  'marino-marco': {
    name: 'Marino Marco',
    image: '/Marino-768x768.jpg',
    bio: [
      'Sono docente di Scienze Motorie e dello Sport presso l\'Istituto G.B. Montini di Milano, dove opero dal 2019. Dal 2024 affianco a questo incarico l\'attività di educazione motoria nella scuola dell\'infanzia Don Orione, contribuendo allo sviluppo motorio dei bambini in età prescolare.',
      'Dopo il diploma presso il liceo scientifico tecnologico Righi-Falcone, ho conseguito la laurea triennale in Scienze Motorie e dello Sport presso l\'Università Cattolica del Sacro Cuore, completando poi il mio percorso accademico con la laurea magistrale in Scienze dell\'attività fisica per il benessere presso l\'Università degli Studi di Milano.',
      'In precedenza ho lavorato come docente di Scienze Motorie nella scuola secondaria di primo grado Madre Bucchi e ho svolto attività di istruttore in diversi centri sportivi e riabilitativi, occupandomi di ginnastica posturale, riabilitazione funzionale, allenamento motorio e protocolli personalizzati.',
      'A partire dall\'anno accademico 2026–2027 avvierò una collaborazione presso il corso magistrale Elementi di pediatria e metodologie per l\'attività motoria nell\'infanzia dell\'Università Cattolica di Milano.',
    ]
  },
  'gerra-nicoletta': {
    name: 'Gerra Nicoletta',
    image: '/Gerra-768x769.jpg',
    bio: [
      'Fin da quando ho memoria, uno dei primi libri che ho letto è stata una raccolta di miti classici: trascorrevo ore immersa nelle storie di Teseo e il Minotauro, Achille ed Ettore, Pandora e il suo vaso, Giasone e la nave Argo. Questa passione infantile mi ha condotta naturalmente prima al Liceo classico Berchet e, dopo il conseguimento della maturità, alla Facoltà di Lettere Classiche dell\'Università degli Studi di Milano, dove ho ottenuto la laurea magistrale cum laude con una tesi in Antropologia del mondo antico dal titolo Circe e Simeta: magia divina e magia umana.',
      'Nel 2022 ho conseguito altresì l\'abilitazione all\'insegnamento delle Discipline letterarie, latino e greco. Negli anni successivi alla laurea ho avuto modo di coniugare l\'amore per le letterature classiche con la dimensione espressiva, frequentando il Laboratorio di Drammaturgia antica, guidato dal maestro Christian Poggioni e curato dalla prof.ssa Matelli, presso l\'associazione Kerkìs – Teatro Antico in Scena dell\'Università Cattolica del Sacro Cuore di Milano.',
      'L\'esperienza in ambito educativo, maturata grazie all\'adesione al movimento scoutistico AGESCI, insieme all\'attività di volontariato — dal Cantiere della Solidarietà in Moldavia con Caritas Ambrosiana all\'accompagnamento a Lourdes di persone con difficoltà fisiche e fragilità psicologiche con l\'associazione OFTAL Milano — ha contribuito ad avvicinarmi al mondo della formazione giovanile. In questo percorso, l\'insegnamento si è rivelato la naturale sintesi tra la mia passione per il mondo classico e l\'interesse per la dimensione pedagogica ed educativa.',
      'In classe cerco di trasmettere agli studenti il valore formativo del latino, del greco e della lingua italiana, che considero non solo strumenti di studio, ma vere e proprie occasioni di crescita intellettuale e personale. Credo fermamente che lo studio delle lingue classiche offra ai ragazzi non solo la possibilità di affinare il rigore logico e la sensibilità linguistica, ma soprattutto la capacità di interpretare testi e realtà con maggiore consapevolezza, in modo che tali discipline non siano considerate come un mero esercizio meccanico, ma come esperienza viva, capace di interrogare il nostro tempo e di stimolare domande autentiche su sé stessi e sul mondo, in un dialogo continuo tra il mondo antico e il presente. Accanto all\'insegnamento delle materie, considero fondamentale il rapporto educativo con gli studenti e la collaborazione con le famiglie, nella convinzione che la scuola, e soprattutto il Montini, sia una comunità in cui si cresce insieme attraverso la cultura, l\'ascolto e la responsabilità condivisa: accompagnare i ragazzi nel loro percorso liceale significa per me aiutarli a costruire strumenti culturali solidi, ma anche a sviluppare curiosità, responsabilità e fiducia nelle proprie capacità, grazie alla costruzione di un ambiente sereno e dialogante, in cui ciascuno possa sentirsi supportato nel proprio percorso di crescita.',
    ]
  },
  'd-ambrosio-salvatore': {
    name: 'D\'Ambrosio Salvatore',
    image: '/Dambrosio-768x768.jpg',
    bio: [
      'Nato a Milano nel 1967, insegna Storia e Filosofia al Liceo Montini dal 1999, e dal 2026 ricopre l\'incarico di Coordinatore Didattico dell\'Istituto (lo è stato dal 2021 al 2024 del Liceo Scientifico Paritario M.A. Cocchetti).',
      'In alcune occasioni è facilmente riconoscibile: in classe è tra i pochi (e invisi) insegnanti che "spiegano" anche l\'ultima ora dell\'ultimo giorno di scuola, illudendosi di non farlo per pedanteria ma perché ama trasmettere quello che pensa di aver capito di importante. In ufficio è quasi sempre accompagnato da qualche musica di sottofondo, dai violini irlandesi alle percussioni del Mali, perché davvero non saprebbe vivere senza musica. Nelle strade di Milano transita sempre rigorosamente in bicicletta o in cammino, dato che non sopporta la vita sedentaria.',
      'Ma nonostante a volte gli riesca difficile stabilire se lo entusiasmi di più la filosofia, la musica, la bicicletta o la poesia, quello che davvero lo appassiona, e nel quale sguazza come un pesce rosso nell\'acquario, è comprendere qualcosa e comunicarlo nel modo più chiaro possibile. Della sua difficoltà a costringersi in una sola casella reca indubbiamente traccia il suo percorso formativo e professionale: dopo essersi laureato in Filosofia nel 1994, ha conseguito nel 1995 il diploma triennale in Scienze Religiose, nel 2001 la laurea in Scienze dell\'educazione e nel 2003 ha concluso il biennio della Scuola Superiore per l\'Insegnamento Secondario (SSIS).',
      'Prima e parallelamente alla sua attività di insegnante e ai suoi studi, ha lavorato e lavora tuttora nel Terzo Settore, prima alla Cooperativa Lo Scrigno, di cui è socio fondatore, poi alla Cooperativa San Martino, confluita nella Cooperativa Farsi Prossimo dal 2011, della quale è stato consigliere di amministrazione dal 2011 al 2026. Da diversi anni svolge anche attività di insegnamento rivolte agli adulti, collaborando per la Dragan University Golden Age di Milano, l\'UTL di Gorgonzola (MI), l\'Associazione C. Maggi di Lesmo (MB), l\'UTE di Casatenovo (LC) e il Centro Culturale Carlo Calori, occupandosi prevalentemente di storia e di filosofia politica e morale. È sposato dal 1995 con Liliana ed è padre di Cosimo, Pietro e Carlo.',
    ]
  },
  'cimbro-ilves': {
    name: 'Cimbro Ilves',
    image: '/Cimbro-682x1024.jpg',
    bio: [
      'Laureato in Giurisprudenza all\'Università Statale di Milano e abilitato alla professione forense presso l\'Ordine degli Avvocati di Milano, ho maturato una solida esperienza negli uffici legali di istituti bancari e compagnie assicurative, occupandomi di attività di consulenza, gestione del contenzioso e analisi normativa.',
      'Questo percorso mi ha permesso di sviluppare un approccio rigoroso, analitico e orientato alla soluzione dei problemi, oltre a una conoscenza operativa delle dinamiche giuridiche nel settore finanziario e assicurativo.',
      'Dopo diversi anni in ambito aziendale, ho scelto di dedicarmi alla docenza nella scuola superiore, con l\'obiettivo di mettere a disposizione dei ragazzi competenze tecniche, metodo e senso critico.',
      'In classe porto un\'impostazione chiara del diritto, pratica e collegata alla realtà, cercando di trasformarlo in uno strumento di comprensione del mondo e di crescita personale.',
    ]
  },
  'caccia-daniela': {
    name: 'Caccia Daniela',
    image: '/Caccia.jpg',
    bio: [
      'Dopo aver conseguito il diploma di maturità classica presso il Liceo Classico A. Volta di Como, si è laureata con lode in Filosofia presso l\'Università Cattolica del Sacro Cuore di Milano.',
      'Dal 1991 sino al 2005 ha affiancato all\'attività di insegnante di Storia e filosofia quella concertistica in qualità di mezzosoprano-contralto nel Civico Coro da Camera di Milano, Civica Scuola di Musica, specializzato in musica da camera antica e contemporanea e diretto dal maestro Mino Bordignon.',
      'In qualità di responsabile del Centro Culturale don Carlo Calori, ha tenuto seminari in ambito storico-filosofico e conferenze e lezioni-concerto in collaborazione con la Gioventù musicale di Bergamo, biblioteche, centri culturali e istituzioni corali: Civico coro da Camera, Un Coro per Milano, Coro Filarmonico di Valle Seriana, Cantores Mundi di Borgosesia.',
      'Dal 1989 è docente di Storia e Filosofia presso il Liceo Classico G. B. Montini (Milano) e dall\'anno accademico 2012-2013 sino all\'anno accademico 2002-2021 ha tenuto un seminario presso la Dragan University Golden Age (Milano) dal titolo Protagonisti del pensiero occidentale. Dalla stagione teatrale 2016-2017 sino al 2019-2020 ha collaborato con il Teatro Carcano alla stesura di percorsi didattici e di approfondimento per gli spettacoli destinati alle scuole medie superiori.',
    ]
  },
  'beretta-elena': {
    name: 'Beretta Elena',
    image: '/Beretta-768x768.jpg',
    bio: [
      'Dopo il diploma in lingue straniere è rimasta lontana dall\'istituto Montini per soli quattro anni, il tempo necessario per conseguire una Laurea in Lingue e Letterature Straniere presso l\'Università Cattolica di Milano, un master in sceneggiatura televisiva e capire, dopo una breve esperienza a Roma sul set di Don Matteo, che la sua strada non era lì ma tra i banchi della scuola in cui aveva studiato.',
      'Dopo aver frequentato la scuola di specializzazione per ottenere l\'abilitazione all\'insegnamento, e aver fatto qualche esperienza come educatrice presso centro estivi e in alcune scuole medie come supporto al docente di sostegno, prende servizio presso l\'istituto Montini, nel quale insegna, prima al liceo linguistico e poi al liceo classico, dal 2003, con qualche breve sosta forzata (3) causa maternità.',
      'Da sempre alla ricerca di modalità innovative e coinvolgenti per l\'insegnamento della lingua inglese, unisce un\'impostazione metodologica tradizionale per strutturare in modo solido le conoscenze grammaticali e lessicali a modalità di trasmissione di contenuti attuali e accattivanti, tecniche di insegnamento innovative, utilizzo di supporti video, audio, giochi interattivi on line e off line di vario tipo per agganciare gli studenti e alleggerire la fatica insita nel percorso di apprendimento.',
      'Fortemente convinta dell\'importanza dell\'incontro con il parlante nativo per favorire una reale acquisizione della lingua viva, nel corso degli anni ha dato vita a progetti di vario tipo: scambi culturali, progetti Erasmus ed è stata una delle prime docenti a organizzare viaggi studio a Londra e soggiorni in famiglia a Dublino.',
    ]
  },
  'fabrizio-fassini': {
    name: 'Fabrizio Fassini',
    image: '/Fasso.jpg',
    bio: [
      'Nato fisicamente a Milano il 4 febbraio del 1986, nato culturalmente al liceo classico Beccaria dove si innamora in ordine di Omero, di Leopardi, di De Andrè e di Dante. Non li lascerà più, come testimoniano la tesi per la laurea triennale (Incanto e disincanto nella poesia per musica di Fabrizio De Andrè, 108/110) e quella per la specialistica in Lettere Moderne (l\'Ulisse di Omero in Pascoli, un eroe moderno, 110 e lode/110). Si discosterà dalla classicità solo costretto, per la tesi per l\'Abilitazione all\'insegnamento (99/100 nel 2015) che lo porterà ad ammirare lo Stupor mundi Federico II.',
      'Il suo parroco dice spesso che in oratorio "gli manca solo di dir Messa". Negli anni è stato ed è tuttora animatore, educatore, membro del Consiglio Pastorale e d\'Oratorio, allenatore, direttore sportivo, responsabile dell\'oratorio estivo e tutor dei catechisti. Dal 2009 al 2013 ha curato il doposcuola presso l\'Istituto Madre Bucchi, dove ha avuto la fortuna e l\'onore di incontrare Jacopo, un bambino speciale che con la sua semplicità e il suo affetto gli ha cambiato la vita.',
      'Dopo qualche supplenza qua e là ha lavorato dal 2013 al 2023 presso l\'Istituto Zaccaria e dal 2013 ad oggi stabilmente presso l\'Istituto Montini, di cui oggi è Preside Vicario, dove insegna Italiano, Latino, Storia e (qualche volta) Geografia. Nel frattempo ha collaborato con testate giornalistiche online per scrivere di uno dei suoi grandi amori, il Milan, e con case editrici religiose per la redazione di sussidi per giovani e per adolescenti. Ha pubblicato nel 2022 con TAU editrice il suo primo romanzo, Madre ho imparato l\'amore.',
      'Se la cava con l\'inglese, molto meno con la matematica. Ama la storia greca, detesta la Juve. Potrebbe parlare per ore di Ulisse, di politica e di ciclismo. Nonostante i primi, molti, capelli bianchi gioca ancora a calcio nella squadra del suo quartiere ma non andate a vederlo perché non lo riconoscereste. Non sa nuotare, ma prima o poi imparerà. Non sa sciare e non imparerà. È felicemente sposato con Irene e ha due meravigliosi bambini.',
    ]
  },
  'terry-costanzo': {
    name: 'Terry Costanzo',
    image: '/Costanzo-768x768.jpg',
    bio: [
      'Toscana di origine nata a Prato nel 1975, milanese di adozione dal 2002. Terry Costanzo, docente di Scienze con una formazione scientifica e un percorso professionale che unisce scuola, ricerca e ambito farmaceutico. Dopo la laurea in Chimica e Tecnologia Farmaceutica presso l\'Università di Firenze, ho maturato un\'esperienza significativa nel mondo delle sperimentazioni cliniche, lavorando come CRA e CRA Coordinator sia in aziende strutturate come Novartis Pharma sia come freelance in contesti internazionali complessi.',
      'Nel corso di questi anni ho seguito numerosi trial clinici di fase 3 e 4 in ambito pediatrico, cardiovascolare, dermatologico e osteoarticolare, coordinando studi multicentrici, gestendo farmaci sperimentali, partecipando a teleconference internazionali e occupandomi della progettazione di strumenti operativi specifici per gli studi. Un lavoro rigoroso, preciso e ad alta responsabilità, che mi ha insegnato il valore dell\'organizzazione, del lavoro in team e dell\'attenzione al dettaglio.',
      'Dal 2013 ho scelto di portare questa esperienza nel mondo della scuola, diventando insegnante di Scienze e Chimica nella scuola secondaria. Dal 2014 insegno stabilmente presso l\'Istituto Montini di Milano, dove affianco alla didattica tradizionale un approccio pratico, laboratoriale e attento allo sviluppo del pensiero critico degli studenti. Ho partecipato anche alle commissioni per gli esami preliminari di Stato per la materia Chimica, consolidando ulteriormente il mio ruolo professionale in ambito educativo.',
      'Credo molto nella formazione continua: ho conseguito l\'abilitazione professionale come farmacista, una certificazione Good Clinical Practice in lingua inglese a Berlino, il certificato EIPASS per le competenze informatiche e, più recentemente, una formazione specifica sul debate matematico, che utilizzo per stimolare il confronto e l\'argomentazione in classe. Accanto al lavoro, coltivo da anni un forte impegno nel sociale: sono presidente dell\'associazione "Amici per crescere", che dal 2006 sostiene ragazzi affidati ai servizi sociali dal Tribunale dei Minori. Un\'esperienza che considero parte integrante del mio percorso umano e professionale. In sintesi, mi definisco una persona curiosa, affidabile e appassionata, con una formazione scientifica solida e una naturale vocazione educativa, capace di muoversi con competenza sia nei contesti accademici sia in quelli applicativi e relazionali.',
    ]
  },
  'aiello-lorenzo': {
    name: 'Aiello Lorenzo',
    image: '/Lorenzo%20Aiello.png',
    bio: [
      'Dopo la maturità classica, decido di proseguire gli studi universitari con l\'idea chiara di seguire la passione che mi ha acceso sin da piccolo: la storia. Conseguita la triennale in Storia all\'Università degli Studi di Milano con una votazione di 110 e lode, completo il mio iter universitario presso il medesimo ateneo, ottenendo la laurea magistrale in Scienze Storiche in Storia Contemporanea. Durante la magistrale svolgo anche un Erasmus alla Stockholm University, grazie al quale entro in contatto con nuove metodologie di ricerca e di didattica storica. Il percorso di studi accademici termina con la pubblicazione di un articolo su Storia Urbana, rivista accademica di fascia A, derivato dai risultati ottenuti dalla mia tesi di ricerca magistrale.',
      'L\'esperienza nel mondo delle risorse umane mi ha fatto capire che la mia vera vocazione era altrove: l\'insegnamento. Entrare a far parte del Montini come docente di storia e filosofia rappresenta una sfida, ma anche e soprattutto l\'opportunità straordinaria di poter coniugare la passione per la storia con la vocazione dell\'insegnamento.',
      'In classe cerco di insegnare la storia non come una successione di eventi e date, ma come uno strumento efficace per affrontare il mondo in cui viviamo: dal riconoscere le fake news tramite l\'analisi delle fonti al distinguere un fatto da un\'opinione.',
    ]
  },
  'ercoli-elisa': {
    name: 'Ercoli Elisa',
    image: '/ELISA%20ERCOLI.png',
    bio: [
      'Dopo aver conseguito la laurea triennale in Lingue e Letterature Straniere (L-12) e la laurea magistrale in Lingue e Letterature Moderne Europee e Americane (LM-37), ho consolidato la mia passione per il mondo linguistico e l\'insegnamento, completando successivamente il percorso con master abilitante in didattica della lingua.',
      'Oggi lavoro come docente di inglese e spagnolo nella scuola secondaria, un ruolo che mi permette di unire la passione per le lingue all\'educazione e alla guida delle nuove generazioni. Nel corso della mia esperienza professionale ho avuto l\'opportunità di coordinare soggiorni studio all\'estero per i ragazzi, accompagnandoli in esperienze formative fondamentali per la loro crescita linguistica e personale.',
      'Parallelamente all\'insegnamento, dal 2023 sono educatrice cinofila certificata: un percorso nato dall\'amore per i cani e dal desiderio di comprendere a fondo la comunicazione e la relazione con loro.',
    ]
  },
  'macrelli-laura': {
    name: 'Macrelli Laura',
    image: '/LAURA%20MACRELLI.png',
    bio: [
      'Laureata in Lingue e Letterature europee ed extraeuropee nel 2024, ho scelto una sola lingua e le ho dedicato tutti i miei studi: il francese. Oggi cerco di insegnare e trasmettere la mia grande passione e sto per conseguire un master in insegnamento dell\'italiano come lingua seconda: ogni giorno ho una conferma in più che questa è la mia strada.',
      'Per me insegnare una lingua significa costruire ponti. Una lingua non è solo grammatica e vocabolario: permette l\'integrazione, crea unione, è il modo più autentico per incontrare l\'altro e aprirsi a culture diverse. Che si tratti di far scoprire il francese ai miei studenti o di accompagnare chi arriva da lontano nell\'apprendimento dell\'italiano, il mio desiderio è aprire quante più strade possibili.',
      'Fuori dalla scuola mi trovate su un campo da tennis o immersa nella natura: lo sport e l\'aria aperta sono il mio modo di ricaricarmi.',
    ]
  },
}

export default function DocentiDetailPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const docente = docentiData[slug]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  if (!docente) {
    return (
      <>
        <Navbar />
        <section style={{ padding: '100px 80px', minHeight: '600px', backgroundColor: 'var(--navy)', color: 'white', textAlign: 'center' }}>
          <h1>Docente non trovato</h1>
          <button onClick={() => navigate('/docenti')} style={{ marginTop: '20px', padding: '12px 24px', backgroundColor: '#001839', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '16px' }}>
            Torna alla lista docenti
          </button>
        </section>
        <Footer />
        <ScrollTop />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <section style={{ backgroundColor: 'var(--navy)', padding: '100px 80px', minHeight: '800px' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          {/* Top Section: Image + Name. Teachers without a portrait show the
              name alone rather than someone else's photo. */}
          <div className="docente-head" style={{ display: 'flex', alignItems: 'flex-start', gap: docente.image ? '80px' : '0', marginBottom: '60px' }}>
            {docente.image && (
              <div
                className="docente-photo"
                style={{
                  width: '220px',
                  height: '220px',
                  minWidth: '220px',
                  borderRadius: '50%',
                  backgroundImage: `url(${docente.image})`,
                  backgroundSize: '110%',
                  backgroundPosition: 'center',
                  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)',
                }}
              ></div>
            )}

            {/* Name */}
            <h1 className="docente-name" style={{ fontSize: '72px', fontWeight: 900, color: 'white', margin: 0, lineHeight: 1.2, paddingTop: docente.image ? '60px' : '0' }}>
              {docente.name}
            </h1>
          </div>

          {/* Bio Text */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '100%' }}>
            {docente.bio.map((paragraph, index) => (
              <p
                key={index}
                style={{
                  fontSize: '15px',
                  fontWeight: 400,
                  color: 'rgba(255, 255, 255, 0.85)',
                  margin: 0,
                  lineHeight: 1.8,
                  fontStyle: 'italic',
                }}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <button
            onClick={() => navigate('/docenti')}
            style={{
              marginTop: '50px',
              padding: '12px 32px',
              backgroundColor: '#001839',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: 600,
            }}
          >
            ← Torna alla lista
          </button>
        </div>
      </section>
      <VideoTour />
      <Footer />
      <ScrollTop />
    </>
  )
}
