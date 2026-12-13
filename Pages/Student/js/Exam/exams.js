
"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const exams = [
        {
            id: 1,
            title: "آزمون فصل سوم ریاضی",
            subject: "ریاضی",
            type: "کتبی",
            date: "1405/09/25",
            dateText: "۲۵ آذر ۱۴۰۵",
            time: "۱۰:۰۰",
            duration: 90,
            score: 20,
            scope: "فصل سوم، صفحات ۴۵ تا ۷۲",
            teacher: "آقای محمدی",
            description: "آزمون شامل مباحث تدریس‌شده فصل سوم کتاب ریاضی است.",
            status: "upcoming"
        },
        {
            id: 2,
            title: "آزمون درس فیزیک",
            subject: "فیزیک",
            type: "کتبی",
            date: "1405/09/28",
            dateText: "۲۸ آذر ۱۴۰۵",
            time: "۰۸:۳۰",
            duration: 60,
            score: 20,
            scope: "فصل دوم، صفحات ۳۰ تا ۵۵",
            teacher: "خانم رضایی",
            description: "آزمون از مباحث فصل دوم فیزیک برگزار می‌شود.",
            status: "upcoming"
        },
        {
            id: 3,
            title: "آزمون زبان انگلیسی",
            subject: "زبان انگلیسی",
            type: "کلاسی",
            date: "1405/09/30",
            dateText: "۳۰ آذر ۱۴۰۵",
            time: "۱۱:۰۰",
            duration: 45,
            score: 20,
            scope: "درس‌های اول و دوم",
            teacher: "آقای احمدی",
            description: "آزمون شامل واژگان، گرامر و درک مطلب است.",
            status: "upcoming"
        },
        {
            id: 4,
            title: "آزمون فصل دوم شیمی",
            subject: "شیمی",
            type: "کتبی",
            date: "1405/09/10",
            dateText: "۱۰ آذر ۱۴۰۵",
            time: "۰۹:۰۰",
            duration: 75,
            score: 20,
            scope: "فصل دوم کتاب شیمی",
            teacher: "آقای کریمی",
            description: "آزمون از مباحث فصل دوم برگزار شد.",
            status: "past",
            gradeSubmitted: true,
            grade: 18.5,
            feedback: "عملکرد خوبی در پاسخ به سؤالات مفهومی داشتی. برای کسب نمره بهتر، محاسبات را بیشتر تمرین کن."
        },
        {
            id: 5,
            title: "آزمون ادبیات فارسی",
            subject: "ادبیات فارسی",
            type: "کلاسی",
            date: "1405/09/07",
            dateText: "۷ آذر ۱۴۰۵",
            time: "۱۰:۳۰",
            duration: 45,
            score: 20,
            scope: "درس سوم و چهارم",
            teacher: "خانم حسینی",
            description: "آزمون از درس‌های سوم و چهارم کتاب فارسی برگزار شد.",
            status: "past",
            gradeSubmitted: true,
            grade: 17,
            feedback: "در بخش معنی واژگان عملکرد مناسبی داشتی. مرور آرایه‌های ادبی می‌تواند به بهبود نتیجه کمک کند."
        },
        {
            id: 6,
            title: "آزمون هندسه",
            subject: "هندسه",
            type: "کتبی",
            date: "1405/09/04",
            dateText: "۴ آذر ۱۴۰۵",
            time: "۰۸:۰۰",
            duration: 60,
            score: 20,
            scope: "فصل اول کتاب هندسه",
            teacher: "آقای محمدی",
            description: "آزمون از مباحث فصل اول برگزار شد.",
            status: "past",
            gradeSubmitted: false
        },
        {
            id: 7,
            title: "آزمون زیست‌شناسی",
            subject: "زیست‌شناسی",
            type: "کلاسی",
            date: "1405/09/01",
            dateText: "۱ آذر ۱۴۰۵",
            time: "۱۱:۰۰",
            duration: 45,
            score: 20,
            scope: "گفتار اول و دوم فصل سوم",
            teacher: "خانم موسوی",
            description: "آزمون از مباحث تدریس‌شده فصل سوم برگزار شد.",
            status: "past",
            gradeSubmitted: false
        }
    ];

    const upcomingList = document.getElementById("upcomingExams");
    const pastList = document.getElementById("pastExams");

    const upcoming = exams.filter(exam => exam.status === "upcoming");
    const past = exams.filter(exam => exam.status === "past");
    const graded = past.filter(exam => exam.gradeSubmitted);

    document.getElementById("totalExams").textContent = `${toPersian(exams.length)} آزمون`;
    document.getElementById("upcomingCount").textContent = toPersian(upcoming.length);
    document.getElementById("pastCount").textContent = toPersian(past.length);
    document.getElementById("gradedCount").textContent = toPersian(graded.length);
    document.getElementById("upcomingTabCount").textContent = toPersian(upcoming.length);
    document.getElementById("pastTabCount").textContent = toPersian(past.length);

    renderExams(upcoming, upcomingList);
    renderExams(past, pastList);

    document.querySelectorAll(".exam-tab").forEach(tab => {
        tab.addEventListener("click", () => {
            document.querySelectorAll(".exam-tab").forEach(item => item.classList.remove("active"));
            tab.classList.add("active");

            const selected = tab.dataset.tab;
            upcomingList.classList.toggle("hidden", selected !== "upcoming");
            pastList.classList.toggle("hidden", selected !== "past");
        });
    });

    function renderExams(items, container) {
        if (!items.length) {
            container.innerHTML = `
        <div class="exam-empty">
          <i class="fa-regular fa-calendar-xmark"></i>
          <h3>آزمونی وجود ندارد</h3>
          <p>در حال حاضر آزمونی در این بخش ثبت نشده است.</p>
        </div>
      `;
            return;
        }

        container.innerHTML = items.map(exam => {
            const isUpcoming = exam.status === "upcoming";
            const hasGrade = exam.gradeSubmitted === true;

            const href = isUpcoming
                ? `exam-upcoming-detail.html?id=${exam.id}`
                : `exam-result-detail.html?id=${exam.id}`;

            const sideContent = isUpcoming
                ? `<span class="exam-type">${exam.type}</span>
           <i class="fa-solid fa-chevron-left exam-card-arrow"></i>`
                : hasGrade
                    ? `<span class="exam-type">نمره: ${toPersian(exam.grade)}</span>
             <i class="fa-solid fa-chevron-left exam-card-arrow"></i>`
                    : `<span class="waiting-grade">
               <i class="fa-regular fa-hourglass-half"></i>
               منتظر ثبت نمره
             </span>`;

            const cardContent = `
        <div class="exam-card-icon">
          <i class="fa-regular fa-file-lines"></i>
        </div>
        <div class="exam-card-main">
          <h3>${exam.title}</h3>
          <p>${exam.subject} · ${exam.teacher}</p>
          <div class="exam-card-meta">
            <span><i class="fa-regular fa-calendar"></i>${exam.dateText}</span>
            <span><i class="fa-regular fa-clock"></i>${exam.time}</span>
          </div>
        </div>
        <div class="exam-card-side">${sideContent}</div>
      `;

            if (isUpcoming || hasGrade) {
                return `<a class="exam-card" href="${href}">${cardContent}</a>`;
            }

            return `<div class="exam-card exam-card-disabled" aria-disabled="true">${cardContent}</div>`;
        }).join("");
    }

    function toPersian(value) {
        return Number(value).toLocaleString("fa-IR");
    }
});
