
/* ========================================
   PAGE NAVIGATION
======================================== */

const pages = document.querySelectorAll(".page");

function showPage(pageId) {

    pages.forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    selectedPage.scrollTop = 0;
    selectedPage.classList.add("active");

    // PAGE 3 - PAPER EXPLOSION
    if (pageId === "page3") {
        burstQualityPapers();
    }

}


// NEXT PAGE BUTTONS

document.querySelectorAll("[data-next]").forEach(button => {

    button.addEventListener("click", function () {

        showPage(this.dataset.next);

    });

});


/* ========================================
   PAGE 1 - INVITATION ENVELOPE
======================================== */

const envelope = document.getElementById("envelope");
const openInvitation = document.getElementById("openInvitation");
const invitationMessage = document.getElementById("invitationMessage");

openInvitation.addEventListener("click", function () {

    envelope.classList.add("open");

    openInvitation.hidden = true;

    setTimeout(function () {

        envelope.classList.add("show-letter");

    }, 1000);

    setTimeout(function () {

        invitationMessage.hidden = false;

    }, 2200);

});


/* ========================================
   PAGE 2 - GOLDEN PAPER CONFETTI
======================================== */

function spreadBirthdayPapers() {

    const colors = [
        "#FFD700",
        "#FFC125",
        "#FFDF00",
        "#DAA520",
        "#FFF0A5",
        "#C99700"
    ];

    for (let i = 0; i < 100; i++) {

        const paper = document.createElement("span");

        paper.classList.add("paper");

        paper.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        paper.style.setProperty(
            "--x",
            (Math.random() - 0.5) * window.innerWidth * 1.5 + "px"
        );

        paper.style.setProperty(
            "--y",
            (Math.random() - 0.5) * window.innerHeight * 1.5 + "px"
        );

        paper.style.setProperty(
            "--rotation",
            Math.random() * 1000 + "deg"
        );

        paper.style.animationDelay =
            Math.random() * 0.5 + "s";

        document.body.appendChild(paper);

        setTimeout(() => paper.remove(), 3200);

    }

}


/* ========================================
   PAGE 2 - GIFT REVEAL
======================================== */

const gift = document.getElementById("gift");
const giftHint = document.getElementById("giftHint");
const posterReveal = document.getElementById("posterReveal");

gift.addEventListener("click", function () {

    gift.classList.add("opened");

    giftHint.hidden = true;

    spreadBirthdayPapers();

    setTimeout(function () {

        gift.hidden = true;

        posterReveal.hidden = false;

    }, 1000);

});


/* ========================================
   PAGE 3 - FIVE SPECIAL QUALITIES
======================================== */

const qualities = [

    {
        icon: "❤️",
        title: "Your Caring Nature",
        text: "Unna sutthi irukkuravangala romba nalla care pannuva."
    },

    {
        icon: "✨",
        title: "The Way You Understand",
        text: "Opposite person-oda feelings-ah purinjittu pesuva."
    },

    {
        icon: "🌟",
        title: "Your Strength",
        text: "Enna situations vandhaalum happy-ah irukka try pannuva."
    },

    {
        icon: "🤍",
        title: "Your Forgiving Heart",
        text: "\"Vidu, onnum illa\" nu sollittu marubadiyum normal-ah pesuva."
    },

    {
        icon: "💫",
        title: "Your Presence",
        text: "Daily un kooda pesuradhu en day-la oru special part."
    }

];

let currentQuality = 0;

const qualityCard = document.getElementById("qualityCard");
const qualityNumber = document.getElementById("qualityNumber");
const qualityIcon = document.getElementById("qualityIcon");
const qualityTitle = document.getElementById("qualityTitle");
const qualityText = document.getElementById("qualityText");
const progressBar = document.getElementById("progressBar");

const previousBtn = document.getElementById("previousBtn");
const nextQualityBtn = document.getElementById("nextQualityBtn");


/* ========================================
   QUALITY PAPER EXPLOSION
======================================== */

function burstQualityPapers() {

    const container = document.getElementById("qualityConfetti");

    if (!container) return;

    container.innerHTML = "";

    // Different paper colours for each quality

    const colors = [

        ["#ff1744", "#ff69b4", "#ffb6c1"],

        ["#ffd700", "#fff176", "#ffae00"],

        ["#ff9800", "#ffd700", "#ff5722"],

        ["#ffffff", "#e0e0e0", "#c0c0c0"],

        ["#ba68c8", "#ffd700", "#e040fb"]

    ];

    const selectedColors = colors[currentQuality];

    // Create 90 paper pieces

    for (let i = 0; i < 90; i++) {

        const paper = document.createElement("span");

        paper.classList.add("quality-paper");

        // Random explosion direction

        const angle = Math.random() * Math.PI * 2;

        const distance =
            150 + Math.random() *
            Math.max(window.innerWidth, window.innerHeight) * 0.8;

        const x = Math.cos(angle) * distance;

        const y = Math.sin(angle) * distance;

        paper.style.setProperty("--x", x + "px");

        paper.style.setProperty("--y", y + "px");

        // Random colour

        paper.style.background =
            selectedColors[
                Math.floor(Math.random() * selectedColors.length)
            ];

        // Random paper size

        paper.style.width = (5 + Math.random() * 8) + "px";

        paper.style.height = (8 + Math.random() * 13) + "px";

        // Random animation timing

        paper.style.animationDuration =
            (1.2 + Math.random() * 1.2) + "s";

        paper.style.animationDelay =
            Math.random() * 0.25 + "s";

        container.appendChild(paper);

        // Remove after animation

        setTimeout(() => paper.remove(), 3000);

    }

}


