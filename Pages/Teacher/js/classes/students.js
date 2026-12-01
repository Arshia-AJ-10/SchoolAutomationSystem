"use strict";

/* =====================================
   Sample Classes Data
===================================== */

const classes = [
    {
        id: 1,
        name: "دهم تجربی",
        grade: "دهم",
        subject: "ریاضی",
        room: "کلاس ۱۰۱",
        code: "CL-1001",
        academicYear: "۱۴۰۵ - ۱۴۰۶",
        schedule: "شنبه و دوشنبه",
        time: "۱۰:۰۰ تا ۱۱:۳۰",
        studentsCount: 28,

        latestExam: {
            id: 101,
            title: "آزمون فصل اول ریاضی",
            date: "2026-11-11",
            average: 16.8,
            studentsCount: 28
        },

        sessions: [
            "2026-10-05",
            "2026-10-12",
            "2026-10-19",
            "2026-10-26",
            "2026-11-02",
            "2026-11-04",
            "2026-11-09",
            "2026-11-11",
            "2026-11-16",
            "2026-11-18",
            "2026-11-23",
            "2026-11-25"
        ],

        students: [
            { id: 1001, name: "علی رضایی" },
            { id: 1002, name: "محمد احمدی" },
            { id: 1003, name: "امیرحسین محمدی" },
            { id: 1004, name: "پارسا کریمی" },
            { id: 1005, name: "آرین حسینی" },
            { id: 1006, name: "امیررضا موسوی" }
        ]
    },

    {
        id: 2,
        name: "یازدهم ریاضی",
        grade: "یازدهم",
        subject: "ریاضی",
        room: "کلاس ۲۰۲",
        code: "CL-1002",
        academicYear: "۱۴۰۵ - ۱۴۰۶",
        schedule: "یکشنبه و سه‌شنبه",
        time: "۰۸:۰۰ تا ۰۹:۳۰",
        studentsCount: 24,

        latestExam: {
            id: 201,
            title: "آزمون تابع",
            date: "2026-11-13",
            average: 15.6,
            studentsCount: 24
        },

        sessions: [
            "2026-10-04",
            "2026-10-11",
            "2026-10-18",
            "2026-10-25",
            "2026-11-01",
            "2026-11-03",
            "2026-11-08",
            "2026-11-10",
            "2026-11-15",
            "2026-11-17",
            "2026-11-22",
            "2026-11-24"
        ],

        students: [
            { id: 2001, name: "محمدرضا عباسی" },
            { id: 2002, name: "سینا جعفری" },
            { id: 2003, name: "مهدی احمدی" },
            { id: 2004, name: "پارسا نادری" },
            { id: 2005, name: "امیرعلی حیدری" }
        ]
    },

    {
        id: 3,
        name: "دهم انسانی",
        grade: "دهم",
        subject: "ریاضی",
        room: "کلاس ۱۰۳",
        code: "CL-1003",
        academicYear: "۱۴۰۵ - ۱۴۰۶",
        schedule: "شنبه و چهارشنبه",
        time: "۱۲:۰۰ تا ۱۳:۳۰",
        studentsCount: 26,

        latestExam: {
            id: 301,
            title: "آزمون فصل دوم",
            date: "2026-11-15",
            average: 14.9,
            studentsCount: 26
        },

        sessions: [
            "2026-10-03",
            "2026-10-07",
            "2026-10-10",
            "2026-10-14",
            "2026-10-17",
            "2026-11-01",
            "2026-11-04",
            "2026-11-07",
            "2026-11-11",
            "2026-11-14"
        ],

        students: [
            { id: 3001, name: "علی اکبری" },
            { id: 3002, name: "حسین محمدی" },
            { id: 3003, name: "امیرحسین رضایی" },
            { id: 3004, name: "مبین کریمی" }
        ]
    },

    {
        id: 4,
        name: "دوازدهم تجربی",
        grade: "دوازدهم",
        subject: "ریاضی",
        room: "کلاس ۳۰۱",
        code: "CL-1004",
        academicYear: "۱۴۰۵ - ۱۴۰۶",
        schedule: "دوشنبه و پنجشنبه",
        time: "۰۹:۳۰ تا ۱۱:۰۰",
        studentsCount: 22,

        latestExam: {
            id: 401,
            title: "آزمون جامع ریاضی",
            date: "2026-11-18",
            average: 17.2,
            studentsCount: 22
        },

        sessions: [
            "2026-10-05",
            "2026-10-08",
            "2026-10-12",
            "2026-10-15",
            "2026-10-19",
            "2026-11-02",
            "2026-11-05",
            "2026-11-09",
            "2026-11-12",
            "2026-11-16"
        ],

        students: [
            { id: 4001, name: "آرمان حسینی" },
            { id: 4002, name: "محمد امینی" },
            { id: 4003, name: "امیرعلی مرادی" },
            { id: 4004, name: "پارسا رضایی" }
        ]
    }
];


