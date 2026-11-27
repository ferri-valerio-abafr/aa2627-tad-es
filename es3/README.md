# Promemoria per es3 — leggere all'inizio di una nuova sessione

In una nuova chat chiedi: «leggi `es3/README.md` e continua da lì».

## Stato attuale

- `index.html`: p5.js 2.3.3 dal CDN, `sketch.js`, `style.css`.
- `sketch.js`: composizione tipografica con `ModernDOS8x14.ttf`.
- `preview.png`: fotogramma con la poesia parzialmente distrutta, lune e stelle in caduta.

## Regole decise in questa chat

1. Il testo parte ordinato, riga per riga, con i caratteri spaziati da `fontWidth()` e centrati.
2. Solo il tasto **Invio** lancia una luna bianca (`(`) con scia viola; tenendolo premuto ne cadono molte. Gli altri tasti non fanno nulla. Il vincolo vieta le figure geometriche e il font non ha `☾`, quindi si usa il carattere `(` come mezza luna.
3. Ogni luna che passa vicino a una lettera (`raggioCaduta`) le dà solo la spinta iniziale: da lì la lettera **crolla verticalmente per gravità** (`gravitaLettere`) e si ferma sopra il cumulo già presente nella colonna in cui arriva.
4. L'accumulo è casuale perché casuali sono il punto colpito dalla luna, la rotazione e un piccolo scarto all'impatto; nessuna lettera esce dal canvas e nessuna risale di colpo. Quando una stella riporta via una lettera, il posto occupato nel cumulo si libera.
5. Ogni **singola pressione** della barra spaziatrice lancia una stella colorata (`*`) grande come la luna, con colori casuali accesi. Le stelle nascono lungo tutto il margine, senza buchi fra quelle alte e quelle basse (`quotaMassimaPartenzaStella`): quelle dall'alto sono più diagonali (`ampiezzaMargineStella`, `velocitaOrizzontaleStella`), quelle più in basso restano vicine al bordo (`ampiezzaLatoStella`, `velocitaOrizzontaleLaterale`), così coprono il centro e gli angoli. Tenere premuto il tasto non genera altre stelle (`spazioPremuto` blocca le ripetizioni automatiche del browser). Le lettere cadute che incontrano (`raggioRicostruzione`) tornano alla posizione esatta con interpolazione (`durataRicostruzione`). Una luna può interrompere una ricostruzione in corso e far ricadere la lettera.
6. Non c'è ritorno automatico all'ordine: per ricominciare si ricarica la pagina.
7. In p5.js 2 la costante `ENTER` è la stringa `"Enter"`, per questo il controllo usa `keyCode === 13`.

## Parametri da regolare

Stanno all'inizio di `sketch.js`: `simboloLuna`, `velocitaLuna`, `margineLuna`, `dimensioneLuna`, `dimensioneScia`, `lunghezzaScia`, `coloreScia`, `raggioCaduta`, `gravitaLettere`, `marginePavimento`, `passoColonna`, `passoVerticale`, `scartoCasuale`, `velocitaInizialeMassima`, `velocitaRotazioneMassima`, `quotaMinimaPile`, `simboloStella`, `velocitaStella`, `velocitaOrizzontaleStella`, `velocitaOrizzontaleLaterale`, `margineStella`, `ampiezzaMargineStella`, `ampiezzaLatoStella`, `quotaMassimaPartenzaStella`, `dimensioneStella`, `dimensioneSciaStella`, `lunghezzaSciaStella`, `raggioRicostruzione`, `durataRicostruzione`, `dimensioneCarattere`, `interlinea`, `coloreTesto`.

## Controlli fatti

- Commento iniziale di `sketch.js` nello schema richiesto: `// Testo: ...`, `// Font: nome e URL`, `// Composizione: ...`.
- Font Modern DOS 8x14: URL e licenza CC0 1.0 indicati nel commento.

## Come provarlo

Aprire `es3/index.html` con Live Server (serve per caricare il font), oppure avviare `python -m http.server` dalla radice del repository e aprire `http://127.0.0.1:8000/es3/`. Premere Invio più volte; se i tasti non arrivano, cliccare una volta sulla pagina per dare il focus.
