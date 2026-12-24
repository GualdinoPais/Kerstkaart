// ### Globale vlaggen tbv elementen animaties
let achtergrondDonker = false;
let sneeuwValActief = false;
let playListActief = false;
let kerstboomActief = false;
let aiagentActief = false;
let vuurwerkActief = false;
let kadooValActief = false;
let kadooValTimer = null;
let huidigeKadooOnderwerpen = [];
let achtergrondKaart = false;

// ### ACHTERGROND KAAR: FONKELEND KERSTSTER ###
let kerstSter = null;
let kerstSterActief = false;
let kerstSterFrame = null;

// ### KERSTBOOM GLOBAL ###
let huidigeKerstboomMusic = null;
let huidigeAudio = null;
let playlistIndex = 0;
let playlistMode = false;

// ### AIAGENT GLOBAL ###
let huidigeAIAgentSpeech = null;
let huidigeAIAgentAudio = null;
let huidigeUtterance = null;

// ### VUURWERK GLOBAL: dblClick Sneeuwman ###
let fireworksCanvas;
let fwCtx;
let vuurwerkAnimatie;
let vuurwerkInterval;
let vuurwerkGeluid;
let vuurwerkStartTimer = null;
const rockets = [];
const particles = [];

// ### RECLAME VLIEGTUIG CDS - SPOOR ###
let vliegtuigSpoorInterval = null;

// Docenten tbv display in footer
const DOCENTEN = [
  "Maarten",
  "Jacco & Lina",
  "Christiaan",
  "Daniel & Nicole, Lars & Ivar",
  "Gualdino & Anka",
];

// FOTO'S DIASHOW
const FOTO_BESTANDEN = [
  "images/Foto 01.jpg",
  "images/Foto 02.jpg",
  "images/Foto 03.jpg",
  "images/Foto 04.jpg",
  "images/Foto 05.jpg",
  "images/Foto 06.jpg",
  "images/Foto 07.jpg",
  "images/Foto 08.jpg",
  "images/Foto 09.jpg",
  "images/Foto 10.jpg",
  "images/Foto 11.jpg",
  "images/Foto 12.jpg",
  "images/Foto 13.jpg",
  "images/Foto 14.jpg",
];
let fotoGalerijActief = false;
let fotoScrollAnimatie = null;

const CHRISTMAS_ELEMENTS = {}; // Later gevuld vanuit functie registerChristmasObjects();
// Iedere element doet iets bij 1xClick en 2xClick. Dit wordt geregeld vanuit deze functies
const CHRISTMAS_ACTIONS = {
  achtergrondKaart: {
    click: achtergrondKaartClick,
    dblclick: achtergrondKaartDblClick,
  },

  sneeuwman: {
    click: sneeuwmanSingleClick,
    dblclick: sneeuwmanDblClick,
  },

  kerstboom: {
    click: handleKerstboomClick,
    dblclick: handleKerstboomDblClick,
  },

  aiagent: {
    click: handleAIAgentClick,
    dblclick: handleAIAgentDblClick,
  },

  kerstkadoos: {
    click: handleKadoosClick,
    dblclick: handleKadoosDblClick,
  },
};

// ### BK ONDERWERPEN REGEN: click op Kadoos ###
/* const GIFT_SUBJECTS = [
  "BOUWPROCES",
  "BOUWFASERINGEN",
  "BBL- BOUWBESLUIT",
  "OMGEVINGSWET",
  "BOUWMETHODEN",
  "DRAAGCONSTRUCTIE",
  "OMHULLING | SCHIL",
  "TRADITIONEEL BOUW",
  "STAPELBOUW",
  "GIETBOUW",
  "PREFAB BOUW - HSB / BETON",
  "BOUWDELEN: FUNDERING | PALEN",
  "KOZIJNEN | RAMEN | DEUREN",
  "ENERGIETRANSMISSIE",
  "ENERGIEVERLIES",
  "WARMTEWEERSTAND",
  "WARMTEVERLIES",
  "DETAILLEREN",
  "AFWERKEN",
]; */

