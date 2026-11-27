/**
 * DOM Escaping, Validation & Toast Notification Helpers
 */
window.SudoApp = window.SudoApp || {};

function escapeHtml(str) {
        return String(str == null ? "" : str)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&#39;");
      }

      let toastTimer = null;
      function showToast(message) {
        const banner = document.getElementById("toastBanner");
        if (!banner) return;
        banner.textContent = message;
        banner.classList.add("visible");
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          banner.classList.remove("visible");
        }, 3600);
      }

window.SudoApp.utils = {
  escapeHtml,
  showToast
};
