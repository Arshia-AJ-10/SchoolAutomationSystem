"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const results = {
        4: {
            title: "آزمون فصل دوم شیمی",
            subject: "شیمی",
            type: "کتبی",
            date: "۱۰ آذر ۱۴۰۵",
            duration: "۷۵ دقیقه",
            teacher: "آقای کریمی",
            scope: "فصل دوم کتاب شیمی",
            questionCount: "۲۰ سؤال",
            grade: 18.5,
            total: 20,

            previousExams: [
                {
                    title: "آزمون فصل اول",
                    grade: 16.5
                },
                {
                    title: "آزمونک شیمی",
                    grade: 17.5
                }
            ],

            class: {
                average: 16.2,
                studentCount: 28,
                rank: 5
            }
        },

        5: {
            title: "آزمون ادبیات فارسی",
            subject: "ادبیات فارسی",
            type: "کلاسی",
            date: "۷ آذر ۱۴۰۵",
            duration: "۴۵ دقیقه",
            teacher: "خانم حسینی",
            scope: "درس سوم و چهارم",
            questionCount: "۱۵ سؤال",
            grade: 17,
            total: 20,

            previousExams: [
                {
                    title: "آزمون نگارش",
                    grade: 16
                },
                {
                    title: "آزمون واژگان",
                    grade: 18
                }
            ],

            class: {
                average: 15.8,
                studentCount: 28,
                rank: 7
            }
        }
    };

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || "4";
    const exam = results[id] || results[4];

    const percentage = (exam.grade / exam.total) * 100;
    const previousGrade = exam.previousExams.length
        ? exam.previousExams[exam.previousExams.length - 1].grade
        : null;

    const gradeChange = previousGrade === null
        ? null
        : exam.grade - previousGrade;

    const classDifference = exam.grade - exam.class.average;
    const classAveragePercentage =
        (exam.class.average / exam.total) * 100;

    const gradePercentage = formatNumber(percentage, 1);
    const classPercentage = formatNumber(classAveragePercentage, 1);

    // Exam Information
    setText("examTitle", exam.title);
    setText("examSubtitle", `${exam.subject} · آزمون ${exam.type}`);
    setText("studentGrade", formatNumber(exam.grade));
    setText("totalScore", formatNumber(exam.total));
    setText("examDate", exam.date);
    setText("examDuration", exam.duration);
    setText("examTeacher", exam.teacher);
    setText("examSubject", exam.subject);
    setText("examType", exam.type);
    setText("examScope", exam.scope);
    setText("questionCount", exam.questionCount);

    // Grade Status
    const status = percentage >= 90
        ? "عملکرد عالی"
        : percentage >= 75
            ? "عملکرد خوب"
            : percentage >= 50
                ? "نیازمند تلاش بیشتر"
                : "نیازمند پیگیری";

    setText("gradeStatus", status);
    setText("gradePercentage", `${gradePercentage}٪ از نمره کل`);
    setText("performancePercent", `${gradePercentage}٪`);

    // Grade Circle
    const gradeCircle = document.getElementById("gradeCircle");

    if (gradeCircle) {
        gradeCircle.style.setProperty(
            "--grade-progress",
            `${percentage}%`
        );
    }

    // Performance Bar
    setWidth("performanceFill", percentage);

    // Previous Exams Comparison
    renderPreviousExams(exam);

    setText(
        "previousLatestGrade",
        formatNumber(exam.grade)
    );

    if (gradeChange !== null) {
        const changeText = gradeChange > 0
            ? `+${formatNumber(gradeChange)} نمره`
            : gradeChange < 0
                ? `${formatNumber(gradeChange)} نمره`
                : "بدون تغییر";

        setText("previousGradeChange", changeText);

        const changeElement = document.getElementById(
            "previousGradeChange"
        );

        if (changeElement) {
            changeElement.classList.toggle(
                "positive",
                gradeChange > 0
            );

            changeElement.classList.toggle(
                "negative",
                gradeChange < 0
            );
        }
    } else {
        setText("previousGradeChange", "بدون سابقه");
    }

    // Class Comparison
    setText("classStudentGrade", formatNumber(exam.grade));
    setText("classAverageGrade", formatNumber(exam.class.average));

    const differenceText = classDifference > 0
        ? `+${formatNumber(classDifference)}`
        : formatNumber(classDifference);

    setText("classGradeDifference", differenceText);

    const differenceElement = document.getElementById(
        "classGradeDifference"
    );

    if (differenceElement) {
        differenceElement.classList.toggle(
            "positive",
            classDifference > 0
        );

        differenceElement.classList.toggle(
            "negative",
            classDifference < 0
        );
    }

    setText("classStudentPercent", `${gradePercentage}٪`);
    setText("classAveragePercent", `${classPercentage}٪`);

    setWidth("classStudentFill", percentage);
    setWidth("classAverageFill", classAveragePercentage);

    setText(
        "classStudentCount",
        `${formatNumber(exam.class.studentCount)} نفر`
    );

    setText(
        "classStudentRank",
        `رتبه ${formatNumber(exam.class.rank)} از ${formatNumber(exam.class.studentCount)}`
    );

    // Functions
    function setText(id, value) {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = value;
        }
    }

    function setWidth(id, value) {
        const element = document.getElementById(id);

        if (element) {
            const safeValue = Math.min(
                100,
                Math.max(0, Number(value) || 0)
            );

            requestAnimationFrame(() => {
                element.style.width = `${safeValue}%`;
            });
        }
    }

    function formatNumber(value, decimals = 1) {
        return Number(value).toLocaleString("fa-IR", {
            maximumFractionDigits: decimals
        });
    }

    function renderPreviousExams(currentExam) {
        const chart = document.getElementById(
            "previousExamsChart"
        );

        if (!chart) return;

        chart.replaceChildren();

        const exams = [
            ...currentExam.previousExams,
            {
                title: "آزمون فعلی",
                grade: currentExam.grade,
                current: true
            }
        ];

        exams.forEach((item) => {
            const column = document.createElement("div");
            column.className = "previous-chart-column";

            if (item.current) {
                column.classList.add("current");
            }

            const score = document.createElement("strong");
            score.className = "previous-chart-score";
            score.textContent = formatNumber(item.grade);

            const barWrapper = document.createElement("div");
            barWrapper.className = "previous-chart-bar-wrapper";

            const bar = document.createElement("div");
            bar.className = "previous-chart-bar";

            const barHeight = Math.min(
                100,
                Math.max(0, (item.grade / currentExam.total) * 100)
            );

            bar.style.height = `${barHeight}%`;

            barWrapper.appendChild(bar);

            const label = document.createElement("span");
            label.className = "previous-chart-label";
            label.textContent = item.title;

            column.appendChild(score);
            column.appendChild(barWrapper);
            column.appendChild(label);

            chart.appendChild(column);
        });
    }
});