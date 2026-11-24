"use strict";

const today = new persianDate();

let selectedDate = null;
let currentPage = 1;
const pageSize = 6;

// نمونه اطلاعیه‌ها
const announcements = [
    {
        id: 1,
        title: "برگزاری جلسه اولیا و مربیان",
        category: "جلسات",
        date: today.clone().subtract(1, "day").format("YYYY/MM/DD"),
        status: "published",
        important: true,
        author: "مدیر مدرسه",
        content: `
            <p>به اطلاع اولیای محترم می‌رساند جلسه اولیا و مربیان روز دوشنبه ساعت ۱۰ صبح در سالن اجتماعات مدرسه برگزار خواهد شد.</p>
            <p>حضور اولیای گرامی برای بررسی وضعیت تحصیلی دانش‌آموزان ضروری است.</p>
        `
    },
    {
        id: 2,
        title: "برنامه امتحانات نوبت اول",
        category: "امتحانات",
        date: today.clone().subtract(2, "day").format("YYYY/MM/DD"),
        status: "published",
        important: true,
        author: "مدیر مدرسه",
        content: `
            <p>برنامه امتحانات نوبت اول در سامانه قرار گرفته است. دانش‌آموزان می‌توانند برنامه کامل امتحانات را از بخش مربوطه مشاهده کنند.</p>
            <p>لطفاً برای اطلاع از تاریخ و ساعت هر امتحان، برنامه را با دقت بررسی کنید.</p>
        `
    },
    {
        id: 3,
        title: "تعطیلی کلاس‌های روز پنجشنبه",
        category: "عمومی",
        date: today.clone().subtract(3, "day").format("YYYY/MM/DD"),
        status: "published",
        important: false,
        author: "مدیر مدرسه",
        content: `
            <p>به اطلاع دانش‌آموزان عزیز می‌رساند کلاس‌های روز پنجشنبه به دلیل برگزاری جلسه آموزشی تشکیل نخواهد شد.</p>
            <p>فعالیت مدرسه از روز شنبه طبق برنامه عادی ادامه خواهد داشت.</p>
        `
    },
    {
        id: 4,
        title: "برگزاری اردوی علمی دانش‌آموزان",
        category: "اردو و مراسم",
        date: today.clone().subtract(4, "day").format("YYYY/MM/DD"),
        status: "published",
        important: false,
        author: "معاون آموزشی",
        content: `
            <p>اردوی علمی دانش‌آموزان پایه دهم روز سه‌شنبه برگزار می‌شود.</p>
            <p>دانش‌آموزان علاقه‌مند می‌توانند تا پایان روز یکشنبه برای شرکت در اردو ثبت‌نام کنند.</p>
        `
    },
    {
        id: 5,
        title: "تغییر ساعت شروع کلاس‌ها",
        category: "عمومی",
        date: today.clone().subtract(5, "day").format("YYYY/MM/DD"),
        status: "published",
        important: false,
        author: "مدیر مدرسه",
        content: `
            <p>به اطلاع دانش‌آموزان و اولیای محترم می‌رساند ساعت شروع کلاس‌ها از هفته آینده تغییر خواهد کرد.</p>
            <p>برنامه جدید از ساعت ۷:۳۰ صبح آغاز می‌شود.</p>
        `
    },
    {
        id: 6,
        title: "مسابقات فرهنگی و هنری مدرسه",
        category: "اردو و مراسم",
        date: today.clone().subtract(6, "day").format("YYYY/MM/DD"),
        status: "published",
        important: false,
        author: "معاون پرورشی",
        content: `
            <p>ثبت‌نام مسابقات فرهنگی و هنری مدرسه آغاز شده است.</p>
            <p>دانش‌آموزان می‌توانند در رشته‌های موردعلاقه خود شرکت کنند.</p>
        `
    },
    {
        id: 7,
        title: "جلسه شورای دبیران",
        category: "جلسات",
        date: today.clone().subtract(7, "day").format("YYYY/MM/DD"),
        status: "draft",
        important: false,
        author: "مدیر مدرسه",
        content: `
            <p>جلسه شورای دبیران در هفته آینده برگزار خواهد شد.</p>
            <p>زمان دقیق جلسه متعاقباً اعلام می‌شود.</p>
        `
    },
    {
        id: 8,
        title: "اطلاعیه ثبت‌نام کلاس‌های فوق برنامه",
        category: "آموزشی",
        date: today.clone().subtract(8, "day").format("YYYY/MM/DD"),
        status: "published",
        important: false,
        author: "معاون آموزشی",
        content: `
            <p>ثبت‌نام کلاس‌های فوق برنامه در رشته‌های مختلف آغاز شده است.</p>
            <p>برای ثبت‌نام به دفتر آموزش مدرسه مراجعه کنید.</p>
        `
    },
    {
        id: 9,
        title: "یادآوری پرداخت هزینه اردو",
        category: "عمومی",
        date: today.clone().subtract(9, "day").format("YYYY/MM/DD"),
        status: "draft",
        important: false,
        author: "مدیر مدرسه",
        content: `
            <p>اولیای محترم لطفاً هزینه اردوی علمی را تا پایان هفته پرداخت کنند.</p>
        `
    }
];