// ### BK DOMEINEN: dlbClick kadoos ###
/* const GIFT_SUBJECTS = [
  "😍 7/8/1981 Venice",
  "🧑‍🤝‍🧑 7/8/1986 Sneek",
  "25🎁 7/8/2011 Venice",
  "40🎁 7/8/2026 Venice | Lisboa | Madeira",
  "👦 26/9/1990 Daniël",
  "👦 7/5/1992 Christiaan",
  "👦 12/3/1999 Maarten",
  "👦 17/5/1996 Jacco",
  "👶 16/12/2021 Ivar",
  "👶 24/4/2020 Lars",
  "🏠 16/4/2021 Sneek",
]; */

const GIFT_SUBJECTS = [
  "🏠 Sneek",
  "🏠 Delft",
  "😍 Venice",
  "🧑‍🤝‍🧑 Sneek",
  "🎁 Venice",
  "🎁 Lisboa",
  "🎁 Madeira",
  "🗺️ Almada",
  "🗺️ Portimão",
];

const KADOO_KLEUREN = [
  "#ff3333", // rood
  "#00ff88", // groen
  "#00eaff", // blauw
  "#ffffff", // wit
  "#ff66ff", // paars
];

// ### KERSTBOOM click en dblClick (playlist) ###
const SINGLE_TUNE = ["music/grand_project-silent-night_60sec-177550.mp3"];
const PLAYLIST_TUNES = [
  "music/bfcmusic-festive-christmas-music-631631.mp3",
  "music/99instrumentals-christmas-magic-evening-616011.mp3",
];

// ### AIAGENT click (kerstgroet) en dblClick (ifeelgood) ###
const IFEELGOOD =
  // UIGESCHAKELD: niet zomaar Ifeelgood gebruiken ivm autorsrechten "music/I_Feel_Good-5151-mobiles24.mp3";
  "music/sonican-feelgood-acoustic-happy-loop-584702.mp3";

const SINGLE_SPEECH = [
  "Estimados amigos",
  "...",
  "Dois mil e vinte e seis foi o ano da celebração dos nossos 40 anos de casamento...",
  "Agradeçemos de todo o coração por terem partilhado connosco este momento",
  "...",
  "Foi um dia muito especial, cheio de alegria, amizade e momentos inesquéciveis....",
  "Sabe sempre bem juntar o pessoal e recordar um passado com mais de 50 anos.",
  "Bem hajam",
  ".....",
  "Desejamos a todos um Feliz Natal, cheio de paz, amor e saúde.",
  "Desejamos tambem um Ano Novo com muita alegria, prosperidade e saúde,",
  "...",
  "Queremos tambem recordar o nosso amigo Fernando que nos deixou recentemente.",
  "...",
  "...",
  "Um grande abraço para todos do Gualdino e Anka",
].join(" ");

// ### REGISTER ELEMENTEN FUNCTIES sneeuwman, aiagent etc tbv click en dblClick ###
function registerChristmasObjects() {
  document.querySelectorAll("[data-action]").forEach((element) => {
    const actionName = element.dataset.action;

    //Element bewaren en actie ophalen
    CHRISTMAS_ELEMENTS[actionName] = element;
    const actions = CHRISTMAS_ACTIONS[actionName];

    if (!actions) {
      console.warn(`Geen acties gevonden voor '${actionName}'`);
      return;
    }
    element.clickTimer = null;

    // Single click
    element.addEventListener("click", () => {
      clearTimeout(element.clickTimer);
      element.clickTimer = setTimeout(() => {
        if (typeof actions.click === "function") {
          actions.click();
        }
      }, 250);
    });

    // Double click
    element.addEventListener("dblclick", () => {
      clearTimeout(element.clickTimer);
      if (typeof actions.dblclick === "function") {
        actions.dblclick();
      }
    });
  });
}

/* #### SNEEUWMAN click en dblClick ####
winter wonderland (click) en vuurwerk (dblClick) */
function sneeuwmanSingleClick() {
  if (sneeuwValActief) {
    stopSneeuwval();
  } else {
    startSneeuwval();
  }
}

function startSneeuwval() {
  aanmakenSneeuwvlokken(150);
  sneeuwValActief = true;
}

