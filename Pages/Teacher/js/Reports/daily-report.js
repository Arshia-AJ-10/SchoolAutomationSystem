"use strict";

/* =====================================================
   Helpers
===================================================== */

const $ = (selector) => document.querySelector(selector);

function setText(id, value) {
  const element = document.getElementById(id);

  if (element) {
    element.textContent = value ?? "";
  }
}

function toPersianDigits(value) {
  return String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[digit]);
}

function escapeHTML(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[char],
  );
}

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
}

function formatPersianDate(dateString) {
  const date = new Date(`${dateString}T12:00:00`);

  if (Number.isNaN(date.getTime())) {
    return dateString;
  }

  return new Intl.DateTimeFormat("fa-IR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

/* =====================================================
   URL Parameters
===================================================== */

const params = new URLSearchParams(window.location.search);

const classId = params.get("class") || "1";
const selectedDate = params.get("date") || "2026-11-11";

/* =====================================================
   Mock Class Data
===================================================== */

const classes = {
  1: {
    id: 1,
    name: "پنجم الف",
    grade: "پایه پنجم",
    subject: "ریاضی",
    room: "کلاس ۱۰۱",
    code: "MATH-501",
    academicYear: "۱۴۰۵ - ۱۴۰۶",
    time: "۱۰:۰۰ تا ۱۱:۳۰",
    teacher: "معلم کلاس",

    lesson: {
      title: "کسرها و مقایسه آن‌ها",
      description:
        "آموزش مفهوم کسر، صورت و مخرج و روش مقایسه کسرها با استفاده از مثال‌های کاربردی و تمرین‌های کتاب درسی.",
      pages: "۴۲ تا ۴۶",
      duration: "۶۰ دقیقه",
      activity: "تدریس و حل تمرین",
      tags: ["آموزش مفهومی", "حل تمرین", "فعالیت گروهی"],
    },

    homework: {
      title: "حل تمرین‌های صفحه ۴۷",
      description:
        "تمرین‌های مشخص‌شده در دفتر ریاضی حل شوند و پاسخ‌ها در جلسه بعد بررسی خواهند شد.",
      deadline: "تا جلسه بعد",
    },

    notes: {
      general:
        "مشارکت دانش‌آموزان در حل تمرین‌ها مناسب بود و بیشتر دانش‌آموزان مفهوم درس را به‌خوبی فرا گرفتند.",
      followUp: "نیاز است مبحث مقایسه کسرها در جلسه آینده مجدداً مرور شود.",
      additional: "مورد خاص دیگری برای این جلسه ثبت نشده است.",
    },
  },

  2: {
    id: 2,
    name: "ششم ب",
    grade: "پایه ششم",
    subject: "علوم تجربی",
    room: "آزمایشگاه",
    code: "SCI-602",
    academicYear: "۱۴۰۵ - ۱۴۰۶",
    time: "۰۸:۰۰ تا ۰۹:۳۰",
    teacher: "معلم کلاس",

    lesson: {
      title: "انرژی و تبدیل‌های آن",
      description:
        "بررسی انواع انرژی و آشنایی با تبدیل انرژی از یک شکل به شکل دیگر همراه با مثال‌های روزمره.",
      pages: "۳۵ تا ۴۰",
      duration: "۷۰ دقیقه",
      activity: "تدریس و آزمایش",
      tags: ["آموزش مفهومی", "آزمایش", "پرسش و پاسخ"],
    },

    homework: {
      title: "پاسخ به پرسش‌های درس انرژی",
      description:
        "پرسش‌های پایان فصل پاسخ داده شوند و یک نمونه از تبدیل انرژی در زندگی روزمره نوشته شود.",
      deadline: "جلسه آینده",
    },

    notes: {
      general: "دانش‌آموزان در فعالیت آزمایشگاهی مشارکت خوبی داشتند.",
      followUp: "مفهوم انرژی پتانسیل و جنبشی نیاز به تمرین بیشتری دارد.",
      additional: "وسایل آزمایش برای جلسه بعد آماده شود.",
    },
  },

  3: {
    id: 3,
    name: "چهارم الف",
    grade: "پایه چهارم",
    subject: "فارسی",
    room: "کلاس ۲۰۲",
    code: "PER-401",
    academicYear: "۱۴۰۵ - ۱۴۰۶",
    time: "۱۱:۰۰ تا ۱۲:۳۰",
    teacher: "معلم کلاس",

    lesson: {
      title: "درک مطلب و واژگان",
      description:
        "خواندن متن درس، بررسی واژگان جدید و تمرین درک مطلب و پاسخ‌گویی به پرسش‌ها.",
      pages: "۲۸ تا ۳۲",
      duration: "۵۵ دقیقه",
      activity: "روخوانی و تمرین",
      tags: ["روخوانی", "واژگان", "درک مطلب"],
    },

    homework: {
      title: "نوشتن واژگان جدید",
      description:
        "واژگان جدید درس در دفتر نوشته شوند و برای هر کلمه یک جمله ساخته شود.",
      deadline: "تا جلسه بعد",
    },

    notes: {
      general: "روخوانی دانش‌آموزان نسبت به جلسات گذشته بهتر شده است.",
      followUp: "تمرین جمله‌سازی در جلسه بعد ادامه پیدا کند.",
      additional: "چند دانش‌آموز نیاز به تمرین بیشتر در روخوانی دارند.",
    },
  },

  4: {
    id: 4,
    name: "هفتم الف",
    grade: "پایه هفتم",
    subject: "زبان انگلیسی",
    room: "کلاس ۳۰۱",
    code: "ENG-701",
    academicYear: "۱۴۰۵ - ۱۴۰۶",
    time: "۰۹:۰۰ تا ۱۰:۳۰",
    teacher: "معلم کلاس",

    lesson: {
      title: "Present Simple",
      description:
        "آموزش زمان حال ساده، ساختار جملات مثبت و منفی و کاربرد آن در مکالمات روزمره.",
      pages: "۱۸ تا ۲۲",
      duration: "۶۵ دقیقه",
      activity: "تدریس و مکالمه",
      tags: ["Grammar", "Speaking", "تمرین گروهی"],
    },

    homework: {
      title: "نوشتن ۱۰ جمله با Present Simple",
      description: "ده جمله مثبت و منفی با زمان حال ساده نوشته شود.",
      deadline: "جلسه آینده",
    },

    notes: {
      general: "مشارکت در فعالیت مکالمه مناسب بود.",
      followUp: "ساختار جملات منفی مجدداً تمرین شود.",
      additional: "تمرین مکالمه در ابتدای جلسه آینده انجام شود.",
    },
  },
};

/* =====================================================
   Students
===================================================== */

const studentNames = [
  "آراد محمدی",
  "امیرعلی رضایی",
  "پارسا احمدی",
  "علیرضا کریمی",
  "محمدحسین حسینی",
  "آرین جعفری",
  "سامیار مرادی",
  "مهدی صادقی",
  "امیرمحمد کاظمی",
  "بردیا اکبری",
  "ماهان نوری",
  "طاها اسماعیلی",
  "ابوالفضل حیدری",
  "کیان رستمی",
  "سینا موسوی",
  "آریا رحیمی",
  "محمدطاها یوسفی",
  "پارسا شریفی",
  "امیرعباس ملکی",
  "رادین عباسی",
  "نیما قاسمی",
  "محمدرضا ابراهیمی",
  "یاسین مرادی",
  "اشکان کریمی",
  "عرفان احمدی",
  "مبین حاتمی",
  "دانیال رضایی",
  "شایان جعفری",
];

const statusLabels = {
  present: "حاضر",
  absent: "غایب",
  late: "با تأخیر",
  excused: "غیبت موجه",
};

const statusIcons = {
  present: "fa-solid fa-check",
  absent: "fa-solid fa-xmark",
  late: "fa-regular fa-clock",
  excused: "fa-solid fa-file-circle-check",
};

const homeworkLabels = {
  completed: "انجام‌شده",
  incomplete: "انجام‌نشده",
  unchecked: "بررسی‌نشده",
};

/*
    داده‌های نمونه:
    برای هر تاریخ و کلاس وضعیت‌ها ثابت می‌مانند.
    در نسخه API این قسمت با اطلاعات واقعی جایگزین می‌شود.
*/

function createStudents(id, date) {
  const seed = [...`${id}-${date}`].reduce(
    (total, char) => total + char.charCodeAt(0),
    0,
  );

  const statusPattern = [
    "present",
    "present",
    "absent",
    "present",
    "present",
    "late",
    "present",
    "present",
    "present",
    "present",
    "present",
    "absent",
    "present",
    "present",
    "present",
    "present",
    "late",
    "present",
    "present",
    "present",
    "present",
    "present",
    "present",
    "excused",
    "present",
    "present",
    "present",
    "present",
  ];

  const homeworkPattern = [
    "completed",
    "completed",
    "incomplete",
    "completed",
    "incomplete",
    "completed",
    "completed",
    "unchecked",
    "completed",
    "completed",
    "incomplete",
    "completed",
    "completed",
    "unchecked",
    "completed",
    "completed",
    "incomplete",
    "completed",
    "completed",
    "unchecked",
    "completed",
    "completed",
    "incomplete",
    "completed",
    "completed",
    "completed",
    "unchecked",
    "completed",
  ];

  return studentNames.map((name, index) => {
    const statusIndex = (index + seed) % statusPattern.length;
    const homeworkIndex = (index + seed) % homeworkPattern.length;

    const status = statusPattern[statusIndex];
    const homework = homeworkPattern[homeworkIndex];

    let attendanceNote = "حضور به‌موقع";

    if (status === "absent") {
      attendanceNote = "غیبت ثبت‌شده";
    } else if (status === "late") {
      attendanceNote = `${toPersianDigits(5 + (index % 3) * 5)} دقیقه تأخیر`;
    } else if (status === "excused") {
      attendanceNote = "غیبت با ارائه مدرک";
    }

    let note = "مشارکت مناسب در کلاس";

    if (status === "absent") {
      note = "نیازمند پیگیری وضعیت غیبت";
    } else if (status === "late") {
      note = "ورود با تأخیر به کلاس";
    } else if (status === "excused") {
      note = "غیبت موجه ثبت شده است";
    } else if (index % 5 === 0) {
      note = "نیاز به تمرین بیشتر";
    }

    const evaluation =
      status === "absent" || status === "excused"
        ? null
        : 12 + ((index + seed) % 9);

    return {
      id: 1001 + index,
      name,
      number: index + 1,
      status,
      homework,
      evaluation,
      attendanceNote,
      note,
    };
  });
}

/* =====================================================
   Current Report
===================================================== */

const currentClass = classes[classId];

if (!currentClass) {
  window.location.replace("../Classes/classes.html");
}

const students = currentClass ? createStudents(classId, selectedDate) : [];

let currentFilter = "all";
let searchQuery = "";

/* =====================================================
   Attendance Counts
===================================================== */

function getAttendanceCounts() {
  return {
    present: students.filter((item) => item.status === "present").length,
    absent: students.filter((item) => item.status === "absent").length,
    late: students.filter((item) => item.status === "late").length,
    excused: students.filter((item) => item.status === "excused").length,
  };
}

function getHomeworkCounts() {
  return {
    completed: students.filter((item) => item.homework === "completed").length,
    incomplete: students.filter((item) => item.homework === "incomplete")
      .length,
    unchecked: students.filter((item) => item.homework === "unchecked").length,
  };
}

/* =====================================================
   Render Header Information
===================================================== */

function renderReportHeader() {
  setText("reportClassName", currentClass.name);
  setText(
    "reportClassSubtitle",
    `${currentClass.subject} · ${currentClass.grade}`,
  );

  setText("reportDate", formatPersianDate(selectedDate));
  setText("reportTime", currentClass.time);
  setText("reportRoom", currentClass.room);
  setText("reportClassCode", currentClass.code);
  setText("reportAcademicYear", currentClass.academicYear);
  setText("reportTeacherName", currentClass.teacher);

  const backLink = document.getElementById("backToClass");

  if (backLink) {
    backLink.href = `../Classes/students.html?class=${encodeURIComponent(classId)}`;
  }
}

/* =====================================================
   Render Attendance
===================================================== */

function renderAttendance() {
  const counts = getAttendanceCounts();

  const total = students.length;
  const attended = counts.present + counts.late;

  const percentage = total ? Math.round((attended / total) * 100) : 0;

  setText("totalStudents", toPersianDigits(total));
  setText("presentCount", toPersianDigits(counts.present));
  setText("absentCount", toPersianDigits(counts.absent));
  setText("lateCount", toPersianDigits(counts.late));
  setText("excusedCount", toPersianDigits(counts.excused));

  setText("attendancePercentage", `${toPersianDigits(percentage)}٪`);
  setText(
    "attendanceDescription",
    `${toPersianDigits(attended)} نفر از ${toPersianDigits(total)} دانش‌آموز در کلاس حضور داشتند.`,
  );

  const progress = document.getElementById("attendanceProgress");

  if (progress) {
    progress.style.width = `${percentage}%`;
  }

  setText("filterAllCount", toPersianDigits(total));
  setText("filterPresentCount", toPersianDigits(counts.present));
  setText("filterAbsentCount", toPersianDigits(counts.absent));
  setText("filterLateCount", toPersianDigits(counts.late));
  setText("filterExcusedCount", toPersianDigits(counts.excused));

  setText("studentsListCount", `${toPersianDigits(total)} نفر`);
  setText(
    "studentsReportSubtitle",
    `گزارش کامل وضعیت ${toPersianDigits(total)} دانش‌آموز در این جلسه`,
  );
}

/* =====================================================
   Render Lesson
===================================================== */

function renderLesson() {
  const lesson = currentClass.lesson;

  setText("lessonTitle", lesson.title);
  setText("lessonDescription", lesson.description);
  setText("lessonPages", lesson.pages);
  setText("lessonDuration", lesson.duration);
  setText("lessonActivity", lesson.activity);

  const tags = document.getElementById("lessonTags");

  if (tags) {
    tags.innerHTML = lesson.tags
      .map((tag) => `<span>${escapeHTML(tag)}</span>`)
      .join("");
  }
}

/* =====================================================
   Render Homework
===================================================== */

function renderHomework() {
  const homework = currentClass.homework;
  const counts = getHomeworkCounts();

  setText("homeworkTitle", homework.title);
  setText("homeworkDescription", homework.description);
  setText("homeworkDeadline", homework.deadline);

  setText("homeworkAssignedCount", `${toPersianDigits(students.length)} نفر`);

  setText("homeworkCompleted", toPersianDigits(counts.completed));
  setText("homeworkIncomplete", toPersianDigits(counts.incomplete));
  setText("homeworkUnchecked", toPersianDigits(counts.unchecked));
}

/* =====================================================
   Student Templates
===================================================== */

function getStatusHTML(status) {
  return `
        <span class="status-badge">
            <i class="${statusIcons[status]}"></i>
            ${statusLabels[status]}
        </span>
    `;
}

function getHomeworkHTML(status) {
  return `
        <span class="homework-badge">
            ${homeworkLabels[status]}
        </span>
    `;
}

function getEvaluationHTML(student) {
  if (student.evaluation === null) {
    return "—";
  }

  return `${toPersianDigits(student.evaluation)} از ۲۰`;
}

function getStudentTableHTML(student) {
  return `
        <tr>
            <td>
                <div class="student-name-cell">
                    <div class="student-table-avatar">
                        ${escapeHTML(getInitials(student.name))}
                    </div>

                    <div>
                        <strong>${escapeHTML(student.name)}</strong>
                        <small>شماره ${toPersianDigits(student.number)}</small>
                    </div>
                </div>
            </td>

            <td>
                ${getStatusHTML(student.status)}
                <div style="font-size:9px;margin-top:5px;color:var(--text-muted,#999)">
                    ${escapeHTML(student.attendanceNote)}
                </div>
            </td>

            <td>${getHomeworkHTML(student.homework)}</td>

            <td>
                <span class="student-evaluation">
                    ${getEvaluationHTML(student)}
                </span>
            </td>

            <td>
                <span class="student-description">
                    ${escapeHTML(student.note)}
                </span>
            </td>
        </tr>
    `;
}

function getStudentMobileHTML(student) {
  return `
        <article class="student-mobile-card">
            <div class="student-mobile-top">
                <div class="student-mobile-info">
                    <div class="student-table-avatar">
                        ${escapeHTML(getInitials(student.name))}
                    </div>

                    <div>
                        <strong>${escapeHTML(student.name)}</strong>
                        <small>شماره ${toPersianDigits(student.number)}</small>
                    </div>
                </div>

                ${getStatusHTML(student.status)}
            </div>

            <div class="student-mobile-details">
                <div class="student-mobile-detail">
                    <span>وضعیت تکلیف</span>
                    <strong>${homeworkLabels[student.homework]}</strong>
                </div>

                <div class="student-mobile-detail">
                    <span>ارزیابی کلاسی</span>
                    <strong>${getEvaluationHTML(student)}</strong>
                </div>

                <div class="student-mobile-detail">
                    <span>وضعیت حضور</span>
                    <strong>${escapeHTML(student.attendanceNote)}</strong>
                </div>

                <div class="student-mobile-detail student-mobile-note">
                    <span>توضیحات معلم</span>
                    <strong>${escapeHTML(student.note)}</strong>
                </div>
            </div>
        </article>
    `;
}

/* =====================================================
   Render Students
===================================================== */

function renderStudents() {
  const filteredStudents = students.filter((student) => {
    const matchesFilter =
      currentFilter === "all" || student.status === currentFilter;

    const normalizedSearch = searchQuery.toLowerCase();

    const matchesSearch =
      student.name.toLowerCase().includes(normalizedSearch) ||
      String(student.number).includes(searchQuery) ||
      String(student.id).includes(searchQuery);

    return matchesFilter && matchesSearch;
  });

  const tableBody = document.getElementById("studentsReportList");
  const mobileList = document.getElementById("studentsMobileList");
  const emptyState = document.getElementById("studentsEmpty");

  if (tableBody) {
    tableBody.innerHTML = filteredStudents.map(getStudentTableHTML).join("");
  }

  if (mobileList) {
    mobileList.innerHTML = filteredStudents.map(getStudentMobileHTML).join("");
  }

  if (emptyState) {
    emptyState.hidden = filteredStudents.length !== 0;
  }

  if (mobileList) {
    mobileList.style.display = filteredStudents.length === 0 ? "none" : "";
  }
}

/* =====================================================
   Render Notes
===================================================== */

function renderNotes() {
  setText("classGeneralNote", currentClass.notes.general);
  setText("followUpNote", currentClass.notes.followUp);
  setText("additionalNote", currentClass.notes.additional);
}

/* =====================================================
   Search and Filters
===================================================== */

function setupFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      currentFilter = button.dataset.filter;
      renderStudents();
    });
  });

  const searchInput = document.getElementById("studentSearch");
  const clearButton = document.getElementById("clearSearch");

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      searchQuery = event.target.value.trim();

      if (clearButton) {
        clearButton.classList.toggle("visible", searchQuery.length > 0);
      }

      renderStudents();
    });
  }

  if (clearButton) {
    clearButton.addEventListener("click", () => {
      if (searchInput) {
        searchInput.value = "";
      }

      searchQuery = "";
      clearButton.classList.remove("visible");

      renderStudents();
    });
  }
}

/* =====================================================
   Print
===================================================== */

function setupPrint() {
  const button = document.getElementById("printReport");

  if (button) {
    button.addEventListener("click", () => {
      window.print();
    });
  }
}

/* =====================================================
   Initialize
===================================================== */

function initializeReport() {
  if (!currentClass) {
    return;
  }

  renderReportHeader();
  renderAttendance();
  renderLesson();
  renderHomework();
  renderNotes();

  setupFilters();
  setupPrint();

  renderStudents();
}

initializeReport();
