// Show apology
document.getElementById("openBtn").addEventListener("click", function () {
    document.getElementById("heartMessage").style.display = "block";
});

// Yes button
document.getElementById("yesBtn").addEventListener("click", function () {
    document.getElementById("reply").innerText =
        "Thank you Ishita 💜 I promise to be better. Let’s go to ISKCON ";
});

// Maybe button
document.getElementById("laterBtn").addEventListener("click", function () {
    document.getElementById("reply").innerText =
        "I understand 🤍 Take your time Ishita. I’ll wait 💜";
});

// Floating hearts
function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = "💜";
    heart.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHeart, 800);
