"use strict";

document.addEventListener("DOMContentLoaded", () => {

    const studentList = document.getElementById("studentList");
    const studentSearch = document.getElementById("studentSearch");
    const clearSearch = document.getElementById("clearSearch");
    const emptyState = document.getElementById("emptyState");

    const presentCount = document.getElementById("presentCount");
    const absentCount = document.getElementById("absentCount");
    const excusedCount = document.getElementById("excusedCount");
    const lateCount = document.getElementById("lateCount");

    const visibleCount = document.getElementById("visibleCount");
    const saveDescription = document.getElementById("saveDescription");

    const saveAttendance = document.getElementById("saveAttendance");

    const classTitle = document.getElementById("classTitle");
    const classSubject = document.getElementById("classSubject");
    const classInfo = document.getElementById("classInfo");

    const statusModal = document.getElementById("statusModal");
    const modalTitle = document.getElementById("modalTitle");
    const modalLabel = document.getElementById("modalLabel");
    const modalStudentName = document.getElementById("modalStudentName");
    const statusNote = document.getElementById("statusNote");

    const closeModal = document.getElementById("closeModal");
    const cancelModal = document.getElementById("cancelModal");
    const confirmStatus = document.getElementById("confirmStatus");

    const toast = document.getElementById("toastMessage");

    let activeFilter = "all";
    let toastTimer;
    let selectedStudent = null;
    let selectedStatus = null;

    // Class Data

    const classes = {
        "class-10-experimental": {
            title: "دهم تجربی",
            subject: "ریاضی",
            room: "کلاس ۱۰۱",
            students: 28,
        },

        "class-11-math": {
            title: "یازدهم ریاضی",
            subject: "ریاضی",
            room: "کلاس ۲۰۲",
            students: 24,
        },

        "class-10-humanities": {
            title: "دهم انسانی",
            subject: "ریاضی",
            room: "کلاس ۱۰۳",
            students: 26,
        },

        "class-12-experimental": {
            title: "دوازدهم تجربی",
            subject: "ریاضی",
            room: "کلاس ۳۰۱",
            students: 22,
        },
    };

    // Student Names

    const studentNames = [
        "آراد محمدی",
        "امیرحسین رضایی",
        "علی احمدی",
        "محمدرضا کریمی",
        "پارسا حسینی",
        "مهدی مرادی",
        "آرین جعفری",
        "طاها اکبری",
        "ابوالفضل قاسمی",
        "امیرعلی موسوی",
        "محمد امینی",
        "سینا رحیمی",
        "کیان حیدری",
        "یاسین نادری",
        "متین صادقی",
        "سامیار رستمی",
        "اشکان شریفی",
        "علی‌رضا زمانی",
        "بردیا کاظمی",
        "امیرمحمد یوسفی",
        "ماهان عباسی",
        "پوریا حاتمی",
        "پارسا محمودی",
        "محمدطاها ملکی",
        "سامان اسدی",
        "آرمان اکبری",
        "شایان ابراهیمی",
        "کیارش فلاح",
    ];

    // Read Selected Class

    const params = new URLSearchParams(window.location.search);
    const classId = params.get("class");
    const selectedClass = classes[classId];

    if (!selectedClass) {
        window.location.href = "classes.html";
        return;
    }

    // Date Key

    const today = new Date();

    const dateKey = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0"),
    ].join("-");

    const storageKey = `attendance-${dateKey}-${classId}`;

    // Students

    const students = studentNames
        .slice(0, selectedClass.students)
        .map((name, index) => ({
            id: index + 1,
            name,
            status: "present",
            note: "",
        }));

    // Load Saved Attendance

    let savedData = null;

    try {
        savedData = JSON.parse(localStorage.getItem(storageKey));
    } catch (error) {
        savedData = null;
    }

    if (savedData && Array.isArray(savedData.students)) {

        students.forEach((student) => {

            const savedStudent = savedData.students.find(
                (item) => item.id === student.id
            );

            if (
                savedStudent &&
                ["present", "absent", "excused", "late"].includes(savedStudent.status)
            ) {
                student.status = savedStudent.status;
                student.note = savedStudent.note || "";
            }

        });

    }

    // Class Information

    classTitle.textContent = selectedClass.title;
    classSubject.textContent = selectedClass.subject;

    classInfo.textContent =
        `${selectedClass.students.toLocaleString("fa-IR")} دانش‌آموز · ${selectedClass.room}`;

    // Toast

    function showToast(message) {

        if (!toast) return;

        const text = toast.querySelector(".toast-text");

        if (text) {
            text.textContent = message;
        }

        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 2500);

    }

    // Update Summary

    function updateSummary() {

        const counts = {
            present: 0,
            absent: 0,
            excused: 0,
            late: 0,
        };

        students.forEach((student) => {
            counts[student.status]++;
        });

        presentCount.textContent = counts.present.toLocaleString("fa-IR");
        absentCount.textContent = counts.absent.toLocaleString("fa-IR");
        excusedCount.textContent = counts.excused.toLocaleString("fa-IR");
        lateCount.textContent = counts.late.toLocaleString("fa-IR");

        const marked = students.length - counts.present - counts.absent - counts.excused - counts.late;

        saveDescription.textContent =
            marked > 0
                ? `${marked.toLocaleString("fa-IR")} دانش‌آموز تعیین وضعیت نشده است.`
                : "وضعیت تمام دانش‌آموزان مشخص شده است.";

    }

    // Status Options

    const statusOptions = [
        {
            value: "present",
            icon: "fa-check",
            title: "حاضر",
        },
        {
            value: "absent",
            icon: "fa-xmark",
            title: "غایب",
        },
        {
            value: "excused",
            icon: "fa-file-circle-check",
            title: "غیبت موجه",
        },
        {
            value: "late",
            icon: "fa-clock",
            title: "تأخیر",
        },
    ];

    // Render Students

    function renderStudents() {

        const searchValue = studentSearch.value.trim().toLowerCase();

        const filteredStudents = students.filter((student) => {

            const matchesSearch = student.name.toLowerCase().includes(searchValue);

            const matchesFilter =
                activeFilter === "all" || student.status === activeFilter;

            return matchesSearch && matchesFilter;

        });

        studentList.innerHTML = "";

        visibleCount.textContent =
            `${filteredStudents.length.toLocaleString("fa-IR")} نفر`;

        emptyState.hidden = filteredStudents.length !== 0;

        filteredStudents.forEach((student) => {

            const card = document.createElement("article");
            card.className = "student-card";

            const buttons = statusOptions.map((option) => {

                const active = student.status === option.value;

                return `
                    <button
                        type="button"
                        class="status-button ${active ? "active" : ""} ${option.value}"
                        data-student-id="${student.id}"
                        data-status="${option.value}"
                        title="${option.title}"
                        aria-label="${option.title}"
                        aria-pressed="${active}"
                    >
                        <i class="fa-solid ${option.icon}"></i>
                    </button>
                `;

            }).join("");

            let noteHTML = "";

            if (student.note) {
                noteHTML = `
                    <span class="student-note">
                        <i class="fa-regular fa-comment"></i>
                        ${student.note}
                    </span>
                `;
            }

            card.innerHTML = `
                <span class="student-number">
                    ${student.id.toLocaleString("fa-IR")}
                </span>

                <div class="student-info">
                    <strong>${student.name}</strong>
                    ${noteHTML}
                </div>

                <div class="student-status">
                    ${buttons}
                </div>
            `;

            studentList.appendChild(card);

        });

        updateSummary();

    }

    // Open Description Modal

    function openStatusModal(student, status) {

        selectedStudent = student;
        selectedStatus = status;

        const isExcused = status === "excused";

        modalLabel.textContent = isExcused
            ? "ثبت دلیل غیبت"
            : "ثبت دلیل تأخیر";

        modalTitle.textContent = isExcused
            ? "غیبت موجه"
            : "تأخیر دانش‌آموز";

        modalStudentName.textContent = student.name;

        statusNote.value = student.note || "";

        statusNote.placeholder = isExcused
            ? "مثلاً: بیماری، مراجعه به پزشک و..."
            : "مثلاً: تأخیر در سرویس مدرسه، ترافیک و...";

        statusModal.hidden = false;

        setTimeout(() => {
            statusNote.focus();
        }, 100);

    }

    // Close Modal

    function hideStatusModal() {

        statusModal.hidden = true;

        selectedStudent = null;
        selectedStatus = null;

        statusNote.value = "";

    }

    closeModal.addEventListener("click", hideStatusModal);
    cancelModal.addEventListener("click", hideStatusModal);

    statusModal.querySelector("[data-close-modal]").addEventListener(
        "click",
        hideStatusModal
    );

    // Confirm Description

    confirmStatus.addEventListener("click", () => {

        const note = statusNote.value.trim();

        if (!note) {
            showToast("لطفاً توضیحات را وارد کنید.");
            statusNote.focus();
            return;
        }

        if (!selectedStudent || !selectedStatus) return;

        selectedStudent.status = selectedStatus;
        selectedStudent.note = note;

        hideStatusModal();
        renderStudents();

        showToast("وضعیت دانش‌آموز ثبت شد.");

    });

    // Change Student Status

    studentList.addEventListener("click", (event) => {

        const button = event.target.closest(".status-button");

        if (!button) return;

        const studentId = Number(button.dataset.studentId);
        const status = button.dataset.status;

        const student = students.find((item) => item.id === studentId);

        if (!student) return;

        if (status === "excused" || status === "late") {

            openStatusModal(student, status);
            return;

        }

        student.status = status;
        student.note = "";

        renderStudents();

    });

    // Search

    function searchStudents() {

        renderStudents();

        clearSearch.style.display =
            studentSearch.value.trim() ? "flex" : "none";

    }

    studentSearch.addEventListener("input", searchStudents);

    clearSearch.addEventListener("click", () => {

        studentSearch.value = "";

        searchStudents();

        studentSearch.focus();

    });

    // Filters

    document.querySelectorAll(".filter-button").forEach((button) => {

        button.addEventListener("click", () => {

            document.querySelectorAll(".filter-button").forEach((item) => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            activeFilter = button.dataset.filter;

            renderStudents();

        });

    });

    // Save Attendance

    saveAttendance.addEventListener("click", () => {

        const data = {
            classId,
            date: dateKey,
            savedAt: new Date().toISOString(),

            students: students.map((student) => ({
                id: student.id,
                name: student.name,
                status: student.status,
                note: student.note,
            })),

        };

        try {

            localStorage.setItem(storageKey, JSON.stringify(data));

            showToast("حضور و غیاب با موفقیت ثبت شد.");

            saveDescription.textContent =
                "اطلاعات حضور و غیاب ذخیره شده است.";

        } catch (error) {

            showToast("ذخیره اطلاعات انجام نشد.");

        }

    });

    // Initial Render

    renderStudents();

});