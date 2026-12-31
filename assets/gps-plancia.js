/* Nostos v1.6 · Selettore GPS "3 domande -> Plancia 90 giorni"
   100% in memoria nel browser: zero cookie, zero localStorage, zero invii esterni, zero dipendenze CDN. */
(function () {
  "use strict";
  var D = document;
  var rootEl = D.getElementById("gps-plancia");
  if (!rootEl) return;

  var LANG = rootEl.getAttribute("data-lang") === "en" ? "en" : "it";
  var R = rootEl.getAttribute("data-root") || "";
  var G = LANG === "en" ? R + "guida/en/" : R + "guida/";
  var S = R + "strumenti/";
  var P = LANG === "en" ? "" : "";

  var state = {
    profile: "famiglia",
    origin: "us-uk",
    when: "3-12m"
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var LABELS = {
    it: {
      planciaTitle: "La tua Plancia 90 giorni",
      deadlines: "4 scadenze chiave su misura",
      risks: "2 rischi fiscali e burocratici 2027 da presidiare",
      picks: "Borghi e strumenti consigliati per il tuo profilo",
      disc: "Orientamento informativo; per casi specifici è sempre necessario un commercialista o avvocato abilitato.",
      profileNames: {
        pensionato: "Pensionato",
        imprenditore: "Imprenditore / HNWI",
        famiglia: "Famiglia / Lavoro da remoto",
        studente: "Studente / Visiting faculty"
      },
      originNames: {
        "us-uk": "USA / UK",
        ue: "UE",
        "extra-ue": "Extra-UE"
      },
      whenNames: {
        "3m": "Arrivo entro 3 mesi",
        "3-12m": "Arrivo tra 3 e 12 mesi",
        esploro: "Fase esplorativa"
      }
    },
    en: {
      planciaTitle: "Your 90-Day Roadmap",
      deadlines: "4 tailored key milestones",
      risks: "2 fiscal & bureaucratic 2027 risks to watch",
      picks: "Recommended towns & tools for your profile",
      disc: "Informational guidance only; for specific cases, always consult a licensed accountant or lawyer.",
      profileNames: {
        pensionato: "Retiree",
        imprenditore: "Entrepreneur / HNWI",
        famiglia: "Family / Remote work",
        studente: "Student / Visiting faculty"
      },
      originNames: {
        "us-uk": "USA / UK",
        ue: "EU",
        "extra-ue": "Non-EU"
      },
      whenNames: {
        "3m": "Arriving within 3 months",
        "3-12m": "Arriving in 3–12 months",
        esploro: "Just exploring"
      }
    }
  };

  /* v1.7 · articoli del Journal per profilo */
  var JART = {"01": [["flat-tax-300k-2027.html", "Flat Tax 300.000 € nel 2027: requisiti, familiari e cosa è cambiato con la L. 199/2025"], ["flat-tax-300k-2027.html", "Italy's €300,000 Flat Tax in 2027: Eligibility, Family Members & What Changed Under Law 199/2025"]], "08": [["fibra-ftth-bagni-di-lucca-barga-garfagnana.html", "Fibra FTTH nelle frazioni di Bagni di Lucca, Barga e Garfagnana: perché controllare il civico prima di firmare"], ["fibra-ftth-bagni-di-lucca-barga-garfagnana.html", "Fibre Broadband in Bagni di Lucca, Barga & Garfagnana: Why Address-Level Checks Matter Before Signing"]], "09": [["affittare-firenze-visiting-faculty-ricercatori.html", "Affittare a Firenze per 6–24 mesi (visiting faculty e ricercatori): costi reali, zone e come evitare truffe"], ["affittare-firenze-visiting-faculty-ricercatori.html", "Renting in Florence for 6–24 Months (Visiting Faculty & Researchers): Real Costs, Areas & Scam Traps"]], "10": [["sanita-ssn-extra-ue-obbligatoria-volontaria.html", "Sanità pubblica (SSN) per cittadini extra-UE: iscrizione obbligatoria vs volontaria (e contributo minimo 2.000 €)"], ["sanita-ssn-extra-ue-obbligatoria-volontaria.html", "Italian Public Healthcare (SSN) for Non-EU Citizens: Mandatory vs Voluntary Enrolment (€2,000 Floor)"]], "12": [["residenza-fiscale-183-giorni.html", "Residenza fiscale in Italia: i 183 giorni, la nuova definizione di domicilio e il rischio doppia tassazione"], ["residenza-fiscale-183-giorni.html", "Tax Residency in Italy: The 183-Day Rule, Redefined Domicile & Avoiding Double Taxation"]], "17": [["codice-fiscale-firenze-arrivo.html", "Codice Fiscale a Firenze appena arrivati: consolato vs Agenzia delle Entrate senza perdere settimane"], ["codice-fiscale-firenze-arrivo.html", "Getting Your Codice Fiscale in Florence on Arrival: Consulate vs Agenzia delle Entrate Without Delays"]], "18": [["permesso-soggiorno-studio-ricerca-firenze.html", "Permesso di soggiorno per studio e ricerca a Firenze: kit postale, 8 giorni lavorativi e ricevuta"], ["permesso-soggiorno-studio-ricerca-firenze.html", "Student & Researcher Residence Permit in Florence: Postal Kit, 8-Day Rule & Travelling on the Receipt"]], "21": [["flat-tax-pensionati-7-toscana.html", "Flat Tax pensionati al 7%: perché NON vale in Toscana e quali alternative legali esistono"], ["flat-tax-pensionati-7-toscana.html", "Italy's 7% Retiree Flat Tax: Why Tuscany Is Excluded & What Legal Alternatives Exist"]], "31": [["tassazione-pensioni-estere-toscana.html", "Tassazione delle pensioni estere in Toscana: pensioni private, pubbliche e convenzioni OCSE"], ["foreign-pension-taxation-tuscany.html", "Taxation of Foreign Pensions in Tuscany: Private vs Public Pensions & OECD Treaties"]], "42": [["imposte-acquisto-casa-toscana.html", "Imposte per comprare casa in Toscana: registro 2% vs 9%, prezzo-valore, IVA e costi accessori reali"], ["property-purchase-taxes-tuscany.html", "Property Purchase Taxes in Tuscany: 2% vs 9% Registration Tax, Cadastral Value & Real Closing Costs"]], "51": [["iscrizione-ssn-toscana-cittadino-ue-modello-s1.html", "Iscrizione al SSN in Toscana per cittadini UE: modello S1, lavoratori, familiari e residenti inattivi"], ["ssn-healthcare-registration-tuscany-eu-citizens.html", "Registering for Italy's Public Healthcare (SSN) in Tuscany as an EU Citizen: S1 Form & Rules"]], "52": [["ssn-iscrizione-volontaria-anno-solare-toscana.html", "Iscrizione volontaria al SSN in Toscana: contributo minimo, regola dell'anno solare e quando conviene davvero"], ["voluntary-ssn-healthcare-italy-calendar-year.html", "Voluntary Italian Healthcare (SSN) Registration in Tuscany: Annual Fee, Calendar-Year Rule & Costs"]], "56": [["scegliere-pediatra-toscana-asl.html", "Pediatra di libera scelta (0–14 anni) in Toscana: come sceglierlo all'ASL, vaccini obbligatori e cambio medico"], ["choosing-pediatrician-tuscany-asl.html", "Choosing a Public Pediatrician (Ages 0–14) in Tuscany: ASL Registration, Vaccines & Switching"]]};
  function journalPicks(p, o) {
    var eu = o === "ue";
    var ids = {
      pensionato: ["21", "31", eu ? "51" : "52"],
      imprenditore: ["01", "12", "42"],
      famiglia: ["56", "08", eu ? "51" : "10"],
      studente: ["09", "17", eu ? "52" : "18"]
    }[p] || [];
    var k = LANG === "en" ? 1 : 0;
    var base = R + (LANG === "en" ? "en/journal/" : "journal/");
    return '<div class="gps-journal"><h4 style="margin-top:20px">' + esc(k ? "From the Nostos Journal, for you" : "Dal Journal di Nostos, per lei") + '</h4><ul>' +
      ids.map(function (n) { var a = JART[n][k]; return '<li><a href="' + esc(base + a[0]) + '">' + esc(a[1]) + '</a></li>'; }).join("") +
      '</ul>' + (function () { var r = { pensionato: "pensione", imprenditore: "lavoro", famiglia: "famiglia", studente: "valuto" }[p]; return r ? '<p><a href="' + esc(R + (LANG === "en" ? "guida/en/index.html" : "guida/index.html") + "#percorso=" + r) + '">' + (k ? "All guide cards for your path →" : "Tutte le schede del Suo percorso →") + '</a></p>' : ""; })() + '</div>';
  }

  function getDeadlines(p, o, w) {
    var isEU = o === "ue";
    var urgent = w === "3m";
    if (LANG === "it") {
      var step1 = isEU
        ? { when: urgent ? "Subito · Giorni 1–7" : "Prima di partire", title: "Codice Fiscale e verifica documenti UE", desc: "Richiedi il Codice Fiscale (consolato o Agenzia delle Entrate) e prepara passaporto/carta d'identità UE valida." }
        : { when: urgent ? "Priorità assoluta" : "60–90 giorni prima", title: "Visto d'ingresso consolare (" + (p === "imprenditore" ? "Investor / Residenza Elettiva" : p === "studente" ? "Visto Studio / Ricerca" : p === "pensionato" ? "Residenza Elettiva" : "Lavoro / Nomadi Digitali") + ")", desc: "Prenota l'appuntamento al consolato italiano nel Paese di provenienza e verifica i requisiti di reddito/mezzi." };
      var step2 = isEU
        ? { when: "Entro 90 giorni dall'arrivo", title: "Iscrizione anagrafica in Comune", desc: "Presenta contratto di affitto o rogito e prova di copertura sanitaria/mezzi per ottenere l'attestazione di soggiorno UE." }
        : { when: "Entro 8 giorni lavorativi", title: "Kit Permesso di Soggiorno in Posta", desc: "Spedisci il kit allo Sportello Amico di Poste Italiane e conserva la ricevuta con l'appuntamento in Questura." };
      var step3Map = {
        pensionato: { when: "Giorni 15–45", title: isEU ? "Modulo S1 e iscrizione ASL Toscana" : "Iscrizione SSN volontaria e medico di base", desc: isEU ? "Trasferisci la copertura sanitaria dal Paese UE con il modulo S1 prima di iscriverti all'Azienda USL." : "Valuta l'iscrizione volontaria al Servizio Sanitario Nazionale (o polizza privata) e scegli il medico di medicina generale." },
        imprenditore: { when: "Giorni 15–45", title: "Verifica finestra fiscale 2027 e conto bancario", desc: "Coordina con il commercialista la tempistica dei 183 giorni, la scelta tra regime ordinario, flat tax o impatriati e l'apertura del conto." },
        famiglia: { when: "Giorni 15–45", title: "Scuole, fibra al civico e contratto casa", desc: "Verifica la copertura FTTH al singolo numero civico nelle frazioni, controlla il calendario iscrizioni scolastiche e registra il contratto." },
        studente: { when: "Giorni 10–30", title: "Contratto d'affitto verificato e tessera sanitaria", desc: "Controlla la proprietà dell'immobile prima di versare caparre a Firenze e attiva la copertura sanitaria (TEAM UE o SSN studenti)." }
      };
      var step4 = w === "esploro"
        ? { when: "Giorni 60–90 · Esplorazione", title: "Sopralluogo mirato in 2–3 comuni", desc: "Testa logistica, collegamenti auto/treno e servizi sanitari nei comuni candidati prima di bloccare un immobile." }
        : { when: "Giorni 45–90", title: isEU ? "Cambio residenza, TARI e utenze locali" : "Residenza anagrafica, TARI e pianificazione patente", desc: isEU ? "Attiva TARI, luce/gas e verifica eventuali pass ZTL nel comune scelto." : "Completa l'iscrizione anagrafica in Comune e pianifica per tempo la patente italiana (le patenti USA/UK non sono convertibili dopo 12 mesi)." };
      return [step1, step2, step3Map[p], step4];
    } else {
      var e1 = isEU
        ? { when: urgent ? "Days 1–7" : "Before departure", title: "Codice Fiscale & EU ID check", desc: "Obtain your Italian tax code (consulate or Agenzia delle Entrate) and confirm valid EU ID/passport." }
        : { when: urgent ? "Top priority" : "60–90 days ahead", title: "Consular Entry Visa (" + (p === "imprenditore" ? "Investor / Elective Residence" : p === "studente" ? "Study / Research Visa" : p === "pensionato" ? "Elective Residence" : "Work / Digital Nomad") + ")", desc: "Book your Italian consulate appointment early and prepare income, housing, and insurance documentation." };
      var e2 = isEU
        ? { when: "Within 90 days of arrival", title: "Municipal Residency Registration (Anagrafe)", desc: "Register at the Town Hall with your lease or deed plus health coverage and financial means." }
        : { when: "Within 8 working days", title: "Permesso di Soggiorno postal kit", desc: "Submit the kit at a Poste Italiane Sportello Amico and keep the receipt with your Questura fingerprint date." };
      var e3Map = {
        pensionato: { when: "Days 15–45", title: isEU ? "S1 Form & Tuscany ASL Registration" : "Voluntary SSN Health Coverage & GP", desc: isEU ? "Request the S1 form from your EU pension country to activate Italian public healthcare." : "Evaluate voluntary enrollment in Italy's SSN (or private health cover) and select a local GP." },
        imprenditore: { when: "Days 15–45", title: "2027 Tax Window & Banking Setup", desc: "Align the 183-day tax residency rule, flat-tax vs impatriati eligibility, and bank compliance with a licensed advisor." },
        famiglia: { when: "Days 15–45", title: "Schools, Address-Level Fiber & Lease", desc: "Verify fiber internet at the exact street number in hillside hamlets, check school enrollment windows, and register your lease." },
        studente: { when: "Days 10–30", title: "Anti-Scam Lease Check & Health Cover", desc: "Verify landlord ownership before wiring deposits in Florence and activate EHIC (EU) or student SSN coverage." }
      };
      var e4 = w === "esploro"
        ? { when: "Days 60–90 · Scouting", title: "Shortlist 2–3 Tuscan Towns On-Site", desc: "Test driving times, public transit, healthcare access, and daily life in person before committing to a property." }
        : { when: "Days 45–90", title: isEU ? "Utilities, TARI & Local Permits" : "Anagrafe, TARI & Driving License Plan", desc: isEU ? "Set up TARI waste tax, power/gas utilities, and check ZTL resident parking permits." : "Complete town-hall residency and plan your Italian driving exam early (US/UK licenses cannot be converted after 12 months)." };
      return [e1, e2, e3Map[p], e4];
    }
  }

  function getRisks(p, o) {
    var isEU = o === "ue";
    if (LANG === "it") {
      if (p === "imprenditore") {
        return [
          { tag: "LEGGE · 2027", title: "Exit Tax 2027 e divieto di cumulo Flat Tax / Impatriati", desc: "Dal 1° gennaio 2027 è vietato il cumulo tra impatriati e flat tax neo-residenti; l'exit tax per le persone fisiche è legge (L. 30 dicembre 2026, n. 242, art. 1, comma 73, nuovo art. 307-bis TUIR): solo verso Paesi black list fuori SEE, almeno 8 anni su 10 e almeno 2 mln € di redditi latenti. Da verificare con un commercialista." },
          { tag: "PRIVACY · ART. 10", title: "Investor Visa (MIMIT) e documenti penali", desc: "Per il visto investitori i certificati del casellario giudiziale (art. 10 GDPR) vanno trasmessi direttamente allo studio legale abilitato, mai tramite moduli web o email generiche." }
        ];
      }
      if (p === "pensionato") {
        return [
          { tag: "FISCALE · 2027", title: "Convenzioni doppie imposizioni e scelta del comune", desc: "La tassazione delle pensioni estere (pubbliche vs private) dipende dal trattato bilaterale del Paese di origine; il regime agevolato 7% si applica solo in specifici comuni del Mezzogiorno, non in Toscana." },
          { tag: isEU ? "SANITÀ · UE" : "PATENTE & SSN", title: isEU ? "Modulo S1 obbligatorio prima dell'iscrizione ASL" : "Patente USA/UK non convertibile e contributo SSN", desc: isEU ? "Senza il modello S1 rilasciato dall'ente pensionistico estero, l'iscrizione gratuita al SSN può subire ritardi." : "Dopo 12 mesi di residenza la patente USA/UK non è convertibile in Italia (serve esame teorico-pratico); l'iscrizione volontaria al SSN prevede un contributo annuo proporzionale al reddito." }
        ];
      }
      if (p === "famiglia") {
        return [
          { tag: "FISCALE · 2027", title: "Regola dei 183 giorni e divieto di cumulo 2027", desc: "La residenza fiscale scatta con 183 giorni (o centro degli interessi/domicilio in Italia); dal 2027 non è ammesso il cumulo tra regime impatriati e flat tax." },
          { tag: "LOGISTICA", title: isEU ? "Fibra nelle frazioni e finestre scolastiche" : "Patente non convertibile, fibra e scuole", desc: isEU ? "Nelle colline toscane la copertura fibra varia da civico a civico e le iscrizioni alle scuole statali aprono in una finestra fissa tra gennaio e febbraio." : "Le patenti USA/UK non si convertono dopo 1 anno di residenza; nelle frazioni collinari la fibra va verificata civico per civico prima del contratto." }
        ];
      }
      return [
        { tag: isEU ? "ANAGRAFE" : "IMMIGRAZIONE", title: isEU ? "Soggiorno oltre 90 giorni e tessera sanitaria" : "Scadenza rigida degli 8 giorni lavorativi", desc: isEU ? "Oltre i 3 mesi di permanenza serve l'iscrizione anagrafica temporanea o ordinaria in Comune; la TEAM copre solo le cure necessarie." : "Il kit per il permesso di soggiorno va spedito entro 8 giorni lavorativi dall'ingresso in Italia per evitare sanzioni o ritardi." },
        { tag: "ALLOGGIO", title: "Truffe sugli affitti a Firenze e registrazione contratto", desc: "Mai inviare caparre prima di verificare identità e titolarità del proprietario (la visura catastale da sola non prova la proprietà); solo un contratto registrato consente l'iscrizione anagrafica." }
      ];
    } else {
      if (p === "imprenditore") {
        return [
          { tag: "LAW · 2027", title: "2027 Exit Tax & No Flat-Tax / Impatriati Stacking", desc: "From Jan 1, 2027 stacking Impatriati and Flat-Tax regimes is barred; the individual exit tax is law (Law no. 242 of 30 December 2026, art. 1, paragraph 73, new art. 307-bis): only moves to black-list countries outside the EEA, at least 8 of 10 years and at least €2m of latent income. Check with an accountant." },
          { tag: "PRIVACY · ART. 10", title: "Investor Visa (MIMIT) & Criminal Record Checks", desc: "Criminal background certificates (GDPR Art. 10) for Investor Visa applications must go directly to your licensed Italian immigration lawyer — never through generic web forms." }
        ];
      }
      if (p === "pensionato") {
        return [
          { tag: "TAX · 2027", title: "Double-Taxation Treaties & Tuscany Scope", desc: "Public vs. private foreign pensions follow bilateral tax treaties; Italy's 7% flat pension regime applies only to eligible Southern municipalities, not Tuscany." },
          { tag: isEU ? "HEALTH · EU" : "LICENSE & SSN", title: isEU ? "S1 Form Required Before Local ASL Enrollment" : "Non-Convertible US/UK License & Voluntary SSN", desc: isEU ? "Obtain your S1 form from your home pension authority before registering with Tuscany's public health system." : "US and UK driving licenses cannot be converted after 12 months of Italian residency (Italian exam required); voluntary SSN enrollment carries an annual income-based fee." }
        ];
      }
      if (p === "famiglia") {
        return [
          { tag: "TAX · 2027", title: "183-Day Rule & 2027 Regime Stacking Ban", desc: "Italian tax residency triggers at 183 days (or habitual abode/center of vital interests); from 2027 combining Impatriati and Flat-Tax regimes is prohibited." },
          { tag: "LOGISTICS", title: isEU ? "Hamlet Fiber Coverage & School Windows" : "Non-Convertible License, Fiber & Schools", desc: isEU ? "In Tuscan hills fiber availability changes street by street, and public school applications open in a fixed Jan–Feb window." : "US/UK driving licenses cannot be converted after 1 year of residency; always verify street-level fiber before signing a countryside lease." }
        ];
      }
      return [
        { tag: isEU ? "RESIDENCY" : "IMMIGRATION", title: isEU ? "Stays Over 90 Days & Healthcare" : "Strict 8-Working-Day Permit Deadline", desc: isEU ? "Stays beyond 90 days require municipal registration; EHIC covers necessary care but not full resident GP assignment." : "Non-EU students and visiting faculty must submit the Permesso di Soggiorno postal kit within 8 working days of arrival." },
        { tag: "HOUSING", title: "Florence Rental Scams & Registered Leases", desc: "Never wire deposits before verifying ownership; only a formally registered lease unlocks municipal residency." }
      ];
    }
  }

  function getPicks(p, o) {
    var bivio = LANG === "en" ? "crossroads-2027.html" : "bivio-2027.html";
    var fam = LANG === "en" ? "family-journey.html" : "percorso-famiglia.html";
    var az = LANG === "en" ? "companies.html" : "aziende.html";
    var cal = LANG === "en" ? G + "calendar.html" : G + "calendario.html";

    if (LANG === "it") {
      if (p === "pensionato") {
        return [
          { kind: "Borghi pilota · Lucca", title: "Bagni di Lucca e Barga", desc: "Due comuni storici con una comunità internazionale radicata (quasi un quarto dei residenti britannici della provincia di Lucca) e schede verificate su sanità, TARI e uffici.", links: [{ href: G + "comuni.html#bagni-di-lucca", label: "Scheda Bagni di Lucca →" }, { href: G + "comuni.html#barga", label: "Scheda Barga →" }] },
          { kind: "Strumenti utili", title: o === "ue" ? "Modulo S1 e Budget primo anno" : "Budget primo anno e Le Ricordanze", desc: o === "ue" ? "Verifica passo dopo passo il trasferimento sanitario UE e stima i costi reali dei primi 12 mesi." : "Calcola le spese ufficiali del primo anno e consulta lo scadenzario annuale delle pratiche.", links: [{ href: o === "ue" ? S + "pensionati-s1.html" : S + "budget-primo-anno.html", label: o === "ue" ? "Guida Pensionati S1 →" : "Budget primo anno →" }, { href: cal, label: "Le Ricordanze →" }] }
        ];
      }
      if (p === "imprenditore") {
        return [
          { kind: "Analisi fiscale 2027", title: "Bivio 2027: Flat Tax, Impatriati, Exit Tax", desc: "Confronto chiaro tra i regimi vigenti e le novità 2027 con fonti normative ufficiali cliccabili.", links: [{ href: bivio, label: "Apri Bivio 2027 →" }, { href: az, label: "Aziende e Family Office →" }] },
          { kind: "Territori & Comuni", title: "Lucca e Greve in Chianti", desc: "Schede comunali verificate su ZTL, fiscalità locale, servizi e connessioni per chi cerca qualità della vita e presidio operativo.", links: [{ href: G + "comuni.html#lucca", label: "Scheda Lucca →" }, { href: G + "comuni.html#greve-in-chianti", label: "Scheda Greve in Chianti →" }] }
        ];
      }
      if (p === "famiglia") {
        return [
          { kind: "Borghi & Percorso", title: "Bagni di Lucca, Barga e Lucca", desc: "Scuole bilingui in provincia di Lucca, fibra verificabile per civico e il racconto passo passo di un trasferimento in famiglia.", links: [{ href: G + "comuni.html#bagni-di-lucca", label: "Bagni di Lucca →" }, { href: fam, label: "Percorso Famiglia →" }] },
          { kind: "Strumenti operativi", title: "Kit Lavoro da Remoto & Iscrizioni Scuole", desc: "Checklist connettività in campagna, calendario scolastico toscano e comparatore tra comuni.", links: [{ href: S + "kit-lavoro-remoto.html", label: "Kit lavoro remoto →" }, { href: S + "calendario-scolastico-iscrizioni.html", label: "Scuole e iscrizioni →" }] }
        ];
      }
      return [
        { kind: "Città universitaria", title: "Firenze: scheda comunale completa", desc: "ZTL, TARI, trasporti, anagrafe studenti e uffici pubblici verificati per studenti internazionali e visiting faculty.", links: [{ href: G + "comuni.html#firenze", label: "Scheda Firenze →" }, { href: cal, label: "Calendario scadenze →" }] },
        { kind: "Strumenti anti-errore", title: "Anti-truffa affitti e corsi di italiano", desc: "Controlla gli annunci casa prima di versare caparre e scopri i corsi pubblici gratuiti CPIA a Firenze.", links: [{ href: S + "annuncio-casa-anti-truffa.html", label: "Anti-truffa casa →" }, { href: S + "corsi-italiano-gratuiti.html", label: "Corsi italiano gratuiti →" }] }
      ];
    } else {
      if (p === "pensionato") {
        return [
          { kind: "Pilot Towns · Lucca", title: "Bagni di Lucca & Barga", desc: "Two historic towns with a well-established international community (nearly a quarter of Lucca province's UK residents) and verified local guides.", links: [{ href: G + "comuni.html#bagni-di-lucca", label: "Bagni di Lucca Guide →" }, { href: G + "comuni.html#barga", label: "Barga Guide →" }] },
          { kind: "Practical Tools", title: o === "ue" ? "S1 Healthcare & First-Year Budget" : "First-Year Budget & Annual Calendar", desc: o === "ue" ? "Step-by-step EU S1 healthcare transfer plus an official-fee first-year budget calculator." : "Estimate official first-year relocation fees and browse key Italian deadlines.", links: [{ href: o === "ue" ? S + "pensionati-s1.html" : S + "budget-primo-anno.html", label: o === "ue" ? "S1 Guide (IT) →" : "First-Year Budget (IT) →" }, { href: cal, label: "Le Ricordanze Calendar →" }] }
        ];
      }
      if (p === "imprenditore") {
        return [
          { kind: "2027 Tax Analysis", title: "Crossroads 2027: Flat Tax, Impatriati, Exit Tax", desc: "Clear side-by-side breakdown of current regimes and 2027 legislative updates with official sources.", links: [{ href: bivio, label: "Open Crossroads 2027 →" }, { href: az, label: "Companies & Family Offices →" }] },
          { kind: "Towns & Local Guides", title: "Lucca & Greve in Chianti", desc: "Verified municipal sheets covering ZTL permits, local taxes, utilities, and offices.", links: [{ href: G + "comuni.html#lucca", label: "Lucca Guide →" }, { href: G + "comuni.html#greve-in-chianti", label: "Greve in Chianti Guide →" }] }
        ];
      }
      if (p === "famiglia") {
        return [
          { kind: "Towns & Journey", title: "Bagni di Lucca, Barga & Lucca", desc: "Bilingual schooling options near Lucca, street-level fiber checks, and a real family relocation timeline.", links: [{ href: G + "comuni.html#bagni-di-lucca", label: "Bagni di Lucca →" }, { href: fam, label: "Family Journey →" }] },
          { kind: "Operational Tools", title: "Remote-Work Kit & School Enrollment", desc: "Countryside connectivity checklist, Tuscany school calendar, and town-by-town comparison.", links: [{ href: S + "kit-lavoro-remoto.html", label: "Remote-Work Kit (IT) →" }, { href: S + "calendario-scolastico-iscrizioni.html", label: "School Calendar (IT) →" }] }
        ];
      }
      return [
        { kind: "University Hub", title: "Florence Municipal Guide", desc: "Verified local rules on ZTL, waste tax (TARI), transit, and municipal registration for students and visiting faculty.", links: [{ href: G + "comuni.html#firenze", label: "Florence Guide →" }, { href: cal, label: "Annual Calendar →" }] },
        { kind: "Essential Safeguards", title: "Rental Anti-Scam Check & Free Italian Courses", desc: "Verify Florence listings before wiring deposits and locate free public CPIA Italian courses.", links: [{ href: S + "annuncio-casa-anti-truffa.html", label: "Anti-Scam Check (IT) →" }, { href: S + "corsi-italiano-gratuiti.html", label: "Free Italian Courses (IT) →" }] }
      ];
    }
  }

  var outEl = D.getElementById("gps-out");
  if (!outEl) return;

  function render() {
    var L = LABELS[LANG];
    var dls = getDeadlines(state.profile, state.origin, state.when);
    var rks = getRisks(state.profile, state.origin);
    var pks = getPicks(state.profile, state.origin);

    var summaryTag =
      L.profileNames[state.profile] +
      " · " +
      L.originNames[state.origin] +
      " · " +
      L.whenNames[state.when];

    var html =
      '<div class="gps-head-out">' +
      '<div><p class="eyebrow" style="margin:0 0 4px">' + esc(summaryTag) + '</p>' +
      '<h3>' + esc(L.planciaTitle) + '</h3></div>' +
      '</div>' +
      '<div class="gps-grid-out">' +
      '<div class="gps-col">' +
      '<h4>' + esc(L.deadlines) + '</h4>' +
      '<ol class="gps-list">' +
      dls.map(function (d, i) {
        return '<li><span class="gps-badge">' + esc(d.when) + '</span><strong>' + (i + 1) + '. ' + esc(d.title) + '</strong><p>' + esc(d.desc) + '</p></li>';
      }).join("") +
      '</ol></div>' +
      '<div class="gps-col">' +
      '<h4>' + esc(L.risks) + '</h4>' +
      '<div class="gps-risks">' +
      rks.map(function (r) {
        return '<div class="gps-risk"><span class="gps-rtag">' + esc(r.tag) + '</span><strong>' + esc(r.title) + '</strong><p>' + esc(r.desc) + '</p></div>';
      }).join("") +
      '</div>' +
      '<h4 style="margin-top:20px">' + esc(L.picks) + '</h4>' +
      '<div class="gps-picks">' +
      pks.map(function (pk) {
        return '<div class="gps-pick"><span class="gps-pkind">' + esc(pk.kind) + '</span><strong>' + esc(pk.title) + '</strong><p>' + esc(pk.desc) + '</p><div class="gps-links">' +
          pk.links.map(function (lk) {
            return '<a href="' + esc(lk.href) + '">' + esc(lk.label) + '</a>';
          }).join("") +
          '</div></div>';
      }).join("") +
      '</div>' + journalPicks(state.profile, state.origin) + '</div></div>' +
      '<p class="gps-disc" role="note">' + esc(L.disc) + '</p>';

    outEl.innerHTML = html;
  }

  var groups = [].slice.call(rootEl.querySelectorAll(".gps-pills[data-key]"));
  groups.forEach(function (grp) {
    var key = grp.getAttribute("data-key");
    var btns = [].slice.call(grp.querySelectorAll('button[role="radio"]'));
    function selectBtn(btn, focus) {
      var val = btn.getAttribute("data-val");
      state[key] = val;
      btns.forEach(function (b) {
        var on = b === btn;
        b.setAttribute("aria-checked", on ? "true" : "false");
        b.tabIndex = on ? 0 : -1;
      });
      if (focus) btn.focus();
      render();
    }
    btns.forEach(function (btn, idx) {
      btn.addEventListener("click", function () { selectBtn(btn, false); });
      btn.addEventListener("keydown", function (e) {
        var dir = (e.key === "ArrowRight" || e.key === "ArrowDown") ? 1 : (e.key === "ArrowLeft" || e.key === "ArrowUp") ? -1 : 0;
        if (dir) {
          e.preventDefault();
          selectBtn(btns[(idx + dir + btns.length) % btns.length], true);
        }
      });
    });
  });

  render();
})();
