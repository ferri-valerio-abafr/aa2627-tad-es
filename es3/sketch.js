// Testo: testo proprio
// "Preghiamo perché questa sofferenza abbia fine,
// nella speranza che i nostri cuori si riuniscano.
// Ora, io realizzerò questo desiderio.
// E chissà: ricominciare a viaggiare non è poi così difficile…
// o forse il mio viaggio è già iniziato.
// Ci sono tanti mondi, ma tutti condividono lo stesso cielo:
// un solo cielo, un solo destino."
// Font: ModernDOS8x14.ttf, https://www.dafont.com/modern-dos.font (CC0 1.0)
// Composizione: la poesia parte ordinata. Invio lancia lune bianche
// con scia viola: le lettere che incontrano crollano per gravità
// sul pavimento. Ogni pressione della barra spaziatrice lancia una
// stella colorata. Le stelle nascono lungo tutto il margine, senza
// buchi fra quelle alte e quelle basse: più in basso nascono, più
// restano vicine al bordo, così coprono il centro e gli angoli.

const testoDiPartenza = [
  "Preghiamo perché questa sofferenza abbia fine",
  "nella speranza che i nostri cuori si riuniscano",
  "Ora, io realizzerò questo desiderio",
  "E chissà: ricominciare a viaggiare non è poi così difficile",
  "o forse il mio viaggio è già iniziato",
  "Ci sono tanti mondi, ma tutti condividono lo stesso cielo",
  "un solo cielo, un solo destino"
];
const nomeFont = "ModernDOS8x14.ttf";
const dimensioneCarattere = 18;
const interlinea = 46;
const coloreTesto = 220;
const simboloLuna = "(";
const velocitaLuna = 7;
const margineLuna = 40;
const dimensioneLuna = 40;
const dimensioneScia = 28;
const lunghezzaScia = 12;
const coloreScia = [150, 70, 255];
const raggioCaduta = 25;
const simboloStella = "*";
const velocitaStella = 7;
const velocitaOrizzontaleStella = 4;
const velocitaOrizzontaleLaterale = 1.5;
const margineStella = 40;
const ampiezzaMargineStella = 180;
const ampiezzaLatoStella = 30;
const quotaMassimaPartenzaStella = 500;
const dimensioneStella = 40;
const dimensioneSciaStella = 28;
const lunghezzaSciaStella = 12;
const raggioRicostruzione = 50;
const durataRicostruzione = 45;
const gravitaLettere = 1.2;
const marginePavimento = 30;
const passoColonna = 18;
const passoVerticale = 12;
const scartoCasuale = 6;
const velocitaInizialeMassima = 4;
const velocitaRotazioneMassima = 4;
const quotaMinimaPile = 100;

let fontComposizione;
let tintaTesto;
let caratteri = [];
let lune = [];
let stelle = [];
let spazioPremuto = false;
let altezzeColonne = [];

async function setup() {
  fontComposizione = await loadFont(nomeFont);
  createCanvas(800, 600);
  angleMode(DEGREES);
  textFont(fontComposizione);
  textAlign(CENTER, CENTER);
  tintaTesto = color(coloreTesto);
  costruisciPoesia();
}

function draw() {
  background(20);
  aggiornaAnimazione();

  for (const carattere of caratteri) {
    push();
    translate(carattere.x, carattere.y);
    rotate(carattere.angolo);
    textSize(dimensioneCarattere);
    fill(tintaTesto);
    text(carattere.simbolo, 0, 0);
    pop();
  }

  for (const luna of lune) {
    for (let i = 0; i < luna.scia.length; i++) {
      const punto = luna.scia[i];
      const t = (i + 1) / luna.scia.length;
      textSize(dimensioneScia * t);
      fill(coloreScia[0], coloreScia[1], coloreScia[2], 180 * t);
      text(simboloLuna, punto.x, punto.y);
    }

    textSize(dimensioneLuna);
    fill(255);
    text(simboloLuna, luna.x, luna.y);
  }

  for (const stella of stelle) {
    for (let i = 0; i < stella.scia.length; i++) {
      const punto = stella.scia[i];
      const t = (i + 1) / stella.scia.length;
      textSize(dimensioneSciaStella * t);
      fill(red(stella.tinta), green(stella.tinta), blue(stella.tinta), 180 * t);
      text(simboloStella, punto.x, punto.y);
    }

    textSize(dimensioneStella);
    fill(stella.tinta);
    text(simboloStella, stella.x, stella.y);
  }
}

