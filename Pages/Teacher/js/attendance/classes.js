"use strict";

document.addEventListener("DOMContentLoaded", () => {

    const classList = document.getElementById("classList");
    const classSearch = document.getElementById("classSearch");
    const clearSearch = document.getElementById("clearSearch");
    const emptyState = document.getElementById("emptyState");
    const classCount = document.getElementById("classCount");
    const todayDate = document.getElementById("todayDate");

    // Sample Classes
    const classes = [
        {
            id: "class-10-experimental",
            title: "دهم تجربی",
            subject: "ریاضی",
            students: 28,
            start: "۰۸:۰۰",
            end: "۰۹:۳۰",
            room: "کلاس ۱۰۱",
            status: "current"
        },
        {
            id: "class-11-math",
            title: "یازدهم ریاضی",
            subject: "ریاضی",
            students: 24,
            start: "۱۰:۰۰",
            end: "۱۱:۳۰",
            room: "کلاس ۲۰۲",
            status: "upcoming"
        },
        {
            id: "class-10-humanities",
            title: "دهم انسانی",
            subject: "ریاضی",
            students: 26,
            start: "۱۲:۰۰",
            end: "۱۳:۳۰",
            room: "کلاس ۱۰۳",
            status: "upcoming"
        },
        {
            id: "class-12-experimental",
            title: "دوازدهم تجربی",
            subject: "ریاضی",
            students: 22,
            start: "۱۴:۰۰",
            end: "۱۵:۳۰",
            room: "کلاس ۳۰۱",
            status: "upcoming"
        }
    ];

    // Persian Date
    const dateFormatter = new Intl.DateTimeFormat("fa-IR", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    todayDate.textContent = dateFormatter.format(new Date());

    // Render Classes
    function renderClasses(items) {
        classList.innerHTML = "";

        classCount.textContent = `${items.length.toLocaleString("fa-IR")} کلاس`;

        if (items.length === 0) {
            emptyState.hidden = false;
            return;
        }

        emptyState.hidden = true;

        items.forEach(item => {
            const card = document.createElement("a");

            card.href = `students.html?class=${encodeURIComponent(item.id)}`;
            card.className = "class-card";

            const status = item.status === "current"
                ? '<span class="class-badge current">در حال برگزاری</span>'
                : '<span class="class-badge">برنامه‌ریزی‌شده</span>';

            card.innerHTML = `
                <span class="class-card-icon">
                    <i class="fa-regular fa-chalkboard-user"></i>
                </span>

                <div class="class-card-content">
                    <div class="class-card-top">
                        <h3>${item.title}</h3>
                        ${status}
                    </div>

                    <p class="class-subject">${item.subject}</p>

                    <div class="class-card-meta">
                        <span>
                            <i class="fa-regular fa-users"></i>
                            ${item.students.toLocaleString("fa-IR")} دانش‌آموز
                        </span>

                        <span>
                            <i class="fa-regular fa-clock"></i>
                            ${item.start} تا ${item.end}
                        </span>
                    </div>
                </div>

                <i class="fa-solid fa-angle-left class-card-arrow"></i>
            `;

            classList.appendChild(card);
        });
    }

    // Search
    function searchClasses() {
        const value = classSearch.value.trim().toLowerCase();

        const filtered = classes.filter(item => {
            return (
                item.title.toLowerCase().includes(value) ||
                item.subject.toLowerCase().includes(value) ||
                item.room.toLowerCase().includes(value)
            );
        });

        renderClasses(filtered);

        clearSearch.style.display = value ? "flex" : "none";
    }

    classSearch.addEventListener("input", searchClasses);

    clearSearch.addEventListener("click", () => {
        classSearch.value = "";
        searchClasses();
        classSearch.focus();
    });

    renderClasses(classes);

});