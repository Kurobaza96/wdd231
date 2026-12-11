// SELECT HTML ELEMENT

const spotlights = document.querySelector("#spotlights");


// JSON FILE

const membersURL = "data/members.json";


// GET MEMBERS

async function getMembers() {

    try {

        const response = await fetch(membersURL);

        if (response.ok) {

            const members = await response.json();

            displaySpotlights(members);

        } else {

            throw new Error("Member data could not be loaded.");

        }

    } catch (error) {

        console.error(error);

        spotlights.textContent = "Member information unavailable.";

    }

}


// DISPLAY RANDOM SPOTLIGHTS

function displaySpotlights(members) {

    spotlights.innerHTML = "";

    const eligibleMembers = members.filter(member =>
        member.membership === 2 || member.membership === 3
    );

    const selectedMembers = [];

    while (selectedMembers.length < 3 && eligibleMembers.length > 0) {

        const randomIndex = Math.floor(
            Math.random() * eligibleMembers.length
        );

        const member = eligibleMembers[randomIndex];

        selectedMembers.push(member);
        eligibleMembers.splice(randomIndex, 1);

    }

    selectedMembers.forEach(member => {

        const card = document.createElement("article");

        card.classList.add("member-card");

        let membershipLevel = "Silver";

        if (member.membership === 3) {

            membershipLevel = "Gold";

        }

        card.innerHTML = `

            <h2>${member.name}</h2>

            <img src="images/members/${member.image}"
                alt="${member.name} logo"
                width="180"
                height="120"
                loading="lazy">

            <div class="member-info">

                <p>${member.address}</p>

                <p>${member.phone}</p>

                <p>
                    <a href="${member.website}">
                        Visit Website
                    </a>
                </p>

                <p class="membership ${membershipLevel.toLowerCase()}">
                    ${membershipLevel} Member
                </p>

            </div>

        `;

        spotlights.appendChild(card);

    });

}


// CALL FUNCTION

getMembers();