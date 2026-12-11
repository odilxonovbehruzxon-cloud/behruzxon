document.addEventListener("DOMContentLoaded", function () {

  // LOADER
  const loader = document.getElementById("loader");

  window.addEventListener("load", function () {
    setTimeout(function () {
      loader.classList.add("loader-hidden");
      loader.style.opacity = "0";

      setTimeout(function () {
        loader.style.display = "none";
      }, 600);
    }, 500);
  });

  // PAGE NAVIGATION
  const pages = document.querySelectorAll(".page");
  const navLinks = document.querySelectorAll("[data-page]");
  const menu = document.getElementById("navLinks");
  const menuBtn = document.getElementById("menuBtn");

  function showPage(pageName, updateHistory = true) {
    const targetPage = document.getElementById(pageName);

    if (!targetPage || !targetPage.classList.contains("page")) {
      pageName = "home";
    }

    pages.forEach(function (page) {
      page.classList.remove("active-page");
    });

    document.getElementById(pageName).classList.add("active-page");

    navLinks.forEach(function (link) {
      link.classList.toggle(
        "active",
        link.dataset.page === pageName &&
        link.classList.contains("nav-link")
      );
    });

    if (updateHistory) {
      history.pushState({ page: pageName }, "", "#" + pageName);
    }

    menu.classList.remove("open");
    menuBtn.textContent = "☰";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // CLICK NAV LINKS
  navLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();

      const pageName = link.dataset.page;

      if (pageName) {
        showPage(pageName);
      }
    });
  });

  // BROWSER BACK / FORWARD
  window.addEventListener("popstate", function () {
    const pageName = location.hash.replace("#", "") || "home";
    showPage(pageName, false);
  });

  // OPEN PAGE FROM URL
  const firstPage = location.hash.replace("#", "") || "home";
  showPage(firstPage, false);

  // MOBILE MENU
  menuBtn.addEventListener("click", function () {
    menu.classList.toggle("open");

    menuBtn.textContent = menu.classList.contains("open")
      ? "✕"
      : "☰";
  });

  // CONTACT FORM
  const contactForm = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      formMessage.textContent = "Please fill in all fields.";
      return;
    }

    const subject = encodeURIComponent("Portfolio contact from " + name);
    const body = encodeURIComponent(
      "Name: " + name +
      "\nEmail: " + email +
      "\n\nMessage:\n" + message
    );

    formMessage.textContent = "Opening your email application...";

    window.location.href =
      "mailto:?subject=" + subject + "&body=" + body;
  });

});