document.addEventListener("DOMContentLoaded", function () {
    // Mobile hamburger nav
    var hamburger = document.getElementById("hamburgerBtn");
    var topNav = document.getElementById("topNav");
    if (hamburger && topNav) {
        hamburger.addEventListener("click", function () {
            topNav.classList.toggle("open");
        });
    }

    // Show admin name + wire logout link
    var adminNameEl = document.getElementById("adminName");
    if (adminNameEl) {
        adminNameEl.textContent = DEFAULT_ADMIN.fullName;
    }
    var logoutLink = document.getElementById("logoutLink");
    if (logoutLink) {
        logoutLink.addEventListener("click", function (e) {
            e.preventDefault();
            logout();
        });
    }

    // Close modals on overlay click
    document.querySelectorAll(".modal-overlay").forEach(function (overlay) {
        overlay.addEventListener("click", function (e) {
            if (e.target === overlay) overlay.classList.remove("open");
        });
    });

    // Password show/hide (login page)
    var toggleBtn = document.getElementById("togglePassword");
    var EYE_ICON = '<svg viewBox="0 0 24 24" fill="none"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.8"/></svg>';
    var EYE_OFF_ICON = '<svg viewBox="0 0 24 24" fill="none"><path d="M3 3l18 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M10.6 5.2A10.9 10.9 0 0 1 12 5c6.4 0 10 7 10 7a15.6 15.6 0 0 1-3.2 4.1M6.5 6.7C3.8 8.5 2 12 2 12s3.6 7 10 7c1.4 0 2.7-.3 3.8-.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" stroke="currentColor" stroke-width="1.8"/></svg>';
    if (toggleBtn) {
        toggleBtn.addEventListener("click", function () {
            var pw = document.getElementById("password");
            if (pw.type === "password") {
                pw.type = "text";
                toggleBtn.innerHTML = EYE_OFF_ICON;
                toggleBtn.setAttribute("aria-label", "Hide password");
            } else {
                pw.type = "password";
                toggleBtn.innerHTML = EYE_ICON;
                toggleBtn.setAttribute("aria-label", "Show password");
            }
        });
    }
});

function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function formatTime(iso) {
    return new Date(iso).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}
function formatDate(iso) {
    return new Date(iso).toLocaleDateString([], { month: "short", day: "numeric" });
}