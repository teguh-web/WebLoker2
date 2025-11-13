// contact.js

// Floating label effect: when input focused or has value, add .focus class to parent
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".input").forEach((el) => {
    const parent = el.closest(".input-container");
    // on load, check value
    if (el.value.trim() !== "") parent.classList.add("focus");

    el.addEventListener("focus", () => parent.classList.add("focus"));
    el.addEventListener("blur", () => {
      if (el.value.trim() === "") parent.classList.remove("focus");
    });
  });

  // close mobile menu when a menu link clicked
  document.querySelectorAll("#menu .menu-link, #menu .menu-link").forEach((link) => {
    link.addEventListener("click", () => {
      const checkbox = document.querySelector("#menuToggle input[type='checkbox']");
      if (checkbox) checkbox.checked = false;
    });
  });
});
