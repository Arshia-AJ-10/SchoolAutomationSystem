
document.addEventListener("DOMContentLoaded", function () {
    const logoutButton = document.getElementById("logoutButton");

    // Logout
    if (logoutButton) {
        logoutButton.addEventListener("click", function () {
            const confirmed = confirm(
                "آیا مطمئن هستید که می‌خواهید از حساب کاربری خارج شوید؟"
            );

            if (!confirmed) return;

            // مسیر خروج از حساب بعداً به بک‌اند متصل می‌شود.
            console.log("Logout requested");
        });
    }
});
