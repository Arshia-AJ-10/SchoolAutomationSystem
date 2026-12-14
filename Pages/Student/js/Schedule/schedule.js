const calendarDays = document.getElementById("calendarDays");
const calendarMonth = document.getElementById("calendarMonth");

const todayDateElement = document.getElementById("todayDate");
const tomorrowDateElement = document.getElementById("tomorrowDate");

const todayEventsElement = document.getElementById("todayEvents");
const tomorrowEventsElement = document.getElementById("tomorrowEvents");

const todayDetailButton = document.getElementById("todayDetailButton");
const tomorrowDetailButton = document.getElementById("tomorrowDetailButton");

const previousMonthButton = document.getElementById("previousMonth");
const nextMonthButton = document.getElementById("nextMonth");

const upcomingExamsList = document.getElementById("upcomingExamsList");

/* Formatters */

const persianFormatter = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  year: "numeric",
  month: "numeric",
  day: "numeric",
});

const persianDateFormatter = new Intl.DateTimeFormat("fa-IR", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

const persianMonthFormatter = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  month: "long",
  year: "numeric",
});

const weekdays = [
  "یکشنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
  "پنجشنبه",
  "جمعه",
  "شنبه",
];

/* Sample Weekly Schedule */

const weeklySchedule = {
  0: [
    { time: "08:00", title: "ریاضی", teacher: "آقای محمدی" },
    { time: "09:30", title: "علوم", teacher: "خانم احمدی" },
    { time: "11:00", title: "فارسی", teacher: "خانم رضایی" },
  ],

  1: [
    { time: "08:00", title: "زبان انگلیسی", teacher: "آقای کریمی" },
    { time: "09:30", title: "مطالعات اجتماعی", teacher: "خانم موسوی" },
    { time: "11:00", title: "ریاضی", teacher: "آقای محمدی" },
  ],

  2: [
    { time: "08:00", title: "علوم", teacher: "خانم احمدی" },
    { time: "09:30", title: "ریاضی", teacher: "آقای محمدی" },
    { time: "11:00", title: "ورزش", teacher: "آقای حسینی" },
  ],

  3: [
    { time: "08:00", title: "فارسی", teacher: "خانم رضایی" },
    { time: "09:30", title: "زبان انگلیسی", teacher: "آقای کریمی" },
    { time: "11:00", title: "مطالعات اجتماعی", teacher: "خانم موسوی" },
  ],

  4: [
    { time: "08:00", title: "ریاضی", teacher: "آقای محمدی" },
    { time: "09:30", title: "علوم", teacher: "خانم احمدی" },
  ],

  5: [],

  6: [
    { time: "08:00", title: "مطالعات اجتماعی", teacher: "خانم موسوی" },
    { time: "09:30", title: "فارسی", teacher: "خانم رضایی" },
    { time: "11:00", title: "زبان انگلیسی", teacher: "آقای کریمی" },
  ],
};

/* Sample Exams
   تاریخ‌ها نمونه هستند و بعداً از API دریافت می‌شوند.
*/

const exams = [
  {
    date: "2026-12-16",
    title: "آزمون ریاضی",
    subject: "ریاضی",
    time: "08:00",
  },
  {
    date: "2026-12-19",
    title: "آزمون علوم",
    subject: "علوم",
    time: "09:30",
  },
  {
    date: "2026-12-23",
    title: "آزمون زبان انگلیسی",
    subject: "زبان انگلیسی",
    time: "10:00",
  },
  {
    date: "2026-12-27",
    title: "آزمون فارسی",
    subject: "فارسی",
    time: "08:00",
  },
];

/* Date Helpers */

function normalizeDate(date) {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    12
  );
}

function toEnglishDigits(value) {
  return String(value)
    .replace(/[۰-۹]/g, (digit) =>
      String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
    )
    .replace(/[٠-٩]/g, (digit) =>
      String("٠١٢٣٤٥٦٧٨٩".indexOf(digit))
    );
}

function getDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function parseLocalDate(dateString) {
  const [year, month, day] = dateString.split("-").map(Number);

  return normalizeDate(new Date(year, month - 1, day));
}

function getPersianParts(date) {
  const parts = persianFormatter.formatToParts(date);

  return {
    year: Number(
      toEnglishDigits(parts.find((part) => part.type === "year").value)
    ),
    month: Number(
      toEnglishDigits(parts.find((part) => part.type === "month").value)
    ),
    day: Number(
      toEnglishDigits(parts.find((part) => part.type === "day").value)
    ),
  };
}

function isSamePersianMonth(firstDate, secondDate) {
  const first = getPersianParts(firstDate);
  const second = getPersianParts(secondDate);

  return first.year === second.year && first.month === second.month;
}

/* Persian Calendar */

function getPersianMonthStart(date) {
  const current = normalizeDate(date);

  for (let i = 0; i < 31; i++) {
    const previous = new Date(current);
    previous.setDate(previous.getDate() - 1);

    if (!isSamePersianMonth(current, previous)) {
      break;
    }

    current.setDate(current.getDate() - 1);
  }

  return current;
}

function getPersianMonthDays(date) {
  const start = getPersianMonthStart(date);
  const days = [];

  const current = new Date(start);

  for (let i = 0; i < 32; i++) {
    if (!isSamePersianMonth(start, current)) {
      break;
    }

    days.push(new Date(current));
    current.setDate(current.getDate() + 1);
  }

  return {
    start,
    days,
  };
}

