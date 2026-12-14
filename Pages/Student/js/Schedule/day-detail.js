const dayWeekday = document.getElementById("dayWeekday");
const dayDate = document.getElementById("dayDate");

const classCount = document.getElementById("classCount");
const examCount = document.getElementById("examCount");
const disciplineCount = document.getElementById("disciplineCount");

const classesList = document.getElementById("classesList");
const examsList = document.getElementById("examsList");
const disciplineList = document.getElementById("disciplineList");
const dailyReportContent = document.getElementById("dailyReportContent");

const persianDateFormatter = new Intl.DateTimeFormat("fa-IR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
});

const weekdayFormatter = new Intl.DateTimeFormat("fa-IR", {
    weekday: "long",
});

const persianNumber = (number) => Number(number).toLocaleString("fa-IR");

function getDateFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const dateParam = params.get("date");

    if (!dateParam || !/^\d{4}-\d{2}-\d{2}$/.test(dateParam)) {
        return new Date();
    }

    const [year, month, day] = dateParam.split("-").map(Number);
    const date = new Date(year, month - 1, day, 12);

    if (
        date.getFullYear() !== year ||
        date.getMonth() !== month - 1 ||
        date.getDate() !== day
    ) {
        return new Date();
    }

    return date;
}

/*
  داده‌های زیر نمونه هستند.
  در نسخه متصل به بک‌اند، اطلاعات هر روز از API دریافت می‌شود.
*/

const dailyData = {
    0: {
        classes: [
            {
                time: "08:00 - 09:15",
                title: "ریاضی",
                teacher: "آقای محمدی",
                location: "کلاس ۱۰۱",
                description: "تدریس فصل معادله‌ها و حل تمرین‌های کتاب.",
            },
            {
                time: "09:30 - 10:45",
                title: "علوم",
                teacher: "خانم احمدی",
                location: "آزمایشگاه",
                description: "بررسی مباحث درس و انجام فعالیت آزمایشگاهی.",
            },
            {
                time: "11:00 - 12:15",
                title: "فارسی",
                teacher: "خانم رضایی",
                location: "کلاس ۱۰۱",
                description: "تدریس درس جدید و بررسی تکالیف.",
            },
        ],
        exams: [
            {
                time: "10:00",
                title: "آزمون کوتاه ریاضی",
                description: "آزمون از مبحث معادله‌ها.",
                result: "در انتظار ثبت نتیجه",
            },
        ],
        discipline: [
            {
                time: "12:00",
                title: "ثبت حضور",
                description: "حضور دانش‌آموز در تمام کلاس‌های این روز ثبت شده است.",
            },
        ],
    },

    1: {
        classes: [
            {
                time: "08:00 - 09:15",
                title: "زبان انگلیسی",
                teacher: "آقای کریمی",
                location: "کلاس ۱۰۲",
                description: "آموزش واژگان و تمرین مکالمه.",
            },
            {
                time: "09:30 - 10:45",
                title: "مطالعات اجتماعی",
                teacher: "خانم موسوی",
                location: "کلاس ۱۰۲",
                description: "تدریس درس جدید و پرسش کلاسی.",
            },
            {
                time: "11:00 - 12:15",
                title: "ریاضی",
                teacher: "آقای محمدی",
                location: "کلاس ۱۰۱",
                description: "حل تمرین و رفع اشکال.",
            },
        ],
        exams: [],
        discipline: [],
    },

    2: {
        classes: [
            {
                time: "08:00 - 09:15",
                title: "علوم",
                teacher: "خانم احمدی",
                location: "آزمایشگاه",
                description: "آموزش مفاهیم درس و فعالیت گروهی.",
            },
            {
                time: "09:30 - 10:45",
                title: "ریاضی",
                teacher: "آقای محمدی",
                location: "کلاس ۱۰۱",
                description: "حل تمرین‌های تکمیلی.",
            },
            {
                time: "11:00 - 12:15",
                title: "ورزش",
                teacher: "آقای حسینی",
                location: "سالن ورزشی",
                description: "تمرین‌های آمادگی جسمانی.",
            },
        ],
        exams: [],
        discipline: [
            {
                time: "08:00",
                title: "ثبت حضور",
                description: "حضور در کلاس اول ثبت شده است.",
            },
        ],
    },

    3: {
        classes: [
            {
                time: "08:00 - 09:15",
                title: "فارسی",
                teacher: "خانم رضایی",
                location: "کلاس ۱۰۱",
                description: "خوانش متن و بررسی نکات ادبی.",
            },
            {
                time: "09:30 - 10:45",
                title: "زبان انگلیسی",
                teacher: "آقای کریمی",
                location: "کلاس ۱۰۲",
                description: "تمرین گرامر و مکالمه.",
            },
            {
                time: "11:00 - 12:15",
                title: "مطالعات اجتماعی",
                teacher: "خانم موسوی",
                location: "کلاس ۱۰۲",
                description: "تدریس و پرسش از درس گذشته.",
            },
        ],
        exams: [
            {
                time: "09:30",
                title: "آزمون واژگان زبان",
                description: "ارزیابی واژگان درس‌های اخیر.",
                result: "در انتظار ثبت نتیجه",
            },
        ],
        discipline: [],
    },

    4: {
        classes: [
            {
                time: "08:00 - 09:15",
                title: "ریاضی",
                teacher: "آقای محمدی",
                location: "کلاس ۱۰۱",
                description: "آموزش مبحث جدید.",
            },
            {
                time: "09:30 - 10:45",
                title: "علوم",
                teacher: "خانم احمدی",
                location: "آزمایشگاه",
                description: "بررسی فعالیت‌های کتاب.",
            },
        ],
        exams: [],
        discipline: [],
    },

    5: {
        classes: [],
        exams: [],
        discipline: [],
    },

    6: {
        classes: [
            {
                time: "08:00 - 09:15",
                title: "مطالعات اجتماعی",
                teacher: "خانم موسوی",
                location: "کلاس ۱۰۲",
                description: "تدریس مبحث جدید.",
            },
            {
                time: "09:30 - 10:45",
                title: "فارسی",
                teacher: "خانم رضایی",
                location: "کلاس ۱۰۱",
                description: "تمرین نگارش و املا.",
            },
            {
                time: "11:00 - 12:15",
                title: "زبان انگلیسی",
                teacher: "آقای کریمی",
                location: "کلاس ۱۰۲",
                description: "تمرین کتاب کار.",
            },
        ],
        exams: [],
        discipline: [
            {
                time: "08:00",
                title: "ثبت حضور",
                description: "حضور دانش‌آموز در مدرسه ثبت شده است.",
            },
        ],
    },
};

