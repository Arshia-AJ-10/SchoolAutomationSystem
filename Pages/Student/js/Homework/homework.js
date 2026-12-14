
document.addEventListener("DOMContentLoaded", () => {
    const homeworkList = document.getElementById("homeworkList");
    const homeworkCount = document.getElementById("homeworkCount");
    const emptyState = document.getElementById("emptyState");

    const searchInput = document.getElementById("homeworkSearch");
    const subjectFilter = document.getElementById("subjectFilter");
    const dateFilter = document.getElementById("dateFilter");

    const homeworks = [
        {
            id: 1,
            subject: "ریاضی",
            teacher: "آقای محمدی",
            deadline: "۱۴۰۵/۰۹/۲۷",
            deadlineEn: "2026-12-18",
            description:
                "حل تمرین‌های صفحه ۴۵ تا ۴۸ کتاب ریاضی و نوشتن پاسخ تمام سوالات در دفتر.",
        },
        {
            id: 2,
            subject: "علوم",
            teacher: "خانم احمدی",
            deadline: "۱۴۰۵/۰۹/۲۸",
            deadlineEn: "2026-12-19",
            description:
                "تحقیق کوتاهی درباره انرژی‌های تجدیدپذیر آماده کنید و در کلاس ارائه دهید.",
        },
        {
            id: 3,
            subject: "فارسی",
            teacher: "خانم رضایی",
            deadline: "۱۴۰۵/۰۹/۲۴",
            deadlineEn: "2026-12-15",
            description:
                "معنی واژگان درس پنجم را بنویسید و تمرین‌های مربوط به آن را حل کنید.",
        },
        {
            id: 4,
            subject: "زبان انگلیسی",
            teacher: "آقای کریمی",
            deadline: "۱۴۰۵/۰۹/۳۰",
            deadlineEn: "2026-12-21",
            description:
                "لغات درس سوم را مرور کنید و تمرین‌های کتاب کار را انجام دهید.",
        },
        {
            id: 5,
            subject: "مطالعات اجتماعی",
            teacher: "خانم موسوی",
            deadline: "۱۴۰۵/۰۹/۲۲",
            deadlineEn: "2026-12-13",
            description:
                "به سوالات درس چهارم پاسخ دهید و خلاصه‌ای از مطالب درس تهیه کنید.",
        },
    ];

    const subjectIcons = {
        ریاضی: "fa-calculator",
        علوم: "fa-flask",
        فارسی: "fa-book-open",
        "زبان انگلیسی": "fa-language",
        "مطالعات اجتماعی": "fa-earth-asia",
    };

    function normalizeText(value) {
        return String(value)
            .trim()
            .toLowerCase()
            .replace(/ي/g, "ی")
            .replace(/ك/g, "ک")
            .replace(/\s+/g, " ");
    }

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, (char) => {
            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;",
            };

            return entities[char];
        });
    }

    function renderHomeworks() {
        const searchValue = normalizeText(searchInput.value);
        const selectedSubject = subjectFilter.value;
        const selectedDate = dateFilter.value;

        const filteredHomeworks = homeworks.filter((homework) => {
            const matchesSearch =
                normalizeText(homework.subject).includes(searchValue) ||
                normalizeText(homework.teacher).includes(searchValue) ||
                normalizeText(homework.description).includes(searchValue);

            const matchesSubject =
                selectedSubject === "all" ||
                homework.subject === selectedSubject;

            const matchesDate =
                !selectedDate ||
                homework.deadlineEn === selectedDate;

            return matchesSearch && matchesSubject && matchesDate;
        });

        homeworkCount.textContent =
            `${filteredHomeworks.length.toLocaleString("fa-IR")} تکلیف`;

        homeworkList.innerHTML = filteredHomeworks
            .map((homework) => {
                const icon = subjectIcons[homework.subject] || "fa-book";

                return `
                    <article class="homework-card">

                        <div class="homework-card-top">

                            <div class="homework-subject">

                                <div class="subject-icon">
                                    <i class="fa-regular ${icon}"></i>
                                </div>

                                <div class="subject-info">
                                    <h3>${escapeHTML(homework.subject)}</h3>
                                    <span>تکلیف درسی</span>
                                </div>

                            </div>

                        </div>

                        <p class="homework-description">
                            ${escapeHTML(homework.description)}
                        </p>

                        <div class="homework-card-bottom">

                            <div class="homework-teacher">
                                <i class="fa-regular fa-user"></i>
                                <span>${escapeHTML(homework.teacher)}</span>
                            </div>

                            <div class="homework-deadline">
                                <i class="fa-regular fa-calendar"></i>
                                <span>${escapeHTML(homework.deadline)}</span>
                            </div>

                        </div>

                    </article>
                `;
            })
            .join("");

        emptyState.hidden = filteredHomeworks.length !== 0;
        homeworkList.hidden = filteredHomeworks.length === 0;
    }

    searchInput.addEventListener("input", renderHomeworks);
    subjectFilter.addEventListener("change", renderHomeworks);
    dateFilter.addEventListener("change", renderHomeworks);

    renderHomeworks();
});