// Invio lancia una luna, la barra spaziatrice una stella.
// In p5.js 2 ENTER è la stringa "Enter", per questo si confronta il codice 13.
function keyPressed() {
  if (keyCode === 13) {
    lune.push({
      x: random(margineLuna, width - margineLuna),
      y: -dimensioneLuna,
      scia: [],
      colpite: new Set()
    });
    return false;
  }

  if (keyCode === 32) {
    // Il tasto tenuto premuto genera ripetizioni automatiche: ne serve una sola.
    if (spazioPremuto) {
      return false;
    }
    spazioPremuto = true;
    const partenza = partenzaStella();
    stelle.push({
      x: partenza.x,
      y: partenza.y,
      velocitaX: partenza.velocitaX,
      scia: [],
      tinta: nuovaTintaStella(),
      colpite: new Set()
    });
    return false;
  }
}

function keyReleased() {
  if (keyCode === 32) {
    spazioPremuto = false;
  }
}

// Un canale sempre al massimo: il colore resta casuale ma acceso.
function nuovaTintaStella() {
  const canali = [random(90, 255), random(90, 255), random(90, 255)];
  canali[floor(random(3))] = 255;
  return color(canali[0], canali[1], canali[2]);
}

// La nascita è continua lungo il margine: dall'alto la stella è
// più larga e diagonale, più in basso è stretta e quasi verticale.
// Non restano fasce vuote.
function partenzaStella() {
  const dalSinistra = random() < 0.5;
  const versoCentro = dalSinistra ? 1 : -1;
  const y = random(-dimensioneStella, quotaMassimaPartenzaStella);
  const t = constrain(
    (y + dimensioneStella) / (quotaMassimaPartenzaStella + dimensioneStella),
    0,
    1
  );
  const ampiezza = lerp(ampiezzaMargineStella, ampiezzaLatoStella, t);
  const velocitaX = versoCentro * lerp(
    velocitaOrizzontaleStella,
    velocitaOrizzontaleLaterale,
    t
  );

  return {
    x: dalSinistra
      ? random(margineStella, margineStella + ampiezza)
      : random(width - margineStella - ampiezza, width - margineStella),
    y,
    velocitaX
  };
}

function aggiornaAnimazione() {
  aggiornaCaduta();
  aggiornaRicostruzioni();

  for (let i = lune.length - 1; i >= 0; i--) {
    const luna = lune[i];
    luna.scia.push({ x: luna.x, y: luna.y });
    if (luna.scia.length > lunghezzaScia) {
      luna.scia.shift();
    }
    luna.y += velocitaLuna;
    applicaCaduta(luna);

    if (luna.y >= height - 20) {
      lune.splice(i, 1);
    }
  }

  for (let i = stelle.length - 1; i >= 0; i--) {
    const stella = stelle[i];
    stella.scia.push({ x: stella.x, y: stella.y });
    if (stella.scia.length > lunghezzaSciaStella) {
      stella.scia.shift();
    }
    stella.x += stella.velocitaX;
    stella.y += velocitaStella;
    applicaRicostruzione(stella);

    if (stella.y >= height - 20) {
      stelle.splice(i, 1);
    }
  }
}

// Le lettere colpite cadono solo per gravità: scendono verticalmente
// e si fermano sopra il cumulo già presente nella colonna in cui arrivano.
function aggiornaCaduta() {
  const numeroColonne = numeroColonnePavimento();

  for (const carattere of caratteri) {
    if (!carattere.cadente || carattere.atterrato) {
      continue;
    }

    carattere.velocitaCaduta += gravitaLettere;
    carattere.y += carattere.velocitaCaduta;
    carattere.angolo += carattere.velocitaRotazione;

    const colonna = constrain(
      floor((carattere.x - marginePavimento) / passoColonna),
      0,
      numeroColonne - 1
    );
    const quotaCumulo = max(
      quotaMinimaPile,
      height - marginePavimento - altezzeColonne[colonna] * passoVerticale
    );

    if (carattere.y >= quotaCumulo) {
      // Se il cumulo fosse più alto della lettera, non risale: si ferma dove è.
      carattere.y = max(carattere.y, quotaCumulo);
      carattere.x += random(-scartoCasuale, scartoCasuale);
      carattere.colonnaArrivo = colonna;
      altezzeColonne[colonna]++;
      carattere.velocitaCaduta = 0;
      carattere.velocitaRotazione = 0;
      carattere.atterrato = true;
    }
  }
}

