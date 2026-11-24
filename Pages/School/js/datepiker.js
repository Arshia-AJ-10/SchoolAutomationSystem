let selectedAttendanceDate = null;

function initAttendanceDatePicker() {
  const today = new persianDate();

  selectedAttendanceDate = today.format("YYYY/MM/DD");

  $("#attendanceDatePicker").val(selectedAttendanceDate);

  $("#attendanceDatePicker").persianDatepicker({
    format: "YYYY/MM/DD",
    initialValue: true,
    autoClose: true,
    observer: false,
    calendarType: "persian",
    calendar: {
      persian: {
        locale: "fa",
        showHint: true,
      },
    },
    onSelect: function (unix) {
      const date = new persianDate(unix).format("YYYY/MM/DD");

      selectedAttendanceDate = date;

      updateAttendanceDate(date);
      refreshAttendanceView();
    },
  });

  observeAttendanceDatepicker();

  updateAttendanceDate(selectedAttendanceDate);
}

function observeAttendanceDatepicker() {
  const observer = new MutationObserver(function () {
    const calendar = document.querySelector("#plotId.datepicker-plot-area");

    if (calendar && !calendar.classList.contains("attendance-datepicker")) {
      calendar.classList.add("attendance-datepicker");
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });

  const calendar = document.querySelector("#plotId.datepicker-plot-area");

  if (calendar) {
    calendar.classList.add("attendance-datepicker");
  }
}

function updateAttendanceDate(date) {
  document.getElementById("attendanceTodayDate").textContent =
    date === new persianDate().format("YYYY/MM/DD")
      ? "امروز"
      : "تاریخ انتخاب‌شده: " + date;
}

function refreshAttendanceView() {
  updateSummary();
  renderQuickAbsences();
  renderClasses();
  hideDetails();
}

$(document).ready(function () {
  initAttendanceDatePicker();
});