const categoryIcons = {
    "عمومی": "fa-bullhorn",
    "آموزشی": "fa-book-open",
    "امتحانات": "fa-file-circle-check",
    "جلسات": "fa-users",
    "اردو و مراسم": "fa-calendar-star"
};

const categoryClasses = {
    "عمومی": "",
    "آموزشی": "education",
    "امتحانات": "exam",
    "جلسات": "meeting",
    "اردو و مراسم": "event"
};

// تبدیل اعداد به فارسی
function toPersianNumber(number) {
    return String(number).replace(/\d/g, digit => "۰۱۲۳۴۵۶۷۸۹"[digit]);
}

// استخراج متن ساده از HTML ذخیره‌شده
function getPlainText(html) {
    const element = document.createElement("div");
    element.innerHTML = html;
    return (element.textContent || element.innerText || "").trim();
}

// نمایش تاریخ
function formatDate(date) {
    return toPersianNumber(date);
}

// آمار
function updateStatistics() {
    const total = announcements.length;
    const published = announcements.filter(item => item.status === "published").length;
    const drafts = announcements.filter(item => item.status === "draft").length;
    const important = announcements.filter(item => item.important).length;

    document.getElementById("totalAnnouncements").textContent = toPersianNumber(total);
    document.getElementById("publishedAnnouncements").textContent = toPersianNumber(published);
    document.getElementById("draftAnnouncements").textContent = toPersianNumber(drafts);
    document.getElementById("importantAnnouncements").textContent = toPersianNumber(important);
}

// اطلاعیه مهم بالای صفحه
function renderFeaturedAnnouncement() {
    const featured = announcements.find(item =>
        item.important && item.status === "published"
    );

    const section = document.getElementById("featuredAnnouncement");

    if (!featured) {
        section.style.display = "none";
        return;
    }

    section.style.display = "flex";

    document.getElementById("featuredTitle").textContent = featured.title;

    document.getElementById("featuredDescription").textContent =
        getPlainText(featured.content).substring(0, 140);

    document.getElementById("featuredLink").onclick = function () {
        openAnnouncement(featured.id);
    };
}

