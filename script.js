
// FLOATING HEARTS

const heartsContainer = document.getElementById("hearts");

function createHearts(amount = 5) {

    for (let i = 0; i < amount; i++) {

        const heart = document.createElement("div");

        heart.classList.add("heart");

        const symbols = ["♡", "♥", "💗", "✨", "💕"];

        heart.innerHTML =
            symbols[Math.floor(Math.random() * symbols.length)];

        heart.style.left = Math.random() * 100 + "%";

        heart.style.fontSize =
            (15 + Math.random() * 20) + "px";

        heart.style.animationDuration =
            (5 + Math.random() * 6) + "s";

        heartsContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 12000);
    }
}

// HEARTS AUTOMATICALLY APPEAR

createHearts(20);

setInterval(() => {
    createHearts(4);
}, 2500);


// OPEN POPUP MESSAGE

function openMessage() {

    const popup = document.getElementById("popup");

    popup.classList.add("active");

    createHearts(25);
}


// CLOSE POPUP MESSAGE

function closeMessage() {

    const popup = document.getElementById("popup");

    popup.classList.remove("active");

}


// CLOSE WHEN CLICK OUTSIDE

document.getElementById("popup").addEventListener("click", function(event) {

    if (event.target === this) {
        closeMessage();
    }

});


// SMOOTH SCROLL

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        const target = document.querySelector(
            this.getAttribute("href")
        );

        target.scrollIntoView({
            behavior: "smooth"
        });

    });

});
