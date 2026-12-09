document.addEventListener("DOMContentLoaded", () => {
  const languageSwitch = document.querySelector(
    ".post-language-switch"
  );

  if (!languageSwitch) return;

  const buttons = languageSwitch.querySelectorAll(
    "button[data-lang]"
  );

  function setLanguage(lang) {
    document.querySelectorAll("[data-post-lang]")
      .forEach(section => {
        section.hidden = section.dataset.postLang !== lang;
      });

    buttons.forEach(button => {
      const active = button.dataset.lang === lang;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    languageSwitch.setAttribute("data-current-lang", lang);
  }

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      setLanguage(button.dataset.lang);
    });
  });

  setLanguage("es");
});
