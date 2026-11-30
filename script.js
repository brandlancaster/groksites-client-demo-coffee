(function () {
  document.documentElement.classList.add("js");

  var btn = document.querySelector(".menu-btn");
  var menu = document.getElementById("menu");
  if (btn && menu) {
    var close = function () {
      menu.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    };
    btn.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", close);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("open")) {
        close();
        btn.focus();
      }
    });
  }

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  function escapeText(s) {
    return String(s).replace(/[<>&"]/g, "");
  }

  function bindSampleForm(formId, msgId, kind) {
    var form = document.getElementById(formId);
    var msg = document.getElementById(msgId);
    if (!form || !msg) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var nameField = form.querySelector("[name='name']");
      var name = nameField ? nameField.value : "";
      if (kind === "newsletter") {
        msg.innerHTML = "<strong>Thanks — this is a sample confirmation.</strong> The newsletter form is a placeholder and nothing was sent.";
      } else {
        msg.innerHTML = "<strong>Thanks" + (name ? ", " + escapeText(name) : "") + " — this is a sample confirmation.</strong><br>The form isn’t connected, so nothing was sent. On a live site, the shop would receive this message.";
      }
      msg.classList.add("show");
      msg.setAttribute("role", "status");
    });
  }

  bindSampleForm("visit-form", "visit-form-msg", "contact");
  bindSampleForm("newsletter-form", "newsletter-msg", "newsletter");
  bindSampleForm("newsletter-form-visit", "newsletter-msg-visit", "newsletter");

  var dialog = document.getElementById("order-dialog");
  if (dialog) {
    document.querySelectorAll("[data-open-order]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        if (typeof dialog.showModal === "function") dialog.showModal();
        else dialog.setAttribute("open", "");
      });
    });
    var closeBtn = document.getElementById("order-dialog-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        if (typeof dialog.close === "function") dialog.close();
        else dialog.removeAttribute("open");
      });
    }
  }

  var els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && els.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add("in"); });
  }
})();
