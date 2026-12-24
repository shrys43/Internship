document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navbar = document.querySelector(".site-header .navbar");

  if (menuToggle && navbar) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navbar.classList.toggle("nav-toggle");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
      menuToggle.innerHTML = `<i class="fas ${isOpen ? "fa-xmark" : "fa-bars"}" aria-hidden="true"></i>`;
    });

    navbar.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        navbar.classList.remove("nav-toggle");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        menuToggle.innerHTML = '<i class="fas fa-bars" aria-hidden="true"></i>';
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
      toggle.innerHTML = `<i class="fa-regular ${reveal ? "fa-eye-slash" : "fa-eye"}" aria-hidden="true"></i>`;
    });
  });

  document.querySelectorAll("[data-portal-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = form.querySelector(".form-status");
      status.textContent = "This demo portal is not connected to an authentication service. No sign-in was attempted.";
    });
  });
});
