(function () {
  "use strict";

  var STORAGE_KEY = "site-theme";
  var root = document.documentElement;
  var toggle = document.querySelector(".theme-toggle") || document.querySelector("#theme");
  var themeColor = document.querySelector("#theme-color-meta");

  function currentTheme() {
    return root.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function updateControl(theme) {
    if (!toggle) return;

    var nextTheme = theme === "dark" ? "light" : "dark";
    if (toggle.id === "theme") {
      var action = "Switch to " + nextTheme + " theme";
      toggle.querySelector("use").setAttribute("href", nextTheme === "light" ? "#ui-sun" : "#ui-moon");
      toggle.setAttribute("title", action);
      toggle.setAttribute("aria-label", action);
      return;
    }
    var icon = toggle.querySelector(".theme-toggle__icon");
    var label = toggle.querySelector(".theme-toggle__label");
    var nextLabel = nextTheme === "dark" ? toggle.dataset.labelDark : toggle.dataset.labelLight;

    if (icon) icon.textContent = nextTheme === "dark" ? "☾" : "☀";
    if (label) label.textContent = nextLabel;
    toggle.setAttribute("aria-pressed", String(theme === "dark"));
    toggle.setAttribute("title", nextLabel);
  }

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    var palette = toggle && toggle.id === "theme"
      ? { dark: "#0c121e", light: "#f7f8fa" }
      : { dark: "#0b1020", light: "#f5f9ff" };
    if (themeColor) themeColor.setAttribute("content", palette[theme]);
    updateControl(theme);

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch (error) {
        // The theme still works when storage is unavailable.
      }
    }
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark", true);
    });
  }

  applyTheme(currentTheme(), false);
})();
