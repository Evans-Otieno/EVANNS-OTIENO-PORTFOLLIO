document.addEventListener("DOMContentLoaded", () => {
  // 1. Light / Dark Theme Toggle
  const themeToggle = document.getElementById("themeToggle");
  const rootEl = document.documentElement;
  const savedTheme = localStorage.getItem("eo-theme") || "light";

  rootEl.setAttribute("data-theme", savedTheme);
  themeToggle.innerHTML = savedTheme === "dark" ? "&#9728;" : "&#9790;";

  themeToggle.addEventListener("click", () => {
    const nextTheme = rootEl.getAttribute("data-theme") === "light" ? "dark" : "light";
    rootEl.setAttribute("data-theme", nextTheme);
    localStorage.setItem("eo-theme", nextTheme);
    themeToggle.innerHTML = nextTheme === "dark" ? "&#9728;" : "&#9790;";
  });

  // 2. Mobile Menu Drawer Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  document.querySelectorAll(".nav-link").forEach((item) => {
    item.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // 3. Copy Email Helper
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyStatus = document.getElementById("copyStatus");

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const emailText = "e6807200@gmail.com";
      try {
        await navigator.clipboard.writeText(emailText);
        copyStatus.textContent = "Email copied to clipboard.";
      } catch {
        copyStatus.textContent = "Select e6807200@gmail.com to copy.";
      }
    });
  }

  // 4. Contact Form Validation
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const emailAddress = document.getElementById("emailAddress").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const subjectError = document.getElementById("subjectError");
    const messageError = document.getElementById("messageError");

    nameError.textContent = "";
    emailError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";
    formFeedback.textContent = "";
    formFeedback.className = "form-feedback";

    let valid = true;

    if (fullName.length < 2) {
      nameError.textContent = "Please enter at least 2 characters for your name.";
      valid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress)) {
      emailError.textContent = "Please enter a valid email address.";
      valid = false;
    }

    if (subject.length < 3) {
      subjectError.textContent = "Please enter a brief topic.";
      valid = false;
    }

    if (message.length < 10) {
      messageError.textContent = "Please enter a message of at least 10 characters.";
      valid = false;
    }

    if (valid) {
      formFeedback.textContent = `Inputs verified for ${fullName}. You can also email e6807200@gmail.com directly.`;
      formFeedback.classList.add("success");
      contactForm.reset();
    } else {
      formFeedback.textContent = "Please correct the highlighted fields above.";
      formFeedback.classList.add("error");
    }
  });
});
