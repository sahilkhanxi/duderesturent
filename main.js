(function () {
  "use strict";

  /** Replace with your WhatsApp number: country code + number, digits only (e.g. 919876543210) */
  var WA_NUMBER = "918115386265";

  function waUrl(text) {
    var q = text ? "?text=" + encodeURIComponent(text) : "";
    return "https://wa.me/" + WA_NUMBER + q;
  }

  function initWhatsAppLinks() {
    var defaultMsg =
      "Hello DUDE RESTURENT — I have a question about dining in Bareilly.";
    var href = waUrl(defaultMsg);
    var float = document.getElementById("whatsapp-float");
    var chat = document.getElementById("wa-chat-link");
    var contact = document.getElementById("contact-wa-link");
    if (float) float.href = href;
    if (chat) chat.href = href;
    if (contact) contact.href = href;
  }

  /* Mobile nav */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Hero video: respect reduced motion */
  var heroVideo = document.querySelector(".hero__video");
  if (heroVideo && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroVideo.pause();
    heroVideo.removeAttribute("autoplay");
  }

  /* Menu filters */
  var filterBtns = document.querySelectorAll(".filter-btn");
  var menuItems = document.querySelectorAll(".menu-item");
  var menuCategories = document.querySelectorAll(".menu-category");
  var filterStatus = document.getElementById("menu-filter-status");

  var labels = {
    all: "Showing all dishes.",
    veg: "Showing vegetarian dishes.",
    spicy: "Showing spicy dishes.",
    chef: "Showing chef’s special dishes.",
  };

  function applyFilter(filter) {
    menuItems.forEach(function (item) {
      var tags = (item.getAttribute("data-tags") || "").split(/\s+/);
      var show = filter === "all" || tags.indexOf(filter) !== -1;
      item.classList.toggle("is-hidden", !show);
    });

    menuCategories.forEach(function (cat) {
      var visible = cat.querySelector(".menu-item:not(.is-hidden)");
      cat.classList.toggle("is-empty", !visible);
    });

    if (filterStatus) {
      filterStatus.textContent = labels[filter] || labels.all;
    }

    filterBtns.forEach(function (btn) {
      var f = btn.getAttribute("data-filter");
      var active = f === filter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyFilter(btn.getAttribute("data-filter") || "all");
    });
  });

  /* Contact form — IDs match index.html */
  var form = document.getElementById("contact-form");
  var statusEl = document.getElementById("form-status");
  if (form && statusEl) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      statusEl.className = "form-status";
      statusEl.textContent = "";
      var name = document.getElementById("c-name");
      var email = document.getElementById("c-email");
      var message = document.getElementById("c-message");
      if (!name || !email || !message) return;
      if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
        statusEl.classList.add("form-status", "form-status--err");
        statusEl.textContent = "Please fill in your name, email, and message.";
        return;
      }
      var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(email.value.trim())) {
        statusEl.classList.add("form-status", "form-status--err");
        statusEl.textContent = "Please enter a valid email address.";
        return;
      }
      statusEl.classList.add("form-status", "form-status--ok");
      statusEl.textContent =
        "Thank you — your message has been received. We will contact you shortly.";
      form.reset();
    });
  }

  /* Reservation modal */
  var modal = document.getElementById("reserve-modal");
  var openBtn = document.getElementById("open-reserve-modal");
  var reserveForm = document.getElementById("reserve-form");
  var reserveConfirm = document.getElementById("reserve-confirm");
  var reserveStatus = document.getElementById("reserve-form-status");
  var reserveRefEl = document.getElementById("reserve-ref");
  var reserveSummary = document.getElementById("reserve-summary");
  var dateInput = document.getElementById("r-date");
  var lastFocus = null;

  function openModal() {
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.removeAttribute("hidden");
    document.body.classList.add("modal-open");
    if (reserveForm) reserveForm.removeAttribute("hidden");
    if (reserveConfirm) reserveConfirm.setAttribute("hidden", "");
    if (reserveStatus) {
      reserveStatus.className = "form-status";
      reserveStatus.textContent = "";
    }
    var closeBtn = modal.querySelector(".modal__close");
    if (closeBtn) closeBtn.focus();
    if (dateInput) {
      var t = new Date();
      var y = t.getFullYear();
      var m = String(t.getMonth() + 1).padStart(2, "0");
      var d = String(t.getDate()).padStart(2, "0");
      dateInput.min = y + "-" + m + "-" + d;
    }
  }

  function closeModal() {
    if (!modal) return;
    modal.setAttribute("hidden", "");
    document.body.classList.remove("modal-open");
    if (reserveForm) {
      reserveForm.removeAttribute("hidden");
      reserveForm.reset();
    }
    if (reserveConfirm) reserveConfirm.setAttribute("hidden", "");
    if (reserveStatus) {
      reserveStatus.className = "form-status";
      reserveStatus.textContent = "";
    }
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  if (openBtn) openBtn.addEventListener("click", openModal);

  modal &&
    modal.querySelectorAll("[data-close-modal]").forEach(function (el) {
      el.addEventListener("click", closeModal);
    });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal && !modal.hasAttribute("hidden")) {
      closeModal();
      if (nav && nav.classList.contains("is-open") && toggle) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    }
  });

  function randomRef() {
    var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    var s = "";
    for (var i = 0; i < 6; i++) s += chars.charAt(Math.floor(Math.random() * chars.length));
    return "DR-" + s;
  }

  if (reserveForm) {
    reserveForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!reserveStatus) return;
      reserveStatus.className = "form-status";
      reserveStatus.textContent = "";

      var name = document.getElementById("r-name");
      var phone = document.getElementById("r-phone");
      var email = document.getElementById("r-email");
      var time = document.getElementById("r-time");
      var guests = document.getElementById("r-guests");
      if (!name || !phone || !email || !dateInput || !time || !guests) return;

      if (!name.value.trim() || !phone.value.trim() || !email.value.trim()) {
        reserveStatus.classList.add("form-status", "form-status--err");
        reserveStatus.textContent = "Please complete all required fields.";
        return;
      }
      var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(email.value.trim())) {
        reserveStatus.classList.add("form-status", "form-status--err");
        reserveStatus.textContent = "Please enter a valid email address.";
        return;
      }
      if (!dateInput.value || !time.value) {
        reserveStatus.classList.add("form-status", "form-status--err");
        reserveStatus.textContent = "Please choose a date and time.";
        return;
      }

      var ref = randomRef();
      if (reserveRefEl) reserveRefEl.textContent = ref;
      if (reserveSummary) {
        reserveSummary.textContent =
          name.value.trim() +
          " · " +
          dateInput.value +
          " at " +
          time.value +
          " · " +
          guests.value +
          " guest(s)";
      }

      try {
        sessionStorage.setItem(
          "dude_last_reservation",
          JSON.stringify({ ref: ref, at: new Date().toISOString() })
        );
      } catch (err) {}

      reserveForm.setAttribute("hidden", "");
      if (reserveConfirm) {
        reserveConfirm.removeAttribute("hidden");
        reserveConfirm.focus();
      }

      var waMsg =
        "Reservation request — " +
        ref +
        "\n" +
        name.value.trim() +
        "\n" +
        dateInput.value +
        " " +
        time.value +
        "\n" +
        guests.value +
        " guests";
      /* Optional: open WhatsApp with details */
      /* window.open(waUrl(waMsg), "_blank", "noopener,noreferrer"); */
    });
  }

  /* Chat panel */
  var chatToggle = document.getElementById("chat-toggle");
  var chatPanel = document.getElementById("chat-panel");
  if (chatToggle && chatPanel) {
    chatToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      var hidden = chatPanel.hasAttribute("hidden");
      if (hidden) {
        chatPanel.removeAttribute("hidden");
        chatToggle.setAttribute("aria-expanded", "true");
      } else {
        chatPanel.setAttribute("hidden", "");
        chatToggle.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("click", function (e) {
      var wrap = document.getElementById("chat-fab-wrap");
      if (!wrap || chatPanel.hasAttribute("hidden")) return;
      if (!wrap.contains(e.target)) {
        chatPanel.setAttribute("hidden", "");
        chatToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  initWhatsAppLinks();
})();
