// =====================================================
//  Del 1 – BreiLAN-nettsiden (DOM)
// =====================================================
//
//
//    document.getElementById("id")        finner et element            (oppgave 1)
//    element.textContent = "tekst"        endrer teksten               (oppgave 2)
//    element.style.color = "red"          endrer utseendet             (oppgave 3)
//    knapp.addEventListener("click", ...) kjører kode ved klikk        (oppgave 4–6)
//    felt.value                           teksten i et input-felt      (oppgave 7–8)
//    document.createElement("li")         lager et nytt element        (oppgave 9)
//    liste.appendChild(li)                legger elementet inn på siden (oppgave 9)
//    element.classList.toggle("klasse")   slår en CSS-klasse av og på  (oppgave 11–12)
//


// ---------- Data ----------

const navn = "BreiLAN";
const info = "LAN på Breivang. Ta med PC, godt humør og soveposen.";
const spill = ["Minecraft", "Rocket League", "Fortnite", "Mario Kart", "Among Us"];
const lag = ["Nordlys Gaming", "Team Fløya", "Breivang Bears", "Tromsø Titans"];


// =====================================================
//  Grunnleggende
// =====================================================

// ---------- Oppgave 1: Finn et element ----------
// Byggekloss: document.getElementById("id")
// Finner elementet med riktig id i HTML-en, så du kan bruke det i koden.

// Eksempel (ferdig):
//const tittel = document.getElementById("tittel");
//console.log(tittel);

// Oppgaver:
// a) Last siden på nytt. Sjekk at konsollen viser <h1 id="tittel">.
// b) Finn avsnittet med id="info", lagre det i variabelen infoElement
//    og skriv det ut med console.log.
//
// Sjekk: Konsollen viser <p id="info">. Står det null, er id-en skrevet feil.

const tittel = document.getElementById("tittel");
console.log(tittel);
const infoElement = document.getElementById("info");
console.log(infoElement);


// ---------- Oppgave 2: Endre tekst ----------
// Byggekloss: element.textContent = "..."
//
// Bytter ut teksten i et element. Du kan skrive teksten direkte,
// eller bruke en variabel som allerede inneholder tekst.
//
// Eksempel med tekst direkte:
// tittel.textContent = "Hei!";
//
// Eksempel med variabel (uten anførselstegn):
// tittel.textContent = navn;
//
// Variablene navn og info finner du under «Data» øverst i fila (linje 19).
// Elementene tittel og infoElement fant du i oppgave 1.
//
// Oppgaver:
// a) Sett teksten i tittel til innholdet i variabelen "navn".
// b) Sett teksten i infoElement til innholdet i variabelen info.
//
// Sjekk: Overskriften viser «BreiLAN», og under står teksten om LAN-partyet.

tittel.textContent = navn;
infoElement.textContent = info;


// ---------- Oppgave 3: Endre utseende ----------
// Byggekloss: element.style
// CSS-navn med bindestrek skrives sammen: background-color blir backgroundColor.
//
// Eksempel:
// tittel.style.color = "blue";
//
// Oppgaver:
// a) Gi tittel en farge.
// b) Gi infoElement en bakgrunnsfarge.

tittel.style.color = "#0000ff"
infoElement.style.backgroundColor = "#ff0000"


// ---------- Oppgave 4: Reagere på et klikk ----------
// Byggekloss: addEventListener("click", function () { ... })
// Koden inni funksjonen kjøres hver gang knappen blir klikket.
//
// Eksempel:
// const fargeKnapp = document.getElementById("fargeKnapp");
// fargeKnapp.addEventListener("click", function () {
//   console.log("Du klikket på knappen!");
// });
//
// Oppgave:
// Fjern // foran eksempelet og klikk på «Bytt farge».
//
// Sjekk: Konsollen viser «Du klikket på knappen!» ved hvert klikk.

const fargeKnapp = document.getElementById("fargeKnapp");
 fargeKnapp.addEventListener("click", function () {
   console.log("Du klikket på knappen!");
}
);

// ---------- Oppgave 5: Klikk som endrer siden ----------
// Her setter du sammen oppgave 3 og 4.
//
// Oppgaver:
// a) Legg til en linje inne i klikk-funksjonen fra oppgave 4 som gir
//    tittel en ny farge.
// Ekstra) Klarer du å lage en løsning som bytter farger hver gang du trykker på knappen? 
// Tips: Lag en liste med farger og en som teller når du går til neste farge. 
// Sjekk: Tittelen bytter farge når du klikker.

const farge_array = ["#ff0000", "#00ff00", "#0000ff"];
let farge_index = 0;
fargeKnapp.addEventListener("click", function () {
    tittel.style.color = farge_array[farge_index];
    farge_index++;
    //  %= er det samme som å skrive
    // if (farge_index = farge_array.length) {farge_index = 0;}
    // bare med en mattematisk opperasjon
    farge_index %= farge_array.length;
}
);


