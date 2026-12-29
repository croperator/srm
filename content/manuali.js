/*
 * Manuali di approfondimento pubblicati su manuali.html: una voce per funzionalita', nell'ordine di pubblicazione.
 * I file stanno in assets/manuali/<id>/ e nascono in srm-documentazione/approfondimenti/<id>/.
 * capitoli: pagina = pagina del PDF; scene = [secondo del video, titolo], dal file .capitoli.md del video.
 * Ogni file deve restare sotto i 50 MB (GitHub rifiuta oltre i 100 MB). I testi inglesi sono in translations.js.
 */
window.SRM_MANUALI = [
  {
    id: 'modello-rete',
    titolo: 'Modello rete',
    descrizione: 'Come si costruisce e si tiene aggiornata la rete: fermate, stazioni, tratte, linee, percorsi, sequenze, trasbordi, importazioni e riconciliazione. Ogni inserimento, modifica e rimozione, passo per passo.',
    pdf: { file: 'assets/manuali/modello-rete/Manuale_Modello_Rete_SRM.pdf', pagine: 125, mb: 18 },
    video: { file: 'assets/manuali/modello-rete/Video_Modello_Rete_SRM.mp4', sottotitoli: 'assets/manuali/modello-rete/Video_Modello_Rete_SRM.vtt', copertina: 'assets/manuali/modello-rete/poster.jpg', minuti: 27 },
    edizione: 'dicembre 2026',
    capitoli: [
        { titolo: "Che cos'è il Modello rete", pagina: 5, scene: [[6, "Come è fatta una rete"]] },
        { titolo: "La pagina", pagina: 8, scene: [[59, "Trovare un elemento nell'elenco e sulla mappa"], [94, "Leggere la rete a un'altra data"]] },
        { titolo: "Regole comuni", pagina: 17, scene: [[132, "Modificare, abbandonare e invalidare"]] },
        { titolo: "Punti di fermata", pagina: 22, scene: [[181, "Creare un punto di fermata"], [227, "Spostare e modificare un punto di fermata"], [271, "Assegnare la banchina"], [306, "Eliminare un punto di fermata"]] },
        { titolo: "Stazioni, fermate e banchine", pagina: 31, scene: [[347, "Creare una stazione"], [402, "Aggiungere una banchina"], [445, "Modificare una stazione"], [485, "Chiudere le banchine e invalidare una stazione"]] },
        { titolo: "Tratte fra fermate e tracciati", pagina: 42, scene: [[527, "Creare una tratta e disegnare il tracciato"], [582, "Calcolare il tracciato lungo le strade"], [623, "Correggere un tracciato"], [660, "Togliere una tratta"]] },
        { titolo: "Linee", pagina: 53, scene: [[698, "Creare una linea"], [737, "Affidare una linea a più operatori"], [770, "Invalidare una linea"]] },
        { titolo: "Gruppi di linee", pagina: 61, scene: [[800, "Creare un gruppo da una proposta"], [835, "Modificare un gruppo"], [864, "Invalidare un gruppo"]] },
        { titolo: "Percorsi", pagina: 67, scene: [[879, "Creare un percorso"], [937, "Correggere l'elenco dei punti"], [976, "Modificare un percorso"]] },
        { titolo: "Sequenze di fermate", pagina: 75, scene: [[1010, "Creare una sequenza con le tratte"], [1074, "Regolare le fermate e controllare le tratte"], [1115, "Modificare e invalidare una sequenza"]] },
        { titolo: "Trasbordi e coincidenze", pagina: 81, scene: [[1156, "Creare un trasbordo"], [1194, "Correggere un trasbordo"], [1234, "Creare una coincidenza predefinita"]] },
        { titolo: "Organizzazione", pagina: 88, scene: [[1281, "Creare e modificare un operatore"], [1331, "Creare un turno mezzo"]] },
        { titolo: "Identificativi esterni", pagina: 97, scene: [[1374, "Aggiungere un alias"], [1418, "Risolvere un identificativo in quarantena"]] },
        { titolo: "Importare ed esportare la rete", pagina: 104, scene: [[1464, "Importare un file GTFS"], [1511, "Esportare la rete in GTFS"]] },
        { titolo: "Riconciliazione", pagina: 112, scene: [[1544, "Unificare due linee e revocare"], [1596, "Confermare due stazioni equivalenti"]] }
    ]
  }
];
