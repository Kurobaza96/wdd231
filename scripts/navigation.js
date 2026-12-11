const menuButton = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#primary-navigation");

menuButton.addEventListener("click", () => {
    const isOpen = menuButton.classList.toggle("show");
    menuButton.setAttribute("aria-expanded", isOpen);
    navigation.classList.toggle("show");
});
