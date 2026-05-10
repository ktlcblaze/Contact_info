"use strict";

import Contact from "./Contact_.js";
import Dob from "./dob.js";

const getElement = selector => document.querySelector(selector);

const clearContact = () => {
    sessionStorage.removeItem("contact");
};

const saveContact = contact => {
    sessionStorage.setItem("contact", JSON.stringify(contact));
};

const getStoredContact = () => {
    return JSON.parse(sessionStorage.getItem("contact") ?? "null");
};

const displayContact = () => {
    const contact = getStoredContact();

    if (contact) {
        getElement("#email").value = contact.email;
        getElement("#phone").value = contact.phone;
        getElement("#zip").value = contact.zip;
        getElement("#dob").value = contact.dob;
    }
};

const displayConfirmPage = () => {
    const contact = getStoredContact();

    if (contact) {
        getElement("#lbl_email").textContent = contact.email ?? "";
        getElement("#lbl_phone").textContent = contact.phone ?? "";
        getElement("#lbl_zip").textContent = contact.zip ?? "";
        getElement("#lbl_dob").textContent = contact.dob ?? "";
    }
};

const clearMessages = () => {
    const spans = document.querySelectorAll("span");

    for (let span of spans) {
        span.textContent = "";
    }
};

const showMessage = (selector, message) => {
    const input = getElement(selector);
    const span = input.nextElementSibling;

    if (span) {
        span.textContent = message;
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const form = getElement("form");

    if (form) {
        form.noValidate = true;

        displayContact();

        form.addEventListener("submit", evt => {
            evt.preventDefault();
            clearMessages();

            try {
                const contact = new Contact(
                    getElement("#email").value,
                    getElement("#phone").value,
                    getElement("#zip").value,
                    getElement("#dob").value
                );

                saveContact(contact);
                location.href = "confirm.html";

            } catch (error) {
                const message = error.message;

                if (message.includes("email")) {
                    showMessage("#email", message);
                } else if (message.includes("Phone")) {
                    showMessage("#phone", message);
                } else if (message.includes("ZIP")) {
                    showMessage("#zip", message);
                } else if (message.includes("DOB")) {
                    showMessage("#dob", message);
                }
            }
        });

        form.addEventListener("reset", () => {
            clearMessages();
            clearContact();
        });

    } else {
        displayConfirmPage();
    }
});