/* Schedule Helpers */

function getEventsForDate(date) {
  return weeklySchedule[date.getDay()] || [];
}

function getExamsForDate(date) {
  const dateKey = getDateKey(date);

  return exams.filter((exam) => exam.date === dateKey);
}

function hasEvents(date) {
  return (
    getEventsForDate(date).length > 0 ||
    getExamsForDate(date).length > 0
  );
}

function createDetailUrl(date) {
  return `day-detail.html?date=${getDateKey(date)}`;
}

/* Today and Tomorrow */

function renderDailyEvents(container, date) {
  const events = getEventsForDate(date);

  if (!events.length) {
    container.innerHTML = `
      <div class="no-daily-event">
        برنامه کلاسی برای این روز ثبت نشده است.
      </div>
    `;
    return;
  }

  container.innerHTML = events
    .slice(0, 3)
    .map(
      (event) => `
        <div class="daily-event">
          <span class="daily-event-time">${event.time}</span>

          <div class="daily-event-info">
            <strong>${event.title}</strong>
            <span>${event.teacher}</span>
          </div>
        </div>
      `
    )
    .join("");
}

function renderTodayAndTomorrow() {
  const today = normalizeDate(new Date());

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  todayDateElement.textContent = persianDateFormatter.format(today);
  tomorrowDateElement.textContent = persianDateFormatter.format(tomorrow);

  renderDailyEvents(todayEventsElement, today);
  renderDailyEvents(tomorrowEventsElement, tomorrow);

  todayDetailButton.addEventListener("click", () => {
    window.location.href = createDetailUrl(today);
  });

  tomorrowDetailButton.addEventListener("click", () => {
    window.location.href = createDetailUrl(tomorrow);
  });
}

/* Upcoming Exams */

function renderUpcomingExams() {
  const today = normalizeDate(new Date());

  const upcomingExams = exams
    .filter((exam) => parseLocalDate(exam.date) >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 4);

  if (!upcomingExams.length) {
    upcomingExamsList.innerHTML = `
      <div class="no-upcoming-exams">
        آزمون آینده‌ای ثبت نشده است.
      </div>
    `;
    return;
  }

  upcomingExamsList.innerHTML = upcomingExams
    .map((exam) => {
      const examDate = parseLocalDate(exam.date);
      const persianParts = getPersianParts(examDate);

      return `
        <article class="upcoming-exam-card">
          <div class="exam-date-box">
            <strong>${persianParts.day.toLocaleString("fa-IR")}</strong>
            <span>${persianMonthFormatter.format(examDate).split(" ")[0]}</span>
          </div>

          <div class="exam-info">
            <h3>${exam.title}</h3>
            <p>${exam.subject}</p>
            <small>
              <i class="fa-regular fa-clock"></i>
              <span>${persianDateFormatter.format(examDate)}</span>
            </small>
          </div>
        </article>
      `;
    })
    .join("");
}

/* Calendar */

let selectedDate = normalizeDate(new Date());
let currentMonthDate = normalizeDate(new Date());

function renderCalendar() {
  const { start, days } = getPersianMonthDays(currentMonthDate);

  calendarMonth.textContent = persianMonthFormatter.format(start);

  // تقویم از شنبه شروع می‌شود.
  const firstDayOffset = (start.getDay() + 1) % 7;

  const todayKey = getDateKey(normalizeDate(new Date()));
  const selectedKey = selectedDate
    ? getDateKey(selectedDate)
    : "";

  let html = "";

  // خانه‌های خالی قبل از روز اول ماه
  for (let i = 0; i < firstDayOffset; i++) {
    html += `<div class="calendar-day empty-day"></div>`;
  }

  // روزهای ماه
  days.forEach((date) => {
    const dateKey = getDateKey(date);

    const isToday = dateKey === todayKey;
    const isSelected = dateKey === selectedKey;
    const eventExists = hasEvents(date);

    const classes = [
      "calendar-day",
      isToday ? "today" : "",
      isSelected ? "selected" : "",
      eventExists ? "has-event" : "",
    ]
      .filter(Boolean)
      .join(" ");

    const dayNumber = getPersianParts(date).day.toLocaleString("fa-IR");

    html += `
      <button
        type="button"
        class="${classes}"
        data-date="${dateKey}"
        aria-label="${persianDateFormatter.format(date)}"
      >
        ${dayNumber}
      </button>
    `;
  });

  calendarDays.innerHTML = html;

  // انتخاب روز و ورود به صفحه گزارش
  calendarDays
    .querySelectorAll(".calendar-day[data-date]")
    .forEach((button) => {
      button.addEventListener("click", () => {
        const selected = parseLocalDate(button.dataset.date);

        selectedDate = selected;

        window.location.href = createDetailUrl(selected);
      });
    });
}

/* Calendar Navigation */

previousMonthButton.addEventListener("click", () => {
  currentMonthDate = new Date(
    currentMonthDate.getFullYear(),
    currentMonthDate.getMonth() - 1,
    15,
    12
  );

  selectedDate = null;

  renderCalendar();
});

nextMonthButton.addEventListener("click", () => {
  currentMonthDate = new Date(
    currentMonthDate.getFullYear(),
    currentMonthDate.getMonth() + 1,
    15,
    12
  );

  selectedDate = null;

  renderCalendar();
});

/* Initial Render */

renderTodayAndTomorrow();
renderUpcomingExams();
renderCalendar();