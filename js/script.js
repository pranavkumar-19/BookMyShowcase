// Keep display translations separate from the event keys used for prices and URLs.
const ShowcaseUI = (() => {
  const tamil = {
    'Language':'மொழி', 'Light theme':'வெளிர் தோற்றம்', 'Dark theme':'இருண்ட தோற்றம்',
    'BookMyShowcase home':'BookMyShowcase முகப்பு', 'Main navigation':'முதன்மை வழிசெலுத்தல்',
    'Skip to booking':'முன்பதிவுக்குச் செல்ல', 'Skip to ticket':'நுழைவுச்சீட்டுக்குச் செல்ல',
    'Explore events':'நிகழ்ச்சிகள்', 'Book tickets':'முன்பதிவு', 'Featured events':'சிறப்பு நிகழ்ச்சிகள்',
    'In the spotlight':'இந்த வாரச் சிறப்பு', 'Browse featured events':'சிறப்பு நிகழ்ச்சிகளைப் பார்க்க',
    'Previous featured event':'முந்தைய நிகழ்ச்சி', 'Next featured event':'அடுத்த நிகழ்ச்சி',
    '/ ticket':'/ சீட்டு', 'The box office':'சீட்டு விற்பனை', 'Book your tickets':'உங்கள் சீட்டுகளை முன்பதிவு செய்யுங்கள்',
    'Booking details':'முன்பதிவு விவரங்கள்', 'Full Name':'முழுப் பெயர்', 'Full name':'முழுப் பெயர்',
    'Enter your full name':'உங்கள் முழுப் பெயரை உள்ளிடுங்கள்', 'Event Type':'நிகழ்ச்சி வகை',
    'Number of Tickets':'சீட்டுகளின் எண்ணிக்கை', 'Number of tickets':'சீட்டுகளின் எண்ணிக்கை',
    'Remove one ticket':'ஒரு சீட்டைக் குறைக்க', 'Add one ticket':'ஒரு சீட்டைச் சேர்க்க',
    'Confirm booking':'முன்பதிவை உறுதிசெய்', 'Booking Summary':'முன்பதிவுச் சுருக்கம்',
    'Event':'நிகழ்ச்சி', 'Select an event':'நிகழ்ச்சியைத் தேர்ந்தெடுக்கவும்', 'Price per ticket':'ஒரு சீட்டின் விலை',
    'Tickets':'சீட்டுகள்', 'Booking total':'மொத்தத் தொகை', 'Your seat. Your spotlight.':'உங்கள் இருக்கை. உங்கள் மேடை.',
    'Concert':'இசைக் கச்சேரி', 'Movie Premiere':'திரைப்பட முதல் காட்சி', 'Stand-up Comedy':'தனி நபர் நகைச்சுவை',
    'Tech Conference':'தொழில்நுட்ப மாநாடு', 'Sports Match':'விளையாட்டுப் போட்டி', 'Theatre Play':'மேடை நாடகம்',
    'The Midnight':'நள்ளிரவு', 'Sessions':'இசையரங்கம்', 'Opening':'சினிமா', 'Night':'இரவு',
    'After Hours':'இரவுநேர', 'Comedy':'நகைச்சுவை', 'Future in':'நாளைய', 'Focus':'உலகம்',
    'Under the':'மின்னொளியில்', 'Floodlights':'மைதானம்', 'Curtain':'திரை', 'Call':'அழைப்பு',
    'Lose yourself in the sound of a live performance.':'நேரடி இசையின் இனிமையில் மூழ்குங்கள்.',
    'Be there when the lights dim and the story begins.':'விளக்குகள் அணைய, திரையில் கதை தொடங்கும் தருணத்தை அனுபவியுங்கள்.',
    'Take a seat for an evening of stand-up and surprises.':'சிரிப்பும் ஆச்சரியங்களும் நிறைந்த மாலை உங்களுக்காக.',
    'Meet the people and ideas shaping what comes next.':'எதிர்காலத்தை உருவாக்கும் மனிதர்களையும் புதிய சிந்தனைகளையும் சந்தியுங்கள்.',
    'Join the roar of the crowd on match night.':'போட்டி இரவில் ரசிகர்களுடன் சேர்ந்து ஆரவாரம் செய்யுங்கள்.',
    'Watch a new world unfold just beyond the footlights.':'மேடையில் ஒரு புதிய உலகம் விரிவதைக் காணுங்கள்.',
    'Enter your full name using at least 3 characters.':'குறைந்தது 3 எழுத்துகளுடன் உங்கள் முழுப் பெயரை உள்ளிடுங்கள்.',
    'Choose the event you’d like to attend.':'நீங்கள் செல்ல விரும்பும் நிகழ்ச்சியைத் தேர்ந்தெடுங்கள்.',
    'Enter a whole number of tickets from 1 to 10.':'1 முதல் 10 வரை ஒரு முழு எண்ணை உள்ளிடுங்கள்.',
    'Choose between 1 and 10 tickets.':'1 முதல் 10 சீட்டுகள் வரை தேர்ந்தெடுக்கவும்.',
    'Ticket count updated to':'திருத்தப்பட்ட சீட்டுகளின் எண்ணிக்கை',
    'Your admission ticket':'உங்கள் நுழைவுச்சீட்டு', 'Booking Confirmed':'முன்பதிவு உறுதியானது',
    'Your seats are waiting. Enjoy the show!':'உங்கள் இருக்கைகள் காத்திருக்கின்றன. நிகழ்ச்சியை ரசிக்கவும்!',
    'Booking ID':'முன்பதிவு எண்', 'Booking date':'முன்பதிவு தேதி', 'Total paid':'செலுத்திய தொகை',
    'Book Another Show':'மற்றொரு நிகழ்ச்சியை முன்பதிவு செய்', 'Your ticket awaits.':'உங்கள் சீட்டு காத்திருக்கிறது.',
    'Book a show and your ticket will appear here.':'ஒரு நிகழ்ச்சியை முன்பதிவு செய்தால் உங்கள் சீட்டு இங்கே தோன்றும்.',
    'This ticket link has incomplete or invalid details. Book a show to get a fresh ticket.':'இந்த இணைப்பில் முன்பதிவு விவரங்கள் சரியாக இல்லை. புதிய சீட்டுக்கு மீண்டும் முன்பதிவு செய்யுங்கள்.',
    'Book a Show':'நிகழ்ச்சியை முன்பதிவு செய்', 'Your Ticket':'உங்கள் சீட்டு'
  };
  const root = document.documentElement;
  const language = document.getElementById('site-language');
  const toggle = document.getElementById('theme-toggle');
  const query = new URLSearchParams(location.search);
  function read(key) {
    if (location.protocol === 'file:' && query.has(key)) return query.get(key);
    try { return localStorage.getItem('showcase-' + key); } catch { return null; }
  }
  function save(key, value) {
    try { localStorage.setItem('showcase-' + key, value); } catch { /* Storage is optional. */ }
  }
  language.value = read('lang') === 'ta' ? 'ta' : 'en';
  root.dataset.theme = read('theme') === 'light' ? 'light' : 'dark';
  const t = text => root.lang === 'ta' && Object.hasOwn(tamil, text) ? tamil[text] : text;

  // Remember the original labels so switching languages never resets a form field.
  const labels = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (Object.hasOwn(tamil, node.data.trim())) labels.push([node, node.data]);
  }
  const attributes = [];
  for (const el of document.querySelectorAll('[aria-label], [placeholder]')) {
    for (const attr of ['aria-label', 'placeholder']) {
      if (el.hasAttribute(attr)) attributes.push([el, attr, el.getAttribute(attr)]);
    }
  }
  function render() {
    root.lang = language.value;
    for (const [node, original] of labels) node.data = original.replace(original.trim(), t(original.trim()));
    for (const [el, attr, original] of attributes) el.setAttribute(attr, t(original));
    toggle.textContent = t('Light theme');
    toggle.setAttribute('aria-pressed', String(root.dataset.theme === 'light'));
    document.querySelector('meta[name="theme-color"]').content = root.dataset.theme === 'light' ? '#faf7f1' : '#0d0d0e';
    document.title = document.body.classList.contains('confirmation-page')
      ? t('Your Ticket') + ' | BookMyShowcase' : 'BookMyShowcase — ' + t('Your seat. Your spotlight.');
    // Local HTML files can have separate storage areas. Carry preferences between them.
    if (location.protocol === 'file:') {
      for (const link of document.querySelectorAll('a[href*="index.html"]')) {
        const url = new URL(link.href);
        url.searchParams.set('lang', root.lang);
        url.searchParams.set('theme', root.dataset.theme);
        link.href = url.href;
      }
    }
    window.dispatchEvent(new Event('showcase-preferences'));
  }
  language.addEventListener('change', () => { save('lang', language.value); render(); });
  toggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    save('theme', root.dataset.theme);
    render();
  });
  render();
  return { t };
})();

