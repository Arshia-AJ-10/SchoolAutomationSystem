const app = document.getElementById("app");
const sidebar = document.getElementById("sidebar");
const collapseButton = document.getElementById("collapseButton");
const mobileMenu = document.getElementById("mobileMenu");
const sidebarOverlay = document.getElementById("sidebarOverlay");
const notificationButton = document.getElementById("notificationButton");
const notificationMenu = document.getElementById("notificationMenu");
const themeToggle = document.getElementById("themeToggle");

// Sidebar collapse
const savedSidebar = localStorage.getItem("school-sidebar");

if (savedSidebar === "collapsed") {
  app.classList.add("sidebar-collapsed");
  collapseButton.innerHTML = '<i class="fa-solid fa-angles-left"></i>';
}

collapseButton.addEventListener("click", (event) => {
  event.stopPropagation();

  app.classList.remove("sidebar-hovered");
  app.classList.toggle("sidebar-collapsed");

  const collapsed = app.classList.contains("sidebar-collapsed");

  localStorage.setItem("school-sidebar", collapsed ? "collapsed" : "expanded");

  collapseButton.innerHTML = collapsed
    ? '<i class="fa-solid fa-angles-left"></i>'
    : '<i class="fa-solid fa-angles-right"></i>';
});

// Expand sidebar on hover
sidebar.addEventListener("mouseenter", () => {
  if (app.classList.contains("sidebar-collapsed") && window.innerWidth > 900) {
    app.classList.add("sidebar-hovered");
  }
});

sidebar.addEventListener("mouseleave", () => {
  app.classList.remove("sidebar-hovered");
});

// Expand sidebar on click
sidebar.addEventListener("click", (event) => {
  if (
    app.classList.contains("sidebar-collapsed") &&
    !event.target.closest("#collapseButton") &&
    window.innerWidth > 900
  ) {
    app.classList.add("sidebar-hovered");
  }
});

// Mobile sidebar
mobileMenu.addEventListener("click", () => {
  app.classList.add("mobile-sidebar-open");
});

sidebarOverlay.addEventListener("click", () => {
  app.classList.remove("mobile-sidebar-open");
});

// Navigation
document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((nav) => {
      nav.classList.remove("active");
    });

    item.classList.add("active");

    const title = item.querySelector("span")?.textContent;

    if (title) {
      document.getElementById("pageHeading").textContent = title;
    }

    app.classList.remove("mobile-sidebar-open");
  });
});

// Notifications
notificationButton.addEventListener("click", (event) => {
  event.stopPropagation();
  notificationMenu.classList.toggle("show");
});

notificationMenu.addEventListener("click", (event) => {
  event.stopPropagation();
});

document.addEventListener("click", () => {
  notificationMenu.classList.remove("show");
});

// Theme
function updateThemeIcon(theme) {
  themeToggle.innerHTML =
    theme === "dark"
      ? '<i class="fa-solid fa-sun"></i>'
      : '<i class="fa-solid fa-moon"></i>';
}

const savedTheme = localStorage.getItem("school-theme") || "light";

document.documentElement.setAttribute("data-theme", savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener("click", () => {
  const theme =
    document.documentElement.getAttribute("data-theme") === "dark"
      ? "light"
      : "dark";

  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("school-theme", theme);

  updateThemeIcon(theme);
});

// Persian date
function updateDate() {
  const now = new Date();

  const dayName = new Intl.DateTimeFormat("fa-IR", {
    weekday: "long",
  }).format(now);

  const fullDate = new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(now);

  document.getElementById("dayName").textContent = dayName;
  document.getElementById("fullDate").textContent = fullDate;
}

updateDate();

// User information (temporary demo data)
const user = {
  name: "مدیر مدرسه",
  school: "دبیرستان نمونه دولتی",
};

document.getElementById("userName").textContent = user.name;
document.getElementById("schoolName").textContent = user.school;

// Logout
document.getElementById("logoutButton").addEventListener("click", () => {
  const confirmed = confirm("آیا از خروج از حساب کاربری اطمینان دارید؟");

  if (confirmed) {
    window.location.href = "../login.html";
  }
});