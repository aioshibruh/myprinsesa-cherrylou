
// =====================================
// SETTINGS
// =====================================

const PASSWORD = "cherryloulovesmocha";

let noClicks = 0;


// =====================================
// PAGE NAVIGATION
// =====================================

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {

        selectedPage.classList.add("active");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

}


// =====================================
// PASSWORD CHECK
// =====================================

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

        input.focus();

    }

}


// =====================================
// ENTER KEY PASSWORD SUPPORT
// =====================================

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


// =====================================
// NO BUTTON INTERACTION
// =====================================

function sayNo() {

    noClicks++;

    const noMessage = document.getElementById("noMessage");

    const questionSticker =
        document.getElementById("questionSticker");

    const yesButton = document.getElementById("yesButton");

    const noButton = document.getElementById("noButton");


    // SAD STICKERS

    const sadStickers = [
        "SAD BEER STICKER.gif",
        "SCARED HORROR.gif",
        "SAD REGRET.gif"
    ];


    // MESSAGES

    const messages = [
        "Are you sure? 🥺",
        "Please think about it again... 💗",
        "One more chance? Pretty please? 🥹"
    ];


    // CHANGE STICKER

    if (noClicks <= sadStickers.length) {

        questionSticker.src = sadStickers[noClicks - 1];

    }


    // CHANGE MESSAGE

    if (noClicks < 3) {

        noMessage.textContent = messages[noClicks - 1];

    }


    // ENLARGE YES BUTTON

    const yesScale = 1 + (noClicks * 0.25);

    yesButton.style.transform = `scale(${yesScale})`;


    // HIDE NO BUTTON AFTER THREE CLICKS

    if (noClicks >= 3) {

        noButton.style.display = "none";

        noMessage.textContent =
            "Hehe, looks like YES is the only button left! 💗";

    }

}


// =====================================
// YES BUTTON
// =====================================

function sayYes() {

    showPage("yesPage");

}


// =====================================
// CONTINUE TO FINAL PAGE
// =====================================

function goToFinalPage() {

    showPage("finalPage");

}


// =====================================
// INTRO ANIMATION
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const introSticker =
        document.getElementById("introSticker");

    if (!introSticker) return;


    // WAIT FOR RUNNING ANIMATION TO FINISH

    introSticker.addEventListener("animationend", function () {

        // CHANGE TO ADMIRING ANIMATION

        introSticker.src = "ADMIRING.gif";

        introSticker.classList.add("admiring");


        // CHANGE TO IN-LOVE ANIMATION

        setTimeout(function () {

            introSticker.src = "HAPPY IN LOVE (2).gif";

            introSticker.classList.remove("admiring");

            introSticker.classList.add("in-love");

        }, 2500);

    }, { once: true });

});
