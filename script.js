document.addEventListener("DOMContentLoaded", () => {
  const htmlElement = document.documentElement;
  const themeToggleBtn = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");

  function applyTheme(theme) {
    htmlElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);

    if (theme === "dark") {
      themeIcon.textContent = "☀️";
      themeLabel.textContent = "Світла";
    } else {
      themeIcon.textContent = "🌙";
      themeLabel.textContent = "Темна";
    }
  }

  const savedTheme = localStorage.getItem("portfolio-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  themeToggleBtn.addEventListener("click", () => {
    const currentTheme = htmlElement.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
  });

  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filterValue = btn.dataset.filter;

      filterButtons.forEach((item) => item.classList.remove("is-active"));
      btn.classList.add("is-active");

      projectCards.forEach((card) => {
        const matches = filterValue === "all" || card.dataset.categoryKey === filterValue;
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });

  const projectModal = document.getElementById("projectModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalCloseSecondary = document.getElementById("modalCloseSecondary");

  const modalImage = document.getElementById("modalImage");
  const modalCategory = document.getElementById("modalCategory");
  const modalDate = document.getElementById("modalDate");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalStack = document.getElementById("modalStack");
  const modalRepoLink = document.getElementById("modalRepoLink");

  function openProjectModal(card) {
    modalImage.src = card.dataset.image || "";
    modalImage.alt = card.dataset.alt || card.dataset.title || "";
    modalCategory.textContent = card.dataset.category || "";
    modalDate.textContent = card.dataset.date || "";
    modalTitle.textContent = card.dataset.title || "";
    modalDescription.textContent = card.dataset.description || "";
    modalStack.textContent = card.dataset.stack || "";
    modalRepoLink.href = card.dataset.repo || "#";

    projectModal.hidden = false;
    document.body.style.overflow = "hidden";
    closeModalBtn.focus();
  }

  function closeProjectModal() {
    projectModal.hidden = true;
    document.body.style.overflow = "";
  }

  projectCards.forEach((card) => {
    card.addEventListener("click", () => openProjectModal(card));
  });

  closeModalBtn.addEventListener("click", closeProjectModal);
  modalCloseSecondary.addEventListener("click", closeProjectModal);

  projectModal.addEventListener("click", (event) => {
    if (event.target === projectModal) {
      closeProjectModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !projectModal.hidden) {
      closeProjectModal();
    }
  });

  const burgerBtn = document.getElementById("burgerBtn");
  const mainNav = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  burgerBtn.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    burgerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      burgerBtn.setAttribute("aria-expanded", "false");
    });
  });

  function updateActiveNavLink() {
    const scrollPos = window.scrollY + 130;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  }

  window.addEventListener("scroll", updateActiveNavLink, { passive: true });

  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const userName = document.getElementById("userName").value.trim();
    formStatus.textContent = `Дякую, ${userName}! Повідомлення надіслано.`;
    contactForm.reset();
  });
});