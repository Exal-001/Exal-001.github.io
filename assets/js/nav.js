(() => {
  const nav = document.querySelector(".site-nav");
  const button = nav?.querySelector(".menu-button");
  const menu = document.getElementById("site-menu");

  if (!nav || !button || !menu) return;

  const desktopQuery = window.matchMedia("(min-width: 48rem)");

  const closeMenu = ({ restoreFocus = false } = {}) => {
    menu.classList.remove("is-open");
    button.setAttribute("aria-expanded", "false");
    if (restoreFocus) {
      button.focus();
    }
  };

  const openMenu = () => {
    menu.classList.add("is-open");
    button.setAttribute("aria-expanded", "true");
  };

  button.addEventListener("click", () => {
    if (menu.classList.contains("is-open")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) {
      const focusInsideMenu = menu.contains(document.activeElement);
      closeMenu({ restoreFocus: focusInsideMenu });
    }
  });

  document.addEventListener("click", (event) => {
    if (menu.classList.contains("is-open") && !nav.contains(event.target)) {
      closeMenu();
    }
  });

  const handleViewportChange = (event) => {
    if (event.matches) {
      closeMenu();
    }
  };

  desktopQuery.addEventListener("change", handleViewportChange);
})();
