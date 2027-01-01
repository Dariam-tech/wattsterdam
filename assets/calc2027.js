/*
 * 2027 saldering calculator — shared by the homepage and /tools/solar-battery/.
 * Inputs are only what the yearly bill shows, measured at the meter:
 *   import = levering (taken from the grid), export = teruglevering (fed back).
 * Nothing is assumed about what happens behind the meter.
 *
 * RULES (ACM ConsuWijzer, "Salderen en terugleveren")
 *  - Until 31 Dec 2026, export is netted against import over the year:
 *    netted = min(import, export), each netted kWh worth the full all-in rate.
 *  - Until 31 Dec 2026 the surplus, surplus = max(export - import, 0), earns a
 *    payment the supplier sets; it only has to be "reasonable" (ACM). The 2027
 *    50% minimum does not apply to it.
 *  - From 1 Jan 2027 netting stops: every exported kWh earns the feed-in
 *    payment, every imported kWh is paid in full.
 *  - Until 2030 the feed-in payment is at least 50% of the supply price
 *    excluding energy tax and VAT.
 *  - Suppliers may charge feed-in costs (terugleverkosten) per exported kWh.
 *    From 2027 only to customers with solar panels, shown per kWh fed back.
 *
 * Extra cost from 2027 = min(import, export) x (rate - feed-in payment 2027)
 *                      + surplus x (feed-in payment 2026 - feed-in payment 2027)
 *                      + export x (feed-in costs 2027 - feed-in costs 2026).
 * Feed-in costs are charged on all export in both years, but they drop sharply
 * in 2027, so the second term is usually a saving.
 *
 * DEFAULT FEED-IN PAYMENT 2026 (for the surplus, per kWh): 0.10. Published 2026
 * surplus payments on fixed contracts range from 0.089 to 0.141, typical 0.10,
 * paid without VAT (suppliers' 2026 tariff sheets; Research & Data, Dec 2026).
 * ACM publishes no average.
 *
 * DEFAULT FEED-IN COSTS (incl. VAT, per kWh fed back):
 *  - 2026: 0.11, the low end of 2026 per-kWh averages by contract
 *    (Energievergelijk, "Hoogste en laagste terugleverkosten van 2026": 0.109 to 0.182).
 *  - 2027: 0.055, the middle of the 0.045 to 0.065 range for fixed and variable
 *    contracts (Energievergelijk) and of most published 2027 1-year fixed offers
 *    (Zonnesaldo, checked Sept to 13 Nov 2026: mostly 0.042 to 0.074).
 *
 * BATTERY: simulated hour by hour on the MFFBAS E1B AMI profiles (A = import,
 * I = feed-in), scaled to the bill's yearly import and export. The battery
 * section stays hidden until /assets/profile-e1b-ami.json is present.
 */
