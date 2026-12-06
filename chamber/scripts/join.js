"use strict";

/* FORM TIMESTAMP */

const timestamp=document.querySelector("#timestamp");
timestamp.value=new Date().toISOString();

/* OPEN MODALS */

document.querySelectorAll("[data-modal]").forEach(button=> {
        button.addEventListener("click", ()=> {
                const modal=document.getElementById(button.dataset.modal);
                modal.showModal();
            });
    });

/* CLOSE MODALS */

document.querySelectorAll(".close-modal").forEach(button=> {
        button.addEventListener("click", ()=> {
                button.closest("dialog").close();
            });
    });