function stopSneeuwval() {
  document.querySelectorAll(".flake").forEach((flake) => {
    flake.remove();
  });
  sneeuwValActief = false;
}

// Aanmaken sneeuwvlokken
function aanmakenSneeuwvlokken(aantalVlokken) {
  const container = document.querySelector(".sneeuw-container");
  if (!container) return;

  // Sneeuwvlok elementen. Kan worden vervangen door woorden
  const sneeuwSymbolen = ["❄", "❅", "40❆", "✻", "✼", "✷", "✸"];
  /* const aantalVlokken = 150; */

  /* const kleuren = [
    "#ffffff", // wit
    "#ffffff",
    "#ffffff",
    "#d6f0ff", // ijsblauw
    "#a8d8ff", // lichtblauw
    "#ffeaa7", // zacht goud
  ]; */

  /* const kleuren = [
    "#ffffff", // wit
    "#ffffff",
    "#7dd3fc", // helder ijsblauw
    "#38bdf8", // sky blue
    "#60a5fa", // blauw
    "#fde047", // geel/goud
    "#fbbf24", // goud
  ]; */

  const kleuren = [
    "#ffffff", // wit
    "#93c5fd", // lichtblauw
    "#3b82f6", // blauw
    "#fde047", // goud
    "#facc15", // warm goud
    "#22c55e", // kerstgroen
    "#ef4444", // kerstrood
  ];

  for (let i = 0; i < aantalVlokken; i++) {
    const flake = document.createElement("div");
    flake.classList.add("flake");

    flake.textContent =
      sneeuwSymbolen[Math.floor(Math.random() * sneeuwSymbolen.length)];

    flake.style.left = Math.random() * 100 + "%";
    const size = 10 + Math.random() * 25;
    flake.style.fontSize = size + "px";
    const duration = 15 + Math.random() * 30;

    flake.style.animationDuration = duration + "s";
    const delay = Math.random() * duration;
    flake.style.animationDelay = "-" + delay + "s";
    const opacity = 0.3 + Math.random() * 0.7;
    flake.style.opacity = opacity;
    const drift = 20 + Math.random() * 60;
    /* Kleur kiezen */
    flake.style.color = kleuren[Math.floor(Math.random() * kleuren.length)];
    flake.style.textShadow =
      "0 0 5px rgba(255,255,255,0.8), 0 0 10px rgba(255,255,255,0.5)";
    /*flake.style.textShadow = `0 0 6px ${flake.style.color}, 0 0 12px ${flake.style.color}`;*/
    flake.style.setProperty("--drift", drift + "px");
    container.appendChild(flake);
  }

  sneeuwValActief = true;
}

/* ### KADOOS click en dblClick
regen van BK onderwerpen (click) of BK domeinen (dblClick) */
function handleKadoosClick() {
  if (kadooValActief) {
    removeKadooVal();
  } else {
    startKadooVal(GIFT_SUBJECTS);
  }
}

function handleKadoosDblClick() {
  toggleFotoGalerij(); // start Foto diashow
  /* if (kadooValActief) {
    removeKadooVal();
  } else {
    startKadooVal(GIFT_SPECIALS);
  } */
}

function startKadooVal(onderwerpen) {
  if (kadooValActief) return;
  huidigeKadooOnderwerpen = onderwerpen;
  kadooValActief = true;
  kadooValTimer = setInterval(() => {
    aanmaakKadooVal(huidigeKadooOnderwerpen);
  }, 2800);
}

function removeKadooVal() {
  kadooValActief = false;
  clearInterval(kadooValTimer);
  kadooValTimer = null;
  document
    .querySelectorAll(".kadooOnderwerp, .kadooOnderwerpSpecial")
    .forEach((el) => el.remove());
}

