"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const classes = [
    {
      id: "class-10-experimental",
      grade: "دهم تجربی",
      room: "کلاس ۱۰۱",
      subject: "ریاضی",
      students: 28,
    },
    {
      id: "class-11-math",
      grade: "یازدهم ریاضی",
      room: "کلاس ۲۰۲",
      subject: "ریاضی",
      students: 24,
    },
    {
      id: "class-10-humanities",
      grade: "دهم انسانی",
      room: "کلاس ۱۰۳",
      subject: "ریاضی",
      students: 26,
    },
    {
      id: "class-12-experimental",
      grade: "دوازدهم تجربی",
      room: "کلاس ۳۰۱",
      subject: "ریاضی",
      students: 22,
    },
  ];

  const storageKey = "teacher-exams";

  const getExams = () => {
    try {
      return JSON.parse(localStorage.getItem(storageKey) || "[]");
    } catch {
      return [];
    }
  };

  const params = new URLSearchParams(window.location.search);
  const selectedClassId = params.get("class");
  const selectedClass = classes.find(
    (item) => item.id === selectedClassId,
  );

  // =========================
  // صفحه انتخاب کلاس
  // =========================

  const classList = document.getElementById("examClassList");

  if (classList) {
    const exams = getExams();

    document.getElementById("classCount").textContent =
      toPersianDigits(classes.length);

    document.getElementById("examCount").textContent =
      toPersianDigits(exams.length);

    classList.innerHTML = classes
      .map(
        (item) => `
          <a class="exam-class-card" href="exam-create.html?class=${encodeURIComponent(item.id)}">
            <span class="class-card-icon">
              <i class="fa-regular fa-book-open"></i>
            </span>

            <span class="class-card-content">
              <span class="class-card-title">${item.grade}</span>
              <span class="class-card-subtitle">${item.subject} · ${item.room}</span>

              <span class="class-card-meta">
                <span>
                  <i class="fa-regular fa-users"></i>
                  ${toPersianDigits(item.students)} دانش‌آموز
                </span>
              </span>
            </span>

            <i class="fa-regular fa-chevron-left class-card-arrow"></i>
          </a>
        `,
      )
      .join("");
  }

  // =========================
  // صفحه فرم ثبت آزمون
  // =========================

  const form = document.getElementById("examForm");

  if (form) {
    if (!selectedClass) {
      window.location.replace("exams.html");
      return;
    }

    document.getElementById("selectedClassName").textContent =
      selectedClass.grade;

    document.getElementById("selectedClassDetails").textContent =
      `${selectedClass.subject} · ${selectedClass.room} · ${toPersianDigits(selectedClass.students)} دانش‌آموز`;

    const dateInput = document.getElementById("examDate");

    const now = new Date();

    const localDate = new Date(
      now.getTime() - now.getTimezoneOffset() * 60000,
    )
      .toISOString()
      .slice(0, 10);

    dateInput.min = localDate;

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      form.querySelectorAll(".form-error").forEach((element) => {
        element.classList.remove("form-error");
      });

      const title = document.getElementById("examTitle");
      const date = document.getElementById("examDate");
      const type = document.getElementById("examType");
      const score = document.getElementById("examScore");

      const requiredFields = [title, date, type];

      let valid = true;

      requiredFields.forEach((field) => {
        if (!field.value.trim()) {
          field.classList.add("form-error");
          valid = false;
        }
      });

      if (
        score.value &&
        (Number(score.value) <= 0 || Number(score.value) > 100)
      ) {
        score.classList.add("form-error");
        valid = false;
      }

      if (!valid) {
        showToast("لطفاً فیلدهای ضروری را کامل کنید.");

        form.querySelector(".form-error")?.focus();

        return;
      }

      const exam = {
        id: Date.now(),
        classId: selectedClass.id,
        className: selectedClass.grade,
        room: selectedClass.room,
        subject: selectedClass.subject,
        title: title.value.trim(),
        date: date.value,
        time: document.getElementById("examTime").value,
        type: type.value,
        scope: document.getElementById("examScope").value.trim(),
        score: score.value ? Number(score.value) : null,
        description: document
          .getElementById("examDescription")
          .value.trim(),
        createdAt: new Date().toISOString(),
      };

      const exams = getExams();

      exams.push(exam);

      localStorage.setItem(storageKey, JSON.stringify(exams));

      showToast("آزمون با موفقیت ثبت شد.");

      form.querySelector(".submit-button").disabled = true;

      setTimeout(() => {
        window.location.href = "exams.html";
      }, 1100);
    });
  }

  // =========================
  // Persian Digits
  // =========================

  function toPersianDigits(value) {
    return String(value).replace(
      /\d/g,
      (digit) => "۰۱۲۳۴۵۶۷۸۹"[digit],
    );
  }

  // =========================
  // Toast
  // =========================

  function showToast(message) {
    const toast = document.getElementById("toastMessage");

    if (!toast) return;

    const text = toast.querySelector(".toast-text");

    text.textContent = message;

    toast.classList.add("show");

    clearTimeout(window.examToastTimer);

    window.examToastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  }
});
