"use strict";

(() => {
  const exam = {
    title: "آزمون فصل دوم ریاضی",
    className: "دهم تجربی",
    subject: "ریاضی",
    date: "۱۴۰۵/۰۹/۱۵",
    time: "۱۰:۰۰",
    duration: "۹۰ دقیقه",
    totalScore: 20,
  };

  const students = [
    { id: 1, name: "آرمان محمدی", grade: 19.5, status: "present" },
    { id: 2, name: "پارسا احمدی", grade: 18.5, status: "present" },
    { id: 3, name: "امیرعلی رضایی", grade: 17, status: "present" },
    { id: 4, name: "محمدحسین کریمی", grade: 16.5, status: "present" },
    { id: 5, name: "علیرضا حسینی", grade: 15, status: "present" },
    { id: 6, name: "سامیار مرادی", grade: 14.5, status: "present" },
    { id: 7, name: "پارسا جعفری", grade: 13, status: "present" },
    { id: 8, name: "امیرحسین کاظمی", grade: null, status: "absent" },
  ];

  const $ = (id) => document.getElementById(id);

  const faNumber = (value) => Number(value).toLocaleString("fa-IR");

  // اطلاعات آزمون
  $("examTitle").textContent = exam.title;
  $("examClass").textContent = exam.className;
  $("examSubject").textContent = exam.subject;
  $("examDate").textContent = exam.date;
  $("examTime").textContent = exam.time;
  $("examDuration").textContent = exam.duration;
  $("totalScore").textContent = faNumber(exam.totalScore);

  // محاسبه آمار
  const presentStudents = students.filter(
    (student) => student.status === "present",
  );

  const absentStudents = students.filter(
    (student) => student.status === "absent",
  );

  const grades = presentStudents.map((student) => student.grade);

  const average = grades.reduce((sum, grade) => sum + grade, 0) / grades.length;
  const highest = Math.max(...grades);
  const lowest = Math.min(...grades);

  $("studentCount").textContent = faNumber(students.length);
  $("classAverage").textContent = faNumber(average.toFixed(2));
  $("highestGrade").textContent = faNumber(highest);
  $("lowestGrade").textContent = faNumber(lowest);

  $("presentCount").textContent = faNumber(presentStudents.length);
  $("absentCount").textContent = faNumber(absentStudents.length);

  $("attendanceText").textContent =
    `${faNumber(presentStudents.length)} حاضر از ${faNumber(students.length)} نفر`;

  $("studentsTotal").textContent = `${faNumber(students.length)} نفر`;

  $("attendanceProgress").style.width =
    `${(presentStudents.length / students.length) * 100}%`;

  // نمایش فهرست دانش‌آموزان
  const resultsContainer = $("studentResults");

  function renderStudents() {
    const searchValue = $("studentSearch").value.trim();
    const statusValue = $("statusFilter").value;

    const filteredStudents = students.filter((student) => {
      const matchesSearch = student.name.includes(searchValue);

      const matchesStatus =
        statusValue === "all" || student.status === statusValue;

      return matchesSearch && matchesStatus;
    });

    resultsContainer.innerHTML = filteredStudents
      .map((student) => {
        const isAbsent = student.status === "absent";

        return `
                <article class="student-row">

                    <div class="student-information">

                        <div class="student-avatar">
                            ${student.name.charAt(0)}
                        </div>

                        <div class="student-details">
                            <strong>${student.name}</strong>
                            <span>${exam.className}</span>
                        </div>

                    </div>

                    <div class="student-result">

                        ${
                          isAbsent
                            ? `<span class="student-absent">غایب</span>`
                            : `
                                    <div class="student-grade">
                                        <strong>${faNumber(student.grade)}</strong>
                                        <small>از ${faNumber(exam.totalScore)}</small>
                                    </div>
                                `
                        }

                        <span class="student-status">
                            <i class="fa-regular ${isAbsent ? "fa-circle-xmark" : "fa-circle-check"}"></i>
                            ${isAbsent ? "غایب" : "حاضر"}
                        </span>

                    </div>

                </article>
            `;
      })
      .join("");

    $("emptyState").hidden = filteredStudents.length !== 0;

    $("filteredCount").textContent =
      `نمایش ${faNumber(filteredStudents.length)} دانش‌آموز`;
  }

  // جستجو
  $("studentSearch").addEventListener("input", renderStudents);

  // فیلتر وضعیت
  $("statusFilter").addEventListener("change", renderStudents);

  renderStudents();
})();
