/* FORM TIMESTAMP */
const timestamp = document.querySelector("#timestamp");
timestamp.value = new Date().toISOString();

/* NP MODAL */
const npModal = document.querySelector("#np-modal");
const openNp = document.querySelector("#open-np");
const closeNp = document.querySelector("#close-np");

openNp.addEventListener("click", () => {
    npModal.showModal();
});

closeNp.addEventListener("click", () => {
    npModal.close();
});

/* BRONZE MODAL */
const bronzeModal = document.querySelector("#bronze-modal");
const openBronze = document.querySelector("#open-bronze");
const closeBronze = document.querySelector("#close-bronze");

openBronze.addEventListener("click", () => {
    bronzeModal.showModal();
});

closeBronze.addEventListener("click", () => {
    bronzeModal.close();
});

/* SILVER MODAL */
const silverModal = document.querySelector("#silver-modal");
const openSilver = document.querySelector("#open-silver");
const closeSilver = document.querySelector("#close-silver");

openSilver.addEventListener("click", () => {
    silverModal.showModal();
});

closeSilver.addEventListener("click", () => {
    silverModal.close();
});

/* GOLD MODAL */
const goldModal = document.querySelector("#gold-modal");
const openGold = document.querySelector("#open-gold");
const closeGold = document.querySelector("#close-gold");

openGold.addEventListener("click", () => {
    goldModal.showModal();
});

closeGold.addEventListener("click", () => {
    goldModal.close();
});
