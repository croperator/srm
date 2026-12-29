/*
 * Maturita' di SRM per interno-stato.html: processi (acquisizione, elaborazione e salvataggio dei dati)
 * e funzionalita' di presentazione (visualizzazione con le sue API e i suoi dati).
 * Fonte: srm-progettazioni/STATO-SRMLAB.md; verificare sempre sul cluster, non sul gitops.
 *
 * trl.srmlab       livello su srmlab (catena SRM, dati del simulatore); null = da valutare
 * trl.srmlabNota   testo quando srmlab e' null ma la voce e' valutata: "senza backend"
 * trl.cliente      livello presso il cliente (ambiente di test o produzione); null = nessun valore
 * trl.clienteNome  cliente a cui si riferisce il livello; assente = Trenord
 * trl.clientePiu   true = "7+": in produzione, 8 se collaudata, 9 se in esercizio stabile, da precisare
 * trl.clienteNota  testo quando cliente e' null: "da confermare", "non presente"
 * avviso       [testo, 'alta'|'media'] mostrato accanto al livello (es. funzionalita' rotta)
 * verificato   data dell'ultima verifica sul cluster
 * daCodice     data della valutazione fatta dal codice locale e dal gitops, senza il cluster: da verificare
 * dipende      processi da cui legge una funzionalita': { id, opzionale } — il TRL su srmlab di una funzionalita'
 *              non puo' superare quello dei processi obbligatori da cui legge
 * dipendenzePresunte  true finche' la funzionalita' non e' stata valutata
 * elementi     [nome, backend, stato (buono|medio|debole|assente), perche']
 * problemi     [gravita' (alta|media|bassa), titolo, dettaglio]
 */
