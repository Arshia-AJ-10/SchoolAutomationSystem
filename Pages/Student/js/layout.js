
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;

  const themeToggle = document.getElementById("themeToggle");
  const notificationButton = document.getElementById("notificationButton");

  const toast = document.getElementById("toastMessage");
  const toastText = toast?.querySelector(".toast-text");

  const navItems = document.querySelectorAll(".nav-item");

  let toastTimer;

  // =========================
  // Theme
  // =========================

  function getSavedTheme() {
    try {
      const savedTheme = localStorage.getItem("student-theme");
      return savedTheme === "dark" || savedTheme === "light"
        ? savedTheme
        : "light";
    } catch (error) {
      return "light";
    }
  }

  html.setAttribute("data-theme", getSavedTheme());

  function updateThemeIcon() {
    if (!themeToggle) return;

    const isDark = html.getAttribute("data-theme") === "dark";

    themeToggle.innerHTML = isDark
      ? '<i class="fa-regular fa-sun"></i>'
      : '<i class="fa-regular fa-moon"></i>';

    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", isDark ? "#090909" : "#f5f5f5");
  }

  updateThemeIcon();

  window.addEventListener("storage", (event) => {
    if (event.key !== "student-theme") return;

    const nextTheme = event.newValue === "dark" ? "dark" : "light";
    html.setAttribute("data-theme", nextTheme);
    updateThemeIcon();
  });

  themeToggle?.addEventListener("click", () => {
    const currentTheme = html.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";

    html.setAttribute("data-theme", newTheme);
    try {
      localStorage.setItem("student-theme", newTheme);
    } catch (error) {
      // Theme still changes for the current page if storage is unavailable.
    }

    updateThemeIcon();
  });

  // =========================
  // Toast
  // =========================

  function showToast(message) {
    if (!toast || !toastText) return;

    toastText.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2500);
  }

  // =========================
  // Notifications
  // =========================

  notificationButton?.addEventListener("click", () => {
    showToast("در حال حاضر اعلان جدیدی ندارید.");
  });

  // =========================
  // Data Messages
  // =========================

  document.querySelectorAll("[data-message]").forEach((element) => {
    element.addEventListener("click", () => {
      showToast(element.dataset.message);
    });
  });

  // =========================
  // Bottom Navigation
  // =========================

  const currentPage = document.body.dataset.page;

  navItems.forEach((item) => {
    if (item.dataset.page === currentPage) {
      item.classList.add("active");
      item.setAttribute("aria-current", "page");
    } else {
      item.classList.remove("active");
      item.removeAttribute("aria-current");
    }
  });

  navItems.forEach((item) => {
    item.addEventListener("click", (event) => {
      const targetPage = item.dataset.page;
      const targetUrl = item.getAttribute("href");

      if (targetPage === currentPage) {
        event.preventDefault();
        return;
      }

      if (!targetUrl || targetUrl === "#") {
        event.preventDefault();

        navItems.forEach((nav) => {
          nav.classList.remove("active");
          nav.removeAttribute("aria-current");
        });

        item.classList.add("active");
        item.setAttribute("aria-current", "page");
      }
    });
  });

  // =========================
  // Header Scroll Effect
  // =========================

  const appHeader = document.querySelector(".app-header");

  function handleScroll() {
    if (!appHeader) return;

    appHeader.classList.toggle("is-scrolled", window.scrollY > 5);
  }

  window.addEventListener("scroll", handleScroll, { passive: true });

  handleScroll();
});