(function () {
  // Belastingplan 2027, fiscale sleuteltabel: 8.80 cent per kWh excl. VAT.
  var ENERGY_TAX_2027_EXCL = 0.0880;
  var VAT = 1.21;
  // Typical manufacturer round-trip efficiency for a home battery.
  var ROUND_TRIP = 0.9;
  // Typical feed-in costs (terugleverkosten), incl. VAT, per kWh fed back. See header.
  var TLK_2026 = 0.11;
  var TLK_2027 = 0.055;
  // Typical 2026 payment for the yearly surplus, paid without VAT. See header.
  var PAY_2026 = 0.10;

  var profile = null;

  function legalMinimumFeedIn(allInRate) {
    return 0.5 * Math.max(allInRate / VAT - ENERGY_TAX_2027_EXCL, 0);
  }

  function simulateBattery(imp, exp, capacity) {
    if (!profile || capacity <= 0) return { charged: 0, delivered: 0 };
    var A = profile.A, I = profile.I, n = A.length;
    var soc = 0, charged = 0, delivered = 0;
    for (var t = 0; t < n; t++) {
      var c = Math.min(exp * I[t] / profile.sumI, capacity - soc);
      soc += c; charged += c;
      var d = Math.min(imp * A[t] / profile.sumA, soc * ROUND_TRIP);
      soc -= d / ROUND_TRIP; delivered += d;
    }
    return { charged: charged, delivered: delivered };
  }

  function $(id) { return document.getElementById(id); }
  function eur(x) { return (x < 0 ? '−€' : '€') + Math.abs(Math.round(x)).toLocaleString('en-US'); }
  function num(x) { return Math.round(x).toLocaleString('en-US'); }
  // Inputs are type="text" inputmode="decimal", so a Dutch comma ("0,10") reaches us intact.
  function clean(id) {
    var el = $(id);
    return el ? String(el.value).replace(/[€\s\u00a0]/g, '') : '';
  }
  function readNumber(id, fallback) {
    var t = clean(id);
    if (t === '') return fallback;
    var v = parseFloat(t.replace(',', '.'));
    return isFinite(v) ? v : fallback;
  }
  // Per-kWh rates: negatives count as 0; above €1/kWh is not a real rate, so use the default.
  var MAX_RATE = 1;
  function readRate(id, fallback) {
    var v = readNumber(id, fallback);
    return v > MAX_RATE ? fallback : Math.max(v, 0);
  }
  // Used when a kWh field is empty or has no number in it.
  var IMPORT_DEFAULT = 2200;
  var EXPORT_DEFAULT = 2700;
  // Yearly kWh from the bill: "2.200", "2,200" and "2 200" all mean 2200.
  function parseKwh(id) {
    var t = clean(id);
    if (/^\d{1,3}([.,]\d{3})+$/.test(t)) t = t.replace(/[.,]/g, '');
    return t === '' ? NaN : parseFloat(t.replace(',', '.'));
  }
  function readKwh(id, fallback) {
    var v = parseKwh(id);
    return isFinite(v) ? Math.max(v, 0) : fallback;
  }

  // Messages only: say under the field what the calculator does with a value it can't use as
  // typed. The numbers used do not change. Each message line is a role="status" live region
  // that stays in the page; its text is written only when it changes, so it is announced once.
  function showFieldError(id, text) {
    var el = $(id), msg = $('err-' + id);
    if (!el || !msg) return;
    var before = el.getAttribute('aria-describedby') || '';
    var ids = before.split(/\s+/).filter(function (x) { return x && x !== msg.id; });
    if (text) ids.push(msg.id);
    if (ids.join(' ') !== before) el.setAttribute('aria-describedby', ids.join(' '));
    if (text) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    if (msg.textContent !== text) msg.textContent = text;
  }
  // An empty field (only spaces) and a lone "-" (half-typed) get no message. "€" on its own does.
  // Rate fields also treat a lone decimal separator as half-typed: ".", ",", "-." and "-,".
  function rawValue(id) { return String($(id).value).replace(/[\s\u00a0]/g, ''); }
  function halfTyped(id) {
    var raw = rawValue(id);
    return raw === '' || raw === '-';
  }
  function halfTypedRate(id) { return /^-?[.,]?$/.test(rawValue(id)); }
  function flagRate(id) {
    if (!$(id)) return;
    var v = readNumber(id, NaN), text = '';
    if (halfTypedRate(id)) text = '';
    else if (!isFinite(v)) text = 'That isn\'t a number. Type it in euros, e.g. 0.30. Using the default until then.';
    else if (v < 0) text = 'That\'s below zero. Type the rate without a minus sign. Counting it as €0 until then.';
    else if (v > MAX_RATE) text = 'That looks like cents. Type it in euros, e.g. 0.30. Using the default until then.';
    showFieldError(id, text);
  }
  function flagKwh(id, fallback) {
    if (!$(id)) return;
    var v = parseKwh(id), text = '';
    if (halfTyped(id)) text = '';
    else if (!isFinite(v)) text = 'That isn\'t a number. Type just the number from your bill. Using ' + num(fallback) + ' kWh until then.';
    else if (v < 0) text = 'That\'s below zero. Type the number from your bill without a minus sign. Counting it as 0 kWh until then.';
    showFieldError(id, text);
  }
  // €0.10 rather than €0.100; keeps the third decimal only when it carries information.
  function fmtRate(x) {
    return Math.abs(x * 100 - Math.round(x * 100)) < 1e-6 ? x.toFixed(2) : x.toFixed(3);
  }
  // Rounds parts so the rounded parts add up to the rounded total (largest remainder).
  function roundParts(parts) {
    var total = 0, rounded = [], sum = 0;
    for (var i = 0; i < parts.length; i++) { total += parts[i]; rounded[i] = Math.floor(parts[i]); sum += rounded[i]; }
    var need = Math.round(total) - sum;
    var order = parts.map(function (v, i) { return i; }).sort(function (a, b) {
      return (parts[b] - Math.floor(parts[b])) - (parts[a] - Math.floor(parts[a]));
    });
    for (var k = 0; k < need && k < order.length; k++) rounded[order[k]] += 1;
    return rounded;
  }
  function setText(id, text) { if ($(id)) $(id).textContent = text; }

  var feedinEdited = false;

  function update() {
    var rate = readRate('rate', 0.30);
    var minFeedIn = legalMinimumFeedIn(rate);
    // Fill in the legal minimum, but never rewrite the field while the visitor is typing in it.
    if ($('feedin') && !feedinEdited && document.activeElement !== $('feedin')) $('feedin').value = minFeedIn.toFixed(3);
    var feedin = feedinEdited ? readRate('feedin', minFeedIn) : minFeedIn;
    var fees = readRate('tlk', TLK_2027);
    var fees2026 = readRate('tlk-2026', TLK_2026);
    var feedin2026 = readRate('feedin-2026', PAY_2026);
    var capacity = readNumber('battery', 10);
    setText('feedin-min', '€' + minFeedIn.toFixed(3));
    ['rate', 'feedin', 'feedin-2026', 'tlk-2026', 'tlk'].forEach(flagRate);

    var imp = readKwh('bill-import', IMPORT_DEFAULT);
    var exp = readKwh('bill-export', EXPORT_DEFAULT);
    flagKwh('bill-import', IMPORT_DEFAULT);
    flagKwh('bill-export', EXPORT_DEFAULT);
    var netted = Math.min(imp, exp);
    var surplus = Math.max(exp - imp, 0);
    var salderingEffect = netted * Math.max(rate - feedin, 0);
    var surplusEffect = surplus * (feedin2026 - feedin);
    var feeChange = exp * (fees - fees2026);
    var extra = salderingEffect + surplusEffect + feeChange;
    // Single source for every figure shown: the rounded parts, and their sum as the total.
    var shown = roundParts([salderingEffect, surplusEffect, feeChange]);
    var total = shown[0] + shown[1] + shown[2];

    setText('extra', (total < 0 ? '' : '+') + eur(total));
    var chip = document.getElementById('extra-chip');
    if (chip) {
      var dir = total > 20 ? 'up' : total < -20 ? 'down' : 'flat';
      chip.className = 'chip ' + dir;
      if (dir === 'down') setText('extra', eur(-total));
      setText('extra-words', dir === 'down' ? 'less a year' : dir === 'up' ? 'more a year' : 'a year, about the same');
    }
    var surplusText = '';
    if (surplus > 0) {
      surplusText = 'The ' + num(surplus) + ' kWh you feed back beyond that earned about €' + fmtRate(feedin2026) + ' per kWh in 2026 and earns €'
        + fmtRate(feedin) + ' since 2027, which '
        + (shown[1] >= 0 ? 'adds ' + eur(shown[1]) : 'saves ' + eur(-shown[1])) + '. ';
    }
    setText('explain', 'Until the end of 2026, ' + num(netted) + ' kWh of what you fed back was netted against what you took from the grid. Since 1 January 2027 you pay your full rate of €'
      + fmtRate(rate) + ' per kWh for it, and what you feed back earns only the feed-in payment of about €' + fmtRate(feedin) + ' (+\u2060' + eur(shown[0]) + '). '
      + surplusText
      + (shown[2] <= 0
        ? 'Feed-in costs are lower in 2027: about €' + fmtRate(fees) + ' per kWh instead of €' + fmtRate(fees2026) + ' in 2026, which saves ' + eur(-shown[2]) + '.'
        : 'Feed-in costs are higher in 2027: about €' + fmtRate(fees) + ' per kWh instead of €' + fmtRate(fees2026) + ' in 2026, which adds ' + eur(shown[2]) + '.'));
    setText('export-earn', eur(exp * (feedin - fees)) + ' a year');
    setText('export-earn-note', num(exp) + ' kWh × (€' + fmtRate(feedin) + ' feed-in payment − €' + fmtRate(fees) + ' feed-in costs)');

    var section = document.querySelectorAll('[data-needs-profile]');
    for (var s = 0; s < section.length; s++) section[s].hidden = !profile;
    if (profile) {
      var b = simulateBattery(imp, exp, capacity);
      var value = b.delivered * rate - b.charged * (feedin - fees);
      var withBattery = extra - value;
      setText('no-battery', (total < 0 ? '' : '+') + eur(total) + '/yr');
      setText('battery-label', capacity > 0 ? 'With a ' + capacity + ' kWh battery' : 'No battery selected');
      setText('with-battery', (withBattery < 0 ? '' : '+') + eur(withBattery) + '/yr');
      if ($('bar-battery')) $('bar-battery').style.width = (extra > 0 ? Math.max(Math.min(Math.round(withBattery / extra * 100), 100), 0) : 0) + '%';
      setText('saving', eur(value) + ' a year');
      setText('shifted', num(b.delivered));
    }
    if (window.showPartner) window.showPartner('battery');
  }

  function loadProfile() {
    if (!window.fetch) return;
    fetch('/assets/profile-e1b-ami.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (p) {
      if (!p || !p.A || !p.I) return;
      setProfile(p);
      update();
    }).catch(function () {});
  }
  function setProfile(p) {
    var a = 0, b = 0;
    for (var t = 0; t < p.A.length; t++) { a += p.A[t]; b += p.I[t]; }
    p.sumA = a; p.sumI = b; profile = p;
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!$('extra')) return;
    ['bill-import', 'bill-export', 'battery', 'rate', 'feedin', 'feedin-2026', 'tlk', 'tlk-2026'].forEach(function (id) {
      var el = $(id);
      if (!el) return;
      el.addEventListener('input', function () { if (id === 'feedin') feedinEdited = el.value !== ''; update(); });
      el.addEventListener('change', update);
      el.addEventListener('blur', update);
    });
    update();
    loadProfile();
  });

  window.Wattsterdam2027 = { legalMinimumFeedIn: legalMinimumFeedIn, simulateBattery: simulateBattery, setProfile: setProfile };
})();
