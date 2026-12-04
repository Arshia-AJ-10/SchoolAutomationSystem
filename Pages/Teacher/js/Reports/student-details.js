"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const studentId = params.get("student") || "1001";
  const classId = params.get("class") || "1";
  const storageKey = `student_details_${studentId}`;

  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [
    ...parent.querySelectorAll(selector),
  ];

  /* Helpers */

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

  function toPersianDigits(value) {
    return String(value ?? "").replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[digit]);
  }

  function getToday() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  function formatDate(date) {
    if (!date) return "-";

    const parts = date.split("-");
    return parts.length === 3
      ? toPersianDigits(`${parts[0]}/${parts[1]}/${parts[2]}`)
      : date;
  }

  function showMessage(message) {
    const toast = $("#toastMessage");

    if (!toast) {
      alert(message);
      return;
    }

    const text = $(".toast-text", toast);
    if (text) text.textContent = message;

    toast.classList.add("show");

    clearTimeout(showMessage.timer);
    showMessage.timer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2500);
  }

  function getDisciplineLabel(type) {
    return (
      {
        warning: "تذکر",
        positive: "تشویق",
        serious: "مورد جدی",
      }[type] || "سایر"
    );
  }

  /* Initial records are read from HTML */

  function readInitialDisciplines() {
    return $$("[data-initial-discipline]", $("#disciplineList")).map(
      (element, index) => ({
        id: index + 1,
        title: $("h3", element)?.textContent.trim() || "",
        type:
          $(" .discipline-meta .table-status", element)?.textContent.trim() ===
          "تشویق"
            ? "positive"
            : $(
                  " .discipline-meta .table-status",
                  element,
                )?.textContent.trim() === "مورد جدی"
              ? "serious"
              : "warning",
        date:
          $(".discipline-meta span:last-child", element)
            ?.textContent.replace(/[^\d۰-۹/]/g, "")
            .trim() || "",
        action:
          $(".discipline-action", element)
            ?.textContent.replace("اقدام انجام‌شده:", "")
            .trim() || "",
        description:
          $(".discipline-description", element)?.textContent.trim() || "",
      }),
    );
  }

  function readInitialNotes() {
    return $$("[data-initial-note]", $("#teacherNotes")).map(
      (element, index) => ({
        id: index + 1,
        title: $("h3", element)?.textContent.trim() || "",
        date:
          $(".teacher-note-meta span:first-child", element)
            ?.textContent.replace(/[^\d۰-۹/]/g, "")
            .trim() || "",
        subject:
          $(".teacher-note-meta span:last-child", element)
            ?.textContent.replace("ریاضی", "ریاضی")
            .trim() || "",
        description:
          $(".teacher-note-description", element)?.textContent.trim() || "",
      }),
    );
  }

  function getSavedData() {
    try {
      const saved = localStorage.getItem(storageKey);

      if (saved) {
        const parsed = JSON.parse(saved);

        return {
          disciplines: Array.isArray(parsed.disciplines)
            ? parsed.disciplines
            : [],
          notes: Array.isArray(parsed.notes) ? parsed.notes : [],
        };
      }
    } catch (error) {
      console.error("خطا در خواندن اطلاعات ذخیره‌شده:", error);
    }

    return {
      disciplines: readInitialDisciplines(),
      notes: readInitialNotes(),
    };
  }

  let savedData = getSavedData();

  function saveData() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(savedData));
      return true;
    } catch (error) {
      console.error("خطا در ذخیره اطلاعات:", error);
      showMessage("ذخیره اطلاعات انجام نشد.");
      return false;
    }
  }

  /* Discipline */

  function renderDisciplines() {
    const container = $("#disciplineList");
    const summary = $("#disciplineSummary");

    if (!container || !summary) return;

    const items = savedData.disciplines;
    const warningCount = items.filter((item) => item.type === "warning").length;
    const seriousCount = items.filter((item) => item.type === "serious").length;
    const positiveCount = items.filter(
      (item) => item.type === "positive",
    ).length;

    summary.textContent = items.length
      ? `${toPersianDigits(items.length)} مورد ثبت‌شده؛ ${toPersianDigits(warningCount)} تذکر، ${toPersianDigits(seriousCount)} مورد جدی و ${toPersianDigits(positiveCount)} تشویق.`
      : "مورد انضباطی ثبت نشده است.";

    if (!items.length) {
      container.innerHTML = `
                <div class="empty-state">
                    <i class="fa-regular fa-shield-check"></i>
                    <span>هیچ سابقه انضباطی برای این دانش‌آموز ثبت نشده است.</span>
                </div>
            `;
      return;
    }

    container.innerHTML = items
      .map(
        (item) => `
            <article class="discipline-item">
                <div class="discipline-item-top">
                    <div>
                        <h3>${escapeHTML(item.title)}</h3>
                        <div class="discipline-meta">
                            <span class="table-status">${escapeHTML(getDisciplineLabel(item.type))}</span>
                            <span>
                                <i class="fa-regular fa-calendar"></i>
                                ${escapeHTML(item.date)}
                            </span>
                        </div>
                    </div>

                    <button class="item-delete" type="button"
                        data-delete-discipline="${Number(item.id)}" aria-label="حذف مورد">
                        <i class="fa-regular fa-trash"></i>
                    </button>
                </div>

                ${
                  item.description
                    ? `
                    <p class="discipline-description">${escapeHTML(item.description)}</p>
                `
                    : ""
                }

                ${
                  item.action
                    ? `
                    <div class="discipline-action">
                        <strong>اقدام انجام‌شده:</strong>
                        ${escapeHTML(item.action)}
                    </div>
                `
                    : ""
                }
            </article>
        `,
      )
      .join("");
  }

  /* Teacher Notes */

  function renderNotes() {
    const container = $("#teacherNotes");

    if (!container) return;

    if (!savedData.notes.length) {
      container.innerHTML = `
                <div class="empty-state">
                    <i class="fa-regular fa-note-sticky"></i>
                    <span>یادداشت آموزشی ثبت نشده است.</span>
                </div>
            `;
      return;
    }

    container.innerHTML = savedData.notes
      .map(
        (item) => `
            <article class="teacher-note-item">
                <div class="teacher-note-top">
                    <div>
                        <h3>${escapeHTML(item.title)}</h3>
                        <div class="teacher-note-meta">
                            <span>
                                <i class="fa-regular fa-calendar"></i>
                                ${escapeHTML(item.date)}
                            </span>

                            ${
                              item.subject
                                ? `
                                <span>
                                    <i class="fa-regular fa-book"></i>
                                    ${escapeHTML(item.subject)}
                                </span>
                            `
                                : ""
                            }
                        </div>
                    </div>

                    <button class="item-delete" type="button"
                        data-delete-note="${Number(item.id)}" aria-label="حذف یادداشت">
                        <i class="fa-regular fa-trash"></i>
                    </button>
                </div>

                <p class="teacher-note-description">
                    ${escapeHTML(item.description)}
                </p>
            </article>
        `,
      )
      .join("");
  }

  /* Modal */

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    setTimeout(() => {
      $("input, textarea, select", modal)?.focus();
    }, 100);
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;

    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");

    if (!$(".modal-overlay.show")) {
      document.body.style.overflow = "";
    }
  }

  function setDefaultDates() {
    const today = getToday();

    $("#disciplineDate").value = today;
    $("#noteDate").value = today;
  }

  function setupModals() {
    $("#openDisciplineModal")?.addEventListener("click", () => {
      openModal("disciplineModal");
    });

    $("#openNoteModal")?.addEventListener("click", () => {
      openModal("noteModal");
    });

    $$("[data-close-modal]").forEach((button) => {
      button.addEventListener("click", () => {
        closeModal(button.dataset.closeModal);
      });
    });

    $$(".modal-overlay").forEach((modal) => {
      modal.addEventListener("click", (event) => {
        if (event.target === modal) closeModal(modal.id);
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        $$(".modal-overlay.show").forEach((modal) => closeModal(modal.id));
      }
    });

    setDefaultDates();
  }

  /* Add Discipline */

  function setupDisciplineForm() {
    const form = $("#disciplineForm");
    if (!form) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!form.reportValidity()) return;

      const formData = new FormData(form);

      const item = {
        id: Date.now(),
        title: String(formData.get("title") || "").trim(),
        type: formData.get("type"),
        date: formatDate(formData.get("date")),
        action: String(formData.get("action") || "").trim(),
        description: String(formData.get("description") || "").trim(),
      };

      savedData.disciplines.unshift(item);

      if (!saveData()) {
        savedData.disciplines.shift();
        return;
      }

      renderDisciplines();
      form.reset();
      setDefaultDates();
      closeModal("disciplineModal");
      showMessage("مورد انضباطی با موفقیت ثبت شد.");
    });
  }

  /* Add Note */

  function setupNoteForm() {
    const form = $("#noteForm");
    if (!form) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!form.reportValidity()) return;

      const formData = new FormData(form);

      const item = {
        id: Date.now(),
        title: String(formData.get("title") || "").trim(),
        subject: String(formData.get("subject") || "").trim(),
        date: formatDate(formData.get("date")),
        description: String(formData.get("description") || "").trim(),
      };

      savedData.notes.unshift(item);

      if (!saveData()) {
        savedData.notes.shift();
        return;
      }

      renderNotes();
      form.reset();
      setDefaultDates();
      closeModal("noteModal");
      showMessage("یادداشت آموزشی با موفقیت ثبت شد.");
    });
  }

  /* Delete */

  function setupDeleteActions() {
    document.addEventListener("click", (event) => {
      const disciplineButton = event.target.closest("[data-delete-discipline]");

      if (disciplineButton) {
        const id = Number(disciplineButton.dataset.deleteDiscipline);

        if (!confirm("از حذف این مورد انضباطی اطمینان دارید؟")) return;

        const previous = savedData.disciplines;
        savedData.disciplines = previous.filter(
          (item) => Number(item.id) !== id,
        );

        if (!saveData()) {
          savedData.disciplines = previous;
          return;
        }

        renderDisciplines();
        showMessage("مورد انضباطی حذف شد.");
        return;
      }

      const noteButton = event.target.closest("[data-delete-note]");

      if (noteButton) {
        const id = Number(noteButton.dataset.deleteNote);

        if (!confirm("از حذف این یادداشت اطمینان دارید؟")) return;

        const previous = savedData.notes;
        savedData.notes = previous.filter((item) => Number(item.id) !== id);

        if (!saveData()) {
          savedData.notes = previous;
          return;
        }

        renderNotes();
        showMessage("یادداشت حذف شد.");
      }
    });
  }

  /* Navigation */

  function setupBackLinks() {
    const backUrl = `../Classes/students.html?class=${encodeURIComponent(classId)}`;

    const studentsBackLink = $("#studentsBackLink");
    const backToStudents = $("#backToStudents");

    if (studentsBackLink) studentsBackLink.href = backUrl;
    if (backToStudents) backToStudents.href = backUrl;
  }

  /* Print */

  function setupPrint() {
    $("#printStudent")?.addEventListener("click", () => {
      window.print();
    });
  }

  /* Initialize */

  renderDisciplines();
  renderNotes();

  setupModals();
  setupDisciplineForm();
  setupNoteForm();
  setupDeleteActions();
  setupBackLinks();
  setupPrint();
});