function getDailyData(date) {
    return dailyData[date.getDay()] || {
        classes: [],
        exams: [],
        discipline: [],
    };
}

function renderEmptyState(message) {
    return `<div class="empty-report">${message}</div>`;
}

function renderClasses(classes) {
    if (!classes.length) {
        classesList.innerHTML = renderEmptyState(
            "برای این روز کلاسی ثبت نشده است."
        );
        return;
    }

    classesList.innerHTML = classes
        .map(
            (item) => `
        <article class="report-item">
          <span class="report-item-type">
            <i class="fa-regular fa-book-open"></i>
          </span>

          <span class="report-item-time">${item.time}</span>

          <div class="report-item-main">
            <h3>${item.title}</h3>
            <p>${item.description}</p>

            <div class="report-item-meta">
              <span>
                <i class="fa-regular fa-user"></i>
                ${item.teacher}
              </span>

              <span>
                <i class="fa-regular fa-location-dot"></i>
                ${item.location}
              </span>
            </div>
          </div>
        </article>
      `
        )
        .join("");
}

function renderExams(exams) {
    if (!exams.length) {
        examsList.innerHTML = renderEmptyState(
            "برای این روز آزمونی ثبت نشده است."
        );
        return;
    }

    examsList.innerHTML = exams
        .map(
            (item) => `
        <article class="report-item">
          <span class="report-item-type">
            <i class="fa-regular fa-file-lines"></i>
          </span>

          <span class="report-item-time">${item.time}</span>

          <div class="report-item-main">
            <h3>${item.title}</h3>
            <p>${item.description}</p>

            <div class="report-item-meta">
              <span>
                <i class="fa-regular fa-clock"></i>
                ${item.result}
              </span>
            </div>
          </div>
        </article>
      `
        )
        .join("");
}

function renderDiscipline(items) {
    if (!items.length) {
        disciplineList.innerHTML = renderEmptyState(
            "مورد انضباطی برای این روز ثبت نشده است."
        );
        return;
    }

    disciplineList.innerHTML = items
        .map(
            (item) => `
        <article class="report-item">
          <span class="report-item-type">
            <i class="fa-regular fa-clipboard"></i>
          </span>

          <span class="report-item-time">${item.time}</span>

          <div class="report-item-main">
            <h3>${item.title}</h3>
            <p>${item.description}</p>
          </div>
        </article>
      `
        )
        .join("");
}

function renderDailyReport(data) {
    const totalEvents =
        data.classes.length +
        data.exams.length +
        data.discipline.length;

    const firstClass = data.classes[0];
    const lastClass = data.classes[data.classes.length - 1];

    let description = "در این روز فعالیت ثبت‌شده‌ای وجود ندارد.";

    if (totalEvents > 0) {
        description = `
      در این روز ${persianNumber(data.classes.length)} کلاس،
      ${persianNumber(data.exams.length)} آزمون و
      ${persianNumber(data.discipline.length)} مورد انضباطی ثبت شده است.
    `;
    }

    dailyReportContent.innerHTML = `
    <p>${description}</p>

    <div class="daily-report-details">
      <div>
        <span>اولین کلاس</span>
        <strong>
          ${firstClass
            ? `${firstClass.title} - ${firstClass.time.split(" - ")[0]}`
            : "بدون کلاس"
        }
        </strong>
      </div>

      <div>
        <span>آخرین کلاس</span>
        <strong>
          ${lastClass
            ? `${lastClass.title} - ${lastClass.time.split(" - ")[1]}`
            : "بدون کلاس"
        }
        </strong>
      </div>

      <div>
        <span>تعداد فعالیت‌ها</span>
        <strong>${persianNumber(totalEvents)} مورد</strong>
      </div>

      <div>
        <span>وضعیت ثبت گزارش</span>
        <strong>اطلاعات نمونه</strong>
      </div>
    </div>
  `;
}

function renderPage() {
    const selectedDate = getDateFromUrl();
    const data = getDailyData(selectedDate);

    dayWeekday.textContent = weekdayFormatter.format(selectedDate);
    dayDate.textContent = persianDateFormatter.format(selectedDate);

    classCount.textContent = persianNumber(data.classes.length);
    examCount.textContent = persianNumber(data.exams.length);
    disciplineCount.textContent = persianNumber(data.discipline.length);

    renderClasses(data.classes);
    renderExams(data.exams);
    renderDiscipline(data.discipline);
    renderDailyReport(data);
}

renderPage();