(() => {
  'use strict';

  // Edit ticket prices here. The form and confirmation share this one price list.
  const prices = Object.freeze({
    'Concert': 1500, 'Movie Premiere': 400, 'Stand-up Comedy': 600,
    'Tech Conference': 1200, 'Sports Match': 900, 'Theatre Play': 500
  });
  const money = value => '₹' + value.toLocaleString('en-IN');
  window.Showcase = Object.freeze({ prices, money });

  const byId = id => document.getElementById(id);
  const { t } = ShowcaseUI;
  const form = byId('booking-form');
  if (!form) return; // The confirmation page only needs the shared price list.

  const name = byId('full-name'), event = byId('event-type'), tickets = byId('tickets');
  const decrease = byId('decrease'), increase = byId('increase');
  const features = [
    ['Concert', 'The Midnight', 'Sessions', 'Lose yourself in the sound of a live performance.'],
    ['Movie Premiere', 'Opening', 'Night', 'Be there when the lights dim and the story begins.'],
    ['Stand-up Comedy', 'After Hours', 'Comedy', 'Take a seat for an evening of stand-up and surprises.'],
    ['Tech Conference', 'Future in', 'Focus', 'Meet the people and ideas shaping what comes next.'],
    ['Sports Match', 'Under the', 'Floodlights', 'Join the roar of the crowd on match night.'],
    ['Theatre Play', 'Curtain', 'Call', 'Watch a new world unfold just beyond the footlights.']
  ];
  for (const type of Object.keys(prices)) event.add(new Option(type, type));

  let featureIndex = 0;
  function showFeature(index) {
    featureIndex = (index + features.length) % features.length;
    const [type, first, last, description] = features[featureIndex];
    const firstLine = document.createElement('span');
    const lastLine = document.createElement('span');
    firstLine.textContent = t(first) + ' ';
    lastLine.textContent = t(last);
    lastLine.className = 'title-accent';
    byId('feature-title').replaceChildren(firstLine, lastLine);
    byId('feature-subtitle').textContent = t(description);
    byId('feature-category').textContent = t(type);
    byId('feature-price').textContent = money(prices[type]);
    byId('feature-count').textContent = String(featureIndex + 1).padStart(2, '0') + ' / 06';
    byId('hero').dataset.feature = String(featureIndex);
  }

  // Keep one running animation, even if someone clicks the stepper very quickly.
  let frame = 0, displayedTotal = 0, targetTotal = 0;
  function animateTotal(next) {
    if (next === targetTotal) return;
    cancelAnimationFrame(frame);
    targetTotal = next;
    const start = performance.now(), from = displayedTotal;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function draw(now) {
      const progress = reducedMotion ? 1 : Math.min((now - start) / 260, 1);
      displayedTotal = Math.round(from + (next - from) * (1 - (1 - progress) ** 3));
      byId('summary-total').textContent = money(displayedTotal);
      if (progress < 1) frame = requestAnimationFrame(draw);
    }
    draw(start);
  }

  function updateSummary() {
    const count = tickets.valueAsNumber;
    const validCount = Number.isInteger(count) && count >= 1 && count <= 10;
    const price = prices[event.value] || 0;
    const total = validCount ? price * count : 0;
    byId('summary-event').textContent = t(event.value || 'Select an event');
    byId('summary-tickets').textContent = validCount ? String(count) : '—';
    byId('summary-rate').textContent = price ? money(price) : '—';
    decrease.disabled = validCount && count === 1;
    increase.disabled = validCount && count === 10;
    animateTotal(total);
    // Announce the result once, rather than reading every animation frame.
    byId('total-announcement').textContent = price && validCount
      ? t(event.value) + ' · ' + money(price) + ' × ' + count + ' = ' + money(total)
      : t('Booking total') + ' ' + money(0);
  }

  const errors = new Map([[name, 'name-error'], [event, 'event-error'], [tickets, 'tickets-error']]);
  function messageFor(field) {
    if (field === name && name.value.trim().length < 3) return 'Enter your full name using at least 3 characters.';
    if (field === event && !Object.hasOwn(prices, event.value)) return 'Choose the event you’d like to attend.';
    if (field === tickets) {
      if (!Number.isInteger(tickets.valueAsNumber)) return 'Enter a whole number of tickets from 1 to 10.';
      if (tickets.valueAsNumber < 1 || tickets.valueAsNumber > 10) return 'Choose between 1 and 10 tickets.';
    }
    return '';
  }
  function showError(field, message) {
    byId(errors.get(field)).textContent = t(message);
    field.setAttribute('aria-invalid', String(Boolean(message)));
  }
  function validate(field) {
    const message = messageFor(field);
    showError(field, message);
    return !message;
  }

  // Leave a partially typed number alone. Correct range errors when editing ends.
  function clampTickets() {
    const count = tickets.valueAsNumber;
    if (!Number.isFinite(count) || (count >= 1 && count <= 10)) return;
    tickets.value = String(Math.max(1, Math.min(10, count)));
    byId('tickets-error').textContent = t('Ticket count updated to') + ' ' + tickets.value + '.';
    tickets.setAttribute('aria-invalid', 'false');
    updateSummary();
  }
  name.addEventListener('blur', () => validate(name));
  name.addEventListener('input', () => {
    if (name.getAttribute('aria-invalid') === 'true') validate(name);
  });
  event.addEventListener('change', () => {
    validate(event);
    const index = features.findIndex(([type]) => type === event.value);
    if (index >= 0) showFeature(index);
    updateSummary();
  });
  tickets.addEventListener('input', () => { validate(tickets); updateSummary(); });
  tickets.addEventListener('blur', e => {
    validate(tickets);
    // A submit click gets its own validation pass before any value is corrected.
    if (e.relatedTarget?.type !== 'submit') clampTickets();
  });

  function step(amount) {
    const count = tickets.valueAsNumber;
    const next = Number.isFinite(count) ? Math.trunc(count) + amount : 1;
    tickets.value = String(Math.max(1, Math.min(10, next)));
    validate(tickets);
    updateSummary();
  }
  decrease.addEventListener('click', () => step(-1));
  increase.addEventListener('click', () => step(1));

  function browse(direction) {
    showFeature(featureIndex + direction);
    event.value = features[featureIndex][0];
    validate(event);
    updateSummary();
  }
  byId('feature-prev').addEventListener('click', () => browse(-1));
  byId('feature-next').addEventListener('click', () => browse(1));

  form.addEventListener('submit', e => {
    e.preventDefault();
    const invalid = [name, event, tickets].filter(field => !validate(field));
    if (invalid.length) {
      if (invalid.includes(tickets)) clampTickets();
      invalid[0].focus();
      return;
    }
    // Escape the name once so characters like "&" and "+" survive the round trip.
    const params = new URLSearchParams('name=' + encodeURIComponent(name.value.trim()));
    params.set('event', event.value);
    params.set('tickets', tickets.valueAsNumber);
    params.set('total', prices[event.value] * tickets.valueAsNumber);
    params.set('id', 'BMS-' + Math.floor(10000 + Math.random() * 90000));
    params.set('date', new Date().toISOString());
    if (location.protocol === 'file:') {
      params.set('lang', document.documentElement.lang);
      params.set('theme', document.documentElement.dataset.theme);
    }
    window.location.href = 'confirmation.html?' + params.toString();
  });

  // Browsers can restore form values when a visitor uses the Back button.
  function refresh() {
    for (const option of event.options) option.textContent = t(option.value || 'Select an event');
    for (const [field, id] of errors) {
      if (field.getAttribute('aria-invalid') === 'true') validate(field);
      else if (byId(id).textContent) byId(id).textContent = t('Ticket count updated to') + ' ' + tickets.value + '.';
    }
    const index = features.findIndex(([type]) => type === event.value);
    showFeature(index < 0 ? 0 : index);
    updateSummary();
  }
  refresh();
  window.addEventListener('showcase-preferences', refresh);
  window.addEventListener('pageshow', refresh);
})();