// ساخت کارت
function createAnnouncementCard(item) {
    const categoryClass = categoryClasses[item.category] || "";
    const categoryIcon = categoryIcons[item.category] || "fa-folder";

    const statusText = item.status === "published"
        ? "منتشرشده"
        : "پیش‌نویس";

    const statusClass = item.status === "published"
        ? "published"
        : "draft";

    const description = getPlainText(item.content);

    return `
        <article class="announcement-card" onclick="openAnnouncement(${item.id})">

            <div class="announcement-card-top">

                <span class="announcement-category ${categoryClass}">
                    <i class="fa-solid ${categoryIcon}"></i>
                    ${item.category}
                </span>

                <div class="announcement-card-flags">

                    ${item.important ? `
                        <span class="important-badge">
                            <i class="fa-solid fa-star"></i>
                            مهم
                        </span>
                    ` : ""}

                    <span class="status-badge ${statusClass}">
                        ${statusText}
                    </span>

                </div>

            </div>

            <div class="announcement-card-body">

                <h3 class="announcement-card-title">
                    ${escapeHTML(item.title)}
                </h3>

                <p class="announcement-card-description">
                    ${escapeHTML(description)}
                </p>

            </div>

            <div class="announcement-card-footer">

                <div class="announcement-date">
                    <i class="fa-regular fa-calendar"></i>
                    ${formatDate(item.date)}
                </div>

                <div class="announcement-card-action">
                    مشاهده جزئیات
                    <i class="fa-solid fa-arrow-left"></i>
                </div>

            </div>

        </article>
    `;
}

