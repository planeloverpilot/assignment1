/* ==========================================================================
   Shared JavaScript & jQuery Interactivity
   ========================================================================== */
(function () {
  "use strict";

  const THEME_KEY = "profile_site_theme";

  /**
   * Apply saved or selected color theme and update toggle button text.
   */
  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark-theme", isDark);
    const label = document.querySelector("#themeToggle .theme-label");
    if (label) {
      label.textContent = isDark ? "Light" : "Dark";
    }
  }

  /**
   * Initialize core JavaScript features that run across all pages.
   */
  function initCoreJS() {
    const savedTheme = localStorage.getItem(THEME_KEY) || "light";
    applyTheme(savedTheme);

    const themeToggle = document.getElementById("themeToggle");
    if (themeToggle) {
      themeToggle.addEventListener("click", function () {
        const nextTheme = document.body.classList.contains("dark-theme") ? "light" : "dark";
        localStorage.setItem(THEME_KEY, nextTheme);
        applyTheme(nextTheme);
      });
    }

    // Set dynamic footer year
    const currentYear = String(new Date().getFullYear());
    document.querySelectorAll(".current-year").forEach(function (el) {
      el.textContent = currentYear;
    });

    // Time-based greeting on Home page
    const greetingEl = document.getElementById("dynamicGreeting");
    if (greetingEl) {
      const hour = new Date().getHours();
      let greeting = "Good evening";
      if (hour < 12) {
        greeting = "Good morning";
      } else if (hour < 17) {
        greeting = "Good afternoon";
      }
      greetingEl.textContent = greeting + " / Bengaluru, IN";
    }

    // Calculate age & formatted today's date on Bio-data page
    const ageEl = document.getElementById("calculatedAge");
    if (ageEl) {
      const dob = new Date(2006, 6, 21); // 21 Jul 2006
      const today = new Date();
      let age = today.getFullYear() - dob.getFullYear();
      const monthDiff = today.getMonth() - dob.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
        age -= 1;
      }
      ageEl.textContent = String(age);
    }

    const todayDateEl = document.getElementById("todayDate");
    if (todayDateEl) {
      const now = new Date();
      todayDateEl.setAttribute("datetime", now.toISOString().slice(0, 10));
      todayDateEl.textContent = now.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric"
      });
    }

    // Print / Save PDF buttons
    document.querySelectorAll(".print-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.print();
      });
    });

    // Copy email helper on Contact page
    const copyBtn = document.getElementById("copyEmailBtn");
    const copyStatus = document.getElementById("copyStatus");
    if (copyBtn && copyStatus) {
      copyBtn.addEventListener("click", function () {
        const email = "srujanandeesh@example.com";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(function () {
            copyStatus.textContent = "Copied!";
            setTimeout(function () {
              copyStatus.textContent = "";
            }, 2200);
          });
        } else {
          copyStatus.textContent = email;
        }
      });
    }
  }

  /**
   * Initialize jQuery-powered UI interactions (animations, filters, form validation).
   */
  function initJQueryFeatures($) {
    $(function () {
      // Responsive mobile navigation toggle
      $("#navToggle").on("click", function () {
        const $nav = $("#primaryNav");
        $nav.toggleClass("open");
        const expanded = $nav.hasClass("open");
        $(this).attr("aria-expanded", String(expanded));
      });

      // Animate skill progress bars on Resume page
      $(".progress-fill").each(function () {
        const level = $(this).data("level");
        $(this).animate({ width: level + "%" }, 700);
      });

      // Collapsible Resume sections
      $(".section-toggle").on("click keydown", function (e) {
        if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") {
          return;
        }
        e.preventDefault();
        const $header = $(this);
        const $body = $header.next(".section-body");
        $header.toggleClass("collapsed");
        const isExpanded = !$header.hasClass("collapsed");
        $header.attr("aria-expanded", String(isExpanded));
        $body.slideToggle(220);
      });

      // Collapse / Expand All button on Resume page
      $("#toggleAllSections").on("click", function () {
        const $btn = $(this);
        const shouldCollapse = $btn.text().trim() === "Collapse All";
        $(".section-toggle").each(function () {
          const $header = $(this);
          const $body = $header.next(".section-body");
          if (shouldCollapse) {
            $header.addClass("collapsed").attr("aria-expanded", "false");
            $body.slideUp(200);
          } else {
            $header.removeClass("collapsed").attr("aria-expanded", "true");
            $body.slideDown(200);
          }
        });
        $btn.text(shouldCollapse ? "Expand All" : "Collapse All");
      });

      // Project category filtering on Resume page
      $(".filter-btn").on("click", function () {
        const category = $(this).data("filter");
        $(".filter-btn").removeClass("active");
        $(this).addClass("active");

        $(".project-card").each(function () {
          const $card = $(this);
          if (category === "all" || $card.data("category") === category) {
            $card.stop(true, true).fadeIn(220);
          } else {
            $card.stop(true, true).fadeOut(160);
          }
        });
      });

      // Bio-data key field highlight toggle
      $("#highlightToggle").on("click", function () {
        $(".key-field").toggleClass("highlighted-field");
        const active = $(".key-field").first().hasClass("highlighted-field");
        $(this).text(active ? "Clear Highlights" : "Highlight Key Fields");
      });

      // Contact page FAQ accordion
      $(".faq-question").on("click", function () {
        const $question = $(this);
        const $answer = $question.next(".faq-answer");
        const isOpen = $question.attr("aria-expanded") === "true";
        $question.attr("aria-expanded", String(!isOpen));
        $answer.slideToggle(200);
      });

      // Contact form character counter and validation
      const $msgInput = $("#visitorMessage");
      const $charCounter = $("#charCounter");
      if ($msgInput.length && $charCounter.length) {
        $msgInput.on("input", function () {
          $charCounter.text($(this).val().length + " / 500");
        });
      }

      $("#contactForm").on("submit", function (e) {
        e.preventDefault();

        const $name = $("#visitorName");
        const $email = $("#visitorEmail");
        const $message = $("#visitorMessage");
        const $feedback = $("#formFeedback");

        const nameVal = $.trim($name.val());
        const emailVal = $.trim($email.val());
        const msgVal = $.trim($message.val());
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        let isValid = true;
        $(".error-msg").text("");
        $("input, textarea").removeClass("is-invalid");

        if (nameVal.length < 2) {
          $("#nameError").text("Please enter your full name (at least 2 characters).");
          $name.addClass("is-invalid");
          isValid = false;
        }

        if (!emailPattern.test(emailVal)) {
          $("#emailError").text("Please enter a valid email address.");
          $email.addClass("is-invalid");
          isValid = false;
        }

        if (msgVal.length < 10) {
          $("#messageError").text("Message must be at least 10 characters long.");
          $message.addClass("is-invalid");
          isValid = false;
        }

        $feedback.removeAttr("hidden").removeClass("success error");

        if (!isValid) {
          $feedback
            .addClass("error")
            .text("Please fix the highlighted fields before submitting.")
            .fadeIn(180);
          return;
        }

        const topic = $("#inquiryTopic option:selected").text();
        $feedback
          .addClass("success")
          .text(
            "Thank you, " +
              nameVal +
              "! Your message regarding \"" +
              topic +
              "\" has been validated and prepared for Srujan N."
          )
          .fadeIn(200);

        this.reset();
        $charCounter.text("0 / 500");
      });

      $("#contactForm").on("reset", function () {
        $(".error-msg").text("");
        $("input, textarea").removeClass("is-invalid");
        $("#charCounter").text("0 / 500");
        $("#formFeedback").attr("hidden", true).hide();
      });
    });
  }

  /**
   * Minimal fallback if jQuery CDN is unavailable offline.
   */
  function initOfflineFallback() {
    const navToggle = document.getElementById("navToggle");
    const primaryNav = document.getElementById("primaryNav");
    if (navToggle && primaryNav) {
      navToggle.addEventListener("click", function () {
        primaryNav.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", String(primaryNav.classList.contains("open")));
      });
    }

    document.querySelectorAll(".progress-fill").forEach(function (bar) {
      bar.style.width = (bar.getAttribute("data-level") || "0") + "%";
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initCoreJS();
    if (window.jQuery) {
      initJQueryFeatures(window.jQuery);
    } else {
      initOfflineFallback();
    }
  });
})();
