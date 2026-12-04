"use strict";

document.addEventListener("DOMContentLoaded", () => {

    // اطلاعات نمونه کلاس‌ها
    const classes = [
        {
            id: 1,
            name: "دهم تجربی",
            subject: "ریاضی",
            room: "کلاس ۱۰۱",
            students: 28
        },
        {
            id: 2,
            name: "یازدهم ریاضی",
            subject: "ریاضی",
            room: "کلاس ۲۰۲",
            students: 24
        },
        {
            id: 3,
            name: "دهم انسانی",
            subject: "ریاضی",
            room: "کلاس ۱۰۳",
            students: 26
        },
        {
            id: 4,
            name: "دوازدهم تجربی",
            subject: "ریاضی",
            room: "کلاس ۳۰۱",
            students: 22
        }
    ];

    const classesList = document.getElementById("classesList");
    const classesCountLabel = document.getElementById("classesCountLabel");
    const emptyState = document.getElementById("emptyState");

    if (!classesList) return;

    function toPersianDigits(value) {
        return String(value).replace(
            /\d/g,
            digit => "۰۱۲۳۴۵۶۷۸۹"[digit]
        );
    }

    function renderClasses() {

        const totalStudents = classes.reduce(
            (total, item) => total + item.students,
            0
        );

        classesCountLabel.textContent =
            `${toPersianDigits(classes.length)} کلاس`;

        if (classes.length === 0) {
            classesList.innerHTML = "";
            emptyState.hidden = false;
            return;
        }

        emptyState.hidden = true;

        classesList.innerHTML = classes.map(item => {

            const id = encodeURIComponent(item.id);

            return `
                <article class="teacher-class-card">

                    <!-- کلیک روی این قسمت: ورود به دانش‌آموزان کلاس -->
                    <a
                        href="students.html?class=${id}"
                        class="class-main-link"
                    >
                        <span class="class-icon">
                            <i class="fa-regular fa-chalkboard"></i>
                        </span>

                        <span class="class-info">
                            <h3>${item.name}</h3>
                            <p>${item.subject} · ${item.room}</p>
                        </span>

                        <i class="fa-regular fa-chevron-left class-arrow"></i>
                    </a>

                    <div class="class-students-count">
                        <i class="fa-regular fa-users"></i>
                        <span>
                            ${toPersianDigits(item.students)} دانش‌آموز
                        </span>
                    </div>

                    <!-- دکمه‌های مستقل هر کلاس -->
                    <div class="class-actions">

                        <a
                            href="../attendance/students.html?class=${id}"
                            class="class-action"
                        >
                            <i class="fa-regular fa-user-check"></i>
                            <span>حضور و غیاب</span>
                        </a>

                        <a
                            href="../Exam/exams.html?class=${id}"
                            class="class-action"
                        >
                            <i class="fa-regular fa-clipboard-list"></i>
                            <span>آزمون‌های کلاس</span>
                        </a>

                    </div>

                </article>
            `;

        }).join("");
    }

    renderClasses();

});