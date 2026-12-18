
document.addEventListener("DOMContentLoaded", function () {
  const absences = [
    {
      id: 1,
      date: "2026-12-15",
      day: "دوشنبه",
      displayDate: "۲۴ آذر ۱۴۰۵",
    },
    {
      id: 2,
      date: "2026-12-09",
      day: "سه‌شنبه",
      displayDate: "۱۸ آذر ۱۴۰۵",
    },
    {
      id: 3,
      date: "2026-11-25",
      day: "سه‌شنبه",
      displayDate: "۴ آذر ۱۴۰۵",
    },
    {
      id: 4,
      date: "2026-11-11",
      day: "سه‌شنبه",
      displayDate: "۲۰ آبان ۱۴۰۵",
    },
  ];

  const STORAGE_KEY = "student-absence-reasons-v1";

  const absenceList = document.getElementById("absenceList");
  const absenceCount = document.getElementById("absenceCount");
  const absenceListCount = document.getElementById("absenceListCount");
  const emptyState = document.getElementById("emptyState");

  const modal = document.getElementById("reasonModal");
  const closeModalButton = document.getElementById("closeModal");
  const cancelModalButton = document.getElementById("cancelModal");

  const reasonForm = document.getElementById("reasonForm");
  const reasonInput = document.getElementById("absenceReason");
  const selectedDate = document.getElementById("selectedDate");
  const characterCount = document.getElementById("characterCount");

  let selectedAbsenceId = null;

  function getSavedReasons() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch (error) {
      return {};
    }
  }

  let savedReasons = getSavedReasons();

  function saveReasons() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedReasons));
  }

  function toPersianNumber(value) {
    return new Intl.NumberFormat("fa-IR").format(value);
  }

  function updateOverview() {
    const total = absences.length;

    absenceCount.textContent = `${toPersianNumber(total)} روز`;
    absenceListCount.textContent = `${toPersianNumber(total)} مورد`;
  }

  function renderAbsences() {
    absenceList.innerHTML = absences
      .map((absence) => {
        const hasReason = Boolean(
          savedReasons[absence.id]?.trim()
        );

        return `
          <button
            class="absence-card"
            type="button"
            data-absence-id="${absence.id}"
            aria-label="ثبت دلیل غیبت ${absence.displayDate}"
          >
            <span class="absence-date-icon">
              <i class="fa-regular fa-calendar-days"></i>
            </span>

            <span class="absence-card-info">
              <strong>${absence.displayDate}</strong>
              <span>${absence.day}</span>
            </span>

            <span class="absence-card-status ${hasReason ? "has-reason" : ""}">
              <i class="fa-regular ${hasReason ? "fa-circle-check" : "fa-pen-to-square"}"></i>
              ${hasReason ? "دلیل ثبت شده" : "ثبت دلیل"}
            </span>

            <i class="fa-regular fa-chevron-left absence-card-arrow"></i>
          </button>
        `;
      })
      .join("");

    emptyState.hidden = absences.length !== 0;
    absenceList.hidden = absences.length === 0;
  }

  function openModal(absenceId) {
    const absence = absences.find(
      (item) => item.id === Number(absenceId)
    );

    if (!absence) return;

    selectedAbsenceId = absence.id;
    selectedDate.textContent = `${absence.day}، ${absence.displayDate}`;

    reasonInput.value = savedReasons[absence.id] || "";
    updateCharacterCount();

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    setTimeout(() => {
      reasonInput.focus();
    }, 100);
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    selectedAbsenceId = null;
  }

  function updateCharacterCount() {
    characterCount.textContent =
      `${toPersianNumber(reasonInput.value.length)} / ۱۰۰۰`;
  }

  absenceList.addEventListener("click", function (event) {
    const card = event.target.closest("[data-absence-id]");

    if (!card) return;

    openModal(card.dataset.absenceId);
  });

  closeModalButton.addEventListener("click", closeModal);
  cancelModalButton.addEventListener("click", closeModal);

  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });

  reasonInput.addEventListener("input", updateCharacterCount);

  reasonForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (selectedAbsenceId === null) return;

    const reason = reasonInput.value.trim();

    if (!reason) {
      reasonInput.focus();
      return;
    }

    savedReasons[selectedAbsenceId] = reason;

    saveReasons();
    renderAbsences();
    closeModal();
  });

  updateOverview();
  renderAbsences();
});