function aanmaakKadooVal(onderwerpen, cssClass = "kadooOnderwerp") {
  const kadoo = CHRISTMAS_ELEMENTS.kerstkadoos;
  if (!kadoo) return;
  const rect = kadoo.getBoundingClientRect();
  const onderwerp = document.createElement("div");
  onderwerp.className = cssClass;

  onderwerp.textContent =
    onderwerpen[Math.floor(Math.random() * onderwerpen.length)];
  onderwerp.style.color =
    KADOO_KLEUREN[Math.floor(Math.random() * KADOO_KLEUREN.length)];

  const spreidingX = (Math.random() - 0.5) * 250;
  const spreidingY = (Math.random() - 0.5) * 100;
  onderwerp.style.left = `${rect.left + rect.width / 2 + spreidingX}px`;
  onderwerp.style.top = `${rect.top + rect.height / 2 + spreidingY}px`;
  document.body.appendChild(onderwerp);
  onderwerp.addEventListener("animationend", () => onderwerp.remove());
}

/* ### KERSTBOOM click en dblClick ###
single tune (click) en playlist (dblClick) */
function handleKerstboomClick() {
  if (kerstboomActief) {
    removeKerstboomMusic();
  } else {
    stopAlleGeluiden();
    startKerstboomMusic(SINGLE_TUNE);
  }
}

function handleKerstboomDblClick() {
  if (kerstboomActief) {
    removeKerstboomMusic();
  } else {
    stopAlleGeluiden();
    startKerstboomMusic(PLAYLIST_TUNES);
  }
}

function startKerstboomMusic(music) {
  if (kerstboomActief) return;
  huidigeKerstboomMusic = music;
  kerstboomActief = true;

  // Start music
  playlistIndex = 0;
  playlistMode = music.length > 1;

  speelTrack();
}

function removeKerstboomMusic() {
  kerstboomActief = false;
  if (huidigeAudio) {
    huidigeAudio.pause();
    huidigeAudio.currentTime = 0;
    huidigeAudio = null;
  }

  huidigeKerstboomMusic = null;
  playlistIndex = 0;
  playlistMode = false;
}

function speelTrack() {
  if (!kerstboomActief) return;
  if (huidigeAudio) {
    huidigeAudio.pause();
    huidigeAudio = null;
  }

  huidigeAudio = new Audio(huidigeKerstboomMusic[playlistIndex]);
  huidigeAudio.loop = !playlistMode;

  // huidigeAudio.play();
  huidigeAudio.addEventListener("ended", function () {
    if (!kerstboomActief) return;
    if (playlistMode) {
      playlistIndex++;
      if (playlistIndex >= huidigeKerstboomMusic.length) {
        playlistIndex = 0; // opnieuw beginnen
      }
      speelTrack();
    }
    /* else {
      Singel tune klaar: removeKerstboomMusic();
      speelTrack();
    } */
  });
  huidigeAudio.play(); // Ook bij single tune opnieuw afspelen
}

/* ### AIAGENT click en dblClick
Kerstgroet (click) en Ifeelgood (dblClick) */
function handleAIAgentClick() {
  if (speechSynthesis.speaking) {
    stopAIAgent();
    return;
  }
  stopAIAgent();
  if (vuurwerkActief) {
    stopVuurwerk();
  }
  // Verwijder alle geluiden voor Kerstgroet
  stopAlleGeluiden();
  startAIAgentSpeech(SINGLE_SPEECH);
}

function handleAIAgentDblClick() {
  if (huidigeAIAgentAudio && !huidigeAIAgentAudio.paused) {
    stopAIAgent();
    return;
  }
  stopAIAgent();
  stopAlleGeluiden();
  startAIAgentAudio(IFEELGOOD);
}

function startAIAgentSpeech(tekst) {
  huidigeUtterance = new SpeechSynthesisUtterance(tekst);
  huidigeUtterance.lang = "pt-PT";
  huidigeUtterance.rate = 1;
  huidigeUtterance.pitch = 1;
  huidigeUtterance.volume = 1;

  huidigeUtterance.onend = () => {
    aiagentActief = false;
    huidigeUtterance = null;
  };
  speechSynthesis.speak(huidigeUtterance);
  aiagentActief = true;
}

function startAIAgentAudio(audioFile) {
  if (aiagentActief) return;

  huidigeAIAgentAudio = new Audio(audioFile);
  // Audio continu herhalen
  huidigeAIAgentAudio.loop = true;
  aiagentActief = true;
  huidigeAIAgentAudio.play();
  startAIAgentDansen();
}

