// Contenuti della roadmap (metro-srm.html).
//
// - phases: le fasi del progetto, in ordine, disegnate come colonne collegate dalla dorsale.
//     id     identificatore univoco della fase (usato da stations e per collegare le dipendenze)
//     badge  etichetta breve (es. "Fase 2")
//     title  titolo esteso della fase
//     when   periodo (es. "T3 2026")
//     color  colore della fase in esadecimale, usato per dorsale, box e nodi
//
// - stations: le attivita di ciascuna fase, indicizzate per id fase. Ogni attivita ha:
//     title   titolo (usato anche per collegare le dipendenze in "deps")
//     short   sottotitolo breve mostrato vicino al titolo
//     tags    elenco di etichette libere mostrate nel tooltip
//     status  "done", "wip" oppure "" (pianificata)
//     desc    descrizione estesa mostrata nel tooltip
//
// - deps: elenco di dipendenze tra attivita, come coppie [da, a] (per titolo).
//     Disegnate come frecce tratteggiate solo quando tutte le fasi sono aperte.

window.ROADMAP_CONTENT = {
  phases: [
  { id: "f0", badge: "Fase 0", title: "Progettazione e Realizzazione SRM per Trenord", when: "T1-T2 2026", color: "#0f8a66" },
  { id: "now", badge: "Fase 1", title: "Core operativo", when: "T2 2026", color: "#2563a8" },
  { id: "f2", badge: "Fase 2", title: "Assessment Architetturale", when: "T3 2026 · da lug", color: "#1d4e89" },
  { id: "f3", badge: "Fase 3", title: "Progettazione modello rete e composizione", when: "T3 2026 · da lug", color: "#92610f" },
  { id: "f33", badge: "Fase 3.1", title: "Reoprting & KPI", when: "T3 2026 · da set", color: "#e0a63f" },
  { id: "skill", badge: "Fase 4", title: "Porting SKILL Maintenance", when: "T4 2026", color: "#0f8a78" },
  { id: "f51", badge: "Fase 5.1", title: "Realizzazione strumenti evoluti", when: "T4 2026", color: "#b9711a" },
  { id: "f52", badge: "Fase 5.2", title: "Realizzazione modello rete", when: "T4 2026", color: "#cf8a28" },
  { id: "f53", badge: "Fase 5.3", title: "Applicazione Mobile", when: "T4 2026", color: "#c2410c" },
  { id: "f531", badge: "Fase 5.4", title: "Applicazione Mobile — evoluzioni", when: "T1 2027", color: "#c2410c" },
  { id: "f55", badge: "Fase 5.5", title: "Funzionalità trasversali", when: "T1 2027", color: "#0e7490" },
  { id: "f6", badge: "Fase 6", title: "Regia, gestione operativa, console e porting", when: "T2 2027", color: "#9333a8" },
  { id: "f7", badge: "Fase 7", title: "AI assistant - ampliamento", when: "T2 2027", color: "#6d4ad1" }
  ],

  stations: {
    "f0": [
    { title: "SRM per Trenord", short: "Progettazione e realizzazione", tags: ["fondamenta"], status: "done",
      desc: "Progettazione e realizzazione della base SRM per Trenord (T1-T2 2026)." }
    ],

    "now": [
    { title: "Home page", short: "Dashboard personalizzabile", tags: ["nuovo FE/BE"], status: "done",
      desc: "Dashboard operativa personalizzabile con layout configurabile." },
    { title: "Mappa corse live", short: "Mezzi real-time", tags: ["realtime", "filtri", "interscambi"], status: "done",
      desc: "Posizionamento real-time dei mezzi. Filtri per linea e modalità, interscambi e dettaglio punti." },
    { title: "Andamenti manuali", short: "Eventi non automatici", tags: ["nuovo FE/BE"], status: "done",
      desc: "Inserimento manuale di eventi non coperti dalle sorgenti automatiche." },
    { title: "Lista Operational Event", short: "Eventi operativi", tags: [], status: "done",
      desc: "Lista degli operational event." },
    { title: "Avvio integrazione SKM", short: "Integrazione SKM", tags: ["integrazione"], status: "done",
      desc: "Avvio delle attività di integrazione con SKM." },
    { title: "Lista Notice", short: "Notice", tags: [], status: "done",
      desc: "Lista notice." },
    { title: "Ricerca Corsa Mappa", short: "Ricerca su mappa", tags: [], status: "done",
      desc: "Ricerca corsa sulla mappa." },
    { title: "Scheda Corsa", short: "Dettaglio corsa", tags: ["SchedaCorsa"], status: "done",
      desc: "Dettaglio corsa: tabella di marcia, provvedimenti, avvisi, note, localizzazioni, messaggi." },
    { title: "Nuovo ambiente", short: "DB Postgres, split MOOVA", tags: ["infrastruttura", "postgres"], status: "done",
      desc: "Attivazione nuovo ambiente di sviluppo con DB Postgres. Avvio separazione da MOOVA." }
    ],

    "f2": [
    { title: "Deploy nuovo ambiente", short: "Deploy", tags: [], status: "done",
      desc: "Deploy sul nuovo ambiente." },
    { title: "Solution Assessment", short: "& Cybersecurity Compliance", tags: [], status: "done",
      desc: "Solution assessment e cybersecurity compliance." },
    { title: "CI/CD", short: "Build e release su ECR", tags: ["pipeline", "SonarQube", "Trivy", "ECR"], status: "done",
      desc: "Pipeline di CI/CD: la build viene fatta e l'immagine viene rilasciata su Amazon ECR solo al superamento dei controlli SonarQube e Trivy." },
    { title: "SAST", short: "Integrato in tutte le pipeline", tags: ["cybersecurity", "SAST", "SonarQube"], status: "done",
      desc: "SAST (Static Application Security Testing) integrato in tutte le pipeline: analizza codice sorgente, bytecode o binari senza eseguirli, cercando vulnerabilità note come SQL injection, XSS, hardcoded secrets e buffer overflow. Si esegue presto nel ciclo di sviluppo (shift-left)." },
    { title: "DAST", short: "Security testing dinamico", tags: ["cybersecurity", "DAST"], status: "wip",
      desc: "DAST (Dynamic Application Security Testing) testa l'applicazione in esecuzione dall'esterno, sondando endpoint HTTP, form e API come farebbe un attaccante. Rileva problemi di runtime, autenticazione e configurazione; richiede un ambiente deployato, la copertura dipende dai percorsi raggiunti e non indica la riga di codice." },
    { title: "Def. strumenti monitoraggio", short: "Monitoraggio", tags: [], status: "wip",
      desc: "Definizione strumenti di monitoraggio." },
    { title: "Integrazione Foundation", short: "Foundation", tags: [], status: "done",
      desc: "Integrazione Foundation." },
    { title: "Multitenant applicativo", short: "Più aziende, una piattaforma", tags: ["multitenant"], status: "done",
      desc: "Realizzazione del multitenant applicativo: più aziende servite dalla stessa installazione SRM, con dati e configurazioni separati per tenant." }
    ],

    "f3": [
    { title: "Analisi standard rete", short: "GeoJSON/GTFS/NeTEx/SIRI", tags: ["analisi", "prerequisito"], status: "done",
      desc: "Studio comparativo degli standard. Scelta del formato di import." },
    { title: "Import GeoJSON/GTFS", short: "Ingestione topologia", tags: ["network MS", "BE"], status: "done",
      desc: "Pipeline di ingestione della topologia di rete." },
    { title: "Prog. modello rete", short: "Modello dati di rete", tags: ["progettazione", "network MS"], status: "done",
      desc: "Progettazione del modello dati di rete: topologia, linee, fermate, relazioni." },
    { title: "Prog. hub interscambio", short: "Hub multimodali", tags: ["progettazione", "network MS"], status: "done",
      desc: "Progettazione degli hub multimodali. Connessioni tra modalità." },
    { title: "Prog. corrispondenze", short: "Coincidenze su hub", tags: ["progettazione", "servicerunmonitoring"], status: "done",
      desc: "Progettazione del tracciamento coincidenze su hub." },
    { title: "Prog. composizione", short: "Materiale rotabile", tags: ["progettazione", "anagrafica"], status: "done",
      desc: "Progettazione della configurazione materiale rotabile per corsa." }
    ],

    "f51": [
    { title: "Tutorial AI", short: "Onboarding", tags: [], status: "done",
      desc: "Tutorial AI." },
    { title: "Linearizzata multimodale", short: "Vista linearizzata", tags: [], status: "wip",
      desc: "Vista linearizzata multimodale." },
    { title: "Invio Ticket", short: "Segnalazioni dallo strumento", tags: ["ticketing"], status: "done",
      desc: "Apertura e invio di segnalazioni (ticket) direttamente dallo strumento operativo." },
    { title: "Prog. Smart Workflow Mgr", short: "Checklist configurabili", tags: ["nuovo FE/BE", "configurabile"], status: "done",
      desc: "Progettazione Smart Workflow Manager: task riutilizzabili come checklist. Template admin, item con severità/criticità, allegati come evidenza." },
    { title: "Real. Smart Workflow Mgr", short: "Episodi, task e automazioni", tags: ["nuovo FE/BE", "configurabile", "multitenant"], status: "done",
      desc: "Realizzazione dello Smart Workflow Manager: episodi e task con stati configurabili, checklist con evidenze, conferme di lettura, scadenze ed escalation, regole ricorrenti e su eventi delle corse, connettori verso altri sistemi. Installato e collaudato su SRM Lab." }
    ],

    "f52": [
    { title: "Real. modello rete", short: "Implementazione rete", tags: ["network MS", "BE"], status: "wip",
      desc: "Implementazione del modello dati di rete progettato in fase 3." },
    { title: "Real. hub interscambio", short: "Implementazione hub", tags: ["network MS", "FE/BE"], status: "wip",
      desc: "Implementazione degli hub multimodali e connessioni tra modalità." },
    { title: "Real. corrispondenze", short: "Coincidenze real-time", tags: ["servicerunmonitoring", "real-time"], status: "wip",
      desc: "Implementazione del tracciamento real-time delle coincidenze su hub." }
    ],

    "f33": [
    { title: "Superset", short: "Analytics engine", tags: ["analytics"], status: "done",
      desc: "Integrazione di Apache Superset con le dashboard Monitoraggio corse e Accessi SRM." },
    { title: "KPI Dashboard", short: "Indicatori di servizio", tags: ["KPI"], status: "done",
      desc: "Dashboard di indicatori chiave di prestazione del servizio." }
    ],

    "skill": [
    { title: "Porting gestione competenze", short: "Competenze integrate in SRM", tags: ["porting", "skill maintenance", "FE/BE"], status: "done",
      desc: "Integrazione in SRM della gestione delle competenze e della continuità operativa del personale." },
    { title: "Porting squadre istruttori", short: "Agenti assegnati agli istruttori", tags: ["porting", "skill maintenance", "istruttori"], status: "done",
      desc: "Integrazione in SRM della creazione e gestione delle squadre di agenti assegnate agli istruttori." },
    { title: "Porting titoli e qualifiche", short: "Abilitazioni integrate in SRM", tags: ["porting", "skill maintenance", "qualifiche"], status: "done",
      desc: "Integrazione in SRM di titoli abilitativi, qualifiche su linee, impianti e veicoli e relativi certificati." },
    { title: "Porting scadenziario sanitario", short: "Visite e revisioni", tags: ["porting", "skill maintenance", "scadenze"], status: "done",
      desc: "Integrazione in SRM del monitoraggio delle visite mediche, degli esiti, delle revisioni e degli alert di scadenza." },
    { title: "Porting agenda e valutazioni", short: "Attività degli istruttori", tags: ["porting", "skill maintenance", "valutazioni"], status: "done",
      desc: "Integrazione in SRM dell'agenda degli istruttori, delle attività svolte e delle valutazioni delle competenze." },
    { title: "Porting formazione ed e-learning", short: "Percorsi formativi", tags: ["porting", "skill maintenance", "formazione"], status: "",
      desc: "Integrazione in SRM di corsi, sessioni, presenze, attestati, materiali didattici, test e questionari online." },
    { title: "Generalizzazione integrazioni aziendali", short: "HR, turnazione e firma digitale", tags: ["porting", "skill maintenance", "integrazioni"], status: "",
      desc: "Integrazione di SRM con sistemi HR, IVU Crew, turnazione, firma digitale e piattaforme LMS tramite adapter e API." }
    ],

    "f6": [
    { title: "Regia linee + bordo", short: "Operatori, voce, app bordo", tags: ["srm-operator-management", "srm-voice-gateway", "app bordo"], status: "",
      desc: "Blocco unico: assegnazione 1:1 linea-operatore, riduzione in morbida, failover supervisore. Voce PTT/VoIP, comunicazioni bordo-terra, app bordo, turnazione materiale." },
    { title: "Variazione Gest. Operativa", short: "Variazioni operative", tags: ["gestione operativa"], status: "",
      desc: "Gestione delle variazioni operative." },
    { title: "Monitoraggio Costi", short: "Costi di esercizio", tags: ["costi"], status: "",
      desc: "Monitoraggio dei costi di esercizio." },
    { title: "Handover", short: "Passaggio consegne (porting)", tags: ["porting", "nuovo MS", "FE/BE"], status: "",
      desc: "Porting passaggio consegne sul nuovo MS SRM. Analisi delta old → new." },
    { title: "Contratto di Servizio", short: "Con Authority", tags: ["soglie"], status: "",
      desc: "Creazione, modifiche, monitoraggio e rendicontazione dei contratti di servizio con authority." },
    { title: "Orario grafico", short: "Linearizzata con storico", tags: ["realtime", "storico"], status: "",
      desc: "Evoluzione della linearizzata: per ogni corsa la traccia tempo-distanza già percorsa, a confronto con il programmato. Richiede lo storico di andamenti e localizzazioni delle corse." }
    ],

    "f53": [
    { title: "Porting App AS IS", short: "Funzioni Trenord attuali", tags: ["porting", "app"], status: "wip",
      desc: "Porting delle funzionalità ad oggi disponibili per Trenord, con attestazione e invio localizzazioni e percorso." },
    { title: "Notifiche", short: "Notifiche", tags: [], status: "wip",
      desc: "Notifiche applicazione." }
    ],

    "f531": [
    { title: "Sistema di terra + App", short: "Deviazioni, KM, attestazione", tags: ["app", "sistema terra"], status: "",
      desc: "Estensione capabilities app: deviazioni, attestazione SRM, calcolo KM, invio andamenti, attestazione automatica, notifiche di lettura. Estensione sistema di terra." },
    { title: "Altre capabilities App", short: "Lista/dettaglio corsa, alert", tags: ["app", "alert"], status: "",
      desc: "Lista corsa, dettaglio corsa (percorso tabellare e grafico, materiale, crew), alert." }
    ],

    "f55": [
    { title: "Staff Coverage", short: "Copertura del personale", tags: ["nuovo FE/BE", "personale", "assenze"], status: "wip",
      desc: "Nuovo strumento per il personale dei gruppi di lavoro: dipendenti, ruoli operativi, assenze inserite dai dipendenti stessi e copertura per ruolo, cioè quanti presenti ci sono rispetto al minimo richiesto, giorno per giorno." },
    { title: "Processo di Triage", short: "Smistamento segnalazioni", tags: ["triage", "troubleshooting"], status: "wip",
      desc: "Smistamento automatico delle segnalazioni verso il canale di risoluzione corretto." },
    { title: "Real. composizione", short: "Composizione materiali", tags: ["nuovo FE/BE", "anagrafica"], status: "wip",
      desc: "Implementazione della gestione composizione materiale rotabile per corsa." }
    ],

    "f7": [
    { title: "AI · Info corsa", short: "Chat read-only", tags: ["AI", "tool calling", "RAG"], status: "",
      desc: "Chat contestuale con tool calling read-only su servicerunmonitoring. Ingresso più sicuro." },
    { title: "AI · Report via mail", short: "Generazione + invio", tags: ["AI", "generazione", "notifiche"], status: "",
      desc: "Generazione report corsa e invio e-mail. Richiede SMTP e template." },
    { title: "AI · Crea scorta", short: "Azione write + HITL", tags: ["AI", "agentic", "human-in-loop"], status: "",
      desc: "Azione operativa in linguaggio naturale con write access. Human-in-the-loop obbligatorio." },
    { title: "AI · Checklist auto", short: "Azioni automatiche", tags: ["AI", "agentic", "action"], status: "",
      desc: "Automatismi AI con azioni automatiche sui task del workflow manager." },
    { title: "MCP server SRM", short: "SRM per agenti AI esterni", tags: ["AI", "MCP", "integrazione", "multitenant"], status: "wip",
      desc: "Server MCP (Model Context Protocol) che espone le funzioni di SRM come tool per assistenti e agenti AI esterni: consultazione in sola lettura di corse, rete, ritardi e provvedimenti, con autenticazione dell'utente e permessi per tenant. Prima versione installata su SRM Lab; azioni di scrittura previste in seguito, solo con conferma (human-in-the-loop)." }
    ],

    "tbd": [
    { title: "Da definire", short: "Voci future", tags: [], status: "",
      desc: "Elementi ancora da definire." }
    ]
  },

  deps: [
    // ["Analisi standard rete", "Import GeoJSON/GTFS"],
    // ["Import GeoJSON/GTFS", "Prog. modello rete"],
    // ["Prog. modello rete", "Prog. hub interscambio"],
    // ["Prog. hub interscambio", "Prog. corrispondenze"],
    // ["Prog. corrispondenze", "Mockup Coinc. Tabella"],
    // ["Prog. corrispondenze", "Mockup Coinc. Mappa"],
    // ["Prog. modello rete", "Real. modello rete"],
    // ["Prog. hub interscambio", "Real. hub interscambio"],
    // ["Prog. corrispondenze", "Real. corrispondenze"],
    // ["Prog. composizione", "Real. composizione"],
    // ["Superset", "KPI Dashboard"],
    // ["Prog. Smart Workflow Mgr", "AI · Checklist auto"],
    // ["AI · Info corsa", "AI · Report via mail"],
    // ["AI · Info corsa", "AI · Crea scorta"]
  ]
};
