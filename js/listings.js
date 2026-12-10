/* Verdane Estates - listings page: filtering, sorting and rendering.
   Data comes from data.js and the drawings from thumbs.js. */

(function () {
  'use strict';

  var CFG = window.VERDANE;
  var LISTINGS = CFG.listings;
  var money = new Intl.NumberFormat(CFG.currency.locale, {
    style: 'currency',
    currency: CFG.currency.code,
    maximumFractionDigits: 0
  });

  // Price steps offered in the Min and Max dropdowns, per listing mode
  var STEPS = {
    sale: [5000000, 10000000, 15000000, 20000000, 30000000, 40000000],
    rent: [15000, 25000, 35000, 50000, 75000, 100000]
  };
  var TYPE_NAMES = { house: 'Houses', condo: 'Condos', apartment: 'Apartments' };
  var DEFAULTS = { mode: 'sale', type: 'all', q: '', min: 0, max: 0, sort: 'recommended' };
  var SORTS = ['recommended', 'price-asc', 'price-desc'];

  var state = Object.assign({}, DEFAULTS);

  function $(id) { return document.getElementById(id); }
  var els = {
    filters: $('filters'),
    toggle: $('filtersToggle'),
    pill: $('filterCount'),
    form: $('filtersForm'),
    clear: $('clear'),
    loc: $('loc'),
    hint: $('locHint'),
    areas: $('areas'),
    priceLabel: $('priceLabel'),
    minSel: $('minPrice'),
    maxSel: $('maxPrice'),
    sort: $('sort'),
    count: $('count'),
    summary: $('summary'),
    cards: $('cards')
  };
  var modeBtns = document.querySelectorAll('[data-mode]');
  var typeBtns = document.querySelectorAll('[data-type]');

  /* ---------- Helpers ---------- */

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // Short price label for the dropdowns, for example 12000000 becomes 12M and 25000 becomes 25k
  function short(n) {
    var s = CFG.currency.symbol;
    return n >= 1000000 ? s + n / 1000000 + 'M' : s + n / 1000 + 'k';
  }

  function validStep(value, mode) {
    return STEPS[mode].indexOf(value) > -1 ? value : 0;
  }

  /* ---------- URL <-> state (so a filtered page can be shared or reloaded) ---------- */

  function readUrl() {
    var p = new URLSearchParams(window.location.search);
    var s = Object.assign({}, DEFAULTS);
    if (TYPE_NAMES[p.get('type')]) s.type = p.get('type');
    var mode = p.get('mode');
    s.mode = mode === 'rent' || mode === 'sale' ? mode : (s.type === 'apartment' ? 'rent' : 'sale');
    s.q = (p.get('q') || '').slice(0, 80);
    s.min = validStep(Number(p.get('min')), s.mode);
    s.max = validStep(Number(p.get('max')), s.mode);
    if (s.min && s.max && s.min >= s.max) s.max = 0;
    if (SORTS.indexOf(p.get('sort')) > -1) s.sort = p.get('sort');
    return s;
  }

  function writeUrl() {
    var p = new URLSearchParams();
    p.set('mode', state.mode);
    if (state.type !== 'all') p.set('type', state.type);
    if (state.q) p.set('q', state.q);
    if (state.min) p.set('min', state.min);
    if (state.max) p.set('max', state.max);
    if (state.sort !== 'recommended') p.set('sort', state.sort);
    try {
      window.history.replaceState(null, '', '?' + p.toString());
    } catch (e) {
      /* Some browsers block this on local files. The page still works without it. */
    }
  }

  /* ---------- Filtering ---------- */

  function matches(l, s) {
    if (l.mode !== s.mode) return false;
    if (s.type !== 'all' && l.type !== s.type) return false;
    if (s.min && l.price < s.min) return false;
    if (s.max && l.price > s.max) return false;
    if (s.q) {
      var hay = (l.area + ' ' + l.city).toLowerCase();
      return s.q.toLowerCase().split(/\s+/).every(function (word) { return hay.indexOf(word) > -1; });
    }
    return true;
  }

  function activeCount() {
    return (state.type !== 'all' ? 1 : 0) + (state.q ? 1 : 0) + (state.min || state.max ? 1 : 0);
  }

  function summaryText() {
    var parts = [];
    if (state.type !== 'all') parts.push(TYPE_NAMES[state.type]);
    if (state.q) parts.push('In ' + state.q);
    var unit = state.mode === 'rent' ? ' a month' : '';
    if (state.min && state.max) parts.push(short(state.min) + ' to ' + short(state.max) + unit);
    else if (state.min) parts.push('From ' + short(state.min) + unit);
    else if (state.max) parts.push('Up to ' + short(state.max) + unit);
    return parts.length ? parts.join(' · ') : 'Showing every location and budget.';
  }

  /* ---------- Price dropdowns ---------- */

  function option(value, label) {
    return '<option value="' + value + '">' + esc(label) + '</option>';
  }

  // Stop people picking a minimum above the maximum (and the other way round)
  function syncPriceLimits() {
    Array.prototype.forEach.call(els.maxSel.options, function (o) {
      var v = Number(o.value);
      o.disabled = v > 0 && state.min > 0 && v <= state.min;
    });
    Array.prototype.forEach.call(els.minSel.options, function (o) {
      var v = Number(o.value);
      o.disabled = v > 0 && state.max > 0 && v >= state.max;
    });
  }

  function fillPriceSelects() {
    var steps = STEPS[state.mode];
    els.minSel.innerHTML = option(0, 'No min') +
      steps.slice(0, -1).map(function (n) { return option(n, short(n)); }).join('');
    els.maxSel.innerHTML = option(0, 'No max') +
      steps.slice(1).map(function (n) { return option(n, short(n)); }).join('');
    els.minSel.value = String(state.min);
    els.maxSel.value = String(state.max);
    syncPriceLimits();
  }

  /* ---------- Card markup ---------- */

  var ICONS = {
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    bed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/></svg>',
    bath: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16v2a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-2z"/><path d="M6 12V6.500a2 2 0 0 1 3.500-1.300M7 20l-1 1.500M17 20l1 1.500"/></svg>',
    area: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    chevron: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8l5 5 5-5"/></svg>'
  };

  function plural(n, word) { return n + ' ' + word + (n === 1 ? '' : 's'); }

  function cardHtml(l) {
    var beds = l.beds === 0 ? 'Studio' : plural(l.beds, 'bed');
    var listed = l.listed === 1 ? 'Listed yesterday' : 'Listed ' + l.listed + ' days ago';
    var lot = l.lot ? ' · Lot area ' + l.lot + ' sqm' : '';
    var typeName = l.type.charAt(0).toUpperCase() + l.type.slice(1);

    return '' +
      '<article class="card" id="l-' + l.id + '" aria-labelledby="t-' + l.id + '">' +
        '<div class="thumb">' + window.VerdaneArt.thumb(l.type, l.id) +
          '<div class="badges"><span class="badge">' + typeName + '</span>' +
          '<span class="badge badge--mode">' + (l.mode === 'sale' ? 'For sale' : 'For rent') + '</span></div>' +
        '</div>' +
        '<div class="card-body">' +
          '<p class="price">' + money.format(l.price) + (l.mode === 'rent' ? '<small>a month</small>' : '') + '</p>' +
          '<h3 id="t-' + l.id + '">' + esc(l.title) + '</h3>' +
          '<p class="where">' + ICONS.pin + '<span>' + esc(l.area) + ', ' + esc(l.city) + '</span></p>' +
          '<ul class="specs">' +
            '<li>' + ICONS.bed + beds + '</li>' +
            '<li>' + ICONS.bath + plural(l.baths, 'bath') + '</li>' +
            '<li>' + ICONS.area + l.sqm + ' sqm</li>' +
          '</ul>' +
          '<div class="desc">' +
            '<p class="desc-label">Description</p>' +
            '<p class="desc-text">' + esc(l.description) + '</p>' +
            '<div class="desc-more" id="more-' + l.id + '" hidden>' +
              '<ul class="features">' + l.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' +
              '<p class="listed">' + listed + lot + '</p>' +
            '</div>' +
            '<button class="desc-toggle" type="button" aria-expanded="false" aria-controls="more-' + l.id + '">' +
              '<span>Show full description</span>' + ICONS.chevron +
            '</button>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function emptyHtml() {
    var other = state.mode === 'sale' ? 'rent' : 'sale';
    var altCount = LISTINGS.filter(function (l) {
      return matches(l, { mode: other, type: state.type, q: state.q, min: 0, max: 0 });
    }).length;
    var alt = altCount
      ? '<button class="btn btn-ghost" type="button" data-action="switch-mode" data-mode-to="' + other + '">See ' +
        plural(altCount, 'home') + ' for ' + other + '</button>'
      : '';
    return '' +
      '<div class="empty">' +
        '<h3>No homes match these filters</h3>' +
        '<p>Try a wider price range, a different area, or remove the property type.</p>' +
        '<div class="empty-actions">' +
          '<button class="btn btn-primary" type="button" data-action="clear">Clear all filters</button>' + alt +
        '</div>' +
      '</div>';
  }

  /* ---------- Render ---------- */

  function render() {
    var list = LISTINGS.filter(function (l) { return matches(l, state); });
    if (state.sort === 'price-asc') list.sort(function (a, b) { return a.price - b.price; });
    if (state.sort === 'price-desc') list.sort(function (a, b) { return b.price - a.price; });

    var n = list.length;
    els.count.textContent = plural(n, 'home') + (state.mode === 'sale' ? ' for sale' : ' for rent');
    els.summary.textContent = summaryText();
    els.cards.innerHTML = n ? list.map(cardHtml).join('') : emptyHtml();

    modeBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.mode === state.mode)); });
    typeBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.type === state.type)); });
    els.sort.value = state.sort;
    els.priceLabel.textContent = state.mode === 'rent' ? 'Monthly rent' : 'Price';

    var active = activeCount();
    els.pill.textContent = active;
    els.pill.hidden = active === 0;

    writeUrl();
  }

  /* ---------- Events ---------- */

  function setMode(mode) {
    state.mode = mode;
    state.min = 0;
    state.max = 0;
    fillPriceSelects();
    render();
  }

  function resetAll() {
    state = Object.assign({}, DEFAULTS);
    els.loc.value = '';
    fillPriceSelects();
    render();
  }

  modeBtns.forEach(function (b) {
    b.addEventListener('click', function () { setMode(b.dataset.mode); });
  });

  typeBtns.forEach(function (b) {
    b.addEventListener('click', function () { state.type = b.dataset.type; render(); });
  });

  els.loc.addEventListener('input', function () { state.q = els.loc.value.trim(); render(); });

  els.minSel.addEventListener('change', function () {
    state.min = Number(els.minSel.value);
    syncPriceLimits();
    render();
  });

  els.maxSel.addEventListener('change', function () {
    state.max = Number(els.maxSel.value);
    syncPriceLimits();
    render();
  });

  els.sort.addEventListener('change', function () { state.sort = els.sort.value; render(); });
  els.clear.addEventListener('click', resetAll);

  // On phones the filters live in a collapsible panel
  function setPanel(open) {
    els.filters.classList.toggle('is-open', open);
    els.toggle.setAttribute('aria-expanded', String(open));
  }
  els.toggle.addEventListener('click', function () { setPanel(!els.filters.classList.contains('is-open')); });

  els.form.addEventListener('submit', function (e) {
    e.preventDefault();
    setPanel(false);
    els.count.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Buttons inside the cards area: expand a description, clear filters, switch Buy/Rent
  els.cards.addEventListener('click', function (e) {
    var toggle = e.target.closest('.desc-toggle');
    if (toggle) {
      var card = toggle.closest('.card');
      var open = card.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.firstElementChild.textContent = open ? 'Show less' : 'Show full description';
      document.getElementById(toggle.getAttribute('aria-controls')).hidden = !open;
      return;
    }
    var action = e.target.closest('[data-action]');
    if (!action) return;
    if (action.dataset.action === 'clear') resetAll();
    if (action.dataset.action === 'switch-mode') setMode(action.dataset.modeTo);
  });

  /* ---------- Start ---------- */

  function buildLocationHelp() {
    var counts = {};
    var names = {};
    LISTINGS.forEach(function (l) {
      counts[l.city] = (counts[l.city] || 0) + 1;
      names[l.city] = 1;
      names[l.area] = 1;
    });
    els.areas.innerHTML = Object.keys(names).sort().map(function (name) {
      return '<option value="' + esc(name) + '"></option>';
    }).join('');
    var top = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; }).slice(0, 3);
    els.hint.textContent = 'Try ' + top.slice(0, -1).join(', ') + ' or ' + top[top.length - 1] + '.';
  }

  state = readUrl();
  els.loc.value = state.q;
  buildLocationHelp();
  fillPriceSelects();
  render();
})();
