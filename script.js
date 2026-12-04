
const envelope = document.getElementById("envelope");
const opening = document.getElementById("opening");
const mainContent = document.getElementById("mainContent");

let isOpened = false;

envelope.addEventListener("click", function () {

    if (isOpened) return;

    isOpened = true;

    envelope.classList.add("open");

    // Wait for the envelope animation
    setTimeout(() => {

        opening.style.transition = "opacity 1s ease";
        opening.style.opacity = "0";

        setTimeout(() => {
            opening.style.display = "none";
            mainContent.classList.remove("hidden");

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }, 1000);

    }, 1500);

});


// FLOATING HEARTS

function createHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";
    heart.style.fontSize = Math.random() * 15 + 12 + "px";
    heart.style.opacity = "0.7";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "999";

    document.body.appendChild(heart);

    const duration = Math.random() * 3000 + 3000;

    heart.animate([
        {
            transform: "translateY(0) rotate(0deg)",
            opacity: 0.7
        },
        {
            transform: "translateY(-110vh) rotate(360deg)",
            opacity: 0
        }
    ], {
        duration: duration,
        easing: "linear"
    });

    setTimeout(() => {
        heart.remove();
    }, duration);
}

setInterval(createHeart, 700);
