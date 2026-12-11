"use strict";

const memberList = document.querySelector("#members");
const gridButton = document.querySelector("#grid-button");
const listButton = document.querySelector("#list-button");

// Display the businesses from the JSON file.

function displayMembers(members) {

    memberList.innerHTML = "";

    members.forEach((member) => {

        const card = document.createElement("article");
        card.className = "member-card";

        // Business image

        const image = document.createElement("img");
        image.src = `images/members/${member.image}`;
        image.alt = `${member.name} illustration`;
        image.width = 640;
        image.height = 360;
        image.loading = "lazy";

        // Business name

        const name = document.createElement("h2");
        name.textContent = member.name;

        // Business information

        const info = document.createElement("div");
        info.className = "member-info";

        const category = document.createElement("p");
        category.textContent = member.category;

        const address = document.createElement("p");
        address.textContent = member.address;

        const phone = document.createElement("p");
        phone.textContent = member.phone;

        // Membership level

        const membership = document.createElement("p");

        if (member.membership === 1) {
            membership.textContent = "Membership: Member";
        } else if (member.membership === 2) {
            membership.textContent = "Membership: Silver";
        } else if (member.membership === 3) {
            membership.textContent = "Membership: Gold";
        }

        // Website link

        const website = document.createElement("a");
        website.href = member.website;
        website.textContent = "Visit website";
        website.target = "_blank";
        website.rel = "noopener noreferrer";
        website.setAttribute(
            "aria-label",
            `Visit ${member.name} website`
        );

        // Add information to the card

        info.append(
            category,
            address,
            phone,
            membership,
            website
        );

        card.append(image, name, info);

        memberList.append(card);

    });

}

// Fetch business data from JSON.

async function getMembers() {

    try {

        const response = await fetch("data/members.json");

        if (!response.ok) {
            throw new Error("Could not load members.json");
        }

        const members = await response.json();

        displayMembers(members);

    } catch (error) {

        console.error(error);

        memberList.textContent =
            "Sorry, the directory could not be loaded.";

    }

}

// Grid View

gridButton.addEventListener("click", () => {

    memberList.className = "members grid";

    gridButton.setAttribute("aria-pressed", "true");
    listButton.setAttribute("aria-pressed", "false");

});

// List View

listButton.addEventListener("click", () => {

    memberList.className = "members list";

    gridButton.setAttribute("aria-pressed", "false");
    listButton.setAttribute("aria-pressed", "true");

});

// Load businesses

getMembers();