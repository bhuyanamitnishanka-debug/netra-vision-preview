(function () {
  "use strict";

  const prefix = "netra-vision-demo-v1:";

  function remove(key) {
    try {
      window.localStorage.removeItem(prefix + key);
    } catch (error) {
      return false;
    }
    return true;
  }

  function read(key, fallback, isValid) {
    let raw;
    try {
      raw = window.localStorage.getItem(prefix + key);
    } catch (error) {
      return { value: fallback, available: false };
    }
    if (raw === null) return { value: fallback, available: true };

    try {
      const value = JSON.parse(raw);
      if (isValid(value)) return { value: value, available: true };
    } catch (error) {
      // Invalid demo data is discarded below; storage errors never break the page.
    }

    remove(key);
    return { value: fallback, available: true, recovered: true };
  }

  function write(key, value) {
    try {
      window.localStorage.setItem(prefix + key, JSON.stringify(value));
      return true;
    } catch (error) {
      return false;
    }
  }

  function isPlainRecord(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  function readBookings() {
    const result = read("bookings", [], function (value) {
      return Array.isArray(value);
    });
    result.value = result.value.filter(function (item) {
      return isPlainRecord(item)
        && typeof item.id === "string"
        && typeof item.provider === "string"
        && typeof item.slot === "string"
        && typeof item.createdAt === "string";
    }).slice(-50);
    return result;
  }

  function readCart() {
    const result = read("cart", [], function (value) {
      return Array.isArray(value);
    });
    result.value = result.value.filter(function (item) {
      return isPlainRecord(item)
        && typeof item.id === "string"
        && Number.isInteger(item.quantity)
        && item.quantity > 0
        && item.quantity <= 99;
    }).slice(0, 30);
    return result;
  }

  window.NetraDemoStorage = Object.freeze({
    readBookings: readBookings,
    readCart: readCart,
    writeBookings: function (value) { return write("bookings", value); },
    writeCart: function (value) { return write("cart", value); }
  });
}());
