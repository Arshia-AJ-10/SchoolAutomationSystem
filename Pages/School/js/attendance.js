document.addEventListener("DOMContentLoaded", function () {
  const students = {
    a: {
      name: "آرین رضایی",
      code: "۱۴۰۳۰۱۲۵",
      mother: "09121234567",
      father: "09129876543",
    },
    b: {
      name: "پارسا احمدی",
      code: "۱۴۰۳۰۱۴۸",
      mother: "09121112233",
      father: "09123334455",
    },
    c: {
      name: "امیرحسین کریمی",
      code: "۱۴۰۳۰۱۶۲",
      mother: "09125556677",
      father: "09127778899",
    },
    d: {
      name: "سینا مرادی",
      code: "۱۴۰۳۰۲۱۰",
      mother: "09122223344",
      father: "09125554433",
    },
    e: {
      name: "مهدی نادری",
      code: "۱۴۰۳۰۲۱۵",
      mother: "09126667788",
      father: "09129998877",
    },
    f: {
      name: "علی شریفی",
      code: "۱۴۰۳۰۳۲۰",
      mother: "09127776655",
      father: "09128887766",
    },
    g: {
      name: "امیررضا صادقی",
      code: "۱۴۰۲۰۱۱۲",
      mother: "09123332211",
      father: "09124443322",
    },
    h: {
      name: "محمدرضا قاسمی",
      code: "۱۴۰۲۰۱۱۸",
      mother: "09125554411",
      father: "09126665522",
    },
    i: {
      name: "پارسا نوری",
      code: "۱۴۰۲۰۲۱۱",
      mother: "09121113344",
      father: "09124445566",
    },
    j: {
      name: "آرمان حیدری",
      code: "۱۴۰۲۰۳۲۵",
      mother: "09121119988",
      father: "09122228899",
    },
    k: {
      name: "سجاد احمدی",
      code: "۱۴۰۱۰۱۳۱",
      mother: "09123334488",
      father: "09125556688",
    },
    l: {
      name: "مهدی رضایی",
      code: "۱۴۰۱۰۲۱۵",
      mother: "09124445566",
      father: "09127778899",
    },
  };

  function period(subject, teacher, absences = []) {
    return { subject, teacher, absences };
  }

  const classes = [
    {
      id: "10-1",
      name: "دهم تجربی ۱",
      grade: "پایه دهم",
      studentsCount: 28,
      periods: [
        period("ریاضی", "علی محمدی", [students.a, students.b]),
        period("فیزیک", "مریم احمدی", [students.c]),
        period("شیمی", "رضا کریمی"),
        period("ادبیات فارسی", "زهرا رضایی"),
      ],
    },
    {
      id: "10-2",
      name: "دهم تجربی ۲",
      grade: "پایه دهم",
      studentsCount: 26,
      periods: [
        period("زیست‌شناسی", "محمد حیدری", [students.d]),
        period("ریاضی", "علی محمدی", [students.e]),
        period("فیزیک", "مریم احمدی"),
        period("زبان انگلیسی", "نرگس موسوی"),
      ],
    },
    {
      id: "10-3",
      name: "دهم ریاضی ۱",
      grade: "پایه دهم",
      studentsCount: 27,
      periods: [
        period("هندسه", "رضا کریمی", [students.f]),
        period("فیزیک", "مریم احمدی"),
        period("شیمی", "محمد حیدری"),
        period("فارسی", "زهرا رضایی"),
      ],
    },
    {
      id: "11-1",
      name: "یازدهم ریاضی ۱",
      grade: "پایه یازدهم",
      studentsCount: 30,
      periods: [
        period("حسابان", "حسین موسوی", [students.g, students.h]),
        period("هندسه", "رضا کریمی", [students.f]),
        period("فیزیک", "علی محمدی"),
        period("زبان انگلیسی", "نرگس موسوی"),
      ],
    },
    {
      id: "11-2",
      name: "یازدهم تجربی ۱",
      grade: "پایه یازدهم",
      studentsCount: 29,
      periods: [
        period("زیست‌شناسی", "محمد حیدری", [students.i]),
        period("شیمی", "مریم احمدی"),
        period("ریاضی", "علی محمدی"),
        period("فارسی", "زهرا رضایی"),
      ],
    },
    {
      id: "11-3",
      name: "یازدهم تجربی ۲",
      grade: "پایه یازدهم",
      studentsCount: 25,
      periods: [
        period("فیزیک", "علی محمدی", [students.j]),
        period("زیست‌شناسی", "محمد حیدری"),
        period("شیمی", "مریم احمدی"),
        period("دین و زندگی", "زهرا رضایی"),
      ],
    },
    {
      id: "12-1",
      name: "دوازدهم تجربی ۱",
      grade: "پایه دوازدهم",
      studentsCount: 27,
      periods: [
        period("شیمی", "مریم احمدی", [students.k]),
        period("زیست‌شناسی", "محمد حیدری"),
        period("ریاضی", "علی محمدی"),
        period("فارسی", "زهرا رضایی"),
      ],
    },
    {
      id: "12-2",
      name: "دوازدهم ریاضی ۱",
      grade: "پایه دوازدهم",
      studentsCount: 28,
      periods: [
        period("حسابان", "حسین موسوی", [students.l]),
        period("هندسه", "رضا کریمی"),
        period("فیزیک", "علی محمدی"),
        period("زبان انگلیسی", "نرگس موسوی"),
      ],
    },
    {
      id: "12-3",
      name: "دوازدهم تجربی ۲",
      grade: "پایه دوازدهم",
      studentsCount: 26,
      periods: [
        period("زیست‌شناسی", "محمد حیدری"),
        period("شیمی", "مریم احمدی"),
        period("ریاضی", "علی محمدی"),
        period("فارسی", "زهرا رضایی"),
      ],
    },
    {
      id: "12-4",
      name: "دوازدهم ریاضی ۲",
      grade: "پایه دوازدهم",
      studentsCount: 29,
      periods: [
        period("فیزیک", "علی محمدی"),
        period("حسابان", "حسین موسوی"),
        period("هندسه", "رضا کریمی"),
        period("زبان انگلیسی", "نرگس موسوی"),
      ],
    },
  ];

  const classList = document.getElementById("classList");
  const periodList = document.getElementById("periodList");

  const selectedClassName = document.getElementById("selectedClassName");
  const detailsEmpty = document.getElementById("detailsEmpty");
  const detailsContent = document.getElementById("detailsContent");

  const detailsTitle = document.getElementById("detailsTitle");
  const detailsTeacher = document.getElementById("detailsTeacher");
  const detailsAbsenceCount = document.getElementById("detailsAbsenceCount");
  const studentsCount = document.getElementById("studentsCount");
  const absentStudents = document.getElementById("absentStudents");

  let selectedClassId = classes[0].id;

  function getClassAbsenceCount(classItem) {
    return classItem.periods.reduce((total, periodItem) => {
      return total + periodItem.absences.length;
    }, 0);
  }

  function getAllAbsences() {
    const result = [];

    classes.forEach((classItem) => {
      classItem.periods.forEach((periodItem, periodIndex) => {
        periodItem.absences.forEach((student) => {
          result.push({
            ...student,
            className: classItem.name,
            classId: classItem.id,
            periodNumber: periodIndex + 1,
            subject: periodItem.subject,
            teacher: periodItem.teacher,
          });
        });
      });
    });

    return result;
  }

  function updateSummary() {
    const allAbsences = getAllAbsences();

    const classesWithAbsence = new Set(allAbsences.map((item) => item.classId));

    const periodsWithAbsence = new Set(
      allAbsences.map((item) => `${item.classId}-${item.periodNumber}`),
    );

    const phoneCount = allAbsences.filter((item) => item.father).length;

    document.getElementById("totalAbsences").textContent = allAbsences.length;
    document.getElementById("classesWithAbsence").textContent =
      classesWithAbsence.size;
    document.getElementById("periodsWithAbsence").textContent =
      periodsWithAbsence.size;
    document.getElementById("followUpCount").textContent = phoneCount;

    document.getElementById("quickAbsenceCount").textContent =
      `${allAbsences.length} غایب`;

    document.getElementById("classCount").innerHTML =
      `<i class="fa-solid fa-door-open"></i> ${classes.length} کلاس`;
  }

  function renderQuickAbsences() {
    const list = document.getElementById("quickAbsenceList");
    const allAbsences = getAllAbsences();

    if (allAbsences.length === 0) {
      list.innerHTML = `
            <div class="quick-empty">
                <i class="fa-solid fa-circle-check"></i>
                هیچ غیبتی برای امروز ثبت نشده است.
            </div>
        `;
      return;
    }

    list.innerHTML = allAbsences
      .map(
        (student) => `
        <article class="quick-absence-card">

            <div class="quick-student-avatar">
                <i class="fa-solid fa-user"></i>
            </div>

            <div class="quick-student-info">
                <strong>${student.name}</strong>

                <span>
                    ${student.subject} · زنگ ${student.periodNumber}
                </span>

                <div class="quick-student-class">
                    <i class="fa-solid fa-door-open"></i>
                    ${student.className}
                </div>
            </div>

            ${
              student.father
                ? `
                    <a class="quick-call" href="tel:${student.father}" title="تماس با پدر">
                        <i class="fa-solid fa-phone"></i>
                        <span>${student.father}</span>
                    </a>
                `
                : `
                    <span class="quick-call quick-call-disabled" title="شماره پدر ثبت نشده">
                        <i class="fa-solid fa-phone-slash"></i>
                        <span>ثبت نشده</span>
                    </span>
                `
            }

        </article>
    `,
      )
      .join("");
  }

  function renderClasses() {
    classList.innerHTML = classes
      .map((classItem) => {
        const absenceCount = getClassAbsenceCount(classItem);

        return `
            <button
                class="class-card ${classItem.id === selectedClassId ? "active" : ""}"
                data-class="${classItem.id}"
                type="button"
            >
                <div class="class-card-top">
                    <span class="class-grade">${classItem.grade}</span>
                    <i class="fa-solid fa-arrow-left"></i>
                </div>

                <strong>${classItem.name}</strong>

                <div class="class-card-bottom">
                    <span>${classItem.studentsCount} دانش‌آموز</span>
                    <span class="class-absence">${absenceCount} غیبت</span>
                </div>
            </button>
        `;
      })
      .join("");

    classList.querySelectorAll(".class-card").forEach((button) => {
      button.addEventListener("click", function () {
        selectedClassId = button.dataset.class;

        renderClasses();
        renderPeriods();
        hideDetails();
      });
    });
  }

  function renderPeriods() {
    const classItem = classes.find((item) => item.id === selectedClassId);

    if (!classItem) return;

    selectedClassName.textContent = classItem.name;

    periodList.innerHTML = classItem.periods
      .map((periodItem, index) => {
        const count = periodItem.absences.length;

        return `
            <button
                class="period-item"
                data-period="${index}"
                type="button"
            >

                <div class="period-number">
                    ${String(index + 1).padStart(2, "0")}
                </div>

                <div class="period-info">
                    <strong>${periodItem.subject}</strong>
                    <span>
                        <i class="fa-solid fa-user-tie"></i>
                        ${periodItem.teacher}
                    </span>
                </div>

                <div class="period-meta">
                    <span class="period-absence-count">
                        ${count === 0 ? "بدون غیبت" : `${count} غیبت`}
                    </span>
                    <i class="fa-solid fa-chevron-left"></i>
                </div>

            </button>
        `;
      })
      .join("");

    periodList.querySelectorAll(".period-item").forEach((button) => {
      button.addEventListener("click", function () {
        periodList.querySelectorAll(".period-item").forEach((item) => {
          item.classList.remove("active");
        });

        button.classList.add("active");

        const periodIndex = Number(button.dataset.period);

        renderDetails(classItem, periodIndex);

        if (window.innerWidth <= 900) {
          document.getElementById("absenceDetailsPanel").scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      });
    });
  }

  function renderDetails(classItem, periodIndex) {
    const periodItem = classItem.periods[periodIndex];
    const count = periodItem.absences.length;

    detailsEmpty.style.display = "none";
    detailsContent.classList.add("show");

    detailsTitle.textContent = `زنگ ${periodIndex + 1} · ${periodItem.subject}`;

    detailsTeacher.textContent = `کلاس ${classItem.name} | معلم: ${periodItem.teacher}`;

    detailsAbsenceCount.textContent = count;
    studentsCount.textContent = `${count} دانش‌آموز`;

    if (count === 0) {
      absentStudents.innerHTML = `
            <div class="no-absence">
                <i class="fa-solid fa-circle-check"></i>
                <strong>غیبتی ثبت نشده است</strong>
                <span>برای این زنگ هیچ دانش‌آموز غایبی ثبت نشده است.</span>
            </div>
        `;
      return;
    }

    absentStudents.innerHTML = periodItem.absences
      .map(
        (student) => `
        <article class="absent-student">

            <div class="student-main">
                <div class="student-avatar">
                    <i class="fa-solid fa-user"></i>
                </div>

                <div class="student-name-info">
                    <strong>${student.name}</strong>
                    <span>شماره دانش‌آموزی: ${student.code}</span>
                </div>

                <span class="absence-badge">غایب</span>
            </div>

            <div class="student-contacts">

                ${
                  student.mother
                    ? `
                        <a href="tel:${student.mother}" class="contact-card">
                            <span class="contact-icon">
                                <i class="fa-solid fa-phone"></i>
                            </span>

                            <span class="contact-info">
                                <small>شماره مادر</small>
                                <strong dir="ltr">${student.mother}</strong>
                            </span>

                            <i class="fa-solid fa-arrow-up-right-from-square contact-arrow"></i>
                        </a>
                    `
                    : `
                        <div class="contact-card" aria-disabled="true">
                            <span class="contact-icon">
                                <i class="fa-solid fa-phone-slash"></i>
                            </span>

                            <span class="contact-info">
                                <small>شماره مادر</small>
                                <strong>ثبت نشده</strong>
                            </span>
                        </div>
                    `
                }

                ${
                  student.father
                    ? `
                        <a href="tel:${student.father}" class="contact-card">
                            <span class="contact-icon">
                                <i class="fa-solid fa-phone"></i>
                            </span>

                            <span class="contact-info">
                                <small>شماره پدر</small>
                                <strong dir="ltr">${student.father}</strong>
                            </span>

                            <i class="fa-solid fa-arrow-up-right-from-square contact-arrow"></i>
                        </a>
                    `
                    : `
                        <div class="contact-card" aria-disabled="true">
                            <span class="contact-icon">
                                <i class="fa-solid fa-phone-slash"></i>
                            </span>

                            <span class="contact-info">
                                <small>شماره پدر</small>
                                <strong>ثبت نشده</strong>
                            </span>
                        </div>
                    `
                }

            </div>
        </article>
    `,
      )
      .join("");
  }

  function hideDetails() {
    detailsContent.classList.remove("show");
    detailsEmpty.style.display = "flex";
  }

  const today = new Date();

  document.getElementById("attendanceTodayDate").textContent =
    new Intl.DateTimeFormat("fa-IR", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(today);

  updateSummary();
  renderQuickAbsences();
  renderClasses();
  renderPeriods();
});