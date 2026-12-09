
document.addEventListener("DOMContentLoaded", () => {
  const languageSwitch = document.querySelector(".post-language-switch");
  if (!languageSwitch) return;

  const buttons = languageSwitch.querySelectorAll("button[data-lang]");

  function setLanguage(lang) {
    // Traducciones breves del encabezado
    document.querySelectorAll("[data-es][data-en]").forEach(el => {
      el.textContent = el.getAttribute(`data-${lang}`);
    });

    // Contenido completo del post
    document.querySelectorAll("[data-post-lang]").forEach(section => {
      section.hidden = section.dataset.postLang !== lang;
    });

    // Estado de los botones
    buttons.forEach(button => {
      const active = button.dataset.lang === lang;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    document.documentElement.lang = lang;
  }

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      setLanguage(button.dataset.lang);
    });
  });

  setLanguage("es");
});
