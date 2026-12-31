
const PASSWORD = "cherryloulovesmocha";

let noClicks = 0;


// PAGE NAVIGATION

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");
}


// PASSWORD CHECK

function checkPassword() {

    const input = document.getElementById("passwordInput");
    const message = document.getElementById("passwordMessage");

    if (input.value.trim().toLowerCase() === PASSWORD.toLowerCase()) {

        message.textContent = "";
        input.value = "";

        showPage("welcomePage");

    } else {

        message.textContent =
            "Oops! That's not the password. Try again 💗";

        input.value = "";
    }
}


// NO BUTTON

function sayNo() {

    noClicks++;

    const noMessage = document.getElementById("noMessage");
    const questionSticker = document.getElementById("questionSticker");

    const yesButton = document.getElementById("yesButton");
    const noButton = document.getElementById("noButton");

    const sadStickers = [
        "SAD BEER STICKER.gif",
        "SCARED HORROR.gif",
        "SAD REGRET.gif"
    ];

    const messages = [
        "Are you sure? 🥺",
        "Please think about it again...",
        "I'll be really happy if you say yes. 💗"
    ];

    if (noClicks <= 3) {
        questionSticker.src = sadStickers[noClicks - 1];
    }

    noMessage.textContent =
        messages[Math.min(noClicks - 1, messages.length - 1)];

    const yesScale = 1 + (noClicks * 0.25);

    yesButton.style.transform = `scale(${yesScale})`;

    if (noClicks >= 3) {

        noButton.style.display = "none";

        noMessage.textContent =
            "Only the YES button is left now hehe 💗";
    }
}


// YES BUTTON

function sayYes() {

    showPage("yesPage");

}


// INTRO ANIMATION

document.addEventListener("DOMContentLoaded", function () {

    const introSticker = document.getElementById("introSticker");

    // Wait until the running animation finishes
    introSticker.addEventListener("animationend", function () {

        // Change to admiring animation
        introSticker.src = "ADMIRING.gif";

        introSticker.classList.add("admiring");

        // After admiring, change to in-love animation
        setTimeout(function () {

            introSticker.src = "HAPPY IN LOVE (2).gif";

            introSticker.classList.remove("admiring");
            introSticker.classList.add("in-love");

        }, 2500);

    }, { once: true });

});
