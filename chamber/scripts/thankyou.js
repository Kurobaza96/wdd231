const params = new URLSearchParams(window.location.search);
const details = document.querySelector("#application-details");

if (!params.has("firstName")) {
    details.textContent = "No application details found. Please complete the Join form.";
} else {
    document.querySelector("#first-name").textContent = params.get("firstName");
    document.querySelector("#last-name").textContent = params.get("lastName");
    document.querySelector("#email").textContent = params.get("email");
    document.querySelector("#phone").textContent = params.get("phone");
    document.querySelector("#organization").textContent = params.get("organization");
    document.querySelector("#timestamp").textContent = params.get("timestamp");
}