/* =====================================
   Helpers
===================================== */

const $ = selector => document.querySelector(selector);

const toPersianDigits = value => {
    return String(value).replace(/\d/g, digit => "۰۱۲۳۴۵۶۷۸۹"[digit]);
};

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[char];
    });
}

function getDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function parseDateKey(dateKey) {
    const [year, month, day] = dateKey.split("-").map(Number);

    return new Date(year, month - 1, day);
}

function formatPersianDate(dateKey) {
    return new Intl.DateTimeFormat("fa-IR", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(parseDateKey(dateKey));
}

function formatPersianMonth(date) {
    return new Intl.DateTimeFormat("fa-IR", {
        calendar: "persian",
        month: "long",
        year: "numeric"
    }).format(date);
}

function getInitials(name) {
    const parts = name.trim().split(/\s+/);

    return parts.slice(0, 2).map(part => part[0]).join("");
}


/* =====================================
   Get Selected Class
===================================== */

const params = new URLSearchParams(window.location.search);
const classId = Number(params.get("class"));

const currentClass = classes.find(item => item.id === classId);

if (!currentClass) {
    window.location.replace("classes.html");
}


/* =====================================
   Class Information
===================================== */

function renderClassInfo() {
    if (!currentClass) return;

    const fields = {
        className: currentClass.name,
        classSubtitle: `${currentClass.subject} · ${currentClass.room}`,
        classCode: currentClass.code,
        classGrade: currentClass.grade,
        classSubject: currentClass.subject,
        classRoom: currentClass.room,
        academicYear: currentClass.academicYear,
        classSchedule: currentClass.schedule,
        classTime: currentClass.time,
        totalStudents: toPersianDigits(currentClass.studentsCount),
        totalSessions: toPersianDigits(currentClass.sessions.length),
        calendarSessionCount: `${toPersianDigits(currentClass.sessions.length)} جلسه`
    };

    Object.entries(fields).forEach(([id, value]) => {
        const element = document.getElementById(id);

        if (!element) {
            console.error(`Missing HTML element: #${id}`);
            return;
        }

        element.textContent = value;
    });
}

/* =====================================
   Latest Exam
===================================== */

function renderLatestExam() {
    if (!currentClass) return;

    const exam = currentClass.latestExam;
    const examLink = $("#latestExamLink");

    if (!exam) {
        $("#latestExamTitle").textContent = "آزمونی ثبت نشده است";
        $("#latestExamDescription").textContent =
            "هنوز آزمونی برای این کلاس ثبت نشده است";

        $("#latestExamDate").textContent = "—";
        $("#latestExamAverage").textContent = "—";
        $("#latestExamScore").textContent = "—";

        examLink.removeAttribute("href");
        examLink.classList.add("disabled");

        return;
    }

    const average = Number(exam.average).toFixed(1);

    $("#latestExamTitle").textContent = exam.title;

    $("#latestExamDescription").textContent =
        `${toPersianDigits(exam.studentsCount)} دانش‌آموز · نمره از ۲۰`;

    $("#latestExamDate").textContent =
        formatPersianDate(exam.date);

    $("#latestExamAverage").textContent =
        toPersianDigits(average);

    $("#latestExamScore").textContent =
        toPersianDigits(average);

    // Exam details URL
    const examUrl = new URL(
        "../Exam/exam-details.html",
        window.location.href
    );

    examUrl.searchParams.set("class", currentClass.id);
    examUrl.searchParams.set("exam", exam.id);

    examLink.href = examUrl.href;
}


/* =====================================
   Calendar
===================================== */

const calendarDays = $("#calendarDays");
const calendarMonth = $("#calendarMonth");

const calendarPrev = $("#calendarPrev");
const calendarNext = $("#calendarNext");

const today = new Date();

let displayedMonth = new Date(
    today.getFullYear(),
    today.getMonth(),
    1
);

const sessionDates = new Set(currentClass?.sessions || []);

function renderCalendar() {
    if (!currentClass) return;

    calendarDays.innerHTML = "";

    calendarMonth.textContent = formatPersianMonth(displayedMonth);

    const year = displayedMonth.getFullYear();
    const month = displayedMonth.getMonth();

    const firstDay = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Saturday = 0
    const startOffset = (firstDay.getDay() + 1) % 7;

    for (let i = 0; i < startOffset; i++) {
        const empty = document.createElement("span");
        empty.className = "calendar-day empty";

        calendarDays.appendChild(empty);
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        const dateKey = getDateKey(date);

        const isToday = dateKey === getDateKey(today);
        const isSession = sessionDates.has(dateKey);

        const isFuture = date > new Date(
            today.getFullYear(),
            today.getMonth(),
            today.getDate()
        );

        const button = document.createElement("button");

        button.type = "button";
        button.className = "calendar-day";

        button.textContent = new Intl.DateTimeFormat("fa-IR", {
            day: "numeric"
        }).format(date);

        if (isToday) {
            button.classList.add("today");
        }

        if (isSession) {
            button.classList.add("has-session");

            button.title = `مشاهده گزارش جلسه ${formatPersianDate(dateKey)}`;

            button.setAttribute(
                "aria-label",
                `گزارش جلسه ${formatPersianDate(dateKey)}`
            );

            button.addEventListener("click", () => {
                openSessionReport(dateKey);
            });
        }

        if (isFuture) {
            button.classList.add("future");
            button.disabled = true;
        }

        calendarDays.appendChild(button);
    }

    updateCalendarNavigation();
}

function updateCalendarNavigation() {
    const currentMonth = new Date(
        today.getFullYear(),
        today.getMonth(),
        1
    );

    const nextMonth = new Date(
        displayedMonth.getFullYear(),
        displayedMonth.getMonth() + 1,
        1
    );

    calendarNext.disabled = nextMonth > currentMonth;
}

function changeCalendarMonth(direction) {
    displayedMonth = new Date(
        displayedMonth.getFullYear(),
        displayedMonth.getMonth() + direction,
        1
    );

    renderCalendar();
}

calendarPrev.addEventListener("click", () => {
    changeCalendarMonth(-1);
});

calendarNext.addEventListener("click", () => {
    if (calendarNext.disabled) return;

    changeCalendarMonth(1);
});


/* =====================================
   Daily Session Report Navigation
===================================== */

function openSessionReport(dateKey) {
    const reportUrl = new URL(
        "../Reports/daily-report.html",
        window.location.href
    );

    reportUrl.searchParams.set("class", currentClass.id);
    reportUrl.searchParams.set("date", dateKey);

    window.location.href = reportUrl.href;
}


/* =====================================
   Students
===================================== */

const studentsList = $("#studentsList");
const studentSearch = $("#studentSearch");
const clearSearch = $("#clearSearch");
const studentsEmpty = $("#studentsEmpty");

function getStudentDetailsUrl(student) {
    const studentUrl = new URL(
        "../Students/student-details.html",
        window.location.href
    );

    studentUrl.searchParams.set("student", student.id);
    studentUrl.searchParams.set("class", currentClass.id);

    return studentUrl.href;
}

function renderStudents(searchValue = "") {
    if (!currentClass) return;

    const search = searchValue.trim().toLowerCase();

    const filteredStudents = currentClass.students.filter(student => {
        return (
            student.name.toLowerCase().includes(search) ||
            String(student.id).includes(search)
        );
    });

    studentsList.innerHTML = "";

    filteredStudents.forEach(student => {
        const card = document.createElement("a");

        card.className = "student-card";
        card.href = getStudentDetailsUrl(student);

        card.innerHTML = `
            <div class="student-avatar">
                ${escapeHTML(getInitials(student.name))}
            </div>

            <div class="student-info">
                <strong>${escapeHTML(student.name)}</strong>
                <span>کد دانش‌آموزی</span>
            </div>

            <span class="student-number">
                ${escapeHTML(toPersianDigits(student.id))}
            </span>

            <i class="fa-regular fa-chevron-left student-arrow"></i>
        `;

        studentsList.appendChild(card);
    });

    studentsEmpty.hidden = filteredStudents.length !== 0;

    $("#studentsCount").textContent =
        `${toPersianDigits(filteredStudents.length)} مورد از ` +
        `${toPersianDigits(currentClass.studentsCount)} دانش‌آموز`;

    clearSearch.classList.toggle("show", search.length > 0);
}

studentSearch.addEventListener("input", event => {
    renderStudents(event.target.value);
});

clearSearch.addEventListener("click", () => {
    studentSearch.value = "";
    renderStudents();

    studentSearch.focus();
});


/* =====================================
   Initialize
===================================== */

if (currentClass) {
    renderClassInfo();
    renderLatestExam();
    renderCalendar();
    renderStudents();
}