function stopAIAgent() {
  // Stop speech
  if (speechSynthesis.speaking) {
    speechSynthesis.cancel();
  }

  // Stop audio
  if (huidigeAIAgentAudio) {
    huidigeAIAgentAudio.pause();
    huidigeAIAgentAudio.currentTime = 0;
    huidigeAIAgentAudio = null;
  }

  huidigeUtterance = null;
  huidigeAIAgentSpeech = null;
  aiagentActief = false;
  stopAIAgentDansen();
}

function removeAIAgentSpeech() {
  aiagentActief = false;
  huidigeAIAgentSpeech = null;
}

// ### FIREWORKS - VUURWERK ###
function sneeuwmanDblClick() {
  if (vuurwerkActief) {
    stopVuurwerk();
  } else {
    startVuurwerk();
  }
}

/* ### VUURWERK functies (dblClick Sneeuwman) ###
achtergrond BK-kaart wordt donker gemaakt om vuurwerk te laten opvallen */

function startVuurwerk() {
  if (vuurwerkActief || vuurwerkStartTimer) return;
  maakAchtergrondDonker();
  vuurwerkStartTimer = setTimeout(() => {
    vuurwerkStartTimer = null;
    startVuurwerkAnimation();
  }, 2000);
}

function startVuurwerkAnimation() {
  if (vuurwerkActief) return;
  fireworkSound = document.getElementById("fireworkSound");
  fireworksCanvas = document.getElementById("fireworksCanvas");
  fwCtx = fireworksCanvas.getContext("2d");

  fireworksCanvas.width = window.innerWidth;
  fireworksCanvas.height = window.innerHeight;

  vuurwerkActief = true;

  // maak steeds nieuwe raketten
  vuurwerkInterval = setInterval(() => {
    const aantal = 1 + Math.floor(Math.random() * 3);

    for (let i = 0; i < aantal; i++) {
      rockets.push({
        x: -50,
        y: window.innerHeight * 0.2,

        targetX: 300 + Math.random() * 800,
        targetY: 50 + Math.random() * 300,

        speed: 5 + Math.random() * 3,
      });
    }
  }, 1000);

  animateFireworks();
}

function animateFireworks() {
  if (!vuurwerkActief) return;
  fwCtx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);

  // Raketten
  for (let i = rockets.length - 1; i >= 0; i--) {
    const r = rockets[i];

    const dx = r.targetX - r.x;
    const dy = r.targetY - r.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < 10) {
      explode(r.x, r.y);

      rockets.splice(i, 1);
    } else {
      r.x += (dx / dist) * r.speed;
      r.y += (dy / dist) * r.speed;

      fwCtx.beginPath();
      fwCtx.arc(r.x, r.y, 4, 0, Math.PI * 2);
      fwCtx.fillStyle = "#ffffff";
      fwCtx.fill();
    }
  }

  // Deeltjes
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.05;
    p.life--;

    fwCtx.globalAlpha = p.life / 100;

    fwCtx.beginPath();
    fwCtx.arc(p.x, p.y, 3, 0, Math.PI * 2);
    fwCtx.fillStyle = p.color;
    fwCtx.fill();

    if (p.life <= 0) {
      particles.splice(i, 1);
    }
  }

  fwCtx.globalAlpha = 1;

  vuurwerkAnimatie = requestAnimationFrame(animateFireworks);
}

function explode(x, y) {
  if (fireworkSound) {
    fireworkSound.currentTime = 0;
    fireworkSound.play().catch(() => {});
  }
  const kleuren = [
    "#ff0000",
    "#00ff00",
    "#00ffff",
    "#ffff00",
    "#ff00ff",
    "#ffffff",
    "#ffa500",
  ];

  for (let i = 0; i < 80; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 5 + 2;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 100,
      color: kleuren[Math.floor(Math.random() * kleuren.length)],
    });
  }
}

function stopVuurwerk() {
  vuurwerkActief = false;

  clearInterval(vuurwerkInterval);
  vuurwerkInterval = null;
  cancelAnimationFrame(vuurwerkAnimatie);
  vuurwerkAnimatie = null;

  rockets.length = 0;
  particles.length = 0;

  if (fireworkSound) {
    fireworkSound.pause();
    fireworkSound.currentTime = 0;
  }

  if (fwCtx && fireworksCanvas) {
    fwCtx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);
  }
  herstelAchtergrond();
}

