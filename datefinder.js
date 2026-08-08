
const yesButton = document.getElementById("yes-btn");
const noButton = document.getElementById("no-btn");
const response = document.getElementById("response");
const birthdayDate = document.getElementById("birthday-date");

let noCount = 0;

yesButton.addEventListener("click", function () {
    response.textContent = "Yay! You remembered! You're my fav!💕";
    birthdayDate.style.opacity = "1";
});

noButton.addEventListener("click", function () {

    noCount++;

    birthdayDate.style.opacity = "1";

    // Make the date bigger every time
    let newSize = 30 + (noCount * 20);
    birthdayDate.style.fontSize = newSize + "px";

    if (noCount === 1) {
        response.textContent = "What, try again 😭";
    }

    else if (noCount === 2) {
        response.textContent = "You seriously don't remember?! Okay one more guess";
    }

    else if (noCount === 3) {
        response.textContent = "IT'S LITERALLY RIGHT THERE 😭";
    }

    else if (noCount >= 4) {
        response.textContent = "Last chance to get it right!💀";
    }
});
