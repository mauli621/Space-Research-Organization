// Load Header
fetch("./components/header.html")
  .then(function (response) {
    return response.text();
  })
  .then(function (data) {
    document.getElementById("header").innerHTML = data;

    // Setup mobile menu after header loads
    setupHeader();
  })
  .catch(function (error) {
    console.log("Header loading error:", error);
  });

// Load Footer
fetch("./components/footer.html")
  .then(function (response) {
    return response.text();
  })
  .then(function (data) {
    document.getElementById("footer").innerHTML = data;
  })
  .catch(function (error) {
    console.log("Footer loading error:", error);
  });

// Mobile Menu Function
function setupHeader() {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (!menuToggle || !mainNav) {
    console.log("Header menu elements not found!");
    return;
  }

  // Hamburger button
  menuToggle.addEventListener("click", function () {
    mainNav.classList.toggle("active");
    menuToggle.classList.toggle("active");

    menuToggle.setAttribute(
      "aria-expanded",
      mainNav.classList.contains("active"),
    );
  });

  // Dropdown menus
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

  // Close menu after clicking a normal link
  mainNav.querySelectorAll("a:not(.drop-btn)").forEach(function (link) {
    link.addEventListener("click", function () {
      mainNav.classList.remove("active");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Close menu when clicking outside
  document.addEventListener("click", function (event) {
    if (!mainNav.contains(event.target) && !menuToggle.contains(event.target)) {
      mainNav.classList.remove("active");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  console.log("COSMOS header menu initialized!");
}
