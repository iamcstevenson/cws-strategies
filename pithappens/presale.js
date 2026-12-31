(function () {
  var cfg = window.PRESALE_CONFIG || {};

  // Pre-order buttons: go to Stripe when a payment link is set, else to the email list.
  var buttons = document.querySelectorAll("[data-checkout]");
  for (var i = 0; i < buttons.length; i++) {
    if (cfg.paymentLink) {
      buttons[i].setAttribute("href", cfg.paymentLink);
    } else {
      buttons[i].setAttribute("href", "#signup");
    }
  }
  var note = document.getElementById("presale-status");
  if (note && !cfg.paymentLink) {
    note.textContent = "Pre-orders open soon. Join the list and we’ll email you first.";
  }

  // Email list forms: one in the hero, one at the end.
  var forms = document.querySelectorAll("form.waitlist");
  for (var f = 0; f < forms.length; f++) connect(forms[f]);

  function connect(form) {
    var msg = form.parentNode.querySelector(".form-msg");
    var button = form.querySelector("button");
    var label = button.textContent;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = form.querySelector("input[type=email]").value.trim();
      if (!email) return;
      if (!cfg.waitlistEndpoint) {
        msg.textContent = "Sign-ups aren’t connected yet. Please check back soon.";
        return;
      }
      var data = new FormData(form);
      button.disabled = true;
      button.textContent = "Joining…";
      msg.textContent = "";
      fetch(cfg.waitlistEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
        .then(function (r) {
          if (!r.ok) throw new Error("bad status");
          form.reset();
          msg.textContent = "You’re on the list. We’ll email you before launch.";
        })
        .catch(function () {
          msg.textContent = "Something went wrong. Please try again.";
        })
        .then(function () { button.disabled = false; button.textContent = label; });
    });
  }
})();
