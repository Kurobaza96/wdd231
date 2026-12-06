import { places } from "../data/places.mjs";

const cards = document.querySelector("#discover-cards");

// Create the eight cards using the information from places.mjs.
places.forEach((place, index) => {

    const card = document.createElement("article");

    card.className = "discover-card";

    card.innerHTML = `
        <h2>${place.name}</h2>

        <figure>
            <img src="${place.image}"
                alt="${place.alt}"
                width="300"
                height="200"
                loading="${index < 2 ? "eager" : "lazy"}">
        </figure>

        <address>${place.address}</address>

        <p>${place.description}</p>

        <button type="button" class="learn-more">Learn More</button>
    `;

    // Open the website when Learn More is clicked.
    const button = card.querySelector("button");

    button.setAttribute(
        "aria-label",
        `Learn more about ${place.name} (opens in a new tab)`
    );

    button.addEventListener("click", () => {
        window.open(place.url, "_blank", "noopener,noreferrer");
    });

    cards.appendChild(card);
});


// Display a message depending on the date of the last visit.

const message = document.querySelector("#visit-message");

const lastVisit = localStorage.getItem("chamber-discover-last-visit");

const now = Date.now();

const millisecondsPerDay = 1000 * 60 * 60 * 24;


// First visit
if (lastVisit === null || Number.isNaN(Number(lastVisit))) {

    message.textContent = "Welcome! Let us know if you have any questions.";

} else {

    // Calculate the number of days since the last visit.
    const days = Math.floor(
        (now - Number(lastVisit)) / millisecondsPerDay
    );

    if (days < 1) {

        message.textContent = "Back so soon! Awesome!";

    } else if (days === 1) {

        message.textContent = "You last visited 1 day ago.";

    } else {

        message.textContent = `You last visited ${days} days ago.`;

    }
}

// Save the current visit date.
localStorage.setItem("chamber-discover-last-visit", now);