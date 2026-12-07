"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "teacher-exams";

  const params = new URLSearchParams(window.location.search);
  const classId = params.get("class");

  const classes = [
    {
      id: "class-10-experimental",
      grade: "دهم تجربی",
      room: "کلاس ۱۰۱",
      subject: "ریاضی",
    },
    {
      id: "class-11-math",
      grade: "یازدهم ریاضی",
      room: "کلاس ۲۰۲",
      subject: "ریاضی",
    },
    {
      id: "class-10-humanities",
      grade: "دهم انسانی",
      room: "کلاس ۱۰۳",
      subject: "ریاضی",
    },
    {
      id: "class-12-experimental",
      grade: "دوازدهم تجربی",
      room: "کلاس ۳۰۱",
      subject: "ریاضی",
    },
  ];

  const selectedClass = classes.find((item) => item.id === classId);

  if (!selectedClass) {
    const upcoming = document.getElementById("upcomingExams");
    const history = document.getElementById("examHistory");
    const message = '<div class="empty-exams">کلاس انتخاب‌شده معتبر نیست. شناسه کلاس در آدرس صفحه را بررسی کنید.</div>';
    if (upcoming) upcoming.innerHTML = message;
    if (history) history.innerHTML = message;
    return;
  }

  const toPersian = (value) =>
    String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[digit]);

  const escapeHTML = (value) =>
    String(value ?? "").replace(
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

  const getToday = () => {
    const date = new Date();

    return new Date(date.getTime() - date.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
  };

  const getExams = () => {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  };

  const formatDate = (date) => {
    if (!date) return "بدون تاریخ";

    const [year, month, day] = date.split("-");
    return toPersian(`${day}/${month}/${year}`);
  };

  const typeLabels = {
    written: "کتبی",
    oral: "شفاهی",
    practical: "عملی",
    descriptive: "تشریحی",
    test: "تستی",
  };

  const upcomingContainer = document.getElementById("upcomingExams");
  const historyContainer = document.getElementById("examHistory");

  if (!upcomingContainer || !historyContainer) return;

  document.getElementById("createExamButton").href =
    `exam-create.html?class=${encodeURIComponent(classId)}`;

  const renderUpcoming = (exam) => `
    <article class="exam-item">
      <div class="exam-item-top">
        <div class="exam-item-icon">
          <i class="fa-regular fa-file-lines"></i>
        </div>

        <div class="exam-item-main">
          <strong>${escapeHTML(exam.title)}</strong>
          <span>${escapeHTML(exam.subject || selectedClass.subject)}</span>
        </div>

        <a
          href="exam-create.html?class=${encodeURIComponent(classId)}&exam=${encodeURIComponent(exam.id)}"
          class="exam-icon-action"
          title="ویرایش آزمون"
          aria-label="ویرایش آزمون"
        >
          <i class="fa-regular fa-pen-to-square"></i>
        </a>
      </div>

      <div class="exam-item-details">
        <span>
          <i class="fa-regular fa-calendar"></i>
          ${formatDate(exam.date)}
        </span>

        <span>
          <i class="fa-regular fa-clock"></i>
          ${toPersian(exam.time || "—")}
        </span>

        <span>
          <i class="fa-regular fa-clipboard"></i>
          ${escapeHTML(typeLabels[exam.type] || "نامشخص")}
        </span>

        <span>
          <i class="fa-regular fa-star"></i>
          ${toPersian(exam.score ?? 20)} نمره
        </span>
      </div>

      ${
        exam.scope
          ? `
            <div class="exam-item-description">
              <span>محدوده:</span>
              ${escapeHTML(exam.scope)}
            </div>
          `
          : ""
      }

      ${
        exam.description
          ? `
            <div class="exam-item-description">
              ${escapeHTML(exam.description)}
            </div>
          `
          : ""
      }
    </article>
  `;

  const renderHistory = (exam) => {
    const hasGrades = exam.gradesSubmitted === true;

    const action = hasGrades
      ? `
        <a
          href="exam-detail.html?class=${encodeURIComponent(classId)}&exam=${encodeURIComponent(exam.id)}"
          class="exam-history-button"
        >
          <i class="fa-regular fa-eye"></i>
          مشاهده جزئیات
        </a>
      `
      : `
        <a
          href="exam-grades.html?class=${encodeURIComponent(classId)}&exam=${encodeURIComponent(exam.id)}"
          class="exam-history-button primary"
        >
          <i class="fa-regular fa-pen-to-square"></i>
          ورود نمرات
        </a>
      `;

    return `
      <article class="exam-item">
        <div class="exam-item-top">
          <div class="exam-item-icon">
            <i class="fa-regular fa-file-lines"></i>
          </div>

          <div class="exam-item-main">
            <strong>${escapeHTML(exam.title)}</strong>
            <span>${escapeHTML(exam.subject || selectedClass.subject)}</span>
          </div>

          <span class="exam-grade-status ${hasGrades ? "completed" : "pending"}">
            ${hasGrades ? "نمرات ثبت شده" : "در انتظار نمرات"}
          </span>
        </div>

        <div class="exam-item-details">
          <span>
            <i class="fa-regular fa-calendar"></i>
            ${formatDate(exam.date)}
          </span>

          <span>
            <i class="fa-regular fa-clock"></i>
            ${toPersian(exam.time || "—")}
          </span>

          <span>
            <i class="fa-regular fa-clipboard"></i>
            ${escapeHTML(typeLabels[exam.type] || "نامشخص")}
          </span>

          <span>
            <i class="fa-regular fa-star"></i>
            ${toPersian(exam.score ?? 20)} نمره
          </span>
        </div>

        ${
          exam.scope
            ? `
              <div class="exam-item-description">
                <span>محدوده:</span>
                ${escapeHTML(exam.scope)}
              </div>
            `
            : ""
        }

        ${
          exam.description
            ? `
              <div class="exam-item-description">
                ${escapeHTML(exam.description)}
              </div>
            `
            : ""
        }

        <div class="exam-history-actions">
          ${action}
        </div>
      </article>
    `;
  };

  const render = () => {
    const classExams = getExams().filter((exam) => exam.classId === classId);

    const today = getToday();

    const upcoming = classExams
      .filter((exam) => exam.date && exam.date >= today)
      .sort((a, b) => a.date.localeCompare(b.date));

    const history = classExams
      .filter((exam) => !exam.date || exam.date < today)
      .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));

    document.getElementById("upcomingCount").textContent = toPersian(
      upcoming.length,
    );

    document.getElementById("historyCount").textContent = toPersian(
      history.length,
    );

    document.getElementById("upcomingLabel").textContent =
      `${toPersian(upcoming.length)} آزمون`;

    document.getElementById("historyLabel").textContent =
      `${toPersian(history.length)} آزمون`;

    upcomingContainer.innerHTML = upcoming.length
      ? upcoming.map(renderUpcoming).join("")
      : `
        <div class="empty-exams">
          <i class="fa-regular fa-calendar-check"></i>
          <span>آزمون پیش‌رویی برای این کلاس ثبت نشده است.</span>
        </div>
      `;

    historyContainer.innerHTML = history.length
      ? history.map(renderHistory).join("")
      : `
        <div class="empty-exams">
          <i class="fa-regular fa-clock-rotate-left"></i>
          <span>هنوز آزمونی در تاریخچه این کلاس ثبت نشده است.</span>
        </div>
      `;
  };

  render();
});
