
const PASSWORD = "cherryloulovesmocha";

let noClicks = 0;


// PAGE NAVIGATION

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");

        // Start the new page from the top
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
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


// ALLOW ENTER KEY FOR PASSWORD

document.addEventListener("DOMContentLoaded", function () {
    const passwordInput = document.getElementById("passwordInput");

    if (passwordInput) {
        passwordInput.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
                checkPassword();
            }
        });
    }
});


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
        "Please think about it again... 💗",
        "One more chance? Pretty please? 🥹"
    ];

    // Change the sticker
    if (noClicks <= sadStickers.length) {
        questionSticker.src = sadStickers[noClicks - 1];
    }

    // Change the message
    if (noClicks < 3) {
        noMessage.textContent = messages[noClicks - 1];
    }

    // Make YES button bigger
    const yesScale = 1 + (noClicks * 0.25);

    yesButton.style.transform = `scale(${yesScale})`;

    // Hide NO button after three clicks
    if (noClicks >= 3) {
        noButton.style.display = "none";

        noMessage.textContent =
            "Hehe, looks like YES is the only button left! 💗";
    }
}


// YES BUTTON

function sayYes() {
    showPage("yesPage");
}


// FINAL CONTINUE BUTTON

function goToFinalPage() {
    showPage("finalPage");
}


// INTRO ANIMATION

document.addEventListener("DOMContentLoaded", function () {

    const introSticker = document.getElementById("introSticker");

    if (!introSticker) return;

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
