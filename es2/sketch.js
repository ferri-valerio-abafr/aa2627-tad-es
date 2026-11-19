// Autore: Max Bill
// Titolo: Geometrische Komposition (Composizione geometrica)
// Anno: 1990
// Fonte: https://www.plazzart.com/de_CH/kauf/zeitgenoessische-kunst/max-bill-geometrische-komposition-1990-signierter-siebdruck-529427
// La digitazione accartoccia le forme; la palette cambia gradualmente.

const larghezzaTela = 800;
const altezzaTela = 600;
const larghezzaDisegno = 461;
const altezzaDisegno = 600;
const larghezzaImmagineRiferimento = 520;
const altezzaImmagineRiferimento = 677;
const frequenzaOrizzontale = 0.011;
const frequenzaVerticale = 0.009;
const caratteriPerAmpiezzaDiRiferimento = 40;
const ampiezzaMassimaDeformazione = 22;
const frequenzaPiegaLarga = 0.018;
const frequenzaPiegaStretta = 0.042;
const pesoPiegaStretta = 0.3;
const velocitaVariazione = 0.012;
const velocitaVariazioneTono = 0.5;
const ampiezzaLuminanza = 3.5;
const variazioneSaturazione = 4;
const saturazioneMinima = 20;
const saturazioneMassima = 96;
const luminanzaMinima = 18;
const luminanzaMassima = 82;
const suddivisioniTriangoli = 6;

const palette = [
  [137, 69, 170],
  [237, 59, 145],
  [72, 127, 104],
  [255, 108, 65]
];

const triangoliEsterni = [
  { vertici: [[263, 68], [140, 191], [300, 108]], colore: 0 },
  { vertici: [[140, 191], [300, 108], [350, 157]], colore: 1 },
  { vertici: [[140, 191], [350, 157], [388, 191]], colore: 3 },

  { vertici: [[140, 439], [16, 315], [56, 275]], colore: 2 },
  { vertici: [[140, 439], [56, 275], [100, 231]], colore: 0 },
  { vertici: [[140, 439], [100, 231], [140, 191]], colore: 1 },

  { vertici: [[388, 191], [507, 315], [468, 354]], colore: 1 },
  { vertici: [[388, 191], [468, 354], [428, 394]], colore: 3 },
  { vertici: [[388, 191], [428, 394], [388, 439]], colore: 2 },

  { vertici: [[263, 562], [140, 439], [220, 439]], colore: 0 },
  { vertici: [[263, 562], [220, 439], [280, 439]], colore: 2 },
  { vertici: [[263, 562], [280, 439], [340, 439]], colore: 3 },
  { vertici: [[263, 562], [340, 439], [388, 439]], colore: 1 }
];

const centroComposizione = [264, 315];
const triangoliInterni = [
  { vertici: [[140, 191], [388, 191], [346, 233]], colore: 2 },
  { vertici: [[140, 191], [346, 233], [305, 274]], colore: 0 },
  { vertici: [[140, 191], [305, 275], centroComposizione], colore: 1 },
  { vertici: [[388, 191], [388, 439], [346, 397]], colore: 1 },
  { vertici: [[388, 191], [346, 397], [305, 356]], colore: 2 },
  { vertici: [[388, 191], [305, 355], centroComposizione], colore: 3 },
  { vertici: [[388, 439], [140, 439], [182, 397]], colore: 0 },
  { vertici: [[388, 439], [182, 397], [223, 356]], colore: 2 },
  { vertici: [[388, 439], [223, 355], centroComposizione], colore: 3 },
  { vertici: [[140, 439], [140, 191], [182, 233]], colore: 3 },
  { vertici: [[140, 439], [182, 233], [223, 274]], colore: 0 },
  { vertici: [[140, 439], [223, 275], centroComposizione], colore: 1 }
];

const triangoli = triangoliEsterni.concat(triangoliInterni);

let testoDigitato = "";
let frameAvvioColori = -1;
let variazioneCasualeTono;

