function setupHeader() {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  // Header is not loaded yet
  if (!menuToggle || !mainNav) {
    return false;
  }

  // Avoid attaching events more than once
  if (menuToggle.dataset.ready === "yes") {
    return true;
  }

  menuToggle.dataset.ready = "yes";

  // Hamburger menu
  menuToggle.addEventListener("click", function () {
    mainNav.classList.toggle("active");
    menuToggle.classList.toggle("active");

    menuToggle.setAttribute(
      "aria-expanded",
      mainNav.classList.contains("active"),
    );
  });

  // Mobile dropdowns
  const dropdowns = document.querySelectorAll(".dropdown");

  dropdowns.forEach(function (dropdown) {
    const dropButton = dropdown.querySelector(".drop-btn");

    if (!dropButton) return;

    dropButton.addEventListener("click", function (event) {
      if (window.innerWidth <= 1000) {
        event.preventDefault();

        dropdown.classList.toggle("open");
      }
    });
  });

  // Close menu after selecting a link
  mainNav.querySelectorAll("a:not(.drop-btn)").forEach(function (link) {
    link.addEventListener("click", function () {
      mainNav.classList.remove("active");
      menuToggle.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Close menu on outside click
  document.addEventListener("click", function (event) {
    if (!mainNav.contains(event.target) && !menuToggle.contains(event.target)) {
      mainNav.classList.remove("active");
      menuToggle.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  console.log("COSMOS mobile menu is working!");

  return true;
}

// Initialize after dynamically loading the header
const headerContainer = document.getElementById("header");

if (headerContainer) {
  if (!setupHeader()) {
    const observer = new MutationObserver(function () {
      if (setupHeader()) {
        observer.disconnect();
      }
    });

    observer.observe(headerContainer, {
      childList: true,
      subtree: true,
    });
  }
}
