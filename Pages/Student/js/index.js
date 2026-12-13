
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  // =========================
  // Current Persian Date
  // =========================

  const currentDate = document.getElementById("currentDate");

  if (currentDate) {
    const today = new Date();

    currentDate.textContent = new Intl.DateTimeFormat("fa-IR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(today);
  }
});