// La luna distrugge le lettere che incontra: dà solo la spinta iniziale,
// poi la gravità le porta fino al cumulo della colonna in cui si trovano.
function applicaCaduta(luna) {
  for (const carattere of caratteri) {
    if (carattere.cadente || luna.colpite.has(carattere)) {
      continue;
    }

    const dx = carattere.x - luna.x;
    const dy = carattere.y - luna.y;
    if (sqrt(dx * dx + dy * dy) < raggioCaduta) {
      avviaCaduta(carattere);
      luna.colpite.add(carattere);
    }
  }
}

// La stella ricostruisce le lettere cadute che incontra: ognuna
// torna alla sua posizione esatta, interrompendo anche una caduta
// in corso.
function applicaRicostruzione(stella) {
  for (const carattere of caratteri) {
    if ((!carattere.cadente && !carattere.atterrato) ||
        carattere.ricostruzione ||
        stella.colpite.has(carattere)) {
      continue;
    }

    const dx = carattere.x - stella.x;
    const dy = carattere.y - stella.y;
    if (sqrt(dx * dx + dy * dy) < raggioRicostruzione) {
      if (carattere.atterrato && carattere.colonnaArrivo >= 0) {
        // La lettera lascia il cumulo: il suo posto si libera.
        altezzeColonne[carattere.colonnaArrivo] =
          max(0, altezzeColonne[carattere.colonnaArrivo] - 1);
        carattere.colonnaArrivo = -1;
      }
      carattere.cadente = false;
      carattere.atterrato = false;
      carattere.ricostruzione = true;
      carattere.rientro = 0;
      carattere.xPartenza = carattere.x;
      carattere.yPartenza = carattere.y;
      carattere.angoloPartenza = carattere.angolo;
      stella.colpite.add(carattere);
    }
  }
}

// Il rientro è interpolato frame per frame: la lettera scivola
// al suo posto invece di saltarci, poi resta ferma.
function aggiornaRicostruzioni() {
  for (const carattere of caratteri) {
    if (!carattere.ricostruzione || carattere.rientro >= 1) {
      continue;
    }

    carattere.rientro = min(1, carattere.rientro + 1 / durataRicostruzione);
    const p = carattere.rientro * carattere.rientro * (3 - 2 * carattere.rientro);
    carattere.x = lerp(carattere.xPartenza, carattere.xBase, p);
    carattere.y = lerp(carattere.yPartenza, carattere.yBase, p);
    carattere.angolo = lerp(carattere.angoloPartenza, 0, p);

    if (carattere.rientro >= 1) {
      carattere.ricostruzione = false;
    }
  }
}

// Ogni riga è centrata: si sommano le larghezze dei caratteri con fontWidth()
// e si riparte dal centro meno metà della larghezza totale della riga.
function costruisciPoesia() {
  caratteri = [];
  lune = [];
  stelle = [];
  altezzeColonne = nuoveAltezzeColonne();
  textSize(dimensioneCarattere);

  for (let indiceRiga = 0; indiceRiga < testoDiPartenza.length; indiceRiga++) {
    const riga = testoDiPartenza[indiceRiga];
    let larghezzaRiga = 0;

    for (const simbolo of riga) {
      larghezzaRiga += fontWidth(simbolo);
    }

    let x = width / 2 - larghezzaRiga / 2;
    const y = height / 2 +
      (indiceRiga - (testoDiPartenza.length - 1) / 2) * interlinea;

    for (const simbolo of riga) {
      const larghezzaSimbolo = fontWidth(simbolo);
      const xCarattere = x + larghezzaSimbolo / 2;
      caratteri.push({
        simbolo,
        xBase: xCarattere,
        yBase: y,
        x: xCarattere,
        y,
        angolo: 0,
        cadente: false,
        atterrato: false,
        ricostruzione: false,
        rientro: 1,
        xPartenza: 0,
        yPartenza: 0,
        angoloPartenza: 0,
        colonnaArrivo: -1,
        velocitaCaduta: 0,
        velocitaRotazione: 0
      });
      x += larghezzaSimbolo;
    }
  }
}

function numeroColonnePavimento() {
  return max(1, floor((width - 2 * marginePavimento) / passoColonna));
}

function nuoveAltezzeColonne() {
  const altezze = [];
  for (let colonna = 0; colonna < numeroColonnePavimento(); colonna++) {
    altezze.push(0);
  }
  return altezze;
}

// La luna dà solo la spinta iniziale: da qui in poi comanda la gravità.
function avviaCaduta(carattere) {
  carattere.velocitaCaduta = random(0, velocitaInizialeMassima);
  carattere.velocitaRotazione = random(-velocitaRotazioneMassima, velocitaRotazioneMassima);
  carattere.cadente = true;
  carattere.atterrato = false;
  carattere.ricostruzione = false;
}
