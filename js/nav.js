const menuToggle = document.getElementById("menuToggle");
const navDrawer = document.getElementById("navDrawer");
const navBackdrop = document.getElementById("navBackdrop");

function setMenuState(isOpen) {
  menuToggle.classList.toggle("is-open", isOpen);
  navDrawer.classList.toggle("is-open", isOpen);
  navBackdrop.classList.toggle("is-open", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
}

if (menuToggle && navDrawer && navBackdrop) {
  menuToggle.addEventListener("click", () => {
    const isOpen = !navDrawer.classList.contains("is-open");
    setMenuState(isOpen);
  });

  navBackdrop.addEventListener("click", () => {
    setMenuState(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navDrawer.classList.contains("is-open")) {
      setMenuState(false);
    }
  });
}
