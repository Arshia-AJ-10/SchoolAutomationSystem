"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "teacher-exams";
  const SEED_KEY = "teacher-exams-sample-data-v2";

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

  const params = new URLSearchParams(window.location.search);
  const selectedClassId = params.get("class");
  const selectedClass = classes.find((item) => item.id === selectedClassId);

  const getToday = () => {
    const now = new Date();

    return new Date(now.getTime() - now.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
  };

  const addDays = (days) => {
    const date = new Date(`${getToday()}T12:00:00`);
    date.setDate(date.getDate() + days);

    return [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0"),
    ].join("-");
  };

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

  const getExams = () => {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  };

  const saveExams = (exams) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(exams));
  };

  const showToast = (message) => {
    const toast = document.getElementById("toastMessage");
    if (!toast) return;

    const text = toast.querySelector(".toast-text");
    if (text) text.textContent = message;

    toast.classList.add("show");

    clearTimeout(window.examToastTimer);

    window.examToastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  };

  // =====================================
  // اطلاعات نمونه آزمون‌ها
  // =====================================

  const sampleExams = [
    // دهم تجربی
    {
      id: "sample-101",
      classId: "class-10-experimental",
      title: "آزمون فصل اول ریاضی",
      date: addDays(3),
      time: "09:00",
      type: "written",
      scope: "فصل اول - مجموعه‌ها",
      score: 20,
      description: "آزمون کتبی از مباحث تدریس‌شده فصل اول.",
    },
    {
      id: "sample-102",
      classId: "class-10-experimental",
      title: "آزمون تابع و معادله",
      date: addDays(8),
      time: "10:30",
      type: "test",
      scope: "مبحث تابع و معادلات",
      score: 20,
      description: "شامل ۲۰ سؤال تستی.",
    },
    {
      id: "sample-103",
      classId: "class-10-experimental",
      title: "آزمونک مجموعه‌ها",
      date: addDays(-5),
      time: "08:00",
      type: "written",
      scope: "تمرین‌های صفحه ۱۵ تا ۲۲",
      score: 20,
      description: "بررسی میزان یادگیری مباحث اولیه.",
      grades: {
        1: 18,
        2: 16.5,
        3: 19,
        4: 15,
        5: 17.5,
      },
      gradesSubmitted: true,
    },

    // یازدهم ریاضی
    {
      id: "sample-201",
      classId: "class-11-math",
      title: "آزمون هندسه تحلیلی",
      date: addDays(2),
      time: "08:30",
      type: "written",
      scope: "معادله خط و فاصله دو نقطه",
      score: 20,
      description: "آزمون تشریحی از مباحث هندسه تحلیلی.",
    },
    {
      id: "sample-202",
      classId: "class-11-math",
      title: "آزمون مثلثات",
      date: addDays(10),
      time: "11:00",
      type: "test",
      scope: "نسبت‌های مثلثاتی",
      score: 20,
      description: "۲۰ سؤال تستی و زمان‌دار.",
    },
    {
      id: "sample-203",
      classId: "class-11-math",
      title: "امتحان معادلات درجه دوم",
      date: addDays(-7),
      time: "09:00",
      type: "written",
      scope: "معادلات درجه دوم",
      score: 20,
      description: "آزمون پایان مبحث.",
    },

    // دهم انسانی
    {
      id: "sample-301",
      classId: "class-10-humanities",
      title: "آزمون عبارت‌های جبری",
      date: addDays(4),
      time: "09:30",
      type: "written",
      scope: "عبارت‌های جبری و اتحادها",
      score: 20,
      description: "آزمون تشریحی کلاسی.",
    },
    {
      id: "sample-302",
      classId: "class-10-humanities",
      title: "آزمون معادله و نامعادله",
      date: addDays(12),
      time: "10:00",
      type: "test",
      scope: "معادله و نامعادله",
      score: 20,
      description: "شامل سؤالات چهارگزینه‌ای.",
    },
    {
      id: "sample-303",
      classId: "class-10-humanities",
      title: "آزمونک محاسبات عددی",
      date: addDays(-3),
      time: "08:30",
      type: "written",
      scope: "محاسبات عددی",
      score: 10,
      description: "ارزیابی کوتاه کلاسی.",
    },

    // دوازدهم تجربی
    {
      id: "sample-401",
      classId: "class-12-experimental",
      title: "آزمون حد و پیوستگی",
      date: addDays(1),
      time: "08:00",
      type: "written",
      scope: "حد و پیوستگی",
      score: 20,
      description: "آزمون تشریحی مباحث حد.",
    },
    {
      id: "sample-402",
      classId: "class-12-experimental",
      title: "آزمون مشتق",
      date: addDays(6),
      time: "10:00",
      type: "test",
      scope: "مشتق و کاربردهای آن",
      score: 20,
      description: "شامل سؤالات تستی و محاسباتی.",
    },
    {
      id: "sample-403",
      classId: "class-12-experimental",
      title: "آزمون جامع حسابان",
      date: addDays(-4),
      time: "09:00",
      type: "written",
      scope: "مباحث حد، پیوستگی و مشتق",
      score: 20,
      description: "آزمون جمع‌بندی مباحث تدریس‌شده.",
    },
  ];

  // اضافه کردن نمونه‌ها بدون حذف اطلاعات قبلی
  const existingExams = getExams();
  let examsChanged = false;

  if (!localStorage.getItem(SEED_KEY)) {
    const existingIds = new Set(existingExams.map((exam) => String(exam.id)));

    sampleExams.forEach((sample) => {
      if (!existingIds.has(String(sample.id))) {
        existingExams.push(sample);
        examsChanged = true;
      }
    });

    localStorage.setItem(SEED_KEY, "true");
  }

  // اطمینان از ثبت نمونه نمره‌دار
  const gradedSample = existingExams.find(
    (exam) => String(exam.id) === "sample-103",
  );

  if (gradedSample && !gradedSample.gradesSubmitted) {
    gradedSample.grades = {
      1: 18,
      2: 16.5,
      3: 19,
      4: 15,
      5: 17.5,
    };

    gradedSample.gradesSubmitted = true;
    examsChanged = true;
  }

  if (examsChanged) {
    saveExams(existingExams);
  }

  // =====================================
  // صفحه انتخاب کلاس‌ها
  // =====================================

  const classList = document.getElementById("examClassList");

  if (classList) {
    const exams = getExams();

    document.getElementById("classCount").textContent = toPersian(
      classes.length,
    );

    document.getElementById("examCount").textContent = toPersian(exams.length);

    classList.innerHTML = classes
      .map((item) => {
        const classExamCount = exams.filter(
          (exam) => exam.classId === item.id,
        ).length;

        const query = encodeURIComponent(item.id);

        return `
        <article class="exam-class-card">
          <div class="class-card-main">
            <span class="class-card-icon">
              <i class="fa-regular fa-book-open"></i>
            </span>

            <div class="class-card-content">
              <span class="class-card-title">
                ${escapeHTML(item.grade)}
              </span>

              <span class="class-card-subtitle">
                ${escapeHTML(item.subject)} · ${escapeHTML(item.room)}
              </span>

              <span class="class-card-meta">
                <span>
                  <i class="fa-regular fa-users"></i>
                  ${toPersian(item.students)} دانش‌آموز
                </span>

                <span>
                  <i class="fa-regular fa-file-lines"></i>
                  ${toPersian(classExamCount)} آزمون
                </span>
              </span>
            </div>
          </div>

          <div class="class-card-actions">
            <a
              href="exam-list.html?class=${query}"
              class="class-action-button"
            >
              <i class="fa-regular fa-list"></i>
              لیست آزمون‌ها
            </a>

            <a
              href="exam-create.html?class=${query}"
              class="class-action-button primary-action"
            >
              <i class="fa-regular fa-plus"></i>
              ساخت آزمون جدید
            </a>
          </div>
        </article>
      `;
      })
      .join("");
  }

  // =====================================
  // صفحه ساخت و ویرایش آزمون
  // =====================================

  const form = document.getElementById("examForm");

  if (form) {
    if (!selectedClass) {
      const title = document.getElementById("selectedClassName");
      const details = document.getElementById("selectedClassDetails");
      if (title) title.textContent = "کلاس انتخاب نشده";
      if (details) details.textContent = "شناسه کلاس در آدرس صفحه وجود ندارد یا معتبر نیست.";
      form.querySelectorAll("input, select, textarea, button").forEach((field) => {
        field.disabled = true;
      });
      return;
    }

    const editingExamId = params.get("exam");

    let editingExam = null;

    if (editingExamId) {
      editingExam = getExams().find(
        (exam) =>
          String(exam.id) === String(editingExamId) &&
          exam.classId === selectedClass.id,
      );

      if (!editingExam) {
        showToast("آزمون موردنظر برای ویرایش پیدا نشد.");
        form.querySelectorAll("input, select, textarea, button").forEach((field) => {
          field.disabled = true;
        });
        return;
      }
    }

    document.getElementById("selectedClassName").textContent =
      selectedClass.grade;

    document.getElementById("selectedClassDetails").textContent =
      `${selectedClass.subject} · ${selectedClass.room} · ${toPersian(selectedClass.students)} دانش‌آموز`;

    const title = document.getElementById("examTitle");
    const date = document.getElementById("examDate");
    const time = document.getElementById("examTime");
    const type = document.getElementById("examType");
    const score = document.getElementById("examScore");
    const scope = document.getElementById("examScope");
    const description = document.getElementById("examDescription");

    if (date) {
      date.min = editingExam ? editingExam.date : getToday();
    }

    if (editingExam) {
      title.value = editingExam.title || "";
      date.value = editingExam.date || "";
      time.value = editingExam.time || "";
      type.value = editingExam.type || "";
      score.value = editingExam.score ?? "";
      scope.value = editingExam.scope || "";
      description.value = editingExam.description || "";

      const submitButton = form.querySelector(".submit-button");

      if (submitButton) {
        submitButton.innerHTML = `
          <i class="fa-regular fa-floppy-disk"></i>
          ذخیره تغییرات
        `;
      }
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      form.querySelectorAll(".form-error").forEach((element) => {
        element.classList.remove("form-error");
      });

      let valid = true;

      [title, date, type].forEach((field) => {
        if (!field || !field.value.trim()) {
          field?.classList.add("form-error");
          valid = false;
        }
      });

      if (
        score.value &&
        (!Number.isFinite(Number(score.value)) ||
          Number(score.value) <= 0 ||
          Number(score.value) > 100)
      ) {
        score.classList.add("form-error");
        valid = false;
      }

      if (!valid) {
        showToast("لطفاً فیلدهای ضروری را بررسی کنید.");
        form.querySelector(".form-error")?.focus();
        return;
      }

      if (!editingExam && date.value < getToday()) {
        date.classList.add("form-error");
        showToast("تاریخ آزمون نمی‌تواند در گذشته باشد.");
        date.focus();
        return;
      }

      const examData = {
        classId: selectedClass.id,
        className: selectedClass.grade,
        room: selectedClass.room,
        subject: selectedClass.subject,
        title: title.value.trim(),
        date: date.value,
        time: time.value,
        type: type.value,
        scope: scope.value.trim(),
        score: score.value ? Number(score.value) : null,
        description: description.value.trim(),
      };

      const exams = getExams();

      if (editingExam) {
        const index = exams.findIndex(
          (exam) => String(exam.id) === String(editingExamId),
        );

        if (index === -1) {
          showToast("آزمون موردنظر پیدا نشد.");
          return;
        }

        exams[index] = {
          ...exams[index],
          ...examData,
        };

        showToast("تغییرات آزمون ذخیره شد.");
      } else {
        exams.push({
          id: Date.now(),
          ...examData,
          grades: {},
          gradesSubmitted: false,
          createdAt: new Date().toISOString(),
        });

        showToast("آزمون با موفقیت ثبت شد.");
      }

      saveExams(exams);

      const submitButton = form.querySelector(".submit-button");

      if (submitButton) {
        submitButton.disabled = true;
      }

      setTimeout(() => {
        window.location.href = `exam-list.html?class=${encodeURIComponent(selectedClass.id)}`;
      }, 700);
    });
  }
});
