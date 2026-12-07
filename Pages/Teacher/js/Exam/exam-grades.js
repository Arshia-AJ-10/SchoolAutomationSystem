(() => {
  "use strict";

  // اطلاعات نمونه صرفاً برای نمایش طراحی صفحه هستند و ذخیره نمی‌شوند.
  const exam = {
    title: "آزمون فصل دوم ریاضی",
    className: "دهم تجربی · کلاس ۱۰۱",
    totalScore: 20
  };

  const students = [
    { id: 1, name: "آرمان محمدی", code: "۱۴۰۵۰۱" },
    { id: 2, name: "پارسا احمدی", code: "۱۴۰۵۰۲" },
    { id: 3, name: "امیرعلی رضایی", code: "۱۴۰۵۰۳" },
    { id: 4, name: "محمدحسین کریمی", code: "۱۴۰۵۰۴" },
    { id: 5, name: "علی‌رضا حسینی", code: "۱۴۰۵۰۵" },
    { id: 6, name: "سامیار مرادی", code: "۱۴۰۵۰۶" },
    { id: 7, name: "پارسا جعفری", code: "۱۴۰۵۰۷" },
    { id: 8, name: "امیرحسین کاظمی", code: "۱۴۰۵۰۸" }
  ];

  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  };

  setText("examTitle", exam.title);
  setText("examClass", exam.className);
  setText("totalScore", exam.totalScore.toLocaleString("fa-IR"));
  setText("studentCount", students.length.toLocaleString("fa-IR"));
  setText("listCount", `${students.length.toLocaleString("fa-IR")} نفر`);

  const list = document.getElementById("gradesList");
  if (!list) return;

  list.innerHTML = students.map(student => `
    <article class="grade-input-row" data-student-id="${student.id}">
      <div class="grade-student-info">
        <span class="grade-student-avatar">${student.name.trim().charAt(0)}</span>
        <div>
          <strong>${student.name}</strong>
          <small>کد دانش‌آموزی: ${student.code}</small>
          <span class="grade-student-status"><i class="fa-regular fa-circle-check"></i> حاضر</span>
        </div>
      </div>
      <div class="grade-row-actions">
        <div class="grade-input-wrapper">
          <input class="grade-input" type="tel" inputmode="decimal" placeholder="نمره" aria-label="نمره ${student.name}" />
          <span class="grade-absent-label"><i class="fa-regular fa-user-xmark"></i> غایب</span>
        </div>
        <button type="button" class="absent-button" aria-pressed="false">
          <i class="fa-regular fa-user-xmark"></i><span>ثبت غیبت</span>
        </button>
      </div>
    </article>
  `).join("");

  const updateSummary = () => {
    const rows = [...list.querySelectorAll(".grade-input-row")];
    const absent = rows.filter(row => row.classList.contains("is-absent")).length;
    const entered = rows.filter(row => {
      const input = row.querySelector(".grade-input");
      return !row.classList.contains("is-absent") && input.value.trim() !== "";
    }).length;

    setText("enteredCount", entered.toLocaleString("fa-IR"));
    setText("absentCount", absent.toLocaleString("fa-IR"));
  };

  list.addEventListener("click", event => {
    const button = event.target.closest(".absent-button");
    if (!button) return;

    const row = button.closest(".grade-input-row");
    const input = row.querySelector(".grade-input");
    const status = row.querySelector(".grade-student-status");
    const isAbsent = row.classList.toggle("is-absent");

    button.setAttribute("aria-pressed", String(isAbsent));
    button.querySelector("span").textContent = isAbsent ? "لغو غیبت" : "ثبت غیبت";
    button.querySelector("i").className = isAbsent
      ? "fa-regular fa-rotate-right"
      : "fa-regular fa-user-xmark";

    input.disabled = isAbsent;
    if (isAbsent) input.value = "";

    status.classList.toggle("absent", isAbsent);
    status.innerHTML = isAbsent
      ? '<i class="fa-regular fa-circle-xmark"></i> غایب'
      : '<i class="fa-regular fa-circle-check"></i> حاضر';

    updateSummary();
  });

  list.addEventListener("input", event => {
    if (event.target.matches(".grade-input")) updateSummary();
  });

  updateSummary();

  // دکمه «ثبت نمرات» عمداً غیرفعال از نظر عملکردی است؛ فقط ظاهر آن نمایش داده می‌شود.
})();
