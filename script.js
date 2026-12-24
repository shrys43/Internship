document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navbar = document.querySelector(".site-header .navbar");

  if (menuToggle && navbar) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navbar.classList.toggle("nav-toggle");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
      menuToggle.innerHTML = `<svg aria-hidden="true"><use href="assets/icons.svg#${isOpen ? "close" : "menu"}"></use></svg>`;
    });

    navbar.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        navbar.classList.remove("nav-toggle");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        menuToggle.innerHTML = '<svg aria-hidden="true"><use href="assets/icons.svg#menu"></use></svg>';
      }
    });
  }

  document.querySelectorAll(".password-toggle").forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const input = toggle.closest(".input-wrap").querySelector("input");
      const reveal = input.type === "password";
      input.type = reveal ? "text" : "password";
      toggle.setAttribute("aria-pressed", String(reveal));
      toggle.setAttribute("aria-label", reveal ? "Hide password" : "Show password");
      toggle.innerHTML = '<svg aria-hidden="true"><use href="assets/icons.svg#eye-toggle"></use></svg>';
    });
  });

  document.querySelectorAll("[data-portal-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = form.querySelector(".form-status");
      status.textContent = "This demo portal is not connected to an authentication service. No sign-in was attempted.";
    });
  });

  document.querySelectorAll("[data-demo-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      form.querySelector(".form-status").textContent = "This demo form does not send or store your information. Please call or email the hospital directly.";
    });
  });
});
