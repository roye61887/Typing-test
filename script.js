// ==========================
// Techon Institute of Technology
// Typing Test Script
// ==========================

// Login Check
if (
    !localStorage.getItem("userName") ||
    !localStorage.getItem("userMobile")
) {
    if (window.location.pathname.includes("home.html")) {
        window.location.href = "index.html";
    }
}

// Welcome User
const welcomeUser = document.getElementById("welcomeUser");

if (welcomeUser) {
    welcomeUser.innerHTML =
        "Welcome, <span style='color:yellow'>" +
        localStorage.getItem("userName") +
        "</span>";
}

// Elements
const startBtn = document.getElementById("startBtn");
const typingInput = document.getElementById("typingInput");
const paragraphBox = document.getElementById("paragraphBox");

const timeDisplay = document.getElementById("time");
const speedDisplay = document.getElementById("speed");
const accuracyDisplay = document.getElementById("accuracy");
const mistakesDisplay = document.getElementById("mistakes");

if (
    startBtn &&
    typingInput &&
    paragraphBox
) {

    let timer;
    let seconds = 0;
    let mistakes = 0;
    let started = false;

    const originalText =
        paragraphBox.innerText.replace(/\s+/g, " ").trim();

    // Start Test
    startBtn.addEventListener("click", () => {

        startBtn.style.display = "none";

        typingInput.disabled = false;

        typingInput.focus();

        seconds = 0;
        mistakes = 0;

        timeDisplay.textContent = "00:00";
        speedDisplay.textContent = "0";
        accuracyDisplay.textContent = "100%";
        mistakesDisplay.textContent = "0";

        started = true;

        timer = setInterval(() => {

            seconds++;

            let min = Math.floor(seconds / 60);
            let sec = seconds % 60;

            timeDisplay.textContent =
                String(min).padStart(2, "0") +
                ":" +
                String(sec).padStart(2, "0");

        }, 1000);

    });

    // Disable Paste
    typingInput.addEventListener("paste", (e) => {
        e.preventDefault();
        alert("Copy Paste Not Allowed");
    });

    // Disable Copy
    typingInput.addEventListener("copy", (e) => {
        e.preventDefault();
    });

    // Disable Cut
    typingInput.addEventListener("cut", (e) => {
        e.preventDefault();
    });

    // Disable Right Click
    document.addEventListener("contextmenu", (e) => {
        e.preventDefault();
    });

    // Typing Event
    typingInput.addEventListener("input", () => {

        const typedText = typingInput.value;

        let correctChars = 0;
        mistakes = 0;

        for (let i = 0; i < typedText.length; i++) {

            if (
                typedText[i] === originalText[i]
            ) {
                correctChars++;
            } else {
                mistakes++;
            }
        }

        mistakesDisplay.textContent = mistakes;

        // Accuracy
        let accuracy = 100;

        if (typedText.length > 0) {

            accuracy = (
                (correctChars / typedText.length) *
                100
            ).toFixed(0);

        }

        accuracyDisplay.textContent =
            accuracy + "%";

        // Speed (WPM)

        let words =
            typedText.trim().split(/\s+/).length;

        let minutes =
            seconds / 60;

        let speed = 0;

        if (minutes > 0) {

            speed = Math.round(
                words / minutes
            );

        }

        speedDisplay.textContent = speed;

        // Auto Submit

        if (
            typedText.length >=
            originalText.length
        ) {

            clearInterval(timer);

            saveResult(
                speed,
                accuracy,
                mistakes
            );

            alert(
                "Typing Test Completed Successfully!"
            );

            typingInput.disabled = true;
        }

    });

}

// Save Result

function saveResult(
    speed,
    accuracy,
    mistakes
) {

    let results =
        JSON.parse(
            localStorage.getItem("results")
        ) || [];

    let result = {

        date:
            new Date()
            .toLocaleDateString(),

        name:
            localStorage.getItem(
                "userName"
            ),

        mobile:
            localStorage.getItem(
                "userMobile"
            ),

        time:
            document.getElementById(
                "time"
            ).textContent,

        speed: speed,

        accuracy: accuracy,

        mistakes: mistakes

    };

    results.push(result);

    localStorage.setItem(
        "results",
        JSON.stringify(results)
    );
}