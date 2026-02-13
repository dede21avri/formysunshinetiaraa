const messages = [
    "are you sure sayang?",
    "really suurreee sayanggggg??",
    "really suree suurree sayanggggkuuuuu?",
    "like… 100% suuree cintaa??",
    "please say yes for mee sayang?",
    "please say yes for ur kacang polong?",
    "i will be a little heartbroken…",
    "serius nih sayangkuuu?",
    "serius banget nih \n sayangkuu cintakuuu duniakuu",
    "just kidding sayang, \nsay yes please! ❤️",
    "my heart cant handle a no… sayaang",
    "just imagine how happy aa \n if you say yes!",
    "just one yes, that all I need babe!",
    "i promise I will stop asking…\n maybe hehe",
    "last time asking 😌… \nfor real this time cintaa!",
    "i know you want to \nsay yes sayangkuu 😌",
    "just say yes and \nmake my day cintakuu ❤️",
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.4}px`;
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}