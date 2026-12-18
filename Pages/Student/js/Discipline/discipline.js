
document.addEventListener("DOMContentLoaded", function () {
  const records = [
    {
      id: 1,
      title: "تأخیر در ورود به کلاس",
      type: "تذکر",
      date: "2026-12-15",
      displayDate: "۲۴ آذر ۱۴۰۵",
      time: "۰۸:۲۵",
      reason:
        "دانش‌آموز پس از شروع کلاس و بدون هماهنگی قبلی وارد کلاس شده است. این مورد توسط دبیر درس ثبت شده است.",
      registeredBy: "آقای محمدی",
      role: "دبیر ریاضی",
      status: "ثبت نهایی",
      term: "نوبت اول",
      action: "تذکر شفاهی به دانش‌آموز داده شد.",
    },
    {
      id: 2,
      title: "همکاری و مشارکت در فعالیت مدرسه",
      type: "تشویق",
      date: "2026-12-10",
      displayDate: "۱۹ آذر ۱۴۰۵",
      time: "۱۰:۳۰",
      reason:
        "دانش‌آموز در برگزاری برنامه علمی مدرسه مشارکت فعال داشته و در انجام مسئولیت‌های محول‌شده همکاری مناسبی نشان داده است.",
      registeredBy: "خانم احمدی",
      role: "معاون پرورشی",
      status: "ثبت نهایی",
      term: "نوبت اول",
      action: "تشویق دانش‌آموز در پرونده انضباطی ثبت شد.",
    },
    {
      id: 3,
      title: "عدم انجام تکلیف درسی",
      type: "گزارش انضباطی",
      date: "2026-12-05",
      displayDate: "۱۴ آذر ۱۴۰۵",
      time: "۰۹:۱۵",
      reason:
        "تکلیف تعیین‌شده برای درس فیزیک در زمان مقرر تحویل داده نشده است. این موضوع پس از تذکر قبلی مجدداً مشاهده شده است.",
      registeredBy: "آقای رضایی",
      role: "دبیر فیزیک",
      status: "رسیدگی شده",
      term: "نوبت اول",
      action: "موضوع با دانش‌آموز مطرح شد و مقرر گردید تکلیف جبرانی ارائه شود.",
    },
    {
      id: 4,
      title: "استفاده از تلفن همراه در کلاس",
      type: "اخطار",
      date: "2026-11-25",
      displayDate: "۴ آذر ۱۴۰۵",
      time: "۱۱:۰۰",
      reason:
        "در زمان برگزاری کلاس، تلفن همراه دانش‌آموز بدون اجازه دبیر مورد استفاده قرار گرفته است.",
      registeredBy: "آقای کریمی",
      role: "معاون آموزشی",
      status: "رسیدگی شده",
      term: "نوبت اول",
      action: "تذکر رسمی داده شد و موضوع به اطلاع والدین رسید.",
    },
    {
      id: 5,
      title: "بی‌نظمی در کلاس",
      type: "تذکر",
      date: "2026-11-18",
      displayDate: "۲۷ آبان ۱۴۰۵",
      time: "۰۸:۵۰",
      reason:
        "در جریان تدریس، صحبت‌های مکرر دانش‌آموز باعث برهم خوردن نظم کلاس و ایجاد اختلال در روند آموزش شده است.",
      registeredBy: "خانم حسینی",
      role: "دبیر ادبیات فارسی",
      status: "ثبت نهایی",
      term: "نوبت اول",
      action: "تذکر شفاهی توسط دبیر داده شد.",
    },
    {
      id: 6,
      title: "مشارکت در فعالیت گروهی",
      type: "تشویق",
      date: "2026-10-28",
      displayDate: "۶ آبان ۱۴۰۵",
      time: "۱۲:۰۰",
      reason:
        "دانش‌آموز در فعالیت گروهی کلاس همکاری مؤثری داشته و در انجام وظایف گروه مسئولیت‌پذیری مناسبی نشان داده است.",
      registeredBy: "خانم احمدی",
      role: "معاون پرورشی",
      status: "ثبت نهایی",
      term: "نوبت اول",
      action: "مورد تشویق در پرونده دانش‌آموز ثبت شد.",
    },
  ];

  const disciplineList = document.getElementById("disciplineList");
  const emptyState = document.getElementById("emptyState");

  const searchInput = document.getElementById("disciplineSearch");
  const typeFilter = document.getElementById("typeFilter");
  const statusFilter = document.getElementById("statusFilter");
  const termFilter = document.getElementById("termFilter");
  const sortFilter = document.getElementById("sortFilter");

  const resultCount = document.getElementById("resultCount");
  const totalRecords = document.getElementById("totalRecords");
  const clearFiltersButton = document.getElementById("clearFilters");

  const numberFormat = new Intl.NumberFormat("fa-IR");

  function toPersianNumber(value) {
    return numberFormat.format(value);
  }

  function updateOverview() {
    totalRecords.textContent = `${toPersianNumber(records.length)} مورد`;
  }

  function getFilteredRecords() {
    const searchValue = searchInput.value.trim().toLowerCase();

    let filtered = records.filter((record) => {
      const searchableText = [
        record.title,
        record.reason,
        record.registeredBy,
        record.role,
        record.action,
        record.type,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableText.includes(searchValue);

      const matchesType =
        typeFilter.value === "all" ||
        record.type === typeFilter.value;

      const matchesStatus =
        statusFilter.value === "all" ||
        record.status === statusFilter.value;

      const matchesTerm =
        termFilter.value === "all" ||
        record.term === termFilter.value;

      return (
        matchesSearch &&
        matchesType &&
        matchesStatus &&
        matchesTerm
      );
    });

    if (sortFilter.value === "oldest") {
      filtered.sort((a, b) => a.date.localeCompare(b.date));
    } else {
      filtered.sort((a, b) => b.date.localeCompare(a.date));
    }

    return filtered;
  }

  function getTypeIcon(type) {
    const icons = {
      "تشویق": "fa-award",
      "تذکر": "fa-comment-dots",
      "اخطار": "fa-triangle-exclamation",
      "گزارش انضباطی": "fa-file-lines",
    };

    return icons[type] || "fa-file-lines";
  }

  function getStatusIcon(status) {
    const icons = {
      "رسیدگی شده": "fa-circle-check",
      "در انتظار بررسی": "fa-clock",
      "ثبت نهایی": "fa-check",
    };

    return icons[status] || "fa-circle-info";
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      };

      return entities[character];
    });
  }

  function createRecordCard(record) {
    return `
      <article class="discipline-card">
        <div class="record-header">
          <div class="record-title-group">
            <span class="record-icon">
              <i class="fa-regular ${getTypeIcon(record.type)}"></i>
            </span>

            <div class="record-title-info">
              <h3>${escapeHTML(record.title)}</h3>
              <span>
                ${escapeHTML(record.displayDate)}
                ·
                ${escapeHTML(record.time)}
              </span>
            </div>
          </div>

          <span class="record-type">
            ${escapeHTML(record.type)}
          </span>
        </div>

        <div class="record-description">
          <div class="record-description-label">
            <i class="fa-regular fa-file-lines"></i>
            شرح و دلیل ثبت مورد
          </div>

          <p>${escapeHTML(record.reason)}</p>
        </div>

        <div class="record-meta">
          <div class="meta-item">
            <i class="fa-regular fa-user meta-icon"></i>
            <div class="meta-content">
              <span>ثبت‌کننده</span>
              <strong>${escapeHTML(record.registeredBy)}</strong>
            </div>
          </div>

          <div class="meta-item">
            <i class="fa-regular fa-briefcase meta-icon"></i>
            <div class="meta-content">
              <span>سمت ثبت‌کننده</span>
              <strong>${escapeHTML(record.role)}</strong>
            </div>
          </div>

          <div class="meta-item">
            <i class="fa-regular fa-clipboard-check meta-icon"></i>
            <div class="meta-content">
              <span>اقدام مدرسه</span>
              <strong>${escapeHTML(record.action)}</strong>
            </div>
          </div>

          <div class="meta-item">
            <i class="fa-regular fa-calendar meta-icon"></i>
            <div class="meta-content">
              <span>نوبت تحصیلی</span>
              <strong>${escapeHTML(record.term)}</strong>
            </div>
          </div>
        </div>

        <div class="record-footer">
          <span class="record-status">
            <i class="fa-regular ${getStatusIcon(record.status)}"></i>
            ${escapeHTML(record.status)}
          </span>

          <span class="record-term">
            شماره پرونده: ${toPersianNumber(record.id)}
          </span>
        </div>
      </article>
    `;
  }

  function renderRecords() {
    const filteredRecords = getFilteredRecords();

    disciplineList.innerHTML = filteredRecords
      .map(createRecordCard)
      .join("");

    resultCount.textContent =
      `${toPersianNumber(filteredRecords.length)} مورد`;

    disciplineList.hidden = filteredRecords.length === 0;
    emptyState.hidden = filteredRecords.length !== 0;
  }

  function clearFilters() {
    searchInput.value = "";
    typeFilter.value = "all";
    statusFilter.value = "all";
    termFilter.value = "all";
    sortFilter.value = "newest";

    renderRecords();
  }

  searchInput.addEventListener("input", renderRecords);
  typeFilter.addEventListener("change", renderRecords);
  statusFilter.addEventListener("change", renderRecords);
  termFilter.addEventListener("change", renderRecords);
  sortFilter.addEventListener("change", renderRecords);

  clearFiltersButton.addEventListener("click", clearFilters);

  updateOverview();
  renderRecords();
});