function setup() {
  const tela = createCanvas(larghezzaTela, altezzaTela);
  tela.parent("canvas-container");
  pixelDensity(1);
  tela.elt.style.width = "85vh";
  tela.elt.style.maxWidth = "min(100vw, 800px)";
  tela.elt.style.height = "auto";
  colorMode(HSL, 360, 100, 100);
  variazioneCasualeTono = random(-4, 4);

  const campoTesto = document.getElementById("testo");
  if (!campoTesto) {
    throw new Error("Non è stato trovato il campo di testo.");
  }

  campoTesto.addEventListener("input", () => {
    const testoPrecedenteVuoto = testoDigitato.trim().length === 0;
    testoDigitato = campoTesto.value;

    if (testoPrecedenteVuoto && testoDigitato.trim().length > 0) {
      frameAvvioColori = frameCount;
    } else if (testoDigitato.trim().length === 0) {
      frameAvvioColori = -1;
    }
  });
}

function draw() {
  background(0, 0, 100);

  const coloriAttivi = testoDigitato.trim().length > 0;
  const tempoColori = coloriAttivi ? frameCount - frameAvvioColori : 0;
  const tempo = tempoColori * velocitaVariazione;
  const numeroCaratteri = Array.from(testoDigitato).length;
  const intensitaDeformazione =
    numeroCaratteri / caratteriPerAmpiezzaDiRiferimento;
  const ampiezzaDeformazione =
    intensitaDeformazione * ampiezzaMassimaDeformazione;

  for (const triangoloBase of triangoli) {
    disegnaTriangolo(
      triangoloBase,
      ampiezzaDeformazione,
      coloriAttivi,
      tempoColori,
      tempo
    );
  }
}

function disegnaTriangolo(
  triangoloBase,
  ampiezzaDeformazione,
  coloriAttivi,
  tempoColori,
  tempo
) {
  if (ampiezzaDeformazione === 0 && !coloriAttivi) {
    const verticiSchermo = triangoloBase.vertici.map((punto) =>
      trasformaPunto(punto[0], punto[1], 0)
    );
    const coloreBase = palette[triangoloBase.colore];
    const [tono, saturazione, luminanza] = rgbVersoHsl(
      coloreBase[0],
      coloreBase[1],
      coloreBase[2]
    );

    fill(tono, saturazione, luminanza);
    stroke(tono, saturazione, luminanza);
    strokeWeight(0.7);
    triangle(
      verticiSchermo[0].schermoX,
      verticiSchermo[0].schermoY,
      verticiSchermo[1].schermoX,
      verticiSchermo[1].schermoY,
      verticiSchermo[2].schermoX,
      verticiSchermo[2].schermoY
    );
    return;
  }

  const [verticeA, verticeB, verticeC] = triangoloBase.vertici;
  const griglia = [];

  for (let indiceA = 0; indiceA <= suddivisioniTriangoli; indiceA++) {
    griglia[indiceA] = [];

    for (
      let indiceB = 0;
      indiceB <= suddivisioniTriangoli - indiceA;
      indiceB++
    ) {
      const pesoB = indiceA / suddivisioniTriangoli;
      const pesoC = indiceB / suddivisioniTriangoli;
      const pesoA = 1 - pesoB - pesoC;
      const x =
        verticeA[0] * pesoA +
        verticeB[0] * pesoB +
        verticeC[0] * pesoC;
      const y =
        verticeA[1] * pesoA +
        verticeB[1] * pesoB +
        verticeC[1] * pesoC;

      griglia[indiceA][indiceB] = trasformaPunto(
        x,
        y,
        ampiezzaDeformazione
      );
    }
  }

  for (let indiceA = 0; indiceA < suddivisioniTriangoli; indiceA++) {
    for (
      let indiceB = 0;
      indiceB < suddivisioniTriangoli - indiceA;
      indiceB++
    ) {
      const primoPunto = griglia[indiceA][indiceB];
      const secondoPunto = griglia[indiceA + 1][indiceB];
      const terzoPunto = griglia[indiceA][indiceB + 1];

      disegnaCella(
        primoPunto,
        secondoPunto,
        terzoPunto,
        triangoloBase.colore,
        coloriAttivi,
        tempoColori,
        tempo
      );

      if (indiceA + indiceB < suddivisioniTriangoli - 1) {
        const quartoPunto = griglia[indiceA + 1][indiceB + 1];
        disegnaCella(
          secondoPunto,
          terzoPunto,
          quartoPunto,
          triangoloBase.colore,
          coloriAttivi,
          tempoColori,
          tempo
        );
      }
    }
  }
}

