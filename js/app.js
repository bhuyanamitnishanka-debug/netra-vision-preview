(function () {
  "use strict";

  const pages = [
    { title: "Home preview", url: "index.html", keywords: "home landing eight tabs preview concept" },
    { title: "Dashboard", url: "pages/dashboard.html", keywords: "dashboard analytics overview activity stats" },
    { title: "Vision Lab", url: "pages/vision-lab.html", keywords: "vision eye letter visual demo strain" },
    { title: "AI Analysis", url: "pages/ai-analysis.html", keywords: "ai analysis report sample simulation" },
    { title: "Doctors", url: "pages/doctors.html", keywords: "doctors specialist booking appointment demo" },
    { title: "Tele-Clinic", url: "pages/tele-clinic.html", keywords: "tele clinic consultation remote call video" },
    { title: "Store", url: "pages/store.html", keywords: "store cart catalog item shopping demo" }
  ];

  function pageBase() {
    return document.body.dataset.page === "home" ? "" : "../";
  }

  function storageStatus(message) {
    const status = document.querySelector("[data-storage-status]");
    if (status) status.textContent = message;
  }

  function searchPage(query) {
    const needle = query.trim().toLocaleLowerCase();
    if (!needle) return [];
    return pages.filter(function (page) {
      return (page.title + " " + page.keywords).toLocaleLowerCase().includes(needle);
    }).slice(0, 6);
  }

  function initSearch() {
    const form = document.querySelector("[data-site-search-form]");
    const input = document.querySelector("[data-site-search]");
    const results = document.querySelector("[data-search-results]");
    if (!form || !input || !results) return;

    function render() {
      const matches = searchPage(input.value);
      results.replaceChildren();
      if (!input.value.trim()) {
        results.hidden = true;
        return;
      }

      results.hidden = false;
      if (!matches.length) {
        const empty = document.createElement("span");
        empty.className = "search-empty";
        empty.textContent = "No matching demo page.";
        results.appendChild(empty);
        return;
      }

      matches.forEach(function (page) {
        const link = document.createElement("a");
        link.href = pageBase() + page.url;
        const title = document.createElement("strong");
        title.textContent = page.title;
        const detail = document.createElement("span");
        detail.textContent = "Open demo page";
        link.append(title, detail);
        results.appendChild(link);
      });
    }

    input.addEventListener("input", render);
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const match = searchPage(input.value)[0];
      if (match) window.location.href = pageBase() + match.url;
      else render();
    });
    document.addEventListener("click", function (event) {
      if (!form.contains(event.target)) results.hidden = true;
    });
    input.addEventListener("focus", render);
  }

  function updateCartCount() {
    const result = window.NetraDemoStorage.readCart();
    const count = result.value.reduce(function (total, item) { return total + item.quantity; }, 0);
    document.querySelectorAll("[data-cart-count]").forEach(function (badge) {
      badge.textContent = String(count);
    });
    if (!result.available) storageStatus("Browser storage is unavailable; cart changes may not persist.");
    else if (result.recovered) storageStatus("Invalid saved cart data was cleared safely.");
  }

  function initBookings() {
    const list = document.querySelector("[data-booking-list]");
    let result = window.NetraDemoStorage.readBookings();
    let bookings = result.value;

    function render() {
      if (!list) return;
      list.replaceChildren();
      if (!bookings.length) {
        const empty = document.createElement("li");
        empty.textContent = "No demo bookings saved in this browser.";
        list.appendChild(empty);
      } else {
        bookings.slice().reverse().forEach(function (booking) {
          const item = document.createElement("li");
          const label = document.createElement("span");
          label.textContent = booking.provider + " · " + booking.slot;
          const tag = document.createElement("strong");
          tag.textContent = "Demo booking";
          item.append(label, tag);
          list.appendChild(item);
        });
      }
    }

    render();
    document.querySelectorAll("[data-book-provider]").forEach(function (button) {
      button.addEventListener("click", function () {
        const card = button.closest("[data-provider-card]");
        const select = card && card.querySelector("[data-booking-slot]");
        if (!card || !select) return;
        const provider = button.dataset.bookProvider;
        const slot = select.value;
        const next = window.NetraDemoStorage.readBookings().value;
        next.push({
          id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
          provider: provider,
          slot: slot,
          createdAt: new Date().toISOString()
        });
        if (!window.NetraDemoStorage.writeBookings(next.slice(-50))) {
          storageStatus("Could not save this demo booking in browser storage.");
          return;
        }
        bookings = next.slice(-50);
        storageStatus("Demo booking saved in this browser only. No appointment was made.");
        render();
      });
    });
    if (!result.available) storageStatus("Browser storage is unavailable; bookings may not persist.");
    else if (result.recovered) storageStatus("Invalid saved booking data was cleared safely.");
    window.addEventListener("storage", function (event) {
      if (event.key && event.key.endsWith(":bookings")) {
        result = window.NetraDemoStorage.readBookings();
        bookings = result.value;
        updateBookingCount();
        render();
      }
    });
  }

  function initCart() {
    const list = document.querySelector("[data-cart-list]");
    let result = window.NetraDemoStorage.readCart();
    let cart = result.value;
    const labelById = {};
    document.querySelectorAll("[data-add-to-cart]").forEach(function (button) {
      labelById[button.dataset.addToCart] = button.dataset.productName || button.dataset.addToCart;
    });

    function render() {
      updateCartCount();
      if (!list) return;
      list.replaceChildren();
      if (!cart.length) {
        const empty = document.createElement("li");
        empty.textContent = "Your demo cart is empty.";
        list.appendChild(empty);
        return;
      }
      cart.forEach(function (item) {
        const row = document.createElement("li");
        const label = document.createElement("span");
        label.textContent = (labelById[item.id] || item.label || "Demo item") + " × " + item.quantity;
        const remove = document.createElement("button");
        remove.className = "demo-button demo-button--quiet";
        remove.type = "button";
        remove.textContent = "Remove";
        remove.addEventListener("click", function () {
          cart = cart.filter(function (entry) { return entry.id !== item.id; });
          persist("Demo cart item removed.");
        });
        row.append(label, remove);
        list.appendChild(row);
      });
    }

    function persist(message) {
      if (!window.NetraDemoStorage.writeCart(cart)) {
        storageStatus("Could not save the demo cart in browser storage.");
        return;
      }
      storageStatus(message + " This cart is local to this browser and is not a purchase.");
      render();
    }

    document.querySelectorAll("[data-add-to-cart]").forEach(function (button) {
      button.addEventListener("click", function () {
        const id = button.dataset.addToCart;
        const found = cart.find(function (item) { return item.id === id; });
        if (found) found.quantity = Math.min(99, found.quantity + 1);
        else cart.push({ id: id, quantity: 1, label: button.dataset.productName || id });
        persist("Demo item added.");
      });
    });
    render();
    if (!result.available) storageStatus("Browser storage is unavailable; cart changes may not persist.");
    else if (result.recovered) storageStatus("Invalid saved cart data was cleared safely.");
    window.addEventListener("storage", function (event) {
      if (event.key && event.key.endsWith(":cart")) {
        result = window.NetraDemoStorage.readCart();
        cart = result.value;
        render();
      }
    });
  }

  function updateBookingCount() {
    const total = window.NetraDemoStorage.readBookings().value.length;
    document.querySelectorAll("[data-booking-total]").forEach(function (element) {
      element.textContent = String(total);
    });
  }

  function initVisionDemo() {
    const letter = document.getElementById("demo-letter");
    const letters = ["E", "P", "F", "T", "O", "Z"];
    const changeButton = document.querySelector("[data-change-letter]");
    if (letter && changeButton) {
      changeButton.addEventListener("click", function () {
        const current = letters.indexOf(letter.textContent);
        letter.textContent = letters[(current + 1) % letters.length];
      });
    }

    const slider = document.getElementById("comfort-demo");
    const value = document.getElementById("comfort-value");
    const output = document.getElementById("comfort-output");
    if (slider && value && output) {
      slider.addEventListener("input", function () {
        value.textContent = slider.value;
        output.textContent = "Demo control value: " + slider.value + " / 10. Not a clinical score.";
      });
    }
  }

  function initAnalysisDemo() {
    const button = document.querySelector("[data-run-sample-analysis]");
    const result = document.getElementById("analysis-result");
    if (!button || !result) return;
    button.addEventListener("click", function () {
      result.textContent = "Illustrative sample complete: this demo displays a fixed placeholder only. No report was uploaded or analyzed, and no medical finding was generated.";
    });
  }

  initSearch();
  updateCartCount();
  updateBookingCount();
  initBookings();
  initCart();
  initVisionDemo();
  initAnalysisDemo();
}());
