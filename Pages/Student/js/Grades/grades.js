
document.addEventListener("DOMContentLoaded", function () {
  const grades = [
    {
      subject: "ریاضی",
      title: "آزمون فصل دوم",
      type: "آزمون",
      term: "نوبت اول",
      score: 19.5,
      date: "2026-12-15",
      displayDate: "۲۴ آذر ۱۴۰۵",
    },
    {
      subject: "فیزیک",
      title: "پرسش از مبحث حرکت‌شناسی",
      type: "پرسش",
      term: "نوبت اول",
      score: 18,
      date: "2026-12-13",
      displayDate: "۲۲ آذر ۱۴۰۵",
    },
    {
      subject: "شیمی",
      title: "آزمون فصل اول",
      type: "آزمون",
      term: "نوبت اول",
      score: 17.5,
      date: "2026-12-10",
      displayDate: "۱۹ آذر ۱۴۰۵",
    },
    {
      subject: "زیست‌شناسی",
      title: "فعالیت کلاسی",
      type: "کلاسی",
      term: "نوبت اول",
      score: 20,
      date: "2026-12-08",
      displayDate: "۱۷ آذر ۱۴۰۵",
    },
    {
      subject: "ادبیات فارسی",
      title: "تمرین درس پنجم",
      type: "تکلیف",
      term: "نوبت اول",
      score: 19,
      date: "2026-12-06",
      displayDate: "۱۵ آذر ۱۴۰۵",
    },
    {
      subject: "عربی",
      title: "آزمون ترجمه و قواعد",
      type: "آزمون",
      term: "نوبت اول",
      score: 16.5,
      date: "2026-12-03",
      displayDate: "۱۲ آذر ۱۴۰۵",
    },
    {
      subject: "ریاضی",
      title: "تمرین کتاب درسی",
      type: "تکلیف",
      term: "نوبت اول",
      score: 18,
      date: "2026-11-29",
      displayDate: "۸ آذر ۱۴۰۵",
    },
    {
      subject: "فیزیک",
      title: "آزمون کوتاه فصل اول",
      type: "آزمون",
      term: "نوبت اول",
      score: 17,
      date: "2026-11-26",
      displayDate: "۵ آذر ۱۴۰۵",
    },
    {
      subject: "شیمی",
      title: "پرسش کلاسی",
      type: "پرسش",
      term: "نوبت اول",
      score: 18.5,
      date: "2026-11-23",
      displayDate: "۲ آذر ۱۴۰۵",
    },
    {
      subject: "زیست‌شناسی",
      title: "آزمون فصل دوم",
      type: "آزمون",
      term: "نوبت اول",
      score: 19,
      date: "2026-11-20",
      displayDate: "۲۹ آبان ۱۴۰۵",
    },
    {
      subject: "ادبیات فارسی",
      title: "پرسش معنی واژگان",
      type: "پرسش",
      term: "نوبت اول",
      score: 18,
      date: "2026-11-17",
      displayDate: "۲۶ آبان ۱۴۰۵",
    },
    {
      subject: "عربی",
      title: "تمرین قواعد",
      type: "تکلیف",
      term: "نوبت اول",
      score: 19,
      date: "2026-11-14",
      displayDate: "۲۳ آبان ۱۴۰۵",
    },
    {
      subject: "ریاضی",
      title: "آزمون فصل اول",
      type: "آزمون",
      term: "نوبت اول",
      score: 17.5,
      date: "2026-11-10",
      displayDate: "۱۹ آبان ۱۴۰۵",
    },
    {
      subject: "فیزیک",
      title: "فعالیت کلاسی",
      type: "کلاسی",
      term: "نوبت اول",
      score: 19,
      date: "2026-11-07",
      displayDate: "۱۶ آبان ۱۴۰۵",
    },
    {
      subject: "شیمی",
      title: "تمرین کتاب",
      type: "تکلیف",
      term: "نوبت اول",
      score: 18,
      date: "2026-11-04",
      displayDate: "۱۳ آبان ۱۴۰۵",
    },
    {
      subject: "زیست‌شناسی",
      title: "پرسش کلاسی",
      type: "پرسش",
      term: "نوبت اول",
      score: 20,
      date: "2026-11-01",
      displayDate: "۱۰ آبان ۱۴۰۵",
    },
    {
      subject: "ادبیات فارسی",
      title: "آزمون املا و نگارش",
      type: "آزمون",
      term: "نوبت اول",
      score: 17,
      date: "2026-10-28",
      displayDate: "۶ آبان ۱۴۰۵",
    },
    {
      subject: "عربی",
      title: "آزمون ترجمه",
      type: "آزمون",
      term: "نوبت اول",
      score: 18.5,
      date: "2026-10-25",
      displayDate: "۳ آبان ۱۴۰۵",
    },
    {
      subject: "ریاضی",
      title: "فعالیت کلاسی",
      type: "کلاسی",
      term: "نوبت اول",
      score: 20,
      date: "2026-10-21",
      displayDate: "۲۹ مهر ۱۴۰۵",
    },
    {
      subject: "فیزیک",
      title: "تمرین فصل اول",
      type: "تکلیف",
      term: "نوبت اول",
      score: 16,
      date: "2026-10-18",
      displayDate: "۲۶ مهر ۱۴۰۵",
    },
    {
      subject: "شیمی",
      title: "آزمون کوتاه",
      type: "آزمون",
      term: "نوبت اول",
      score: 19,
      date: "2026-10-15",
      displayDate: "۲۳ مهر ۱۴۰۵",
    },
    {
      subject: "زیست‌شناسی",
      title: "تمرین فصل اول",
      type: "تکلیف",
      term: "نوبت اول",
      score: 18.5,
      date: "2026-10-12",
      displayDate: "۲۰ مهر ۱۴۰۵",
    },
    {
      subject: "ادبیات فارسی",
      title: "فعالیت کلاسی",
      type: "کلاسی",
      term: "نوبت اول",
      score: 19.5,
      date: "2026-10-09",
      displayDate: "۱۷ مهر ۱۴۰۵",
    },
    {
      subject: "عربی",
      title: "پرسش کلاسی",
      type: "پرسش",
      term: "نوبت اول",
      score: 18,
      date: "2026-10-06",
      displayDate: "۱۴ مهر ۱۴۰۵",
    },
  ];

  const gradesList = document.getElementById("gradesList");
  const emptyState = document.getElementById("emptyState");

  const searchInput = document.getElementById("gradeSearch");
  const subjectFilter = document.getElementById("subjectFilter");
  const typeFilter = document.getElementById("typeFilter");
  const termFilter = document.getElementById("termFilter");
  const sortFilter = document.getElementById("sortFilter");

  const resultCount = document.getElementById("resultCount");
  const clearFiltersButton = document.getElementById("clearFilters");

  const viewButtons = document.querySelectorAll(".view-button");

  const numberFormat = new Intl.NumberFormat("fa-IR", {
    maximumFractionDigits: 2,
  });

  function formatScore(score) {
    return numberFormat.format(score);
  }

  function updateOverview() {
    const total = grades.length;

    const average =
      grades.reduce((sum, grade) => sum + grade.score, 0) / total;

    const subjects = new Set(grades.map((grade) => grade.subject));

    document.getElementById("overallAverage").textContent =
      formatScore(average);

    document.getElementById("totalGrades").textContent =
      numberFormat.format(total);

    document.getElementById("totalSubjects").textContent =
      numberFormat.format(subjects.size);
  }

  function getFilteredGrades() {
    const searchValue = searchInput.value.trim().toLowerCase();
    const selectedSubject = subjectFilter.value;
    const selectedType = typeFilter.value;
    const selectedTerm = termFilter.value;
    const sortValue = sortFilter.value;

    let filtered = grades.filter((grade) => {
      const matchesSearch =
        grade.subject.toLowerCase().includes(searchValue) ||
        grade.title.toLowerCase().includes(searchValue);

      const matchesSubject =
        selectedSubject === "all" ||
        grade.subject === selectedSubject;

      const matchesType =
        selectedType === "all" ||
        grade.type === selectedType;

      const matchesTerm =
        selectedTerm === "all" ||
        grade.term === selectedTerm;

      return (
        matchesSearch &&
        matchesSubject &&
        matchesType &&
        matchesTerm
      );
    });

    switch (sortValue) {
      case "oldest":
        filtered.sort((a, b) => a.date.localeCompare(b.date));
        break;

      case "highest":
        filtered.sort((a, b) => b.score - a.score);
        break;

      case "lowest":
        filtered.sort((a, b) => a.score - b.score);
        break;

      default:
        filtered.sort((a, b) => b.date.localeCompare(a.date));
    }

    return filtered;
  }

  function createGradeCard(grade) {
    return `
      <article class="grade-card">
        <div class="grade-card-top">
          <div class="grade-card-info">
            <div class="grade-subject">${grade.subject}</div>
            <div class="grade-title">${grade.title}</div>
          </div>

          <div class="grade-score">
            <strong>${formatScore(grade.score)}</strong>
            <span>از ۲۰</span>
          </div>
        </div>

        <div class="grade-card-bottom">
          <div class="grade-meta">
            <span>
              <i class="fa-regular fa-calendar"></i>
              ${grade.displayDate}
            </span>

            <span>
              <i class="fa-regular fa-bookmark"></i>
              ${grade.term}
            </span>
          </div>

          <span class="grade-type">${grade.type}</span>
        </div>
      </article>
    `;
  }

  function renderGrades() {
    const filteredGrades = getFilteredGrades();

    gradesList.innerHTML = filteredGrades
      .map(createGradeCard)
      .join("");

    resultCount.textContent =
      `${numberFormat.format(filteredGrades.length)} مورد`;

    emptyState.hidden = filteredGrades.length !== 0;
    gradesList.hidden = filteredGrades.length === 0;
  }

  function clearFilters() {
    searchInput.value = "";
    subjectFilter.value = "all";
    typeFilter.value = "all";
    termFilter.value = "all";
    sortFilter.value = "newest";

    renderGrades();
  }

  function changeView(view) {
    const isList = view === "list";

    gradesList.classList.toggle("list-view", isList);
    gradesList.classList.toggle("cards-view", !isList);

    viewButtons.forEach((button) => {
      const isActive = button.dataset.view === view;

      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  searchInput.addEventListener("input", renderGrades);
  subjectFilter.addEventListener("change", renderGrades);
  typeFilter.addEventListener("change", renderGrades);
  termFilter.addEventListener("change", renderGrades);
  sortFilter.addEventListener("change", renderGrades);

  clearFiltersButton.addEventListener("click", clearFilters);

  viewButtons.forEach((button) => {
    button.addEventListener("click", function () {
      changeView(button.dataset.view);
    });
  });

  updateOverview();
  renderGrades();
});
