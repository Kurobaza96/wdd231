"use strict";

/* READ FORM VALUES */

const params = new URLSearchParams(window.location.search);
const details = document.querySelector("#application-details");

const fields = [
    ["First Name", "firstName"],
    ["Last Name", "lastName"],
    ["Email", "email"],
    ["Mobile Phone", "phone"],
    ["Business Name", "organization"],
    ["Application Date", "timestamp"]
];

/* DISPLAY APPLICATION */

if (!params.has("firstName")) {
    details.textContent = "No application details found. Please complete the Join form.";
} else {
    fields.forEach(([label, name]) => {
        const paragraph = document.createElement("p");
        let value = params.get(name) || "Not provided";

        if (name === "timestamp") {
            const date = new Date(value);
            if (!Number.isNaN(date.getTime())) {
                value = date.toLocaleString();
            }
        }

        paragraph.textContent = `${label}: ${value}`;
        details.appendChild(paragraph);
    });
}