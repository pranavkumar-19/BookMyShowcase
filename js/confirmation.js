(() => {
  "use strict";

  // URLSearchParams decodes each value once, including names with spaces or &.
  const query = new URLSearchParams(window.location.search);
  if (![...query.keys()].some(key => key !== 'lang' && key !== 'theme')) return;
  const { t } = ShowcaseUI;

  const { prices, money } = window.Showcase;
  const name = (query.get("name") || "").trim();
  const eventType = query.get("event");
  const tickets = Number(query.get("tickets"));
  const total = Number(query.get("total"));
  const id = query.get("id") || "";
  const dateText = query.get("date") || "";
  const date = new Date(dateText);

  // A partial or edited link should never produce a misleading receipt.
  const valid = name.length >= 3 &&
    Object.hasOwn(prices, eventType) &&
    Number.isInteger(tickets) && tickets >= 1 && tickets <= 10 &&
    total === prices[eventType] * tickets &&
    /^BMS-\d{5}$/.test(id) && Number.isFinite(date.getTime());
  if (!valid) {
    function renderInvalid() {
      document.getElementById("empty-message").textContent =
        t("This ticket link has incomplete or invalid details. Book a show to get a fresh ticket.");
    }
    renderInvalid();
    window.addEventListener('showcase-preferences', renderInvalid);
    return;
  }

  // textContent displays names as plain text, even when they contain HTML symbols.
  const details = {
    "guest-name": name, "booking-id": id, "booked-event": eventType,
    "booked-tickets": tickets, "paid-total": money(total)
  };
  for (const [field, value] of Object.entries(details)) {
    document.getElementById(field).textContent = value;
  }
  const bookingDate = document.getElementById("booking-date");
  bookingDate.dateTime = date.toISOString();
  function renderReceipt() {
    bookingDate.textContent = date.toLocaleDateString(document.documentElement.lang + '-IN', {
      day: "numeric", month: "long", year: "numeric"
    });
    document.getElementById('booked-event').textContent = t(eventType);
    document.title = t('Booking Confirmed') + ' | BookMyShowcase';
  }
  document.getElementById("empty-state").hidden = true;
  document.getElementById("confirmed-ticket").hidden = false;
  renderReceipt();
  window.addEventListener('showcase-preferences', renderReceipt);
})();
