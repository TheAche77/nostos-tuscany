# Nostos v2.0.2 · Rifondazione 4 schede bus/tram + fonte IMU · 23 dicembre 2026

Base: v2.0.1 (gh-pages 6fead368). Aggiornamento mirato di sole 5 schede esistenti in `guida/data/micro-bisogni.json` (esclusa la bozza `imposte-acquisto-terreni-agricoli` e ogni altra differenza del master locale).

## 5 schede aggiornate (IT + EN; DE/FR/NL usano il testo EN di riserva)
1. **`bus-extraurbani-tariffe-agevolazioni`** → ora **`verificato: false`** (`stato: in_verifica`): rimossi gli importi non confermati (`2,00–11,90 €`) e il limite non confermato ai soli residenti; mantenute le agevolazioni confermate da Regione Toscana (ISEE < 36.151,98 € con tagliando digitale ISEE-TPL; annullamento aumento abbonamenti extraurbani agosto 2026 per studenti fino a 26 anni).
2. **`convalida-biglietto-sanzioni`** (`verificato: true`, manuale): rimosso il «+ 3,00 €» non confermato; rifondata su **L.R. Toscana 42/1998 art. 25** (40–240 €, minimo 40 € al verificatore o entro 15 giorni + tariffa del servizio usufruito) e **GEST Condizioni di trasporto agosto 2026** (Cap. 3 e Cap. 9: convalida immediata a bordo tramvia; 5 giorni per il minimo + 5,00 € spese amministrative).
3. **`bambini-biglietto-bus-tram`** (`verificato: true`, manuale): rifondata su **Toscana Notizie (16/06/2026)** e **GEST CdT agosto 2026 (Cap. 5)**: gratuità dal 1° agosto 2026 fino al compimento degli 11 anni (superando il criterio di 1 metro); accompagnamento tramvia (adulto; sotto i 10 anni genitore/tutore/affidatario), per i bus verificare con il gestore.
4. **`biglietto-bus-tram-firenze`** (`verificato: true`, manuale): rifondata su **GEST `/biglietti/`**, **Toscana Notizie (16/06/2026)** e **Trenitalia Tariffa 39/17 Toscana (dal 01/08/2026)**: 2,00 € dal 1° agosto 2026, 90 minuti, valido su bus urbani, tramvia e treni regionali Trenitalia tra le stazioni del nodo di Firenze.
5. **`imu-immobile-storico-riduzione-50`** (`verificato: true`, manuale): sostituita la pagina 2013 del Comune di Reggio Emilia con **Normattiva L. 160/2019 art. 1 c. 747 lett. a)** e **D.Lgs. 42/2004 art. 10** (più Comune di Firenze dichiarazione IMU).

## Conteggi ricalcolati (guida/data/micro-bisogni.json)
- Totale schede: **371** (invariato)
- Verificate: **359** (erano 360) — di cui **97** verificate a mano (`verifica_tipo: manuale`) e **262** in automatico
- Non verificate: **12** (erano 11)
- Fonti ufficiali uniche collegate: **442** (invariato; aggiornata la striscia domini principali nelle 5 pagine `guida/*/index.html`, rimosso `at-bus.it` e inserito `raccoltanormativa.consiglio.regione.toscana.it`).

## Invariati
`abbonamenti.html`, `en/membership.html`, 22 file area privata (`aea92dccc082374f6a665/`), `privacy.html`, `en/privacy.html`, `robots.txt`, `noindex` (599/599), articolo #04 escluso.