/* ========================================
   DISPLAY QUALITY
======================================== */

function displayQuality() {

    const item = qualities[currentQuality];

    qualityCard.classList.remove("quality-change");

    void qualityCard.offsetWidth;

    qualityCard.classList.add("quality-change");

    qualityNumber.innerText =
        (currentQuality + 1) + " / 5";

    qualityIcon.innerText = item.icon;

    qualityTitle.innerText = item.title;

    qualityText.innerText = item.text;

    progressBar.style.width =
        ((currentQuality + 1) / 5 * 100) + "%";

    previousBtn.disabled = currentQuality === 0;

    nextQualityBtn.innerText =
        currentQuality === 4 ? "Next Page →" : "Next →";

    // Paper explosion whenever quality changes

    if (document.getElementById("page3").classList.contains("active")) {

        burstQualityPapers();

    }

}


/* ========================================
   PREVIOUS QUALITY
======================================== */

previousBtn.addEventListener("click", function () {

    if (currentQuality > 0) {

        currentQuality--;

        displayQuality();

    }

});


/* ========================================
   NEXT QUALITY
======================================== */

nextQualityBtn.addEventListener("click", function () {

    if (currentQuality < 4) {

        currentQuality++;

        displayQuality();

    } else {

        showPage("page4");

    }

});


displayQuality();


/* ========================================
   PAGE 6 - BIRTHDAY CAKE
======================================== */

const cake = document.getElementById("cake");

const blowCandles = document.getElementById("blowCandles");

const finalMessage = document.getElementById("finalMessage");

const darkExplosion = document.getElementById("darkExplosion");


/* ========================================
   CINEMATIC GOLDEN SUPERNOVA
======================================== */
/* ========================================
   FINAL CELEBRATION PARTICLES
======================================== */

function startFinalCelebration() {

    const celebration = document.getElementById("finalCelebration");

    const container = document.getElementById("goldenParticles");

    celebration.classList.add("active");

    container.innerHTML = "";

    for (let i = 0; i < 65; i++) {

        const particle = document.createElement("span");

        particle.classList.add("golden-particle");

        particle.style.left = Math.random() * 100 + "%";

        particle.style.animationDuration =
            (4 + Math.random() * 6) + "s";

        particle.style.animationDelay =
            Math.random() * 5 + "s";

        particle.style.width =
            (2 + Math.random() * 5) + "px";

        particle.style.height =
            particle.style.width;

        container.appendChild(particle);

    }
}
function magicalExplosion() {

    // Remove old particles and rings

    darkExplosion.querySelectorAll(
        ".explosion-particle, .explosion-ring"
    ).forEach(item => item.remove());


    // Start darkness

    darkExplosion.classList.add("active");


    // Create five shockwaves

    for (let i = 0; i < 5; i++) {

        const ring = document.createElement("span");

        ring.classList.add("explosion-ring");

        ring.style.animationDelay =
            (0.9 + i * 0.2) + "s";

        darkExplosion.appendChild(ring);

    }


    // Create 280 golden particles

    for (let i = 0; i < 280; i++) {

        const particle = document.createElement("span");

        particle.classList.add("explosion-particle");

        const angle = Math.random() * Math.PI * 2;

        const distance =
            150 + Math.random() *
            Math.max(window.innerWidth, window.innerHeight) * 1.1;

        const x = Math.cos(angle) * distance;

        const y = Math.sin(angle) * distance;

        particle.style.setProperty("--x", x + "px");

        particle.style.setProperty("--y", y + "px");

        particle.style.setProperty(
            "--size",
            (3 + Math.random() * 10) + "px"
        );

        particle.style.animationDelay =
            (0.9 + Math.random() * 0.5) + "s";

        darkExplosion.appendChild(particle);

    }

}


/* ========================================
   BLOW THE CANDLES
======================================== */

blowCandles.addEventListener("click", function () {

    // Prevent multiple clicks

    blowCandles.disabled = true;

    blowCandles.hidden = true;


    // Step 1: Candle flames go out

    cake.classList.add("blown");


    // Step 2: Screen turns dark
    // Step 3: Golden supernova begins

    setTimeout(() => {

        magicalExplosion();

    }, 850);


    // Step 4: Reveal birthday message

setTimeout(() => {

    darkExplosion.classList.remove("active");

    finalMessage.hidden = false;

    finalMessage.classList.remove("reveal");

    void finalMessage.offsetWidth;

    finalMessage.classList.add("reveal");

    startFinalCelebration();

}, 4600);

});

// PAGE 5 - PROMISE REVEAL

const promiseBtn = document.getElementById("promiseBtn");
const promiseContent = document.getElementById("promiseContent");

promiseBtn.addEventListener("click", function () {

    promiseContent.classList.add("show");

    promiseBtn.style.display = "none";

});


/* ========================================
   BACKGROUND MUSIC - MOBILE + DESKTOP
======================================== */

const bgMusic = document.getElementById("bgMusic");

bgMusic.volume = 0.4;

openInvitation.addEventListener("click", async function () {

    try {

        await bgMusic.play();

        console.log("Background music started!");

    } catch (error) {

        console.log("Music playback error:", error);

    }

});
