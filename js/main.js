/* Verdane Estates - landing page behavior: property type chooser and search form */

(function () {
  var TYPES = {
    house:     { label: 'houses',     title: 'Family house, 3 bedrooms', meta: 'Garden, 2-car parking, quiet street' },
    condo:     { label: 'condos',     title: 'Condo, 2 bedrooms',        meta: 'City view, amenity deck, 24/7 security' },
    apartment: { label: 'apartments', title: 'Apartment, 1 bedroom',     meta: 'Balcony, near transit, flexible lease' }
  };
  var current = 'house';
  var segButtons = document.querySelectorAll('.seg button');
  var scenes = document.querySelectorAll('.scene');
  var go = document.getElementById('go');

  // Switch the hero drawing, the caption and the search button label
  function setType(t) {
    if (!TYPES[t]) return;
    current = t;
    segButtons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.type === t)); });
    scenes.forEach(function (s) { s.classList.toggle('is-on', s.dataset.scene === t); });
    document.getElementById('capTitle').textContent = TYPES[t].title;
    document.getElementById('capMeta').textContent = TYPES[t].meta;
    go.textContent = 'Search ' + TYPES[t].label;
  }

  segButtons.forEach(function (b) { b.addEventListener('click', function () { setType(b.dataset.type); }); });

  // Send the chosen type and location to the listings page
  document.getElementById('finder').addEventListener('submit', function (e) {
    e.preventDefault();
    var params = new URLSearchParams();
    params.set('type', current);
    params.set('mode', current === 'apartment' ? 'rent' : 'sale');
    var loc = document.getElementById('loc').value.trim();
    if (loc) params.set('q', loc);
    window.location.href = 'listings.html?' + params.toString();
  });
})();
