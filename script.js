// Заставляем страницу всегда загружаться с самого верха
if (history.scrollRestoration) {
  history.scrollRestoration = "manual";
}
window.scrollTo(0, 0);

let isScrollAllowed = false;

// Блокируем прокрутку вниз колесиком мыши
window.addEventListener(
  "wheel",
  function (event) {
    if (!isScrollAllowed && event.deltaY > 0) {
      event.preventDefault();
    }
  },
  { passive: false },
);

// Блокируем прокрутку вниз кнопками клавиатуры
window.addEventListener("keydown", function (event) {
  const keys = ["Space", "ArrowDown", "PageDown"];
  if (!isScrollAllowed && keys.includes(event.code)) {
    event.preventDefault();
  }
});

// Активация кнопки
document.addEventListener("DOMContentLoaded", function () {
  // Чистим адресную строку и принудительно кидаем наверх страницы
  window.scrollTo(0, 0);

  const scrollBtn = document.getElementById("scroll-btn");
  const secondSection = document.getElementById("styyle");

  if (scrollBtn && secondSection) {
    scrollBtn.addEventListener("click", function (event) {
      event.preventDefault();

      isScrollAllowed = true; // Снимаем блокировку скролла навсегда

      // Плавно везем ко второй секции
      secondSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }
});