// ---------- Oppgave 6: Telle klikk ----------
// Nå skal vi se på en variabel som endres ved klikk.
// Variabelen lages utenfor funksjonen. Ellers starter den på 0 ved hvert klikk.
//
// Eksempel:
// let antall = 0;
// knapp.addEventListener("click", function () {
//   antall = antall + 1;
// });
//
// Oppgaver:
// a) Finn id="kommerKnapp" og id="antallDeltakere".
// b) Når kommerKnapp klikkes, skal antall øke med 1 og vises i antallDeltakere.
//
// Sjekk: Tre klikk gir «3 har sagt at de kommer.»
const kommerKnapp = document.getElementById("kommerKnapp");
const antallDeltakere_element = document.getElementById("antallDeltakere");
let antall_som_kommer = 0;
kommerKnapp.addEventListener("click", function () {
    antall_som_kommer++;
    antallDeltakere_element.textContent = antall_som_kommer;
}
);


// ---------- Oppgave 7: Lese det brukeren skriver ----------
// Byggekloss: felt.value
// Gir teksten som står i et input-felt. Les den inne i klikk-funksjonen.
//
// Eksempel:
// console.log(navnFelt.value);
//
// Oppgaver:
// a) Finn id="navnFelt", id="hilsKnapp" og id="hilsen".
// b) Når hilsKnapp klikkes, skriv navnFelt.value ut med console.log.
// c) Vis «Velkommen til BreiLAN, Sara!» i hilsen, med navnet brukeren skrev.
//    Hint: "Velkommen til BreiLAN, " + navnFelt.value + "!"

const navnFelt = document.getElementById("navnFelt");
const hilsKnapp = document.getElementById("hilsKnapp");
const hilsen = document.getElementById("hilsen");
hilsKnapp.addEventListener("click", function() {
    let innhold = navnFelt.value;
    if (innhold) {
        hilsen.textContent = `Velkommen til BreiLAN, ${innhold}!`;
    } else {
        hilsen.textContent = "Skriv navnet ditt først.";
    }
}
)


// ---------- Oppgave 8: Sjekk det brukeren skriver ----------
// Her bruker du if sammen med .value. "Value" henter inn verdien fra tekstfeltet
//
// Eksempel:
// if (navnFelt.value === "") {
//   ...
// } else {
//   ...
// }
//
// Oppgave:
// Endre klikk-funksjonen fra oppgave 7: er feltet tomt, skal hilsen
// vise «Skriv navnet ditt først.»



// ---------- Oppgave 9: Lage et nytt element ----------
// Vi skal bruke:  document.createElement og appendChild
// Elementet vises ikke på siden før du har brukt appendChild.
// Child betyr at variabelen havner nederst på lista (DOM-treet). Vi lager med andre ord en ny PostIT lapp med createElement, skriver på lappen med 
// li.textContent og legger det inn i arrayet med appendChild. 
// 
// Eksempel:
// const li = document.createElement("li");
// li.textContent = "Minecraft";
// spillListe.appendChild(li);
//
// Oppgaver:
// a) Finn id="spill" og lagre det i variabelen spillListe.
// b) Legg til «Minecraft» i lista, som i eksempelet.
// c) Legg til «Rocket League» på samme måte.

//const spillListe = document.getElementById("spill");
//const mc = document.createElement("li");
//mc.id = "spillListeElementMC"
//mc.textContent = "Minecraft";
//console.log(mc);
//spillListe.appendChild(mc);
//const rl = document.createElement("li");
//rl.id = "spillListeElementRL"
//rl.textContent = "Rocket League";
//console.log(rl);
//spillListe.appendChild(rl);


// ---------- Oppgave 10: Lister med en løkke ----------
// Her setter du sammen oppgave 9 og for-løkken. Løkka lager ett <li> per spill.
//
// Eksempel:
// for (let i = 0; i < spill.length; i++) {
//   const li = document.createElement("li");
//   li.textContent = spill[i];
//   spillListe.appendChild(li);
// }
//
// Oppgaver:
// a) Kommenter ut b) og c) fra oppgave 9, og bruk løkka i stedet.
// b) Vis alle lagene i id="lag" på samme måte.
// c) Vis «4 lag er påmeldt» i id="antallLag". Bruk lag.length.
//
// Sjekk: Siden viser fem spill, fire lag og «4 lag er påmeldt».

const spillListe = document.getElementById("spill");
for (let i = 0; i < spill.length; i++) {
    const _spill = document.createElement("li");
    _spill.id = spill[i];
    _spill.textContent = spill[i];
    spillListe.appendChild(_spill);
}
const antallLag = document.getElementById("antallLag");
antallLag.textContent = `${lag.length} lag er påmeldt`;