/* ### ACHTERGROND (BK-KAART) DONKER / LICHTER MAKEN
- Vuurwerk en sneeuwval -> donker
- AchtergrondKaart -> toggle bij click / dblClick */

function achtergrondKaartClick() {
  if (achtergrondDonker) {
    herstelAchtergrond();
  } else {
    maakAchtergrondDonker();
  }
}

function achtergrondKaartDblClick() {
  if (kerstSterActief) {
    stopKerstSter();
  } else {
    startKerstSter();
  }
}

function startKerstSter() {
  kerstSterActief = true;
  kerstSter = document.createElement("div");
  kerstSter.className = "kerstSter";
  kerstSter.innerHTML = "★40";
  document.body.appendChild(kerstSter);
  animeerKerstSter();
  startKerstVliegtuig();
}

function stopKerstSter() {
  kerstSterActief = false;
  cancelAnimationFrame(kerstSterFrame);
  if (kerstSter) {
    kerstSter.remove();
    kerstSter = null;
  }
}

function animeerKerstSter() {
  let x = -200;
  function animate() {
    const STER_SNELHEID = 1.5;
    const FONKEL_SNELHEID = 300;
    if (!kerstSterActief) return;
    x += STER_SNELHEID;
    maakSterSpoor(x, 150);

    let schaal = Math.max(0.15, 1 - x / window.innerWidth);
    let fonkel = 1 + 0.1 * Math.sin(Date.now() / FONKEL_SNELHEID);
    kerstSter.style.left = x + "px";
    kerstSter.style.transform = `scale(${schaal * fonkel})`;
    if (x > window.innerWidth + 200) {
      x = -200;
    }
    kerstSterFrame = requestAnimationFrame(animate);
  }
  animate();
}

/* ### STER SPOOR ### */
function maakSterSpoor(x, y) {
  const spoor = document.createElement("div");
  const kerstsymbolen = [
    "★", // Zwarte ster
    "☆", // Open ster
    "✦", // Kleine fonkelster
    "✧", // Open fonkelster
    "✵", // Decoratieve ster
    "✶", // Ster met stralen
    "✷", // Kerstachtige ster
    "✨", // Sparkles
  ];
  /* spoor.innerHTML = "✦"; */
  spoor.innerHTML =
    kerstsymbolen[Math.floor(Math.random() * kerstsymbolen.length)];
  spoor.className = "sterSpoor";
  spoor.style.left = x + 60 + "px";
  spoor.style.top = y + 50 + (Math.random() * 30 - 15) + "px";
  spoor.style.fontSize = 10 + Math.random() * 20 + "px";
  document.body.appendChild(spoor);
  setTimeout(() => {
    spoor.remove();
  }, 2000);
}

function maakAchtergrondDonker() {
  document.querySelector(".achtergrond").style.filter = "brightness(0.40)";
  achtergrondDonker = true;
}

function herstelAchtergrond() {
  document.querySelector(".achtergrond").style.filter = "brightness(1)";
  achtergrondDonker = false;
}

/* ### DANSEND AIAGENT EN SNEEUWMAN bij starten music ### */
function startAIAgentDansen() {
  const aiagent = document.getElementById("aiAgent");
  const sneeuwman = document.getElementById("sneeuwVal");
  aiagent.classList.remove("zweef");
  aiagent.classList.add("dansen");
  sneeuwman.classList.remove("zweef");
  sneeuwman.classList.add("dansen");
}

function stopAIAgentDansen() {
  const aiagent = document.getElementById("aiAgent");
  const sneeuwman = document.getElementById("sneeuwVal");
  aiagent.classList.remove("dansen");
  aiagent.classList.add("zweef");
  sneeuwman.classList.remove("dansen");
  sneeuwman.classList.add("zweef");
}

/* ### VOORKOM VERSCHILLENDE GELUID TEGELIJK (speech / music) ### */
function stopAlleGeluiden() {
  if (kerstboomActief) {
    removeKerstboomMusic();
  }
  stopAIAgent();
}

