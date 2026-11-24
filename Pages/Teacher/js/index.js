"use strict";

document.addEventListener("DOMContentLoaded", () => {
    // Current Persian Date
    const currentDate = document.getElementById("currentDate");

    if (currentDate) {
        const dateFormatter = new Intl.DateTimeFormat("fa-IR", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        });

        currentDate.textContent = dateFormatter.format(new Date());
    }
});