// جلوگیری از تزریق HTML در عنوان و متن استخراج‌شده
function escapeHTML(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// دریافت اطلاعیه‌های فیلترشده
function getFilteredAnnouncements() {
    const search = document.getElementById("announcementSearch").value
        .trim()
        .toLowerCase();

    const category = document.getElementById("categoryFilter").value;
    const status = document.getElementById("statusFilter").value;
    const sort = document.getElementById("sortFilter").value;

    let result = announcements.filter(item => {

        const title = item.title.toLowerCase();
        const content = getPlainText(item.content).toLowerCase();

        const matchesSearch =
            title.includes(search) || content.includes(search);

        const matchesCategory =
            category === "all" || item.category === category;

        const matchesStatus =
            status === "all" || item.status === status;

        const matchesDate =
            !selectedDate || item.date === selectedDate;

        return matchesSearch && matchesCategory && matchesStatus && matchesDate;
    });

    // اطلاعیه‌های مهم ابتدا نمایش داده شوند
    result.sort((a, b) => {
        if (a.important !== b.important) {
            return b.important - a.important;
        }

        const dateA = a.date.split("/").map(Number);
        const dateB = b.date.split("/").map(Number);

        const valueA = dateA[0] * 10000 + dateA[1] * 100 + dateA[2];
        const valueB = dateB[0] * 10000 + dateB[1] * 100 + dateB[2];

        return sort === "newest"
            ? valueB - valueA
            : valueA - valueB;
    });

    return result;
}

// نمایش لیست
function renderAnnouncements() {
    const filtered = getFilteredAnnouncements();

    const grid = document.getElementById("announcementGrid");
    const empty = document.getElementById("announcementEmpty");
    const pagination = document.getElementById("announcementPagination");

    document.getElementById("resultCount").textContent =
        toPersianNumber(filtered.length);

    if (filtered.length === 0) {
        grid.innerHTML = "";
        empty.style.display = "block";
        pagination.innerHTML = "";
        renderActiveFilters();
        return;
    }

    empty.style.display = "none";

    const totalPages = Math.ceil(filtered.length / pageSize);

    if (currentPage > totalPages) {
        currentPage = totalPages;
    }

    const start = (currentPage - 1) * pageSize;
    const currentItems = filtered.slice(start, start + pageSize);

    grid.innerHTML = currentItems.map(createAnnouncementCard).join("");

    renderPagination(totalPages);
    renderActiveFilters();
}

// صفحه‌بندی
function renderPagination(totalPages) {
    const pagination = document.getElementById("announcementPagination");

    if (totalPages <= 1) {
        pagination.innerHTML = "";
        return;
    }

    let html = `
        <button class="page-btn" ${currentPage === 1 ? "disabled" : ""}
            onclick="changePage(${currentPage - 1})">
            <i class="fa-solid fa-chevron-right"></i>
        </button>
    `;

    for (let page = 1; page <= totalPages; page++) {
        html += `
            <button class="page-btn ${currentPage === page ? "active" : ""}"
                onclick="changePage(${page})">
                ${toPersianNumber(page)}
            </button>
        `;
    }

    html += `
        <button class="page-btn" ${currentPage === totalPages ? "disabled" : ""}
            onclick="changePage(${currentPage + 1})">
            <i class="fa-solid fa-chevron-left"></i>
        </button>
    `;

    pagination.innerHTML = html;
}

function changePage(page) {
    currentPage = page;
    renderAnnouncements();

    document.querySelector(".announcement-list-section").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// نمایش فیلترهای فعال
function renderActiveFilters() {
    const container = document.getElementById("activeFilters");

    const category = document.getElementById("categoryFilter").value;
    const status = document.getElementById("statusFilter").value;
    const search = document.getElementById("announcementSearch").value.trim();

    let chips = [];

    if (selectedDate) {
        chips.push(`
            <span class="filter-chip">
                تاریخ: ${formatDate(selectedDate)}
                <button onclick="clearSelectedDate()" type="button">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </span>
        `);
    }

    if (category !== "all") {
        chips.push(`
            <span class="filter-chip">
                دسته‌بندی: ${category}
                <button onclick="clearFilter('categoryFilter')" type="button">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </span>
        `);
    }

    if (status !== "all") {
        const text = status === "published" ? "منتشرشده" : "پیش‌نویس";

        chips.push(`
            <span class="filter-chip">
                وضعیت: ${text}
                <button onclick="clearFilter('statusFilter')" type="button">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </span>
        `);
    }

    if (search) {
        chips.push(`
            <span class="filter-chip">
                جست‌وجو: ${escapeHTML(search)}
                <button onclick="clearSearch()" type="button">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </span>
        `);
    }

    container.innerHTML = chips.length
        ? chips.join("")
        : `
            <span class="filter-hint">
                <i class="fa-solid fa-circle-info"></i>
                برای مشاهده اطلاعیه‌های یک روز مشخص، تاریخ موردنظر را انتخاب کنید.
            </span>
        `;
}

// پاک کردن فیلترها
function clearSelectedDate() {
    selectedDate = null;

    $("#announcementDatePicker").val("");
    document.querySelector(".filter-date").classList.remove("has-value");

    resetPage();
}

function clearFilter(id) {
    document.getElementById(id).value = "all";
    resetPage();
}

function clearSearch() {
    document.getElementById("announcementSearch").value = "";
    resetPage();
}

function resetFilters() {
    document.getElementById("announcementSearch").value = "";
    document.getElementById("categoryFilter").value = "all";
    document.getElementById("statusFilter").value = "all";
    document.getElementById("sortFilter").value = "newest";

    clearSelectedDate();
}

function resetPage() {
    currentPage = 1;
    renderAnnouncements();
}

// رفتن به صفحه جزئیات
function openAnnouncement(id) {
    window.location.href = `announcement-detail.html?id=${id}`;
}

// تقویم شمسی
function initAnnouncementDatePicker() {
    const input = $("#announcementDatePicker");

    input.persianDatepicker({
        format: "YYYY/MM/DD",
        initialValue: false,
        autoClose: true,
        observer: false,
        calendarType: "persian",

        calendar: {
            persian: {
                locale: "fa",
                showHint: true
            }
        },

        onSelect: function (unix) {
            selectedDate = new persianDate(unix).format("YYYY/MM/DD");

            document.querySelector(".filter-date").classList.add("has-value");

            resetPage();
        }
    });
}

// رویدادها
function initAnnouncementEvents() {
    document.getElementById("announcementSearch").addEventListener("input", resetPage);

    document.getElementById("categoryFilter").addEventListener("change", resetPage);

    document.getElementById("statusFilter").addEventListener("change", resetPage);

    document.getElementById("sortFilter").addEventListener("change", resetPage);

    document.getElementById("clearDateFilter").addEventListener("click", clearSelectedDate);

    document.getElementById("resetFilters").addEventListener("click", resetFilters);
}

// شروع صفحه
document.addEventListener("DOMContentLoaded", function () {
    updateStatistics();
    renderFeaturedAnnouncement();
    initAnnouncementDatePicker();
    initAnnouncementEvents();
    renderAnnouncements();
});