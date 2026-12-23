# Nostos v2.0.1 · Correzioni strumenti Life-OS · 23 dicembre 2026

Base: v2.0 (gh-pages 70d6f865). Correzioni mirate ai tre strumenti interattivi (IT + EN) dopo controllo interno di rischio e verifica diretta sulle fonti ufficiali.

## Modifiche
1. **Privacy e frammento URL (#...)**: rimossa la scrittura automatica nell'indirizzo su tutti e tre gli strumenti (`assets/tools-v2.js`, `tool-visti.js`, `tool-casa.js`, `tool-comuni.js`). Introdotto il pulsante esplicito «Copia link con queste scelte» / «Copy link with these choices» con breve avviso; l'apertura di un link condiviso continua a ripristinare lo stato. Aggiornata la frase su `visti-fisco.html` / `en/tools/visas-tax.html` perché sia letteralmente vera in entrambi i casi.
2. **Avvertenze sopra i risultati**: aggiunta una breve avvertenza di orientamento generale sopra i risultati su tutte e 6 le pagine; in `acquisto-casa` / `property-calculator` il risultato è chiamato esplicitamente stima orientativa delle imposte all'acquisto; in `confronta-comuni` / `compare-towns` è aggiunto l'invito a verificare presso il Comune e con un tecnico abilitato.
3. **Forfettario (`tool-visti.js`)**: rimossi il link a `centrofiscale.com` e il riferimento ai 100.000 € in discussione; indicato il limite vigente di 85.000 € da Agenzia delle Entrate e il rinvio alla Gazzetta Ufficiale per eventuali modifiche.
4. **Precisazioni normative (`tool-visti.js`)**:
   - Soglia redditi da lavoro dipendente/pensione: 35.000 € per il 2025–2026, soglia ordinaria 30.000 € salvo proroga (fonte: Agenzia delle Entrate, agg. 21/07/2026).
   - Impatriati 40%: formulazione condizionale («può applicarsi») con trasferimento con figlio minore o nascita/adozione nel periodo e requisito di residenza del minore in Italia (fonte: Normattiva, D.Lgs. 209/2023 art. 5 cc. 4–5; dal 2027 D.Lgs. 117/2026 art. 225).
   - Soglie consolari (nomadi digitali e residenza elettiva): presentate come esempi, con richiamo a D.M. 29/02/2024 art. 3 (Gazzetta Ufficiale) e link al portale ufficiale `vistoperitalia.esteri.it`.
5. **IMU immobili storici (`acquisto-casa.html`, `en/tools/property-calculator.html`)**: sostituita la pagina 2013 del Comune di Reggio Emilia con la norma primaria su Normattiva (`L. 160/2019, art. 1, c. 747`). Segnalata la scheda condivisa `imu-immobile-storico-riduzione-50` in `guida/data/micro-bisogni.json` (non modificata).
6. **Date di verifica e stampa**: aggiunte le date effettive di verifica (23 dicembre 2026; indicatori ISPRA letti il 15 dicembre 2026) e stile `@media print` in `assets/tools-v2.css` che mantiene visibili avvertenze e data di verifica.

## Invariati
`privacy.html`, `en/privacy.html`, `abbonamenti.html`, `en/membership.html`, i 22 file dell'area privata (`aea92dccc082374f6a665/`), `robots.txt`, `noindex` su tutte le pagine, esclusione articolo #04.