window.SRM_MATURITA = {
  aggiornato: '29/12/2026 dal codice e dal gitops',
  nota: 'Valutazione del 29/12 fatta sul codice dei repo SRM (branch main) e sul gitops, senza accesso al cluster: versioni e comportamenti sono quelli attesi dopo i rilasci di dicembre, da verificare. I quattro servizi Skill Maintenance 2.0 non sono stati riletti: valgono i dati del 29/11. Le voci con la data del 18/11 sono state verificate sul cluster quel giorno.',

  allarmi: [],

  scala: [
    [1, 'Principi di base osservati', '—'],
    [2, 'Concetto tecnologico formulato', 'requisiti e progettazione'],
    [3, 'Prova sperimentale del concetto', 'prototipo, mockup'],
    [4, 'Tecnologia validata in laboratorio', 'funziona su srmlab con dati simulati'],
    [5, 'Tecnologia validata in ambiente rilevante', 'su srmlab o in test con dati reali del cliente, verificata'],
    [6, 'Tecnologia dimostrata in ambiente rilevante', 'dimostrata in un ambiente di test del cliente con i suoi dati'],
    [7, 'Prototipo dimostrato in ambiente operativo', 'in produzione presso il cliente, in prova'],
    [8, 'Sistema completo e qualificato', 'in produzione, collaudato'],
    [9, 'Sistema provato in ambiente operativo', 'in esercizio stabile']
  ],

  processi: [
    {
      id: 'rete', nome: 'Rete e anagrafiche',
      cosa: 'Acquisizione e salvataggio di linee, fermate, alias, journey pattern e gruppi di linee.',
      servizi: ['api-network 0.11.0', 'anag 2.0.0'],
      trl: { srmlab: 4, cliente: null }, verificato: '18/11/2026', daCodice: '29/12/2026',
      prossimo: 'Importare la rete di un cliente (GTFS o NeTEx) e verificarla su srmlab (TRL 5); sostituire la rete TPER di BusOne del tenant demo con una fonte con licenza (TD-55, DA-20).',
      sintesi: 'Import GeoJSON e GTFS, export GTFS. Dal 20/11 il tenant demo ha una rete vera da GTFS (TPER, 400 linee, 2253 route e journey pattern, 36 volte quella di moova): la catena regge una rete grande (getNetworkMap 2,95 MB compressi in 1,6 s, 304 in 0,01 s). Dalla 0.11.0 (15/12) stazioni e linee di sorgenti diverse si riconciliano, e una linea può avere più operatori con varianti proprie. Resta TRL 4 perché non è la rete di un cliente e i dati BusOne non hanno licenza aziendale.',
      elementi: [
        ['Acquisizione', 'api-network: import GeoJSON e GTFS', 'buono', 'idempotente, id esterni in alternative_id; operatorRef <sorgente>-<agency_id> dalla 0.8.1'],
        ['Salvataggio', 'PostgreSQL + PostGIS, schema per tenant', 'buono', 'modello NeTEx/Transmodel; gruppi di linee (GroupOfLines) dalla 0.10.0'],
        ['Letture per la UI', 'api-network getNetworkMap (0.9.0), liste leggere (0.8.0)', 'buono', 'ETag e cache LRU; 131 test con Testcontainers'],
        ['Riconciliazione fra sorgenti', 'api-network 0.11.0', 'buono', 'stazioni equivalenti e unificazione delle linee con anteprima, storico e revoca'],
        ['Qualità del dato', 'api-network', 'medio', 'journey pattern di CH-S1 con una fermata non attiva (18/11), da riverificare'],
        ['Fonte del tenant demo', 'GTFS TPER di BusOne', 'debole', 'nessuna licenza aziendale: adapter fermo dal 19/11, dati derivati ancora nel tenant (TD-55)']
      ],
      problemi: [
        ['media', 'Rete demo senza licenza', 'La rete TPER del tenant demo viene dal feed di BusOne, che non consente l\'uso a un\'azienda senza consenso scritto (TD-55). Candidato alternativo: GTFS di Roma (CC BY-SA), non ancora scelto (DA-20).'],
        ['bassa', 'Dato di rete incoerente su moova', 'Il 18/11 il journey pattern 2e09bfd4-… della linea CH-S1 usava la fermata 5023fd67-…, non attiva: il simulatore scartava la linea (61 su 62). Da riverificare.']
      ]
    },
    {
      id: 'programmato', nome: 'Programmato',
      cosa: 'Acquisizione e salvataggio delle corse pianificate e dei loro orari.',
      servizi: ['simulatore 0.9.0 (job giornaliero)', 'srm-interface-gtfs 0.2.0 (spento)', 'stream-servicerunstate 0.10.0', 'servicerunmonitoring 2.3.0'],
      trl: { srmlab: 4, cliente: null }, daCodice: '29/12/2026',
      prossimo: 'Una fonte reale del programmato (GTFS o NeTEx di un cliente, o il GTFS con licenza del tenant demo) al posto del job del simulatore.',
      sintesi: 'Su srmlab il programmato lo genera il job giornaliero del simulatore dalla rete di api-network: per ogni linea e direzione il pattern principale ogni 60 minuti e le varianti ogni 240 (0.7.0), ogni ora dalle 07:20 alle 19:20. Le corse passano dalla macchina a stati e arrivano in servicerunmonitoring con lo snapshot. L\'adapter GTFS legge i trip veri del feed (pianificazione delle 22:00) ma è spento dal 19/11 per la licenza.',
      elementi: [
        ['Fonte', 'simulatore 0.9.0, job giornaliero', 'medio', 'orari sintetici dalla rete; circa 16.000 corse al giorno sul demo'],
        ['Fonte reale', 'srm-interface-gtfs 0.2.0', 'debole', 'pianificazione dai trip GTFS provata il 18/11, spenta dal 19/11 (TD-55)'],
        ['Import di un orario NeTEx o GTFS in SRM', 'nessuno', 'assente', 'api-network salva la rete, non gli orari'],
        ['Salvataggio', 'servicerunmonitoring (snapshot, 2026-008)', 'buono', '']
      ],
      problemi: [
        ['media', 'La giornata parte alle 07:20', 'L\'RDS di srmlab è acceso dalle 7 alle 20 nei giorni feriali: i giri notturni del job fallivano, quindi la giornata parte dal giro delle 07:20 con il recupero delle corse in corso.']
      ]
    },
    {
      id: 'circolazione', nome: 'Dati di circolazione',
      cosa: 'Acquisizione e salvataggio di cosa succede alla corsa: passaggi e orari reali alle fermate, soppressioni.',
      servizi: ['simulatore 0.9.0 (+ demo)', 'stream-servicerunstate 0.10.0', 'servicerunmonitoring 2.3.0'],
      trl: { srmlab: 4, cliente: null }, verificato: '18/11/2026', daCodice: '29/12/2026',
      prossimo: 'Collegare una fonte reale di circolazione di un cliente al posto del simulatore.',
      sintesi: 'Su srmlab i passaggi arrivano dal simulatore, con circolazione più varia dalla 0.7.0 (classi di puntualità, punte, anomalie, perturbazioni del giorno). Le corse entrano in servicerunmonitoring dallo snapshot della macchina a stati (2026-008) e dall\'andamento manuale v2 (2026-011). La v1 degli andamenti manuali è spenta dal 9/12: su srmlab resta un solo ingresso, la macchina a stati. Dalla 2.2.0 lo snapshot porta anche i veicoli della corsa.',
      elementi: [
        ['Fonte', 'simulatore', 'medio', 'dati simulati; l\'adapter GTFS-RT (TPER) ha girato solo il 18/11'],
        ['Ingest', 'servicerunmonitoring', 'medio', 'v1 degli andamenti spenta; di TD-01 resta createServiceRun via REST, che su srmlab nessuno chiama; enum non tolleranti (TD-02), API di ingest (TD-06)'],
        ['Salvataggio', 'servicerunmonitoring', 'buono', '363 test, con integrazione su MySQL e PostgreSQL in pipeline'],
        ['Materiale della corsa', 'servicerunmonitoring 2.2.0', 'buono', 'veicoli dallo snapshot con l\'unità dell\'anagrafica; assegnazione manuale dalla UI (createVehicleAssignment)']
      ],
      problemi: [
        ['media', 'Disco del broker pieno il 26/11', 'Broker Kafka e macchina a stati in CrashLoop per il disco pieno, quasi tutto del tenant demo; volume portato a 40Gi e retention dei topic demo con un tetto per partizione. Il consumer degli snapshot si era fermato per sempre con il pod Running: corretto nella 2.1.1.']
      ]
    },
    {
      id: 'localizzazione', nome: 'Dati di localizzazione',
      cosa: 'Acquisizione e salvataggio delle posizioni GPS dei veicoli.',
      servizi: ['simulatore 0.9.0', 'stream-servicerunstate 0.10.0', 'vehiclelocation 0.2.0', 'srm-interface-gtfs 0.2.0 (spento)'],
      trl: { srmlab: 4, cliente: null }, daCodice: '29/12/2026',
      prossimo: 'Configurare la pipeline GPE dell\'archivio; trovare la causa del blocco del pool (TD-63); posizioni da una fonte reale (GTFS-RT VehiclePositions con licenza, AVM di un cliente).',
      sintesi: 'Progettazione 2026-016, installata il 25/11. Il simulatore genera le posizioni lungo la geometria del journey pattern; la macchina a stati le lega alla corsa (topic locations, vehiclelocations, vehicleassignments per tenant) e le porta nel live; l\'archivio vehiclelocation le salva per tenant in tabelle partizionate per giorno con retention. Dal 21/12 (2026-020) l\'archivio 0.2.0 dà anche l\'ultima posizione di ogni veicolo con il suo legame con le corse, e la macchina a stati 0.10.0 tiene i veicoli in attesa della programmazione.',
      elementi: [
        ['Fonte', 'simulatore 0.9.0', 'medio', 'posizioni simulate: tutte le corse su moova, un veicolo su dieci sul demo; dalla 0.9.0 con i veicoli dell\'anagrafica materiali'],
        ['Fonte reale', 'srm-interface-gtfs 0.2.0 (VehiclePositions)', 'debole', 'implementata, spenta di default e adapter a 0 repliche'],
        ['Elaborazione', 'stream-servicerunstate 0.8.0+', 'buono', 'posizione nella corsa e nel live, freccia di direzione'],
        ['Salvataggio', 'vehiclelocation 0.2.0, PostgreSQL partizionato', 'medio', 'installato a mano; la traccia è nel dettaglio corsa dalla UI 1.40.0'],
        ['Materiale non associato', 'vehiclelocation 0.2.0 getFleetVehicles, stream 0.10.0', 'medio', 'backend installato il 21/12; livello della Mappa sviluppato, non ancora rilasciato']
      ],
      problemi: [
        ['media', 'Archivio fermo dal 17 al 21/12', 'Le 10 connessioni del pool della 0.1.0 sono rimaste prese per quattro giorni, con la liveness UP: posizioni non salvate. La 0.2.0 ha le contromisure (rilevamento delle connessioni perse, liveness DOWN dopo 10 minuti di lotti falliti), la causa non è stata trovata (TD-63).'],
        ['media', 'Archivio non ancora in pipeline', 'Il repo su Azure DevOps c\'è dal 29/12 (develop), i file GPE vanno configurati: fino ad allora si installa a mano. Collaudo delle API con un token utente da fare.']
      ]
    },
    {
      id: 'eventi', nome: 'Eventi e cause di ritardo',
      cosa: 'Acquisizione e salvataggio del perché: guasti, anomalie, cause e giustificazioni dei ritardi.',
      servizi: ['servicerunmonitoring 2.3.0', 'anag 2.0.0 (catalogo delle cause)', 'pyp-assistant 0.15.0 (eventi dichiarati)'],
      trl: { srmlab: 4, cliente: null }, verificato: '18/11/2026', daCodice: '29/12/2026',
      prossimo: 'Eseguire i test su database (TD-17), aggiungere i controlli di ruolo (TD-20) e la retention (TD-21); causa "corsa precedente" con le relazioni (TD-57).',
      sintesi: 'Giustificazioni dei ritardi presenti dall\'11/11; catalogo delle cause su api-anag. Gli eventi dichiarati dalla sala (2026-015) stanno in pyp-assistant. I ritardi su srmlab vengono dal simulatore; i motivi delle sorgenti sono scartati (TD-23). La creazione delle giustificazioni, in errore 500 dalla 2.0.0 per le chiamate ad anag, è corretta nella 2.1.2 (30/11).',
      elementi: [
        ['Catalogo delle cause', 'anag 2.0.0', 'buono', ''],
        ['Giustificazioni', 'servicerunmonitoring', 'medio', 'test di database scritti per MySQL e mai eseguiti (TD-17), un solo punto di misura per fermata (DA-14)'],
        ['Eventi dichiarati', 'pyp-assistant (app/decision)', 'medio', 'dentro l\'assistente invece che in un servizio (TD-47)'],
        ['Motivi dalle sorgenti', 'nessuno', 'assente', 'scartati (TD-23)']
      ],
      problemi: []
    },
    {
      id: 'stato-corsa', nome: 'Stato della corsa',
      cosa: 'Elaborazione: la macchina a stati ricava lo stato di ogni corsa, con le relazioni tra corse, e lo pubblica sul topic live.',
      servizi: ['stream-servicerunstate 0.10.0', 'servicerunlive 0.2.1', 'topic <tenant>.servicerun.live'],
      trl: { srmlab: 4, cliente: null }, verificato: '18/11/2026', daCodice: '29/12/2026',
      prossimo: 'Collaudo delle relazioni tra corse con un token utente; verificare il rinnovo notturno della rete in servicerunlive; poi circolazione reale.',
      sintesi: 'Gira su dati simulati con due tenant (moova e demo). Il rischio OOM del 18/11 è chiuso dalla 0.6.1 (tick una corsa alla volta, RocksDB con un tetto, 2Gi): dopo sono arrivati lo state store oltre 1Gi (portato a 6Gi il 25/11) e il disco del broker pieno (26/11). La 0.9.0 aggiunge le relazioni tra corse (2026-017: il veicolo prosegue come un\'altra corsa, propagazione del ritardo, soppressione della successiva), la 0.10.0 (21/12) i veicoli in attesa della programmazione e la corsa programmata nelle assegnazioni.',
      elementi: [
        ['Macchina a stati', 'stream-servicerunstate 0.10.0', 'medio', 'memoria sotto controllo dalla 0.6.1; 127 test'],
        ['Relazioni tra corse', 'stream-servicerunstate 0.9.0+, servicerunmonitoring 2.1.0+', 'medio', 'installate il 25/11, collaudo con token utente da fare; tra tenant e agganci/sganci no (TD-59)'],
        ['Esposizione', 'servicerunlive 0.2.1', 'medio', 'multi-tenant; il 18/11 di notte non rinnovava la rete, da riverificare']
      ],
      problemi: [
        ['media', 'Incidenti di capacità dopo il 18/11', 'Sfratti per lo state store oltre 1Gi ogni 1-2 ore dal 24/11 (state a 6Gi il 25/11) e disco del broker pieno il 26/11 (40Gi). La capacità di srmlab va dimensionata sul tenant demo, che ha una rete 36 volte più grande.'],
        ['bassa', 'servicerunlive e la rete di notte', 'Il 18/11 dalle 22 alle 07 e la domenica il client OIDC verso api-network falliva; il servizio reggeva con le ultime chiavi. La 0.2.1 (30/11) cambia solo le librerie: da riverificare.']
      ]
    },
    {
      id: 'kpi', nome: 'KPI e ritardi',
      cosa: 'Elaborazione dei dati di circolazione: puntualità, soppresse, in circolazione, occupazione.',
      servizi: ['servicerunmonitoring 2.3.0'],
      trl: { srmlab: 4, cliente: null }, verificato: '18/11/2026', daCodice: '29/12/2026',
      prossimo: 'Coincidenze a rischio con una fonte; conteggi da dati reali; un test che confronti KPI e lista corse sugli stessi filtri.',
      sintesi: 'Una sola GET /v1/getServiceRunKpi con i filtri della mappa e il perimetro del profilo; soglie da ConfigMap. La regressione della 2.0.0 (tutti zeri dal 18/11 alle 13:30) è corretta nella 2.0.2 dello stesso giorno: un filtro a lista vuoto non filtra più.',
      elementi: [
        ['Puntualità, soppresse, in circolazione', 'getServiceRunKpi', 'buono', 'corretto nella 2.0.2; filtro Partenza entro corretto nella 2.0.3'],
        ['Rilevati, a bordo, critici, occupazione', 'servicerunmonitoring', 'medio', 'conteggi solo dal simulatore'],
        ['Coincidenze a rischio', 'nessuno', 'assente', 'nessuna API delle corse conosce le coincidenze']
      ],
      problemi: []
    },
    {
      id: 'provvedimenti', nome: 'Provvedimenti',
      cosa: 'Dati creati dall\'operatore, non acquisiti: provvedimenti sulla corsa, validati e pubblicati verso la macchina a stati.',
      servizi: ['controlaction 0.3.0', 'stream-servicerunstate 0.10.0'],
      trl: { srmlab: 4, cliente: null }, verificato: '18/11/2026', daCodice: '29/12/2026',
      prossimo: 'Eseguire il test su PostgreSQL (TD-26), gestire i tipi che rispondono 400 (TD-31) e verificare i riferimenti (TD-32).',
      sintesi: 'api-controlaction 0.3.0 (18/11) valida e pubblica su Kafka verso la macchina a stati. Il 18/11: 10 provvedimenti (7 validated, 2 draft, 1 revoked). Nessun cambio di codice da allora; dalla UI 1.42.0 creazione e modifica delle corse usano tutto il contratto.',
      elementi: [
        ['Validazione e pubblicazione', 'api-controlaction → Kafka', 'medio', 'commit Kafka riuscito e database fallito (TD-30)'],
        ['Tipi gestiti', 'api-controlaction', 'debole', 'changeOfJourneyTiming, changeOfPlatform e coincidenze rispondono 400 (TD-31)'],
        ['Salvataggio', 'PostgreSQL', 'medio', 'test su PostgreSQL mai eseguito (TD-26)'],
        ['Ruoli e notifica al gestore', 'api-controlaction', 'debole', 'ogni utente valida (TD-27); nessuna notifica (TD-38)']
      ],
      problemi: []
    },
    {
      id: 'personale-veicoli', nome: 'Personale e veicoli',
      cosa: 'Turni, assenze, coperture, abilitazioni, scorte e anagrafica dei mezzi.',
      servizi: ['staffcoverage 0.7.0', 'skillmaintenance 2.0 (4 servizi, 0.2.0)', 'reservevehicle 2.1.0', 'anag 2.0.0', 'servicerunmonitoring 2.3.0 (rolling stock)', 'jobmanager 0.8.0'],
      trl: { srmlab: 4, cliente: null }, daCodice: '29/12/2026',
      prossimo: 'Eseguire l\'import delle assenze da Teams (2026-006) con un token di amministratore; collegare la disponibilità di mezzi e personale alle proposte (TD-49); runner HR del Job Manager su srmlab.',
      sintesi: 'Cinque filoni con maturità diverse. Abilitazioni (Skill Maintenance 2.0): dati del personale migrati dalla 1.9.x, quindi dati veri su srmlab. Copertura (staffcoverage): servizio completo ma l\'import delle assenze da Teams non è mai stato eseguito. Scorte e anagrafica bus (reservevehicle, anag): in produzione presso Trenord con le loro versioni. Anagrafica dei materiali: dal 16/12 unità e tipi rolling stock sono in servicerunmonitoring 2.3.0 e su SRM sostituiscono l\'anagrafica bus di anag. Job: il Job Manager è sul gateway dal 21/12, con il job interno di sospensione dei titoli; gli adapter SAP, Talentia e Vestizione non hanno rotte su srmlab.',
      elementi: [
        ['Abilitazioni', 'skillmaintenance 2.0: personnel, qualification, medicalcheck, training', 'buono', 'un database per servizio sull\'RDS; dati migrati dalla 1.9.x il 26/10'],
        ['Turni, assenze, copertura', 'staffcoverage 0.7.0', 'medio', 'import da Teams pronto e mai eseguito; TeamsImportDbTest mai eseguito'],
        ['Scorte', 'reservevehicle 2.1.0', 'medio', 'la 2.1.0 vuole stato o intervallo: 400 senza filtri'],
        ['Anagrafica materiali', 'servicerunmonitoring 2.3.0 (rolling-stock-unit)', 'buono', 'unità e tipi con import xlsx; usata da corse e simulatore'],
        ['Job e pianificazioni', 'jobmanager 0.8.0', 'medio', 'multi-tenant dalla 0.8.0 (main del 29/12), installazione da verificare'],
        ['Acquisizione da HR e sistemi esterni', 'adapter SAP, Talentia, Vestizione', 'assente', 'nessuna rotta su srmlab; runner delle visite mediche provato su eav-dev']
      ],
      problemi: [
        ['media', 'Contratto delle Scorte', 'Dalla 2.1.0 GET /reserve-vehicle vuole almeno lo stato o un intervallo, mentre la UI manda i filtri solo se compilati: togliendo i filtri la pagina riceve 400. Ancora così nel codice al 29/12.']
      ]
    },
    {
      id: 'pubblicazione', nome: 'Pubblicazione verso l\'esterno',
      cosa: 'Uscite verso sistemi terzi e il pubblico: SIRI, GTFS-RT, NeTEx, avvisi, notifiche.',
      servizi: ['notification 0.4.0', 'publisher 0.1.2', 'mcp-server 0.1.1'],
      trl: { srmlab: 2, cliente: null }, daCodice: '29/12/2026',
      prossimo: 'Progettare e realizzare le uscite SIRI (ET, VM, SX), GTFS-RT e NeTEx dai dati della macchina a stati e di api-network; un canale degli avvisi al pubblico.',
      sintesi: 'Le uscite standard verso terzi (SIRI, GTFS-RT, NeTEx) sono solo requisiti: nessun servizio le produce. Esistono i mattoni: notification manda mail (triage e messaggi dell\'assistente) e dal 27/11 passa da APISIX; il publisher pubblica le API SRM sul gateway; l\'export GTFS della rete si fa nel browser; dal 3/12 il server MCP dà le informazioni di esercizio in sola lettura agli agenti AI delle altre aree. Nessun avviso arriva al pubblico.',
      elementi: [
        ['SIRI, GTFS-RT, NeTEx in uscita', 'nessuno', 'assente', 'in progettazione'],
        ['Avvisi al pubblico', 'nessuno', 'assente', 'note e avvisi restano dentro SRM'],
        ['Mail', 'notification 0.4.0', 'buono', 'su srmlab da APISIX per tenant; su EAV (certificazione) prima mail vera da Microsoft Graph il 27/11'],
        ['Catalogo API sul gateway', 'publisher 0.1.2', 'medio', 'import da OpenAPI e pubblicazione su APISIX; /q/openapi vuoto nelle build GPE di notification e jobmanager'],
        ['Export GTFS della rete', 'UI (nel browser)', 'medio', ''],
        ['Lettura per agenti e assistenti AI', 'mcp-server 0.1.1', 'medio', '20 tool in sola lettura, solo in VPN; collaudato con un agente di prova']
      ],
      problemi: []
    },
    {
      id: 'workflow', nome: 'Workflow operativi',
      cosa: 'Episodi, task e checklist: aperti a mano, da regole ricorrenti o da eventi delle corse, con azioni verso altri sistemi.',
      servizi: ['workflow 0.26.0', 'servicerunmonitoring 2.3.0', 'notification 0.4.0', 'filestore 0.5.0', 'jobmanager 0.8.0', 'NiFi 2.12.0'],
      trl: { srmlab: 4, cliente: null }, daCodice: '29/12/2026',
      prossimo: 'Chiudere i difetti rimasti dal collaudo (foto degli operatori nel filestore, certificati dei connettori, mail di scadenza ripetute) e provare con un processo reale della sala.',
      sintesi: 'Servizio nuovo, su srmlab dal 17/12 e arrivato alla 0.26.0 il 22/12, multi-tenant. Tiene lo stesso contratto dell\'Activity Manager di Trenord e aggiunge macchine a stati, modelli versionati, scadenze ed escalation, checklist, conferme di lettura, regole ricorrenti e su eventi, connettori. Collaudo completo del 21/12 su moova (0.23.0): 491 casi, 453 ok e 22 KO, 10 scenari su 10 completati; i cinque difetti gravi e tre medi sono corretti nella 0.24.0.',
      elementi: [
        ['Episodi, task, macchine a stati, modelli', 'workflow', 'buono', 'configurabili senza rilascio, con storico e audit'],
        ['Regole ricorrenti e su eventi delle corse', 'workflow, topic degli snapshot', 'buono', 'soppressione, deviazione, ritardo oltre soglia, corsa precedente soppressa'],
        ['Azioni verso altri sistemi', 'workflow (HTTP, NiFi, notification, jobmanager, controlaction, alternativeservice)', 'medio', 'i connettori https verso il gateway di srmlab falliscono: manca la CA nel truststore'],
        ['Checklist con evidenze', 'workflow + filestore', 'medio', 'gli operatori non hanno una categoria dove caricare le foto'],
        ['Eventi in uscita e reportistica', 'topic workflow.events, Superset, export CSV', 'buono', '']
      ],
      problemi: [
        ['media', 'Release ferma su Black Duck', 'La run di release si ferma per antlr 4.13.2 (Hibernate), senza versione corretta: eccezione da chiedere a SecOps, come per gli altri servizi. L\'installazione da main non ne dipende.']
      ]
    },
    {
      id: 'storico', nome: 'Storico e reportistica',
      cosa: 'Archiviazione delle corse e report.',
      servizi: ['Superset 6.1.0', 'servicerunmonitoring 2.3.0', 'vehiclelocation 0.2.0'],
      trl: { srmlab: 3, cliente: null }, daCodice: '29/12/2026',
      prossimo: 'Progettare lo storico delle corse oltre la retention operativa (archivio e aggregati), poi report Superset sullo storico.',
      sintesi: 'La reportistica c\'è: Superset su srmlab con login Keycloak e cruscotti su servicerunmonitoring (Monitoraggio corse), Skill Maintenance, accessi e, dal 21/12, Gestione workflow, letti con utenze di sola lettura. Lo storico no: le corse vivono nel database operativo (purge a 30 giorni in produzione), le posizioni hanno un archivio partizionato con retention. Il processo resta un prototipo finché lo storico delle corse non esiste.',
      elementi: [
        ['Cruscotti', 'Superset 6.1.0 (solo web server)', 'medio', 'niente worker Celery: niente report pianificati né query asincrone'],
        ['Storico delle corse', 'nessuno', 'assente', 'purge del database operativo; storico in progettazione'],
        ['Archivio delle posizioni', 'vehiclelocation 0.2.0', 'medio', 'partizioni per giorno e retention di 30 giorni; pipeline da configurare'],
        ['Report della UI', 'servizio reports (Trenord)', 'assente', 'nessuna rotta su srmlab']
      ],
      problemi: []
    },
    {
      id: 'conoscenza', nome: 'Conoscenza dell\'assistente',
      cosa: 'Documenti indicizzati, regole di esercizio e regole delle decisioni usati dall\'assistente.',
      servizi: ['pyp-assistant 0.15.0', 'filestore 0.5.0', 'RDS PostgreSQL + pgvector'],
      trl: { srmlab: 4, cliente: null }, daCodice: '29/12/2026',
      prossimo: 'Un pubblico per i documenti (TD-54), pgvector senza CVE (TD-45), taratura delle regole con la sala.',
      sintesi: 'Documenti caricati nel filestore (categoria PYP_KNOWLEDGE), indicizzati in PostgreSQL con pgvector; gestione dei documenti dalla 0.10 (metadati, sostituzione, cancellazione) e citazioni leggibili. Seed = Manuale Utente SRM. Regole di esercizio in database (network_rules, 2026-013) e regole delle decisioni versione 3 attive (2026-015). Dal 16/12 il filestore ha permessi di lettura e scrittura per categoria. Funziona su srmlab con documenti e dati di prova.',
      elementi: [
        ['Documenti', 'pyp-assistant + filestore', 'buono', 'ingestion e risposte con la fonte provate nel pod'],
        ['Visibilità', 'pyp-assistant', 'debole', 'ogni documento è visibile a tutti (TD-54)'],
        ['Indice vettoriale', 'RDS PostgreSQL 18, pgvector 0.8.1', 'medio', 'CVE-2026-3172 (TD-45)'],
        ['Regole di esercizio e delle decisioni', 'pyp-assistant (network_rules, decision rules)', 'medio', 'versione 3 attiva; frequenza e disponibilità non calcolate (TD-48, TD-49)']
      ],
      problemi: []
    }
  ],

  funzionalita: [
    {
      id: 'mappa', nome: 'Mappa', area: 'Monitoraggio',
      cosa: 'Rete, veicoli in circolazione e KPI della giornata su mappa.',
      servizi: ['UI 1.53.2', 'api-network 0.11.0', 'servicerunlive 0.2.1', 'stream-servicerunstate 0.10.0', 'servicerunmonitoring 2.3.0', 'OSRM'],
      trl: { srmlab: 4, cliente: 6 }, verificato: '18/11/2026', daCodice: '29/12/2026',
      dipende: [{ id: 'rete' }, { id: 'circolazione' }, { id: 'stato-corsa' }, { id: 'kpi' }, { id: 'localizzazione', opzionale: true }],
      prossimo: 'srmlab: rete, corse e localizzazioni reali (TRL 5). Trenord: prova in produzione (TRL 7).',
      livelli: {
        cliente: 'Nell\'ambiente di test di Trenord con i dati di Trenord, sulle sorgenti storiche: rete da MMS e OTP2, veicoli dall\'SSE di vehicleactivity-notifications con le posizioni.',
        srmlab: 'Sulla catena nuova di SRM, con dati simulati: dal 20/11 regge la rete TPER del tenant demo (WebGL, getNetworkMap), dal 25/11 i veicoli hanno le posizioni vere della simulazione. Dalla 1.45.0 tutte le mappe sono su MapLibre.'
      },
      elementi: [
        ['Rete: linee, fermate, tracciati', 'api-network getNetworkMap', 'buono', 'una sola risposta con ETag; rete e veicoli in WebGL (1.35.0)'],
        ['Veicoli live', 'servicerunlive', 'medio', 'posizioni lungo il pattern e freccia di direzione (1.38.0), Segui la corsa (1.46.0); dati dal simulatore'],
        ['KPI', 'servicerunmonitoring getServiceRunKpi', 'buono', 'KPI di linee e fermate, In ritardo e Affollate (1.35.0)'],
        ['Coincidenze', 'calcolo nella UI', 'medio', 'riscritte per le reti grandi (1.37.0), accese dalle impostazioni utente'],
        ['Materiale non associato', 'vehiclelocation 0.2.0 getFleetVehicles', 'medio', 'livello pronto su un branch della UI, non rilasciato'],
        ['Export GTFS', 'nessuno, nel browser', 'medio', '']
      ],
      problemi: [
        ['bassa', 'Logica nel frontend', 'Coincidenze e nodi di interscambio si calcolano nella UI; pagina Mappa molto grande.']
      ]
    },
    {
      id: 'kpi-mappa', nome: 'KPI della mappa', area: 'Monitoraggio',
      cosa: 'Riquadri dei KPI sulla mappa, con la scelta salvata nelle preferenze del Profile Manager.',
      servizi: ['UI 1.53.2', 'servicerunmonitoring 2.3.0', 'profilemanager 0.6.0'],
      trl: { srmlab: 4, cliente: null, clienteNota: 'da confermare' }, verificato: '18/11/2026', daCodice: '29/12/2026',
      dipende: [{ id: 'kpi' }, { id: 'circolazione' }],
      prossimo: 'Confrontare i valori con la lista corse sugli stessi filtri; fonte delle coincidenze a rischio; verificare su Trenord.',
      sintesi: 'Soglie da ConfigMap (puntualità 5 minuti, occupazione critica 80%); impostazioni della Mappa per utente (1.37.0). Rotti dal 18/11 alle 13:30 e corretti con servicerunmonitoring 2.0.2.',
      elementi: [
        ['Puntualità, soppresse, in circolazione', 'getServiceRunKpi', 'buono', ''],
        ['Rilevati, a bordo, critici, occupazione', 'servicerunmonitoring', 'medio', 'conteggi solo dal simulatore'],
        ['Coincidenze a rischio', 'nessuno', 'assente', '"—" fisso nella UI']
      ],
      problemi: []
    },
    {
      id: 'linearizzata', nome: 'Vista linearizzata', area: 'Monitoraggio',
      cosa: 'Rete lineare a tronco comune e diramazioni, con le corse in circolazione e l\'orario grafico.',
      servizi: ['UI 1.53.2', 'api-network 0.11.0', 'servicerunlive 0.2.1', 'servicerunmonitoring 2.3.0'],
      trl: { srmlab: 4, cliente: null, clienteNota: 'da confermare' }, verificato: '18/11/2026', daCodice: '29/12/2026',
      dipende: [{ id: 'rete' }, { id: 'stato-corsa' }, { id: 'circolazione' }],
      prossimo: 'Creare i gruppi di linee sulla rete di un cliente; verificare su Trenord.',
      sintesi: 'Dalla 1.36.0 tronco comune e diramazioni con i gruppi di linee di api-network 0.10.0 (vista orizzontale o verticale); dalla 1.38.0 i veicoli stanno fra le fermate in base alla posizione, con tratti proporzionali ai metri; dalla 1.39.0 indice delle linee, ricerca e passaggi Mappa ↔ Linearizzata; dalla 1.46.0 le linee con più operatori compaiono una volta sola, con le varianti filtrabili.',
      elementi: [
        ['Rete lineare e diramazioni', 'api-network (getNetworkMap, GroupOfLines)', 'buono', 'i gruppi si creano dal Modello rete: il GTFS non li porta'],
        ['Corse in circolazione', 'servicerunlive', 'medio', 'stessa catena della Mappa'],
        ['Orario grafico fuori perimetro', 'nessuno', 'assente', 'CH-02, in roadmap']
      ],
      problemi: []
    },
    {
      id: 'lista-corse', nome: 'Lista corse', area: 'Monitoraggio',
      cosa: 'Elenco delle corse e dettaglio: note, assegnazioni, avvisi operativi, provvedimenti, motivi di ritardo, relazioni.',
      servizi: ['UI 1.53.2', 'servicerunmonitoring 2.3.0', 'controlaction 0.3.0'],
      trl: { srmlab: 4, cliente: 7, clientePiu: true }, verificato: '18/11/2026', daCodice: '29/12/2026',
      dipende: [{ id: 'circolazione' }, { id: 'stato-corsa' }, { id: 'eventi', opzionale: true }, { id: 'provvedimenti', opzionale: true }],
      prossimo: 'Collaudo delle relazioni tra corse; TD-01…06 e i ruoli in scrittura (TD-12) prima che la 2.x vada in produzione.',
      livelli: {
        cliente: 'In produzione presso Trenord, dove servicerunmonitoring è il servizio storico, con le versioni e le sorgenti di Trenord.',
        srmlab: 'Corse dalla macchina a stati e dall\'andamento manuale v2. Elenco vuoto dal 18/11 alle 13:30 per la regressione della 2.0.0, corretta nella 2.0.2; Partenza entro sempre a zero, corretto nella 2.0.3 (23/11). Dalla 1.40.0 la mappa del dettaglio ha percorso pianificato, traccia rilevata e soste; dalla 1.48.0 il materiale della corsa viene da SRM.'
      },
      elementi: [
        ['Elenco', 'getServiceRun/monitored', 'buono', 'corretto nella 2.0.2 e 2.0.3'],
        ['Dettaglio', 'getServiceRun/serviceRunRef', 'buono', ''],
        ['Relazioni tra corse', 'servicerunmonitoring 2.1.0, stream 0.9.0', 'medio', 'card Relazioni e dialog Prosegue come (UI 1.39.0); collaudo da fare'],
        ['Nuova corsa e modifica corsa', 'api-controlaction', 'medio', 'complete sul contratto dalla UI 1.42.0: binario, transito, operatore, causa, bozze'],
        ['Materiale della corsa', 'servicerunmonitoring getServiceRunVehicles', 'medio', 'dalla UI 1.48.0, con le unità dell\'anagrafica materiali'],
        ['Ruoli in scrittura', 'servicerunmonitoring', 'assente', 'TD-12']
      ],
      problemi: [
        ['media', 'Debito dell\'ingest', 'Creazione delle corse ancora possibile via REST (TD-01), enum non tolleranti (TD-02), cache per pod (TD-03, TD-04), fermate visitate due volte (TD-05), API di ingest (TD-06), dati non mostrati in UI (TD-15).']
      ]
    },
    {
      id: 'note-avvisi', nome: 'Note e avvisi', area: 'Monitoraggio',
      cosa: 'Note e avvisi sulle corse, con storico e cataloghi di tipi e destinatari.',
      servizi: ['UI 1.53.2', 'servicerunmonitoring 2.3.0'],
      trl: { srmlab: 4, cliente: 6 }, verificato: '18/11/2026', daCodice: '29/12/2026',
      dipende: [{ id: 'circolazione' }, { id: 'pubblicazione', opzionale: true }],
      prossimo: 'Trenord: prova in produzione (TRL 7). Un canale che pubblichi gli avvisi al pubblico; prova su database della copia sulla seconda corsa (TD-36).',
      livelli: {
        cliente: 'Presente nell\'ambiente Trenord, con i dati di Trenord e servicerunmonitoring come servizio storico.',
        srmlab: 'Su servicerunmonitoring con le corse del simulatore; ciclo di vita del 20/10 (bozze cancellate, avvisi chiusi con una nuova versione).'
      },
      sintesi: 'Ciclo di vita deciso il 20/10: le bozze si cancellano, gli altri avvisi si chiudono con una nuova versione; copia delle note sulla corsa riprogrammata (TD-35 risolto).',
      elementi: [
        ['Creazione, modifica, chiusura', 'servicerunmonitoring', 'buono', 'presenti sul cluster il 18/11'],
        ['Pubblicazione al pubblico', 'nessuno', 'assente', 'vedi il processo Pubblicazione verso l\'esterno']
      ],
      problemi: []
    },
    {
      id: 'stato-rete', nome: 'Stato della circolazione', area: 'Monitoraggio',
      cosa: 'Quadro della rete per linea con il briefing dell\'assistente e le regole di esercizio.',
      servizi: ['UI 1.53.2', 'pyp-assistant 0.15.0', 'servicerunmonitoring 2.3.0'],
      trl: { srmlab: 4, cliente: null, clienteNota: 'non presente' }, daCodice: '29/12/2026',
      dipende: [{ id: 'circolazione' }, { id: 'kpi' }, { id: 'conoscenza' }, { id: 'eventi', opzionale: true }],
      prossimo: 'Briefing senza timeout (TD-50); taratura delle soglie con la sala.',
      sintesi: 'La pagina legge le corse da servicerunmonitoring e chiede a pyp-assistant il briefing della rete (POST /network/briefing), con l\'evento dichiarato più grave della linea (0.13.0) e le regole di esercizio di network_rules. Dal 30/11 (UI 1.41.0, pyp-assistant 0.15.0) contano anche le corse interrotte o fuori percorso e gli eventi di fermo aperti dalla sala. Solo srmlab.',
      elementi: [
        ['Corse e ritardi', 'servicerunmonitoring getServiceRun', 'buono', ''],
        ['Briefing', 'pyp-assistant POST /network/briefing', 'medio', 'in timeout ripiega sul playbook v1 (TD-50)'],
        ['Regole di esercizio', 'pyp-assistant network_rules', 'medio', 'la pagina le legge da GET /network/rules, con le costanti come ripiego']
      ],
      problemi: []
    },
    {
      id: 'kpi-flussi', nome: 'KPI flussi passeggeri', area: 'Monitoraggio',
      cosa: 'Andamento dei KPI di frequentazione per linea.',
      servizi: ['UI 1.53.2', 'nearrealtimenormalizer (Trenord)'],
      trl: { srmlab: null, srmlabNota: 'senza backend', cliente: null, clienteNota: 'da confermare' }, daCodice: '29/12/2026',
      dipende: [{ id: 'circolazione' }, { id: 'kpi' }],
      prossimo: 'Decidere se portarla sulla catena SRM (conteggi da servicerunmonitoring) o tenerla solo per Trenord.',
      sintesi: 'La pagina chiama /ihbpxf/nearrealtimenormalizer/api/kpi, un servizio storico di Trenord: su srmlab non ha una rotta APISIX (matrice flussi del 20/11), quindi non mostra dati. I conteggi di SRM (rilevati, a bordo, occupazione) arrivano invece da getServiceRunKpi nella Mappa.',
      elementi: [
        ['Andamento e KPI per linea', 'nearrealtimenormalizer', 'assente', 'nessuna rotta su srmlab']
      ],
      problemi: []
    },
    {
      id: 'provvedimenti', nome: 'Provvedimenti', area: 'Operatività',
      cosa: 'Elenco, anteprima, creazione e cambi di stato per ruolo; anche nel dettaglio della corsa.',
      servizi: ['UI 1.53.2', 'controlaction 0.3.0', 'stream-servicerunstate 0.10.0'],
      trl: { srmlab: 4, cliente: null, clienteNota: 'non presente' }, verificato: '18/11/2026', daCodice: '29/12/2026',
      dipende: [{ id: 'provvedimenti' }, { id: 'stato-corsa' }],
      prossimo: 'Test su PostgreSQL (TD-26), tipi mancanti (TD-31), notifica al gestore (TD-38).',
      sintesi: 'Ruoli control-action-operator e control-action-manager. Dagli Eventi (2026-015) la proposta accettata di pyp-assistant diventa un provvedimento.',
      elementi: [
        ['Elenco e creazione', 'GET /v1/control-actions', 'buono', '10 provvedimenti il 18/11'],
        ['Seconda corsa di una soppressione parziale', 'stream-servicerunstate', 'debole', 'rilevazioni sulla corsa sbagliata (TD-28)']
      ],
      problemi: []
    },
    {
      id: 'eventi-decisioni', nome: 'Eventi e proposte', area: 'Operatività',
      cosa: 'Eventi dichiarati dalla sala, proposte di intervento calcolate dalle regole, accettazione come provvedimento.',
      servizi: ['UI 1.53.2', 'pyp-assistant 0.15.0', 'api-network 0.11.0', 'controlaction 0.3.0'],
      trl: { srmlab: 4, cliente: null, clienteNota: 'non presente' }, daCodice: '29/12/2026',
      dipende: [{ id: 'eventi' }, { id: 'rete' }, { id: 'provvedimenti' }, { id: 'conoscenza' }],
      prossimo: 'Incontro di taratura con la sala (taratura.md, 15 casi), poi le regole modificate; frequenza e disponibilità (TD-48, TD-49).',
      sintesi: 'Progettazione 2026-015, dietro VITE_DECISION_SUPPORT_ENABLED e la feature decision-support. Evento sulla linea di api-network, proposte ricalcolate a ogni modifica con le regole versione 3, proposta accettata = provvedimento su api-controlaction.',
      elementi: [
        ['Eventi', 'pyp-assistant (app/decision)', 'medio', 'modulo dentro l\'assistente (TD-47)'],
        ['Proposte', 'regole versione 3', 'medio', 'non tarate con la sala; high_frequency e disponibilità non valutati'],
        ['Provvedimento', 'api-controlaction', 'medio', 'stessi limiti del processo Provvedimenti']
      ],
      problemi: []
    },
    {
      id: 'spole', nome: 'Spole', area: 'Operatività',
      cosa: 'Spole bus create come journeyCreation di api-controlaction, con percorrenze da OSRM.',
      servizi: ['UI 1.53.2', 'controlaction 0.3.0', 'OSRM'],
      trl: { srmlab: 4, cliente: 7, clientePiu: true }, verificato: '18/11/2026', daCodice: '29/12/2026',
      dipende: [{ id: 'provvedimenti' }, { id: 'rete', opzionale: true }],
      prossimo: 'Collaudo su srmlab della versione rifatta il 16/11.',
      livelli: {
        cliente: 'In produzione presso Trenord, con la versione e le sorgenti di Trenord.',
        srmlab: 'Rifatta il 16/11 su api-controlaction (prima era una corsa creata direttamente); nessun collaudo registrato.'
      },
      elementi: [], problemi: []
    },
    {
      id: 'sostituzioni', nome: 'Sostituzioni', area: 'Operatività',
      cosa: 'Gruppi di servizi sostitutivi, richiesta bus, corse bus come provvedimenti.',
      servizi: ['UI 1.53.2', 'alternativeservice 1.3.0', 'controlaction 0.3.0', 'anag 2.0.0'],
      trl: { srmlab: 4, cliente: 7, clientePiu: true }, verificato: '18/11/2026', daCodice: '29/12/2026',
      dipende: [{ id: 'provvedimenti' }, { id: 'personale-veicoli' }],
      prossimo: 'Collegare la disponibilità dei bus alle proposte di pyp-assistant (TD-49); precisare il TRL di produzione.',
      livelli: {
        cliente: 'In produzione presso Trenord; alternativeservice ha anche un ambiente trenord-dev.',
        srmlab: 'Con VITE_REPLACEMENT_CONTROL_ACTION_ENABLED ogni corsa bus diventa un journeyCreation su api-controlaction.'
      },
      elementi: [
        ['Gruppo di sostituzione', 'alternativeservice', 'medio', 'non verificato da api-controlaction (TD-32, deciso così: DA-11/CH-12)']
      ],
      problemi: []
    },
    {
      id: 'scorte', nome: 'Scorte', area: 'Operatività',
      cosa: 'Scorte dei veicoli con anagrafica bus e autisti; ogni azienda vede le sue.',
      servizi: ['UI 1.53.2', 'reservevehicle 2.1.0', 'anag 2.0.0'],
      trl: { srmlab: 4, cliente: 7, clientePiu: true }, avviso: ['con difetto', 'media'], verificato: '18/11/2026', daCodice: '29/12/2026',
      dipende: [{ id: 'personale-veicoli' }],
      prossimo: 'Allineare il contratto (default nella UI o filtro facoltativo nel backend) prima che la 2.1.0 vada in produzione.',
      livelli: {
        cliente: 'In produzione presso Trenord, dove le Scorte sono in uso.',
        srmlab: 'reservevehicle 2.1.0 dal 18/11; scorte presenti con un intervallo di date. Difetto ancora nel codice al 29/12.'
      },
      elementi: [
        ['Elenco senza filtri', 'GET /reserve-vehicle', 'debole', 'la 2.1.0 vuole stato o intervallo: 400']
      ],
      problemi: [
        ['media', 'Togliendo i filtri la pagina riceve 400', 'Dalla 2.1.0 il backend vuole almeno lo stato o un intervallo, mentre la UI manda i filtri solo se compilati. Nessuna correzione nei repo al 29/12.']
      ]
    },
    {
      id: 'giustificativi', nome: 'Giustificativi dei ritardi', area: 'Operatività',
      cosa: 'Profilo dei ritardi per fermata, giustificazioni per parte, catalogo delle cause.',
      servizi: ['UI 1.53.2', 'servicerunmonitoring 2.3.0', 'anag 2.0.0'],
      trl: { srmlab: 4, cliente: null, clienteNota: 'da confermare' }, verificato: '18/11/2026', daCodice: '29/12/2026',
      dipende: [{ id: 'eventi' }, { id: 'circolazione' }],
      prossimo: 'Test di database (TD-17), controlli di ruolo (TD-20), retention (TD-21); verificare su Trenord.',
      sintesi: 'Dietro VITE_DELAY_JUSTIFICATION_ENABLED; parti INFRASTRUCTURE_MANAGER e TRANSPORT_OPERATOR. Progettazione 2026-010; i ritardi su srmlab vengono dal simulatore. Creazione di nuovo funzionante dalla 2.1.2 (30/11).',
      elementi: [
        ['Giustificazioni', 'servicerunmonitoring', 'medio', 'corse nate da un provvedimento senza le giustificazioni dell\'originale (TD-18)'],
        ['Cause secondarie e sistema di prestazioni', 'nessuno', 'assente', 'TD-22; causa "corsa precedente" con le relazioni (TD-57)']
      ],
      problemi: []
    },
    {
      id: 'gestione-workflow', nome: 'Gestione workflow', area: 'Operatività',
      cosa: 'Episodi, task e corse con episodi, con checklist, conferme di lettura e aggiornamento in tempo reale; configurazione in Amministrazione.',
      servizi: ['UI 1.53.2', 'workflow 0.26.0', 'servicerunmonitoring 2.3.0'],
      trl: { srmlab: 4, cliente: null, clienteNota: 'da confermare' }, daCodice: '29/12/2026',
      dipende: [{ id: 'workflow' }, { id: 'circolazione' }, { id: 'provvedimenti', opzionale: true }, { id: 'personale-veicoli', opzionale: true }],
      prossimo: 'Chiudere i difetti rimasti dal collaudo, poi configurare un processo reale con la sala operativa.',
      sintesi: 'Prima si chiamava Gestione attività e su srmlab non aveva un backend. Dal 18/12 (UI 1.50.0) lavora su api-workflow; su Trenord resta il vecchio Activity Manager. Dalla 1.52.0 la configurazione è in Configurazioni e la segnalazione rapida parte dalla Lista corse; dalla 1.53.0 ogni profilo vede solo le parti che gli spettano.',
      elementi: [
        ['Episodi, task, corse con episodi', 'workflow', 'buono', 'liste e dettagli si aggiornano dallo stream SSE'],
        ['Configurazione', 'workflow', 'buono', 'tipi, macchine a stati, checklist, modelli, regole, connettori, storico'],
        ['Checklist con foto', 'workflow + filestore', 'debole', 'l\'operatore riceve un errore di permessi sul caricamento']
      ],
      problemi: []
    },
    {
      id: 'copertura', nome: 'Copertura del personale', area: 'Operatività',
      cosa: 'Turni, assenze, gruppi di lavoro, regole e previsione della copertura.',
      servizi: ['UI 1.53.2', 'staffcoverage 0.7.0', 'anag 2.0.0'],
      trl: { srmlab: 4, cliente: null, clienteNota: 'non presente' }, daCodice: '29/12/2026',
      dipende: [{ id: 'personale-veicoli' }],
      prossimo: 'Eseguire l\'import delle assenze da Teams con un token di amministratore e collaudare il login di una persona creata.',
      sintesi: 'Strumento Personale e copertura (UI 1.10.0+): copertura, previsione, assenze, dipendenti, gruppi e regole su api-staffcoverage (12 chiamate attive). Il servizio ha anche l\'immagine MySQL per EAV, non installata altrove. Dati di prova: l\'import dell\'export di Teams (19 persone, 65 righe) non è mai stato eseguito.',
      elementi: [
        ['Copertura e previsione', 'staffcoverage', 'medio', 'dati di prova'],
        ['Import assenze da Teams', 'staffcoverage POST /v1/absences/teams-import', 'debole', 'mai eseguito; TeamsImportDbTest mai eseguito']
      ],
      problemi: []
    },
    {
      id: 'abilitazioni', nome: 'Abilitazioni del personale', area: 'Abilitazioni',
      cosa: 'Personale, abilitazioni, visite mediche, formazione, stato squadra e KPI skill (Skill Maintenance).',
      servizi: ['UI 1.53.2', 'skillmaintenance 2.0 (0.2.0)', 'tpm-skillmaintenance-api-data 1.9.x', 'filestore 0.5.0'],
      trl: { srmlab: 4, cliente: 7, clientePiu: true, clienteNome: 'EAV' }, daCodice: '29/12/2026',
      dipende: [{ id: 'personale-veicoli' }],
      prossimo: 'Collaudo funzionale della 2.0 sui dati migrati, poi il passaggio di EAV dalla 1.9.x alla 2.0.',
      livelli: {
        cliente: 'Skill Maintenance 1.9.x (tpm-skillmaintenance-api-data, MySQL) presso EAV; notification in certificazione su eav-dev dal 27/11. Livello da confermare con EAV.',
        srmlab: 'Schermate Skill Maintenance 2.0 (UI 1.18.0+) sui quattro servizi Quarkus, con i dati del personale migrati dalla 1.9.x il 26/10. I dati sono veri ma manca il collaudo funzionale: per il TRL 5 serve quello. Le schermate 1.9.x restano in parallelo. Dalla UI 1.53.0 anche la Gestione Qualifiche è sulla 2.0.'
      },
      elementi: [
        ['Personale, abilitazioni, visite, formazione', 'skillmaintenance 2.0', 'buono', 'un database per servizio, migrazione con conteggi verificati'],
        ['Stato squadra e KPI skill', 'tpm-skillmaintenance-api-data 1.9.x', 'medio', 'ancora sulla 1.9.x (MySQL)'],
        ['Dati personali su srmlab', 'RDS di srmlab', 'medio', 'dati veri del personale in un ambiente di sviluppo: screenshot e documenti vanno anonimizzati']
      ],
      problemi: []
    },
    {
      id: 'assistente', nome: 'Assistente SRM', area: 'Smart services',
      cosa: 'Chat con l\'assistente: risposte dal manuale, procedure guidate, segnalazioni e mail.',
      servizi: ['UI 1.53.2', 'pyp-assistant 0.15.0', 'Ollama', 'notification 0.4.0', 'filestore 0.5.0'],
      trl: { srmlab: 4, cliente: null, clienteNota: 'non presente' }, daCodice: '29/12/2026',
      dipende: [{ id: 'conoscenza' }, { id: 'rete' }, { id: 'stato-corsa' }, { id: 'provvedimenti', opzionale: true }],
      prossimo: 'Pubblico dei documenti (TD-54), controllo dei destinatari delle mail (TD-44), collector OpenTelemetry (TD-43).',
      sintesi: 'Solo srmlab, multi-tenant (registro srm-tenants). Risposte con la fonte dal Manuale Utente, corse per nome, procedure guidate a chip (2026-014) fino alla proposta di provvedimento, segnalazioni con allegati nel filestore e mail da notification via APISIX per tenant (0.14.1). Modelli locali su Ollama.',
      elementi: [
        ['Risposte dal manuale', 'pyp-assistant + pgvector', 'buono', 'citazioni leggibili dalla 0.10.2'],
        ['Procedure e chip guidate', 'pyp-assistant', 'medio', 'provvedimento dalla chat da provare da operatore'],
        ['Mail', 'notification via APISIX', 'buono', 'URL per tenant dalla 0.14.1'],
        ['Sicurezza', 'pyp-assistant', 'medio', 'destinatari delle mail non controllati (TD-44), pgvector con CVE (TD-45)']
      ],
      problemi: []
    },
    {
      id: 'mcp', nome: 'MCP server', area: 'Smart services',
      cosa: 'Le informazioni di esercizio come tool standard per gli assistenti e gli agenti AI delle altre aree.',
      servizi: ['mcp-server 0.1.1', 'api-network 0.11.0', 'servicerunmonitoring 2.3.0', 'controlaction 0.3.0', 'reservevehicle 2.1.0', 'alternativeservice 1.3.0', 'anag 2.0.0'],
      trl: { srmlab: 4, cliente: null, clienteNota: 'non presente' }, daCodice: '29/12/2026',
      dipende: [{ id: 'rete' }, { id: 'circolazione' }, { id: 'eventi', opzionale: true }, { id: 'provvedimenti', opzionale: true }],
      prossimo: 'Prova con un utente vero da VS Code o MCP Inspector; pipeline GPE del repo; ruolo di sola lettura sui provvedimenti (TD-61).',
      sintesi: 'Progettazione 2026-018, installato a mano il 3/12. Venti tool in sola lettura in quattro gruppi (rete, esercizio, viaggio, risorse), con i permessi di chi chiede e lo scambio dei token di Keycloak. Collaudato con un agente di prova su moova e demo.',
      elementi: [
        ['Tool in sola lettura', 'mcp-server', 'buono', '20 tool, 63 test'],
        ['Provvedimenti', 'controlaction', 'debole', 'visibili solo a chi ha un ruolo di sala (TD-61)'],
        ['Rilascio', 'Azure DevOps', 'medio', 'repo dal 9/12, pipeline da configurare']
      ],
      problemi: []
    },
    {
      id: 'documenti', nome: 'Documenti', area: 'Risorse e anagrafiche',
      cosa: 'Il file store da sfogliare e gestire: categorie, versioni, metadati, anteprima.',
      servizi: ['UI 1.53.2', 'filestore 0.5.0'],
      trl: { srmlab: 4, cliente: null, clienteNota: 'non presente' }, daCodice: '29/12/2026',
      prossimo: 'Assegnare i ruoli delle categorie ai profili della sala, compresa una categoria per le foto dei workflow.',
      sintesi: 'Pagina nuova della UI 1.50.0 (18/12). Cosa si legge e cosa si scrive lo decide il filestore 0.5.0 per categoria, con i ruoli Keycloak; permessi accesi e collaudati su srmlab il 16/12.',
      elementi: [
        ['Elenco, versioni, metadati', 'filestore', 'buono', 'ripristino di una versione e avviso sui doppioni'],
        ['Permessi per categoria', 'filestore 0.5.0', 'buono', 'collaudo riuscito il 16/12'],
        ['Anteprima', 'UI', 'buono', 'PDF, Excel xlsx, immagini, CSV, JSON e testo']
      ],
      problemi: []
    },
    {
      id: 'anagrafica-materiali', nome: 'Anagrafica materiali', area: 'Risorse e anagrafiche',
      cosa: 'Unità e tipi di materiale rotabile e bus, usati nelle corse.',
      servizi: ['UI 1.53.2', 'servicerunmonitoring 2.3.0'],
      trl: { srmlab: 4, cliente: null, clienteNota: 'non presente' }, daCodice: '29/12/2026',
      dipende: [{ id: 'personale-veicoli' }],
      prossimo: 'Importare i mezzi di un cliente.',
      sintesi: 'Dalla UI 1.49.0, su SRM sostituisce l\'Anagrafica bus. Unità e tipi rolling stock con storico e import xlsx da un modello; le stesse unità compaiono nel materiale della corsa e le usa il simulatore. Dati di prova.',
      elementi: [
        ['Unità e tipi', 'servicerunmonitoring rolling-stock-unit', 'buono', 'un tipo usato non si cancella; modificandolo le unità passano alla versione nuova'],
        ['Import', 'xlsx con modello', 'buono', '']
      ],
      problemi: []
    },
    {
      id: 'job', nome: 'Job e allineamenti', area: 'Amministrazione',
      cosa: 'Job automatici, operazioni manuali e registro delle esecuzioni.',
      servizi: ['UI 1.53.2', 'jobmanager 0.8.0'],
      trl: { srmlab: 4, cliente: null, clienteNome: 'EAV', clienteNota: 'in prova su eav-dev' }, daCodice: '29/12/2026',
      dipende: [{ id: 'personale-veicoli' }],
      prossimo: 'Verificare la 0.8.0 su srmlab e provare la pagina con un utente; in EAV, passaggio in produzione dei job di visite mediche e sospensione dei titoli.',
      sintesi: 'Pagina Job della UI 1.53.0 (23/12) sul Job Manager: catalogo, avvio e simulazione, pianificazione su più orari al giorno, impostazioni, diario e file delle esecuzioni, conservazione dei log. Su srmlab c\'è il job di sospensione dei titoli; i giri completi sono stati provati su eav-dev, senza sospensioni.',
      elementi: [
        ['Catalogo, avvii, pianificazioni', 'jobmanager', 'buono', ''],
        ['Registro ed esportazioni', 'jobmanager', 'buono', 'pulizie con anteprima e storico'],
        ['Runner esterni', 'adapter HR', 'assente', 'nessuna rotta su srmlab']
      ],
      problemi: []
    },
    {
      id: 'modello-rete', nome: 'Modello di rete', area: 'Amministrazione',
      cosa: 'Consultazione e modifica della rete: linee, fermate, route, pattern, alias e gruppi di linee.',
      servizi: ['UI 1.53.2', 'api-network 0.11.0', 'OSRM'],
      trl: { srmlab: 4, cliente: null, clienteNota: 'non presente' }, daCodice: '29/12/2026',
      dipende: [{ id: 'rete' }],
      prossimo: 'Usarlo sulla rete di un cliente; spezzare la pagina, che è il componente più grande della UI.',
      sintesi: 'Il CRUD più completo su api-network: 66 chiamate attive (matrice flussi), alias per sorgente, service link, gruppi di linee con proposte da numero, operatore e fermate in comune (1.36.0), riconciliazione di linee e stazioni fra sorgenti e linee con più operatori (1.46.0). Provato sulla rete TPER del tenant demo.',
      elementi: [
        ['Consultazione e modifica', 'api-network', 'buono', ''],
        ['Gruppi di linee', 'api-network 0.11.0', 'buono', 'il GTFS non li porta: si creano qui'],
        ['Riconciliazione', 'api-network 0.11.0', 'buono', 'unificazione delle linee e stazioni equivalenti, revocabili'],
        ['Dimensione della pagina', 'UI', 'debole', 'circa 13.700 righe in containers/networkModel']
      ],
      problemi: []
    }
  ]
};