/* ### FOTO DIASHOW ### */
function maakFotoGalerij() {
  const fotoScroll = document.getElementById("fotoScroll");
  fotoScroll.innerHTML = "";

  FOTO_BESTANDEN.forEach((foto) => {
    const img = document.createElement("img");
    img.src = foto;
    img.alt = "Kerstfoto";
    fotoScroll.appendChild(img);
  });
}

function startFotoScroll() {
  const fotoScroll = document.getElementById("fotoScroll");

  stopFotoScroll();

  fotoScrollAnimatie = setInterval(() => {
    if (!fotoGalerijActief) return;
    fotoScroll.scrollTop += 1; // Snelheid regelen

    // Opnieuw beginnen wanneer onderaan
    if (
      fotoScroll.scrollTop + fotoScroll.clientHeight >=
      fotoScroll.scrollHeight - 1
    ) {
      fotoScroll.scrollTop = 0;
    }
  }, 40); // Snelheid regelen hoe hoger hoe langzamer
}

function stopFotoScroll() {
  if (fotoScrollAnimatie !== null) {
    clearInterval(fotoScrollAnimatie);
    fotoScrollAnimatie = null;
  }
}

function toggleFotoGalerij() {
  const galerij = document.getElementById("fotoGalerij");
  fotoGalerijActief = !fotoGalerijActief;

  if (fotoGalerijActief) {
    maakFotoGalerij();
    galerij.style.display = "block";
    startFotoScroll();
  } else {
    stopFotoScroll();
    galerij.style.display = "none";
  }
}

/* ### RECLAME VLIEGTUIG CDS ### 
function startKerstVliegtuig() {
  const vliegtuig = document.getElementById("kerstVliegtuig");

  // Stop eventuele vorige animatie
  vliegtuig.classList.remove("vliegen");

  // Forceer herstart van animatie
  void vliegtuig.offsetWidth;

  // Start vliegtuig
  vliegtuig.classList.add("vliegen");
} */

function startKerstVliegtuig() {
  const vliegtuig = document.getElementById("kerstVliegtuig");

  // Stop eventueel vorig lichtspoor
  clearInterval(vliegtuigSpoorInterval);

  // Herstart vliegtuiganimatie
  vliegtuig.classList.remove("vliegen");
  void vliegtuig.offsetWidth;
  vliegtuig.classList.add("vliegen");

  // Start zacht lichtspoor
  vliegtuigSpoorInterval = setInterval(() => {
    if (!vliegtuig.classList.contains("vliegen")) {
      clearInterval(vliegtuigSpoorInterval);
      vliegtuigSpoorInterval = null;
      return;
    }

    maakVliegtuigSpoor();
  }, 120);
}

/* function stopKerstVliegtuig() {
  const vliegtuig = document.getElementById("kerstVliegtuig");
  vliegtuig.classList.remove("vliegen");
} */

function stopKerstVliegtuig() {
  const vliegtuig = document.getElementById("kerstVliegtuig");
  clearInterval(vliegtuigSpoorInterval);
  vliegtuigSpoorInterval = null;

  vliegtuig.classList.remove("vliegen");
}

/* ### RECLAME VLIEGTUIG CDS | SPOOR ### */
function maakVliegtuigSpoor() {
  const vliegtuig = document.getElementById("kerstVliegtuig");
  if (!vliegtuig.classList.contains("vliegen")) return;

  const rect = vliegtuig.getBoundingClientRect();

  // Positie achter het vliegtuig
  const x = rect.left + rect.width * 0.65;
  const y = rect.top + rect.height * 0.6;
  const vonkje = document.createElement("div");
  vonkje.className = "vliegtuigVonkje";

  // Kleine willekeurige spreiding
  vonkje.style.left = x + Math.random() * 10 - 5 + "px";
  vonkje.style.top = y + Math.random() * 10 - 5 + "px";

  document.body.appendChild(vonkje);

  // Vonkje automatisch verwijderen
  setTimeout(() => {
    vonkje.remove();
  }, 2000);
}
