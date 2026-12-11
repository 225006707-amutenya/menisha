const openButton = document.getElementById("openButton");
const welcome = document.getElementById("welcome");
const mainContent = document.getElementById("mainContent");

const birthdaySong = document.getElementById("birthdaySong");
const musicButton = document.getElementById("musicButton");

const reasonButton = document.getElementById("reasonButton");
const reasonText = document.getElementById("reasonText");

const letterButton = document.getElementById("letterButton");
const letterContent = document.getElementById("letterContent");

const wishButton = document.getElementById("wishButton");
const wishMessage = document.getElementById("wishMessage");


// Open Birthday Website

openButton.addEventListener("click", async function () {

    welcome.classList.add("hidden");
    mainContent.classList.remove("hidden");

    birthdaySong.volume = 0.5;

    try {
        await birthdaySong.play();
        musicButton.textContent = "⏸ Pause Music";
    } catch (error) {
        musicButton.textContent = "▶ Play Music";
    }

});


// Music Toggle

musicButton.addEventListener("click", async function () {

    if (birthdaySong.paused) {

        try {
            await birthdaySong.play();
            musicButton.textContent = "⏸ Pause Music";
        } catch (error) {
            musicButton.textContent = "▶ Play Music";
        }

    } else {

        birthdaySong.pause();
        musicButton.textContent = "▶ Play Music";

    }

});

let reasonIndex = 0;

reasonButton.addEventListener("click", function () {

    reasonText.textContent = reasons[reasonIndex];

    reasonIndex++;

    if (reasonIndex >= reasons.length) {
        reasonIndex = 0;
    }

});


// Open Birthday Letter

letterButton.addEventListener("click", function () {

    letterContent.classList.remove("hidden");

    letterButton.textContent = "Your letter is open 💗";

    letterButton.disabled = true;

});


// Make a Birthday Wish

wishButton.addEventListener("click", function () {

    wishMessage.classList.remove("hidden");

    wishButton.textContent = "Your wish is sent ✨";

    wishButton.disabled = true;

});

openButton.addEventListener("click", async function () {

    welcome.classList.add("opening");

    setTimeout(function () {
        welcome.classList.add("hidden");
        mainContent.classList.remove("hidden");
    }, 1000);

    birthdaySong.volume = 0.5;

    try {
        await birthdaySong.play();
        musicButton.textContent = "⏸ Pause Music";
    } catch (error) {
        musicButton.textContent = "▶ Play Music";
    }

});