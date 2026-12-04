// =====================================================
//  Del 2 – Bollefabrikken (klikkerspill)
// =====================================================
//
//  Klikk på bollen for å bake, og kjøp bakere og ovner som baker for deg.
//


// ---------- Startkode (ikke endre) ----------

let boller = 0;
let bakere = 0;
let ovner = 0;

const bakerPris = 10;
const ovnPris = 50;

const bolleKnapp = document.getElementById("bolle");
const kjopBakerKnapp = document.getElementById("kjopBaker");
const kjopOvnKnapp = document.getElementById("kjopOvn");
const melding = document.getElementById("melding");

// Boller per sekund: en baker lager 1, en ovn lager 5.
function regnPerSekund() {
  return bakere * 1 + ovner * 5;
}

// Viser alle tallene på siden. Kall den hver gang et tall endrer seg.
function oppdaterSkjerm() {
  document.getElementById("antall").textContent = boller + " boller";
  document.getElementById("perSekund").textContent = regnPerSekund() + " boller per sekund";
  document.getElementById("antallBakere").textContent = bakere;
  document.getElementById("antallOvner").textContent = ovner;
}


// =====================================================
//  Grunnleggende
// =====================================================

// ---------- Oppgave 1: Klikk for å bake ----------
// Eksempel:
// bolleKnapp.addEventListener("click", function () {
//   boller = boller + 1;
//   // kall oppdaterSkjerm() her
// });
//
// Oppgaver:
// a) Fjern // foran eksempelet og fyll inn det som mangler.
//
// Sjekk: Tallet under bollen øker ved hvert klikk.

let meldingType = null;
const lærlign = "lærling";
const ovn = "ovn";
const kommentar20 = "kommentar20";
const kommentar100 = "kommentar100";
let harPasert20 = false;
let harPasert100 = false;
function lagBolle () {
  boller++
  console.log(`\n${meldingType}`);
  console.log(meldingType == lærlign);
  if (meldingType == lærlign && boller >= bakerPris) {
    melding.textContent = "";
  } else if (meldingType == ovn && boller >= ovnPris) {
    melding.textContent = "";
  }
  if (boller >= 20 && !harPasert20) {
    harPasert20 = true;
    melding.textContent = "30 boller til så kan du kjøpe en ovn!";
    meldingType = kommentar20;
    setTimeout(function() {
      if (meldingType === kommentar20){
        melding.textContent = "";
      }
    }, 2000 
    );
  }
  if (boller >= 100 && !harPasert100) {
    harPasert100 = true;
    melding.textContent = "Nå blir det fest!";
    meldingType = kommentar100;
    setTimeout(function() {
      if (meldingType === kommentar100){
        melding.textContent = "";
      }
    }, 2000 
    );
  }
  oppdaterSkjerm();
}

bolleKnapp.addEventListener("click", function () {
  lagBolle();
}
);


// ---------- Oppgave 2: Kjøp en bakerlærling ----------
// Eksempel:
// kjopBakerKnapp.addEventListener("click", function () {
//   if (boller >= bakerPris) {
//     boller = boller - bakerPris;
//     bakere = bakere + 1;
//     oppdaterSkjerm();
//   } else {
//     // vis meldingen her
//   }
// });
//
// Oppgaver:
// a) Fjern // foran eksempelet.
// b) Vis «Du har ikke nok boller.» i melding når spilleren har for få boller.
//
// Sjekk: Med 12 boller kan du kjøpe én baker og har 2 boller igjen.

kjopBakerKnapp.addEventListener("click", function () {
  if (boller >= bakerPris) {
    boller -= bakerPris;
    bakere++;
    melding.textContent = "";
    oppdaterSkjerm();
  } else {
    meldingType = lærlign;
    melding.textContent = "Du har ikke nok boller";
  }
}
);


// ---------- Oppgave 3: Bakerne jobber for deg ----------
// setInterval kjører koden inni på nytt og på nytt, her hvert sekund (1000 ms).
//
// Eksempel:
// setInterval(function () {
//   boller = boller + regnPerSekund();
//   // kall oppdaterSkjerm() her
// }, 1000);
//
// Oppgaver:
// a) Fjern // foran eksempelet og fyll inn det som mangler.
//
// Sjekk: Kjøp en baker og vent. Tallet øker med 1 hvert sekund.

setInterval(function () {
  boller += regnPerSekund() - 1;
  lagBolle();
  oppdaterSkjerm();
}, 1000);

// =====================================================
//  Ekstra
// =====================================================

// ---------- Oppgave 4: Kjøp en steinovn ----------
// Oppgaver:
// a) Gjør som i oppgave 2, men med kjopOvnKnapp, ovnPris og ovner.
//
// Sjekk: 2 bakere og 1 ovn gir 7 boller per sekund.
kjopOvnKnapp.addEventListener("click", function () {
  if (boller >= ovnPris) {
    boller -= ovnPris;
    ovner++;
    melding.textContent = "";
    oppdaterSkjerm();
  } else {
    meldingType = ovn;
    melding.textContent = "Du har ikke nok boller";
  }
}
);

// ---------- Oppgave 5: Meldinger og eget preg ----------
// Oppgaver:
// a) Vis en melding ved 20 boller og en annen ved 100 boller.
//    Skriv det inne i setInterval i oppgave 3, etter oppdaterSkjerm().
//    Hint: if (boller >= 100) { ... } else if (boller >= 20) { ... }
// b) Gjør spillet til ditt eget: bytt tittel, tekster og farger i
//    index.html og style.css.



