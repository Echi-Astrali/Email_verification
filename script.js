const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const question = document.getElementById("question");
const mainImage = document.getElementById("mainImage");

let clickCount = 0;
let yesSize = 18; // Start font size (px)

// STAGE 1: The Royal Texts
const noTexts = [
    "Your Highness, are you sure? 🥺", 
    "I'll clean the castle every day! 🧹", 
    "I'll peel your grapes for you! 🍇", 
    "Don't banish me to the dungeon... ⛓️", 
    "I pledge my eternal loyalty! ⚔️",
    "Please my Queen! 💔"
];

// STAGE 2: The Royal Images 
// Make sure your files are named exactly like this!
const noImages = [
    "shocked_peasant.gif", 
    "maid.gif",            
    "begging.gif",         
    "dungeon.gif",         
    "begging.gif",         
    "dungeon.gif"          
];

// When she clicks/hovers No
function handleNoInteraction() {
    // 1. Change Text and Image
    if (clickCount < noTexts.length) {
        question.innerHTML = noTexts[clickCount];
        mainImage.src = noImages[clickCount];
    } else {
        question.innerHTML = "HAVE MERCY YOUR MAJESTY! 👑";
        mainImage.src = "begging.gif";
    }
    
    clickCount++;

    // 2. Make the Yes button GROW
    yesSize = yesSize * 1.3; 
    yesBtn.style.fontSize = yesSize + "px";
    yesBtn.style.padding = (yesSize / 2) + "px " + yesSize + "px";

    // 3. Move the No button to a random spot
    const randomX = Math.random() * (window.innerWidth - 100);
    const randomY = Math.random() * (window.innerHeight - 100);
    
    noBtn.style.position = "absolute";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}

// Event Listeners for No Button
noBtn.addEventListener("click", handleNoInteraction);
noBtn.addEventListener("mouseover", handleNoInteraction);

// When she finally clicks Yes
yesBtn.addEventListener("click", () => {
    question.innerHTML = "LOVE YOU MY QUEEN! ❤️👸";
    mainImage.src = "royal_wedding.gif";
    
    // Clean up the screen for the celebration
    document.querySelector(".btn-group").style.display = "none";
    
    // Change background to Royal Gold
    document.body.style.background = "linear-gradient(180deg, #ffd700 0%, #ffecb3 100%)";
});