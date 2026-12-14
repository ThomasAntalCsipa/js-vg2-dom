let signs = 0;
const html_sign_button = document.getElementById("sign");
const html_message = document.getElementById("message");
const html_amount = document.getElementById("amount");

const previous_presses_array = Array(5);
let recent_timing;
let average_timing;
let judged_timing;
// For å se om hvor bra timingen til spilleren er
let timing_perfect = 7.5;
let timing_good = 35;
let timing_ok = 50;

const html_timing = document.getElementById("timing");
const html_streak = document.getElementById("streak");

let streak_current = 0;
let streak_max = 1;
html_sign_button.addEventListener("click", function(){
    // Flyter vert element 1 back i arrayen med index og setter inn en ny tid
  for (let i = (previous_presses_array.length - 1); i > 0; i--) {
    previous_presses_array[i] = previous_presses_array[i-1];
  }
  previous_presses_array[0] = new Date().getTime();
  //console.log(previous_presses_array);
  // Nå har jeg en array med de 4 nyligste trykkene i tid

  recent_timing = previous_presses_array[0] - previous_presses_array[1];
  average_timing = 0;
  for (let i = 0; i < previous_presses_array.length - 1; i++) {
    average_timing += previous_presses_array[i] - previous_presses_array[i+1];
  }
  average_timing /= previous_presses_array.length - 1;
  judged_timing = recent_timing - average_timing;
  // Nå har jeg gjenomsnittelig timingen på de nyeligste trykkene
  // Jeg har også timingen på den nyeste og forskjelen mellom gjennomsnitts og den nyeste timingen
  //console.log(recent_timing);
  //console.log();
  //console.log(average_timing);
  //console.log(judged_timing);
  signs++;
  if (-timing_perfect < judged_timing && judged_timing < timing_perfect){
    //console.log("perfect");
    html_timing.textContent = "Perfect";
    html_timing.style.color = "#b719ba";
    signs++
    signs += streak_current;
    if (streak_current < streak_max) {
      streak_current += 1;
    }
    if (streak_current < streak_max) {
      streak_current += 1;
    }
  } else if (-timing_good < judged_timing && judged_timing < timing_good){
    //console.log("good");
    html_timing.textContent = "Good";
    html_timing.style.color = "#0d880f";
    signs += streak_current;
    if (streak_current < streak_max) {
      streak_current += 1;
    }
  } else if (-timing_ok < judged_timing && judged_timing < timing_ok){
    //console.log("ok");
    html_timing.textContent = "Ok";
    html_timing.style.color = "#899b14";
    signs += streak_current;
  } else {
    //console.log("poop");
    html_timing.textContent = "Bad";
    html_timing.style.color = "#a52121";
    streak_current = 0;
  }
  html_streak.textContent = streak_current;
  // streak_current/streak_max gir et tall mellom 0 og 1 for hvor nærmt current er fra max i prosent,
  // Jo nærmere jo mer orange er den
  console.log(Math.round(streak_current/streak_max));
  html_streak.style.color = `rgb(255, ${255 - Math.round(90 * streak_current/streak_max)},${255 - Math.round(255 * streak_current/streak_max)})`;
  html_streak.style.fontSize = `${1 + streak_current/streak_max}rem`;
  html_amount.textContent = `Signs: ${signs}`;
});

// Når man restarte siden lokalt så stopper musikken, jeg vet ikke hvorfor det er sånn.
// Så man er nødt til så Ctrl+S inne i VScode for å starte siden på nytt med musikk.
const da_beat = document.getElementById("da_beat");


const cursor_array = ["pointer",      "crosshair",     "alias",
                      "n-resize",     "col-resize",    "row-resize",
                      "cell", "help", "all-scroll",    "grabbing",
                      "grab", "copy", "n-resize",      "e-resize",
                      "zoom-in",      "zoom-out",      "no-drop",
                      "progress",     "vertical-text", "text", "wait",
];

let streak_price = 50;
const html_shop_steak_buy = document.getElementById("buy_maks_streak");
const html_max_streak = document.getElementById("streak_maks_value");
html_shop_steak_buy.addEventListener("click", function() {
  if (signs >= streak_price) {
    streak_max++; 
    signs -= streak_price;
    streak_price += 5;
    html_amount.textContent = `Signs: ${signs}`
    html_max_streak.textContent = `Maximum streak: ${streak_max}`;
    html_shop_steak_buy.textContent = `Make your max streak higher (${streak_price} signs)`
    html_message.textContent = "";
  } else {
    html_message.textContent = `Your to poor man, ${streak_price - signs} signs too go`;
  }
});

let expensive_stuff = 0;
let expensive_price = 0;
const html_shop_expensive_buy = document.getElementById("buy_ekspensive_stuff");
html_shop_expensive_buy.addEventListener("click", function() {
  if (signs >= expensive_price) {
    signs -= expensive_price;
    expensive_stuff++;
    // Denne økningen går litt for raskt:
    //expensive_price = expensive_stuff + expensive_price ** expensive_stuff;
    expensive_price += expensive_stuff;
    expensive_price *= 2;
    html_shop_expensive_buy.textContent = `Buy ekspensive stuff (${expensive_price} signs)`;
    html_amount.textContent = `Signs: ${signs}`
    html_message.textContent = "";
  } else {
    html_message.textContent = `Your to poor man, ${expensive_price - signs} signs too go`;
  }
  if (expensive_stuff = 8) {
    html_message.textContent = "Ok ok, I get it, your rich (you have won)"
  }
  if (expensive_stuff > 9) {
    html_message.textContent = "You don't get anything out of continuing this path man (you have won)"
  }
});

let tilfeldigIndex = 0
html_sign_button.addEventListener("click", function () {
  // Gjør at Math.random() er ett helt tall innen 0-cursor_array.length
  tilfeldigIndex = Math.random();
  tilfeldigIndex *= cursor_array.length;
  tilfeldigIndex = Math.floor(tilfeldigIndex);
  //console.log(`\n${tilfeldigIndex}`);
  html_sign_button.style.cursor = cursor_array[tilfeldigIndex];
});

const html_rewards = document.getElementById("rewards");
html_rewards.addEventListener("click", function() {
  alert("The higher your streak, the more signs you earn.\nDepending on how consistent you rythm is you will get diffrent rewards:\nPerfect(+-7.5ms): +2 streak\nGood(+-35ms): +1 streak\nOk(+-50ms): You keep you streak\nBad: You lose your streak");
});
const html_question = document.getElementById("?");
html_question.addEventListener("click", function() {
  alert("Website made by Thomas Antal Csipa\nSong name: SKYWALKER\nArtist: Tape Villain");
});
