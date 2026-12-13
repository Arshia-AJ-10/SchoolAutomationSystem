
"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const exams = {
        1: {
            title: "آزمون فصل سوم ریاضی",
            subject: "ریاضی",
            type: "کتبی",
            date: "۲۵ آذر ۱۴۰۵",
            time: "۱۰:۰۰",
            duration: "۹۰ دقیقه",
            totalScore: "۲۰",
            teacher: "آقای محمدی",
            scope: "فصل سوم، صفحات ۴۵ تا ۷۲",
            description: "آزمون شامل مباحث تدریس‌شده فصل سوم کتاب ریاضی است. لطفاً پیش از آزمون، تمرین‌ها و مثال‌های کتاب را مرور کنید."
        },
        2: {
            title: "آزمون درس فیزیک",
            subject: "فیزیک",
            type: "کتبی",
            date: "۲۸ آذر ۱۴۰۵",
            time: "۰۸:۳۰",
            duration: "۶۰ دقیقه",
            totalScore: "۲۰",
            teacher: "خانم رضایی",
            scope: "فصل دوم، صفحات ۳۰ تا ۵۵",
            description: "آزمون از مباحث فصل دوم فیزیک برگزار می‌شود. حل تمرین‌های کتاب و مثال‌های تدریس‌شده را فراموش نکنید."
        },
        3: {
            title: "آزمون زبان انگلیسی",
            subject: "زبان انگلیسی",
            type: "کلاسی",
            date: "۳۰ آذر ۱۴۰۵",
            time: "۱۱:۰۰",
            duration: "۴۵ دقیقه",
            totalScore: "۲۰",
            teacher: "آقای احمدی",
            scope: "درس‌های اول و دوم",
            description: "آزمون شامل واژگان، گرامر و درک مطلب درس‌های اول و دوم کتاب زبان انگلیسی است."
        }
    };

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || "1";
    const exam = exams[id] || exams[1];

    setText("examTitle", exam.title);
    setText("examSubtitle", `${exam.subject} · آزمون ${exam.type}`);
    setText("examDate", exam.date);
    setText("examTime", exam.time);
    setText("examDuration", exam.duration);
    setText("examSubject", exam.subject);
    setText("examType", exam.type);
    setText("examTeacher", exam.teacher);
    setText("examTotalScore", exam.totalScore);
    setText("examScope", exam.scope);
    setText("examDescription", exam.description);

    function setText(id, value) {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    }
});
