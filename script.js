//window.onload = function() {
    //const balloon = document.getElementById("bursting_balloon");
   // const surpriseText = document.getElementById("surprise-text");

    // Wait 2 seconds for the popping animation to finish
   // setTimeout(function() {
        //balloon.style.display = "none";         // Remove the balloon
        //surpriseText.style.display = "block";    // Show the hidden text
   // }, 2000);
//};

//function showGifts(category) {
    //console.log("Selected category: " + category);
//}


    window.onload = function() {
    const balloon = document.getElementById("opening_gift");
    const surpriseText = document.getElementById("surprise-text");

    // Wait 2 seconds for the popping animation to finish
    setTimeout(function() {
        balloon.style.display = "none";         // Remove the balloon
        surpriseText.style.display = "block";    // Show the hidden text
    }, 2000);
};


const slider = document.getElementById("knowledge-slider");
const checkButton = document.getElementById("check-knowledge");
const result = document.getElementById("knowledge-result");

checkButton.addEventListener("click", function () {

    const score = Number(slider.value);

    if (score < 30) {
    result.textContent = "Dude... do you know me at ALL? 😭";
}
else if (score < 60) {
    result.textContent = "Okayyy, you know me a little 👀";
}
else if (score < 80) {
    result.textContent = "You could do better 💀 Pick again.";
}
else {
    result.textContent = "YAYYYY YOU KNOW ME SO WELL 🥹💕";
 }

});