function disegnaCella(
  primoPunto,
  secondoPunto,
  terzoPunto,
  indiceColore,
  coloriAttivi,
  tempoColori,
  tempo
) {
  const xMedio = (primoPunto.x + secondoPunto.x + terzoPunto.x) / 3;
  const yMedio = (primoPunto.y + secondoPunto.y + terzoPunto.y) / 3;
  const colore = coloreDinamico(
    palette[indiceColore],
    xMedio,
    yMedio,
    coloriAttivi,
    tempoColori,
    tempo
  );

  fill(colore[0], colore[1], colore[2]);
  stroke(colore[0], colore[1], colore[2]);
  strokeWeight(0.7);
  triangle(
    primoPunto.schermoX,
    primoPunto.schermoY,
    secondoPunto.schermoX,
    secondoPunto.schermoY,
    terzoPunto.schermoX,
    terzoPunto.schermoY
  );
}

function coloreDinamico(
  coloreRgb,
  x,
  y,
  coloriAttivi,
  tempoColori,
  tempo
) {
  const [tonoBase, saturazioneBase, luminanzaBase] = rgbVersoHsl(
    coloreRgb[0],
    coloreRgb[1],
    coloreRgb[2]
  );

  if (!coloriAttivi) {
    return [tonoBase, saturazioneBase, luminanzaBase];
  }

  const faseSpaziale =
    x * frequenzaOrizzontale + y * frequenzaVerticale;
  const faseColore = sin(tempo + faseSpaziale) - sin(faseSpaziale);
  const tono = (
    tonoBase +
    variazioneCasualeTono +
    tempoColori * velocitaVariazioneTono +
    360
  ) % 360;
  const saturazione = constrain(
    saturazioneBase + variazioneSaturazione,
    saturazioneMinima,
    saturazioneMassima
  );
  const luminanza = constrain(
    luminanzaBase + faseColore * ampiezzaLuminanza,
    luminanzaMinima,
    luminanzaMassima
  );

  return [tono, saturazione, luminanza];
}

function trasformaPunto(x, y, ampiezzaDeformazione) {
  const indiceSomma = x + y;
  const indiceDifferenza = x - y;
  const sorgenteX = x + ampiezzaDeformazione * (
    sin(indiceSomma * frequenzaPiegaLarga) +
    pesoPiegaStretta * sin(indiceDifferenza * frequenzaPiegaStretta)
  );
  const sorgenteY = y + ampiezzaDeformazione * (
    sin(indiceDifferenza * frequenzaPiegaLarga) -
    pesoPiegaStretta * sin(indiceSomma * frequenzaPiegaStretta)
  );
  const scalaX = larghezzaDisegno / larghezzaImmagineRiferimento;
  const scalaY = altezzaDisegno / altezzaImmagineRiferimento;
  const origineX = (larghezzaTela - larghezzaDisegno) / 2;

  return {
    x: sorgenteX,
    y: sorgenteY,
    schermoX: origineX + sorgenteX * scalaX,
    schermoY: sorgenteY * scalaY
  };
}

function rgbVersoHsl(rosso, verde, blu) {
  const r = rosso / 255;
  const g = verde / 255;
  const b = blu / 255;
  const massimo = max(r, g, b);
  const minimo = min(r, g, b);
  const delta = massimo - minimo;
  let tono = 0;

  if (delta !== 0) {
    if (massimo === r) tono = 60 * (((g - b) / delta) % 6);
    else if (massimo === g) tono = 60 * ((b - r) / delta + 2);
    else tono = 60 * ((r - g) / delta + 4);
  }

  if (tono < 0) tono += 360;
  const luminanza = (massimo + minimo) / 2 * 100;
  const saturazione = delta === 0
    ? 0
    : delta / (1 - abs(massimo + minimo - 1)) * 100;

  return [tono, saturazione, luminanza];
}
