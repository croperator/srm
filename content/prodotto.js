// Contenuti della sezione "L'asset" (index.html).
// Guida completa: content/GUIDA-IL-PRODOTTO.md
//
// Per aggiungere una nuova voce:
//  1. metti il file immagine in assets/img/ (jpg/png) oppure il video in assets/video/ (mp4)
//  2. aggiungi un oggetto a questo elenco, nella posizione in cui vuoi che compaia
//
// Tipi supportati:
//  - "image": { title, desc, category, type:"image", src }
//  - "video": { title, desc, category, type:"video", src }
//  - "group": { title, desc, category, type:"group", items:[ { label, src }, ... ] }  -> più immagini nella stessa voce
//
// Nessun'altra modifica al sito è necessaria: la voce compare in automatico
// nel catalogo della sezione "L'asset".

window.PRODOTTO_CONTENT = [
  {
    title: "Mappa di rete real-time",
    category: "realtime",
    desc: "Posizionamento live dei mezzi su mappa con KPI di esercizio in tempo reale: linee e fermate della rete, puntualità, corse in ritardo, soppresse e in circolazione, coincidenze a rischio, mezzi rilevati, passeggeri a bordo, corse affollate e occupazione. Dalle impostazioni della mappa l'operatore sceglie strati e indicatori da mostrare; la rete arriva da sorgenti GTFS / NeTEx / geoJSON.",
    type: "group",
    items: [
      { label: "Rete e mezzi su mappa", src: "assets/img/mappa-rete.png" },
      { label: "Strati e indicatori", src: "assets/img/mappa-rete-kpi.png" }
    ]
  },
  {
    title: "Lista corse",
    category: "realtime",
    desc: "Elenco di tutte le corse della giornata con linea, stazioni di partenza e arrivo, stato, ultimo passaggio e ritardi. L'operatore filtra, ordina e sceglie le colonne, attiva l'aggiornamento automatico ed esporta la lista; da ogni riga apre il dettaglio o il percorso della corsa.",
    type: "image",
    src: "assets/img/lista-corse.png"
  },
  {
    title: "Ricerca e focus sulla corsa",
    category: "realtime",
    desc: "Ricerca sempre disponibile per numero corsa, con scelta tra i risultati corrispondenti. Selezionando una corsa, la mappa si focalizza sulla sua posizione e apre il pannello con stato, percorso, materiale, personale, avvisi e note.",
    type: "group",
    items: [
      { label: "Ricerca della corsa", src: "assets/img/ricerca-corsa.png" },
      { label: "Focus e dettaglio", src: "assets/img/zoom-corsa-selezionata.png" }
    ]
  },
  {
    title: "Linearizzata — vista sulle coincidenze",
    category: "realtime",
    desc: "Vista schematica delle linee e dei loro interscambi. Tre funzioni: scelta e ordinamento delle linee, visualizzazione linearizzata, e dettaglio degli hub di interscambio multimodale.",
    type: "group",
    items: [
      { label: "Scelta delle linee", src: "assets/img/linee-scelta.png" },
      { label: "Visualizzazione linee", src: "assets/img/linee-visualizzazione.png" },
      { label: "Hub di interscambio", src: "assets/img/linee-hub-interscambio.png" }
    ]
  },
  {
    title: "Stato della circolazione",
    category: "realtime",
    desc: "Quadro delle linee impattate con fermi, rallentamenti critici e ritardo massimo, dalla linea più colpita. Accanto alla tabella l'assistente AI riassume la situazione, linea per linea, e suggerisce gli interventi, che restano una decisione dell'operatore.",
    type: "image",
    src: "assets/img/stato-circolazione.png"
  },
  {
    title: "Modello di rete — fermate e collegamenti",
    category: "network",
    desc: "Fermate e collegamenti della rete in elenco e su mappa, con filtri e strati. Selezionando una fermata, la mappa isola gli elementi collegati e la scheda mostra posizione, validità e percorsi che la utilizzano. La rete si importa da GeoJSON o GTFS e si esporta in GTFS.",
    type: "group",
    items: [
      { label: "Rete in elenco e su mappa", src: "assets/img/modello-rete.png" },
      { label: "Scheda della fermata", src: "assets/img/modello-rete-dettaglio.png" }
    ]
  },
  {
    title: "Modello di rete — calcolo automatico dei link con OSRM",
    category: "network",
    desc: "Nella pagina Modello Rete l'operatore consulta fermate, service link e connection importati, in elenco e su mappa, con strati attivabili e distinzione tra autobus e treno. Aprendo un service link tracciato in linea d'aria, il comando Calcola percorso ricostruisce automaticamente il tracciato sui binari tra le due fermate con OSRM (Open Source Routing Machine) sulla rete ferroviaria di OpenStreetMap. La mappa mostra il nuovo tracciato accanto a quello salvato e la lunghezza calcolata può essere usata come distanza del link; prima del salvataggio la modifica si può annullare, e un percorso molto più lungo della linea d'aria non viene applicato.",
    type: "video",
    src: "assets/video/modellorete_modificalink.mp4"
  },
  {
    title: "Tutorial interattivo",
    category: "platform",
    desc: "Percorso guidato che supporta l'operatore nella scoperta della rete e delle funzionalità della Control Room, con informazioni contestuali, riepiloghi e navigazione flessibile tra i contenuti.",
    type: "image",
    src: "assets/img/tutorial-interattivo.png"
  },
  {
    title: "Home a riquadri",
    category: "platform",
    desc: "L'operatore compone la propria Home scegliendo gli strumenti da affiancare, come lista corse, mappa, alert, note e agenda, e la disposizione della griglia. I filtri comuni valgono per tutti gli strumenti aperti.",
    type: "image",
    src: "assets/img/home-riquadri.png"
  },
  {
    title: "Eventi e proposte di intervento",
    category: "operations",
    desc: "L'operatore dichiara un evento, ad esempio un fermo in linea, indicando linee, tratta e durata prevista. Il sistema propone gli interventi, come bus sostitutivi o limitazione della corsa, con la motivazione; l'operatore decide e dalla proposta accettata può creare il provvedimento.",
    type: "image",
    src: "assets/img/eventi-proposte.png"
  },
  {
    title: "Provvedimenti sulla corsa",
    category: "operations",
    desc: "L'operatore sopprime una corsa, la sopprime in parte o ne modifica il percorso. Mentre sceglie le fermate, l'anteprima mostra le fermate soppresse e le corse risultanti, verificate dal sistema prima della pubblicazione.",
    type: "image",
    src: "assets/img/provvedimento-soppressione.png"
  },
  {
    title: "Gestione workflow — episodi e task",
    category: "operations",
    desc: "Ogni episodio raccoglie in un unico punto ciò che accade e le attività per gestirlo. La scheda mostra task assegnati e avanzamento, conferme di lettura, collegamenti e storico; tipi di episodio, checklist e macchine a stati si configurano senza sviluppo.",
    type: "group",
    items: [
      { label: "Elenco degli episodi", src: "assets/img/workflow-episodi.png" },
      { label: "Scheda dell'episodio", src: "assets/img/workflow-episodio-dettaglio.png" }
    ]
  },
  {
    title: "Note e avvisi",
    category: "operations",
    desc: "Registro unificato di note e avvisi con tipo, categoria, titolo, destinatario e stato (bozza / aperto / pubblicato), collegati a corsa, linea o fermata.",
    type: "image",
    src: "assets/img/note-avvisi.png"
  },
  {
    title: "Allarmi operativi",
    category: "operations",
    desc: "Vista centralizzata degli allarmi con conteggio per tipologia e accesso immediato al dettaglio. Evidenzia eventi come mancata partenza dal capolinea, mancata partenza e mancato arrivo alle fermate intermedie, facilitando il monitoraggio e gli interventi tempestivi.",
    type: "image",
    src: "assets/img/allarmi-operativi.png"
  },
  {
    title: "KPI",
    category: "analytics",
    desc: "Dashboard interattiva con i principali indicatori di esercizio sulla finestra temporale selezionata, tra cui corse rilevate, passeggeri a bordo, corse critiche e occupazione media. Grafici e trend consentono di monitorare l'andamento del servizio nelle ultime 6, 12 o 24 ore.",
    type: "image",
    src: "assets/img/kpi.jpg"
  },
  {
    title: "KPI con drill-down per linea",
    category: "analytics",
    desc: "Dalla vista aggregata dei KPI è possibile approfondire il dettaglio per singola linea, analizzando indicatori come l'occupazione media, ordinabili per valore e direzione. Un semplice click consente di visualizzare l'andamento della linea nel tempo e individuarne rapidamente criticità e trend.",
    type: "image",
    src: "assets/img/kpi-drilldown-linea.jpg"
  },
  {
    title: "Analisi dati con Apache Superset",
    category: "analytics",
    desc: "Apache Superset mette a disposizione dashboard di analisi pubblicate, costruite su dataset dedicati e filtrabili per periodo, linea, modo e utente. Monitoraggio corse riepiloga stato delle corse, puntualità e ritardi, alert operativi, avvisi, personale assegnato ed elenco delle corse; Accessi SRM analizza gli eventi di autenticazione con login riusciti e falliti, utenti con accesso, applicazioni utilizzate, cause degli errori e blocchi brute-force. Il catalogo di grafici e dataset permette di estendere le analisi con nuove viste, a supporto del controllo della qualità del servizio e della sicurezza degli accessi.",
    type: "video",
    src: "assets/video/superset.mp4"
  },
  {
    title: "Triage AI delle segnalazioni",
    category: "ai",
    desc: "Dalla Control Room l'operatore può aprire e inviare una segnalazione con screenshot e log già allegati. Un processo di intelligenza artificiale analizza i log, classifica automaticamente la severity e individua il gruppo più adatto a cui assegnare la segnalazione, accelerandone la presa in carico.",
    type: "video",
    src: "assets/video/ai_triage.mp4"
  },
  {
    title: "Briefing AI sullo stato della rete",
    category: "ai",
    desc: "L'assistente AI analizza lo stato della rete e prepara un briefing operativo su linee impattate, corse critiche, rallentamenti, ritardi e fermate coinvolte. Evidenzia la severity della situazione e propone azioni mirate, supportando la Control Room nella scelta della soluzione migliore per gestire gli eventi più critici.",
    type: "video",
    src: "assets/video/ai_network_status.mp4"
  },
  {
    title: "Tutorial contestuali con assistente AI",
    category: "ai",
    desc: "L'operatore può chiedere all'assistente come utilizzare una funzione della Control Room. L'AI interpreta la richiesta, individua il tutorial più adatto e lo apre direttamente nel passaggio più pertinente, avviando una guida contestuale passo-passo sull'interfaccia.",
    type: "video",
    src: "assets/video/ai_tutorial.mp4"
  },
  {
    title: "Workflow Manager con assistente AI",
    category: "ai",
    desc: "L'operatore affida al Workflow Manager le attività ricorrenti e continua a monitorare la rete. Secondo la configurazione definita, il workflow procede in autonomia con il supporto dell'assistente AI: invia le email, attende e verifica le risposte, chiude i task completati e notifica all'operatore gli interventi eseguiti.",
    type: "video",
    src: "assets/video/ai_workflow_manager.mp4"
  },
  {
    title: "SKILL Maintenance — gestione delle competenze",
    category: "skills",
    desc: "Il modulo supporta il mantenimento delle competenze del personale ferroviario e automobilistico. Riunisce abilitazioni e qualifiche su mezzi, linee e impianti, visite mediche, valutazioni degli istruttori, squadre e continuità operativa, con storico e alert configurabili. Integrato con l'ecosistema MOOVA e i sistemi aziendali, utilizza dati HR, turni, servizi e rete; offre profilazione puntuale, import massivi, monitoraggio dei processi e report Excel, con possibilità di firma digitale.",
    type: "image",
    src: "assets/img/skill-gestione-competenze.png"
  },
  {
    title: "SKILL Maintenance — agenda e valutazioni",
    category: "skills",
    desc: "L'istruttore verifica lo stato delle competenze della squadra e registra colloqui, affiancamenti, letture zona e valutazioni sulle competenze configurate. Le attività possono sanare situazioni negative, restano consultabili nello storico e sono disponibili anche in una vista a calendario.",
    type: "image",
    src: "assets/img/skill-agenda-valutazioni.png"
  },  
  {
    title: "SKILL Maintenance — squadra dell'istruttore",
    category: "skills",
    desc: "L'istruttore crea e gestisce la propria squadra di agenti, anche appartenenti a impianti diversi, per verificarne le competenze e monitorare scadenze professionali e sanitarie. L'associazione rispetta area e tipologia del titolo abilitativo; anche l'istruttore deve possedere qualifiche valide e coerenti con quelle che è autorizzato a valutare.",
    type: "image",
    src: "assets/img/skill-squadra-istruttore.png"
  },
  {
    title: "SKILL Maintenance— titoli e qualifiche",
    category: "skills",
    desc: "Per ogni agente è possibile associare e aggiornare il titolo abilitativo per area, definire qualifiche su linee, impianti e veicoli e gestirne lo stato mediante attivazione, sospensione o revoca. Il sistema produce il Certificato Complementare secondo gli standard europei previsti dal D.Lgs. 247.",
    type: "image",
    src: "assets/img/skill-titoli-qualifiche.png"
  },
  {
    title: "SKILL Maintenance —scadenziario sanitario",
    category: "skills",
    desc: "Lo scadenziario monitora visite, esiti e revisioni del personale impiegato in sicurezza di esercizio. Un algoritmo configurabile calcola la prossima visita secondo le normative aziendali e gli alert cromatici evidenziano l'avvicinarsi delle scadenze; lo storico conserva visite fisiche, psicologiche, revisioni e controlli.",
    type: "image",
    src: "assets/img/skill-scadenziario-sanitario.png"
  },
  {
    title: "SKILL Maintenance — integrazioni aziendali",
    category: "skills",
    desc: "Adapter e API protette integrano SKILL Maintenance con sistemi HR, IVU Crew, turnazione, firma digitale e piattaforme LMS. Sono previsti scambio bidirezionale delle anagrafiche, trasferimento continuo di qualifiche e autorizzazioni validate, import Excel per licenze, visite e continuità operativa. La pagina Operazioni manuali raccoglie le funzioni per accompagnare l'avvio delle integrazioni: sincronizzazione delle anagrafiche, caricamento di file CSV ed Excel per scadenze, patenti e visite mediche e vestizione dei turni.",
    type: "image",
    src: "assets/img/skill-integrazioni-aziendali.png"
  },
  {
    title: "Scheda corsa",
    category: "realtime",
    desc: "Selezionando una corsa dalla lista, il pannello di dettaglio riepiloga stato, targa, ritardo, origine e destinazione con orari previsti ed effettivi. Le sezioni apribili mostrano la tabella di marcia fermata per fermata, materiale e personale assegnati, avvisi, note e i motivi di ritardo registrati sulle fermate, con lo stato della giustificazione.",
    type: "group",
    items: [
      { label: "Dettaglio della corsa", src: "assets/img/scheda-corsa.png" },
      { label: "Tabella di marcia", src: "assets/img/scheda-corsa-orario.png" },
      { label: "Motivi di ritardo", src: "assets/img/scheda-corsa-motivi.png" }
    ]
  },
  {
    title: "Scheda corsa — percorso su mappa",
    category: "realtime",
    desc: "Dalla scheda corsa è possibile visualizzare il tracciato geografico del servizio, confrontando percorso e fermate pianificate con quelle effettivamente rilevate. Una legenda dedicata facilita l'interpretazione delle informazioni e l'individuazione di eventuali scostamenti.",
    type: "image",
    src: "assets/img/scheda-corsa-mappa.png"
  },
  {
    title: "Scorte — macchina a stati",
    category: "operations",
    desc: "L'operatore registra un veicolo di scorta indicando targa, operatore e autista, la linea e il punto di attesa. La scorta segue poi il ciclo di stati richiesta → assegnazione → autista → conferma.",
    type: "image",
    src: "assets/img/scorte-nuova.png"
  },
  {
    title: "Anagrafica materiale rotabile",
    category: "platform",
    desc: "Registro unico delle unità di materiale, su ferro e su gomma, con codice, tipo, operatore, telaio, anno di immatricolazione e capienza. La scheda dell'unità riporta immatricolazione, omologazione, trazione ed energia, dotazioni e periodo di validità; le unità si possono importare da file.",
    type: "group",
    items: [
      { label: "Elenco delle unità", src: "assets/img/anagrafica-materiale.png" },
      { label: "Scheda dell'unità", src: "assets/img/anagrafica-materiale-dettaglio.png" }
    ]
  },
  {
    title: "Archivio documenti",
    category: "platform",
    desc: "Archivio dei documenti operativi con titolo, categoria, tipo di file, versioni e ultimo caricamento. L'operatore cerca con i filtri, carica nuovi file e ritrova anche i documenti prodotti dai workflow.",
    type: "image",
    src: "assets/img/documenti.png"
  },
  {
    title: "Rubrica operativa",
    category: "platform",
    desc: "Contatti operativi con azienda, ruolo, telefono, email e validità temporale, con ricerca e import/export. Un contatto può essere collegato a un utente della piattaforma cercandolo per nome, email o username.",
    type: "group",
    items: [
      { label: "Elenco dei contatti", src: "assets/img/rubrica-operativa.png" },
      { label: "Nuovo contatto", src: "assets/img/rubrica-nuovo-contatto.png" }
    ]
  },
  {
    title: "Configurazioni",
    category: "platform",
    desc: "Pannello di amministrazione a riquadri, con scelta dei pannelli e del layout: tipi anagrafica e relative anagrafiche, reference types e ruoli del personale. Catalogo configurabile a runtime.",
    type: "image",
    src: "assets/img/configurazioni.png"
  },
  {
    title: "Dizionario multilingua",
    category: "platform",
    desc: "Tutte le etichette dell'interfaccia per area e namespace, con le traduzioni in italiano, spagnolo, inglese e francese affiancate, ricerca per chiave o testo e conteggio delle traduzioni mancanti. Localizzazione gestita dal sistema.",
    type: "image",
    src: "assets/img/dizionario-multilingua.png"
  },
  {
    title: "Attestazione alla corsa",
    category: "ground-onboard",
    desc: "L'autista o il macchinista si attesta sulla corsa assegnata, creando l'associazione tra materiale rotabile, corsa e personale in servizio.",
    type: "video",
    src: "assets/video/attestazione.mp4"
  },
  {
    title: "Notifiche terra-bordo",
    category: "ground-onboard",
    desc: "Canale di comunicazione bidirezionale terra-bordo basato su notifiche e allarmi, per informare tempestivamente il personale in servizio.",
    type: "video",
    src: "assets/video/notifiche.mp4"
  },
  {
    title: "Andamenti e localizzazioni in tempo reale",
    category: "ground-onboard",
    desc: "Il sistema riceve le localizzazioni GPS dei mezzi in tempo reale e ne deduce automaticamente il passaggio alle fermate pianificate.",
    type: "video",
    src: "assets/video/andamenti-localizzazioni.mp4"
  },
  {
    title: "App mobile — attestazione alla corsa",
    category: "mobile",
    desc: "Dall'app il personale di bordo cerca la corsa per numero, ne verifica orari, tratta e linea e conferma la targa del mezzo, inserendola a mano o leggendo il QR code. Completata la verifica, l'attestazione associa mezzo, corsa e personale in servizio.",
    type: "image",
    src: "assets/img/app_attestazione.png"
  },
  {
    title: "App mobile — percorso della corsa",
    category: "mobile",
    desc: "Dopo l'attestazione l'app mostra l'elenco delle fermate della corsa con orari di arrivo e partenza. Da ogni fermata, o dalla corsa, è possibile aggiungere una segnalazione.",
    type: "image",
    src: "assets/img/app_percorso.png"
  },
  {
    title: "App mobile — percorso su mappa",
    category: "mobile",
    desc: "Il percorso della corsa è disegnato su mappa con le fermate pianificate e la posizione corrente del mezzo, per seguire l'avanzamento del viaggio.",
    type: "image",
    src: "assets/img/app_percorsomappa.png"
  },
  {
    title: "App mobile — localizzazione di bordo",
    category: "mobile",
    desc: "Il pannello di localizzazione riepiloga lo stato del servizio: corsa attestata, permessi di localizzazione e notifiche, tracciamento in background e numero di posizioni rilevate e inviate alla Control Room. Dallo stesso pannello il personale può chiudere l'attestazione.",
    type: "image",
    src: "assets/img/app_lcoationmanager.png"
  }
];
