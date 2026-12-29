(() => {
  const key = "site-theme";
  const root = document.documentElement;
  let saved;
  try { saved = window.localStorage.getItem(key); } catch (_) { /* Storage is optional. */ }

  let theme = saved === "day" || saved === "night"
    ? saved
    : window.matchMedia("(prefers-color-scheme: light)").matches ? "day" : "night";

  function applyTheme(announce = false) {
    root.dataset.theme = theme;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = theme === "day" ? "#f8f7f4" : "#17191b";
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.textContent = theme === "day" ? "Night mode" : "Day mode";
      button.setAttribute("aria-label", `Switch to ${theme === "day" ? "night" : "day"} mode`);
    });
    if (announce) document.querySelectorAll("[data-theme-status]").forEach((status) => {
      status.textContent = `${theme === "day" ? "Day" : "Night"} mode enabled`;
    });
  }

  applyTheme();
  document.addEventListener("DOMContentLoaded", () => {
    applyTheme();
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.addEventListener("click", () => {
        theme = theme === "day" ? "night" : "day";
        applyTheme(true);
        try { window.localStorage.setItem(key, theme); } catch (_) { /* Storage is optional. */ }
      });
    });
  });
})();
