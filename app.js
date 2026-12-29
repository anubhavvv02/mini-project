const VENUES = [
  {
    id: 'dugout',
    name: 'Dugout Turf & Cafe',
    sport: 'football',
    sportLabel: 'Football',
    locality: 'Robot Square, MR-9 Ring Road',
    distanceKm: 1.8,
    rating: 4.7,
    reviews: 387,
    surface: 'Astro Turf · Football & Cricket',
    image: 'images/dugout.jpg',
    amenities: ['LED Floodlights', 'Cafe', 'Parking', 'Drinking Water'],
    pitches: [
      { id: 'turf-7v7', name: 'Turf A · 7v7 Full', spec: '105 × 60 ft · 14 players', baseRate: 900, peakRate: 1250 },
      { id: 'turf-6v6', name: 'Turf B · 6v6 Pitch', spec: '80 × 50 ft · 12 players', baseRate: 650, peakRate: 950 }
    ]
  },
  {
    id: 'gtturf',
    name: 'GT Turf & Food Court',
    sport: 'football',
    sportLabel: 'Football',
    locality: 'Kanadia Main Rd, Gokul Nagar',
    distanceKm: 3.4,
    rating: 4.6,
    reviews: 272,
    surface: 'Multi-Sport Artificial Turf',
    image: 'images/gtturf.jpg',
    amenities: ['Floodlights', 'Food Court', 'Parking', 'Washroom'],
    pitches: [
      { id: 'gt-a', name: 'Ground A · 7v7 Turf', spec: '100 × 60 ft · 14 players', baseRate: 900, peakRate: 1200 },
      { id: 'gt-b', name: 'Ground B · 5v5 Turf', spec: '75 × 48 ft · 10 players', baseRate: 700, peakRate: 950 }
    ]
  },
  {
    id: 'freehit',
    name: 'Freehit Cricket Turf & Cafe',
    sport: 'cricket',
    sportLabel: 'Box Cricket',
    locality: 'Baap Jee Nagar, Indore',
    distanceKm: 2.1,
    rating: 4.7,
    reviews: 173,
    surface: 'Enclosed Box Cricket Turf',
    image: 'images/freehit.jpg',
    amenities: ['Overhead Net', 'LED Floodlights', 'Cafe', 'Bats & Stumps'],
    pitches: [
      { id: 'fh-box', name: 'Box Arena A (8v8)', spec: '90 × 45 ft · Floodlit net', baseRate: 750, peakRate: 1050 },
      { id: 'fh-net', name: 'Practice Turf (6v6)', spec: '70 × 38 ft · Fast strip', baseRate: 600, peakRate: 850 }
    ]
  },
  {
    id: 'hbturf',
    name: 'HB Turf',
    sport: 'cricket',
    sportLabel: 'Box Cricket',
    locality: 'MR-10 Road, Kumedi',
    distanceKm: 4.2,
    rating: 4.9,
    reviews: 73,
    surface: 'Night-Lit Enclosed Turf',
    image: 'images/hbturf.jpg',
    amenities: ['High Mesh Net', 'Floodlights', 'Parking', 'Seating Dugout'],
    pitches: [
      { id: 'hb-1', name: 'Box 1 · Full Turf', spec: '85 × 44 ft · Late-night play', baseRate: 700, peakRate: 950 },
      { id: 'hb-2', name: 'Box 2 · Compact', spec: '68 × 36 ft · 6v6 setup', baseRate: 600, peakRate: 800 }
    ]
  },
  {
    id: 'solaris',
    name: 'Solaris Sports Club',
    sport: 'badminton',
    sportLabel: 'Badminton',
    locality: 'Bhawarkua Main Road',
    distanceKm: 3.9,
    rating: 4.0,
    reviews: 23,
    surface: 'Indoor Synthetic Court',
    image: 'images/solaris.jpg',
    amenities: ['Indoor Hall', 'LED Lighting', 'Parking', 'Changing Room'],
    pitches: [
      { id: 'sol-1', name: 'Court 1 · Synthetic', spec: 'Singles / Doubles · Non-marking', baseRate: 350, peakRate: 500 },
      { id: 'sol-2', name: 'Court 2 · Synthetic', spec: 'Singles / Doubles · Non-marking', baseRate: 350, peakRate: 500 }
    ]
  },
  {
    id: 'elitepb',
    name: 'Elite Pickleball Club',
    sport: 'pickleball',
    sportLabel: 'Pickleball',
    locality: 'Scheme 78 Part II, Vijay Nagar',
    distanceKm: 2.5,
    rating: 4.3,
    reviews: 53,
    surface: 'Outdoor Acrylic Court',
    image: 'images/elitepb.jpg',
    amenities: ['Floodlights', 'Paddle Rental', 'Parking', 'Water'],
    pitches: [
      { id: 'ep-a', name: 'Court A · Acrylic', spec: 'Doubles / Singles · Floodlit', baseRate: 400, peakRate: 600 },
      { id: 'ep-b', name: 'Court B · Acrylic', spec: 'Doubles / Singles · Floodlit', baseRate: 400, peakRate: 600 }
    ]
  }
];

const ADDONS = [
  { id: 'gear', label: 'Ball / shuttle / paddles set', price: 150 },
  { id: 'bibs', label: 'Team bibs pack (14 pcs)', price: 100 },
  { id: 'water', label: 'Chilled water crate (12x)', price: 120 },
  { id: 'referee', label: 'On-ground referee / umpire', price: 400 }
];

const HOURS = Array.from({ length: 17 }, (_, i) => i + 6);
const PEAK_START = 18;
const TAX_RATE = 0.05;
const STORAGE_KEY = 'turfslot_bookings_v1';

function buildDates(days = 7) {
  const out = [];
  const base = new Date();
  base.setHours(0, 0, 0, 0);
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  for (let i = 0; i < days; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    out.push({
      iso,
      dayShort: i === 0 ? 'Today' : dayNames[d.getDay()],
      dateNum: d.getDate(),
      monthShort: monthNames[d.getMonth()],
      label: i === 0 ? `Today, ${d.getDate()} ${monthNames[d.getMonth()]}` : `${dayNames[d.getDay()]}, ${d.getDate()} ${monthNames[d.getMonth()]}`
    });
  }
  return out;
}

const DATES = buildDates(7);
const formatHour = (h) => `${h % 12 === 0 ? 12 : h % 12}:00 ${h >= 12 ? 'PM' : 'AM'}`;
const formatRange = (h) => `${formatHour(h)} – ${formatHour(h + 1)}`;
const formatINR = (n) => '₹' + Math.round(n).toLocaleString('en-IN');

function isSeedBooked(venueId, pitchId, dateIso, hour) {
  const str = `${venueId}|${pitchId}|${dateIso}|${hour}`;
  let hash = 0;
  for (let i = 0; i < str.length; i++) hash = ((hash << 5) - hash + str.charCodeAt(i)) | 0;
  const mod = Math.abs(hash) % 100;
  if (hour >= 18 && hour <= 21) return mod < 42;
  if (hour >= 7 && hour <= 9) return mod < 28;
  return mod < 12;
}

const state = {
  sportFilter: 'all',
  sortBy: 'featured',
  selectedVenueId: VENUES[0].id,
  selectedPitchId: VENUES[0].pitches[0].id,
  selectedDateIso: DATES[0].iso,
  windowFilter: 'all',
  selectedHours: [],
  selectedAddons: new Set(),
  promoApplied: false,
  bookings: (() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
    catch { return []; }
  })(),
  lastBooking: null
};

const saveBookings = () => {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.bookings)); }
  catch {}
};

const getVenue = (id = state.selectedVenueId) => VENUES.find((v) => v.id === id) || VENUES[0];
const getPitch = (v = getVenue(), pid = state.selectedPitchId) => v.pitches.find((p) => p.id === pid) || v.pitches[0];
const getRate = (p, h) => (h >= PEAK_START ? p.peakRate : p.baseRate);
const getDateObj = (iso) => DATES.find((d) => d.iso === iso) || DATES[0];

const isUserBooked = (vid, pid, d, h) =>
  state.bookings.some((b) => b.status === 'confirmed' && b.venueId === vid && b.pitchId === pid && b.dateIso === d && b.hours.includes(h));
const isSlotBooked = (vid, pid, d, h) => isSeedBooked(vid, pid, d, h) || isUserBooked(vid, pid, d, h);

function countOpen(v, dateIso) {
  let c = 0;
  for (const p of v.pitches) for (const h of HOURS) if (!isSlotBooked(v.id, p.id, dateIso, h)) c++;
  return c;
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 2600);
}

function computeTotals() {
  const pitch = getPitch();
  const slotSubtotal = state.selectedHours.reduce((s, h) => s + getRate(pitch, h), 0);
  const addonsSubtotal = ADDONS.reduce((s, a) => (state.selectedAddons.has(a.id) ? s + a.price : s), 0);
  const discount = state.promoApplied ? Math.round((slotSubtotal + addonsSubtotal) * 0.1) : 0;
  const taxable = Math.max(0, slotSubtotal + addonsSubtotal - discount);
  const tax = state.selectedHours.length ? Math.round(taxable * TAX_RATE) : 0;
  return { slotSubtotal, addonsSubtotal, discount, tax, total: taxable + tax };
}

function renderQuickDates() {
  document.getElementById('quickDate').innerHTML = DATES.map(
    (d) => `<option class="bg-[var(--card)]" value="${d.iso}" ${d.iso === state.selectedDateIso ? 'selected' : ''}>${d.dayShort} · ${d.dateNum} ${d.monthShort}</option>`
  ).join('');
}

function renderVenues() {
  let list = VENUES.filter((v) => state.sportFilter === 'all' || v.sport === state.sportFilter)
    .map((v) => ({ ...v, minRate: Math.min(...v.pitches.map((p) => p.baseRate)), openToday: countOpen(v, state.selectedDateIso) }));
  if (state.sortBy === 'price-asc') list.sort((a, b) => a.minRate - b.minRate);
  else if (state.sortBy === 'availability') list.sort((a, b) => b.openToday - a.openToday);
  else if (state.sortBy === 'distance') list.sort((a, b) => a.distanceKm - b.distanceKm);

  const grid = document.getElementById('venueGrid');
  grid.innerHTML = list.map((v) => {
    const active = v.id === state.selectedVenueId;
    return `
      <button type="button" data-venue-id="${v.id}" class="venue-card group flex flex-col overflow-hidden rounded-xl border text-left transition ${active ? 'border-[var(--primary)] ring-1 ring-[var(--primary)]' : 'border-[var(--border)] hover:border-[var(--primary)]'} bg-[var(--card)]">
        <div class="venue-thumb relative aspect-[16/10] w-full overflow-hidden bg-[var(--content)]">
          <img src="${v.image}" alt="${v.name}" class="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
          <span class="absolute left-2.5 top-2.5 z-10 rounded-full border border-white/20 bg-black/65 px-2.5 py-0.5 text-xs font-bold text-white backdrop-blur">${v.sportLabel}</span>
          <span class="open-dot absolute bottom-2 right-2 z-10 rounded-full bg-white/95 px-2.5 py-0.5 text-xs font-bold text-emerald-900 shadow tabular-nums">${v.openToday} open</span>
        </div>
        <div class="flex flex-1 flex-col gap-1.5 p-3">
          <div class="flex items-start justify-between gap-2">
            <span class="text-sm font-bold leading-snug text-[var(--foreground)]">${v.name}</span>
            <span class="shrink-0 text-xs font-bold text-[var(--foreground)] tabular-nums">★ ${v.rating}</span>
          </div>
          <div class="text-xs text-[var(--muted-foreground)]">${v.locality} · ${v.distanceKm} km</div>
          <div class="mt-auto flex items-center justify-between border-t border-[var(--card-border)] pt-2 text-xs">
            <span class="font-bold text-[var(--foreground)] tabular-nums">${formatINR(v.minRate)} <span class="font-normal text-[var(--muted-foreground)]">/hr+</span></span>
            <span class="font-semibold text-[var(--primary)]">${active ? 'Selected' : 'View slots →'}</span>
          </div>
        </div>
      </button>
    `;
  }).join('');

  grid.querySelectorAll('.venue-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      const v = getVenue(btn.dataset.venueId);
      state.selectedVenueId = v.id;
      state.selectedPitchId = v.pitches[0].id;
      state.selectedHours = [];
      renderVenues();
      renderStudio();
      document.getElementById('bookingStudio').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function renderStudio() {
  const venue = getVenue();
  const pitch = getPitch(venue);
  document.getElementById('studioSub').textContent = `Live hourly slots for ${venue.name}. Multi-slot booking supported.`;
  document.getElementById('selectedVenueBar').innerHTML = `
    <img src="${venue.image}" alt="" class="h-12 w-[72px] shrink-0 rounded-lg object-cover border border-[var(--border)]" />
    <div class="min-w-0 flex-1">
      <div class="truncate text-sm font-bold text-[var(--foreground)]">${venue.name}</div>
      <div class="truncate text-xs text-[var(--muted-foreground)]">${venue.surface} · ${venue.locality} · ${venue.amenities.join(' · ')}</div>
    </div>
    <span class="hidden sm:inline-flex shrink-0 rounded-full tint-primary px-2.5 py-1 text-xs font-bold text-[var(--primary)]">${venue.sportLabel}</span>
  `;

  // Dates
  const dObj = getDateObj(state.selectedDateIso);
  document.getElementById('selectedDateLabel').textContent = dObj.label;
  const strip = document.getElementById('dateStrip');
  strip.innerHTML = DATES.map((d) => {
    const active = d.iso === state.selectedDateIso;
    return `
      <button type="button" data-date="${d.iso}" class="date-btn flex min-w-[56px] flex-col items-center rounded-lg border px-1.5 py-2 transition ${active ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]' : 'border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] hover:border-[var(--primary)]'}">
        <span class="text-xs font-semibold ${active ? 'opacity-90' : 'text-[var(--muted-foreground)]'}">${d.dayShort}</span>
        <span class="text-base font-extrabold leading-tight tabular-nums">${d.dateNum}</span>
        <span class="text-xs ${active ? 'opacity-85' : 'text-[var(--muted-foreground)]'}">${d.monthShort}</span>
      </button>
    `;
  }).join('');
  strip.querySelectorAll('.date-btn').forEach((b) => {
    b.addEventListener('click', () => {
      state.selectedDateIso = b.dataset.date;
      state.selectedHours = [];
      document.getElementById('quickDate').value = state.selectedDateIso;
      renderVenues();
      renderStudio();
    });
  });

  // Pitches
  document.getElementById('pitchSpecHint').textContent = pitch.spec;
  const pitchTabs = document.getElementById('pitchTabs');
  pitchTabs.innerHTML = venue.pitches.map((p) => {
    const active = p.id === state.selectedPitchId;
    return `
      <button type="button" data-pitch="${p.id}" class="pitch-tab flex flex-col items-start rounded-lg border px-3 py-2 text-left transition ${active ? 'border-[var(--primary)] tint-primary' : 'border-[var(--border)] bg-[var(--background)] hover:border-[var(--primary)]'}">
        <span class="text-xs font-bold ${active ? 'text-[var(--primary)]' : 'text-[var(--foreground)]'}">${p.name}</span>
        <span class="text-xs text-[var(--muted-foreground)] tabular-nums">${formatINR(p.baseRate)} day · ${formatINR(p.peakRate)} lights</span>
      </button>
    `;
  }).join('');
  pitchTabs.querySelectorAll('.pitch-tab').forEach((b) => {
    b.addEventListener('click', () => {
      state.selectedPitchId = b.dataset.pitch;
      state.selectedHours = [];
      renderStudio();
    });
  });

  renderSlots();
  renderSummary();
}

function renderSlots() {
  const venue = getVenue();
  const pitch = getPitch(venue);
  const groups = [
    { key: 'morning', title: 'Morning', meta: '6 AM – 12 PM', hours: HOURS.filter((h) => h < 12) },
    { key: 'afternoon', title: 'Afternoon', meta: '12 PM – 5 PM', hours: HOURS.filter((h) => h >= 12 && h < 17) },
    { key: 'evening', title: 'Evening & Floodlight', meta: '5 PM – 11 PM', hours: HOURS.filter((h) => h >= 17) }
  ].filter((g) => state.windowFilter === 'all' || state.windowFilter === g.key);

  const wrap = document.getElementById('slotsGroups');
  wrap.innerHTML = groups.map((g) => {
    const open = g.hours.filter((h) => !isSlotBooked(venue.id, pitch.id, state.selectedDateIso, h)).length;
    const btns = g.hours.map((h) => {
      const booked = isSlotBooked(venue.id, pitch.id, state.selectedDateIso, h);
      const mine = isUserBooked(venue.id, pitch.id, state.selectedDateIso, h);
      const selected = state.selectedHours.includes(h);
      const peak = h >= PEAK_START;
      let cls = 'border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] hover:border-[var(--primary)]';
      if (booked) cls = 'slot-booked-hatch border-[var(--border)] text-[var(--muted-foreground)] opacity-80 cursor-not-allowed';
      else if (selected) cls = 'slot-btn-active';
      else if (peak) cls = 'tint-warning text-[var(--foreground)]';

      return `
        <button type="button" data-hour="${h}" ${booked ? 'disabled' : ''} class="slot-btn flex flex-col items-start gap-0.5 rounded-lg border px-3 py-2 text-left transition ${cls}">
          <span class="text-xs font-bold tabular-nums ${booked ? 'line-through' : ''}">${formatHour(h)} – ${formatHour(h + 1).replace(':00 ', '')}</span>
          <span class="flex w-full items-center justify-between gap-1 text-xs tabular-nums">
            <span class="${selected ? 'opacity-90' : 'text-[var(--muted-foreground)]'}">${booked ? (mine ? 'Your slot' : 'Booked') : formatINR(getRate(pitch, h))}</span>
            ${!booked && peak ? `<span class="text-xs font-bold ${selected ? 'opacity-90' : 'text-[var(--warning)]'}">Lights</span>` : ''}
          </span>
        </button>
      `;
    }).join('');

    return `
      <div class="space-y-2">
        <div class="flex items-center justify-between text-xs">
          <span class="font-bold text-[var(--foreground)]">${g.title}</span>
          <span class="text-[var(--muted-foreground)] tabular-nums">${open}/${g.hours.length} open · ${g.meta}</span>
        </div>
        <div class="grid grid-cols-2 gap-2 sm:grid-cols-3">${btns}</div>
      </div>
    `;
  }).join('');

  wrap.querySelectorAll('.slot-btn:not(:disabled)').forEach((b) => {
    b.addEventListener('click', () => {
      const h = Number(b.dataset.hour);
      if (state.selectedHours.includes(h)) state.selectedHours = state.selectedHours.filter((x) => x !== h);
      else {
        if (state.selectedHours.length >= 4) return showToast('Maximum 4 hourly slots per booking.');
        state.selectedHours = [...state.selectedHours, h].sort((a, b) => a - b);
      }
      renderSlots();
      renderSummary();
    });
  });
}

function renderAddons() {
  const list = document.getElementById('addonsList');
  list.innerHTML = ADDONS.map((a) => `
    <label class="flex cursor-pointer items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--background)] px-2.5 py-2 text-xs transition hover:border-[var(--primary)]">
      <span class="flex items-center gap-2 text-[var(--foreground)]">
        <input type="checkbox" data-addon="${a.id}" ${state.selectedAddons.has(a.id) ? 'checked' : ''} class="accent-[var(--primary)] h-3.5 w-3.5" />
        <span>${a.label}</span>
      </span>
      <span class="font-semibold text-[var(--muted-foreground)] tabular-nums">+${formatINR(a.price)}</span>
    </label>
  `).join('');
  list.querySelectorAll('input').forEach((inp) => {
    inp.addEventListener('change', () => {
      if (inp.checked) state.selectedAddons.add(inp.dataset.addon);
      else state.selectedAddons.delete(inp.dataset.addon);
      renderSummary();
    });
  });
}

function renderSummary() {
  const v = getVenue();
  const p = getPitch(v);
  const d = getDateObj(state.selectedDateIso);
  document.getElementById('summaryVenue').innerHTML = `
    <div class="text-sm font-bold text-[var(--foreground)]">${v.name} — ${p.name}</div>
    <div class="text-xs text-[var(--muted-foreground)]">${d.label} · ${v.locality}</div>
  `;

  const clearBtn = document.getElementById('clearSlotsBtn');
  const box = document.getElementById('summarySlotsBox');
  if (!state.selectedHours.length) {
    clearBtn.classList.add('hidden');
    box.innerHTML = `<p class="rounded-lg bg-[var(--background)] border border-[var(--card-border)] p-3 text-xs text-[var(--muted-foreground)]">Tap any open time slot to add it to your booking.</p>`;
  } else {
    clearBtn.classList.remove('hidden');
    box.innerHTML = `<ul class="space-y-1.5">${state.selectedHours.map((h) => `
      <li class="flex items-center justify-between rounded-lg tint-primary px-2.5 py-2 text-xs">
        <span class="font-bold text-[var(--primary)] tabular-nums">${formatRange(h)}</span>
        <span class="flex items-center gap-2 font-semibold text-[var(--foreground)] tabular-nums">
          ${formatINR(getRate(p, h))}
          <button type="button" data-rm="${h}" aria-label="Remove slot" class="text-sm leading-none text-[var(--muted-foreground)] hover:text-[var(--error)]">&times;</button>
        </span>
      </li>
    `).join('')}</ul>`;
    box.querySelectorAll('[data-rm]').forEach((b) => {
      b.addEventListener('click', () => {
        const h = Number(b.dataset.rm);
        state.selectedHours = state.selectedHours.filter((x) => x !== h);
        renderSlots();
        renderSummary();
      });
    });
  }

  const t = computeTotals();
  document.getElementById('subtotalVal').textContent = formatINR(t.slotSubtotal);
  document.getElementById('addonsRow').classList.toggle('hidden', t.addonsSubtotal === 0);
  document.getElementById('addonsVal').textContent = formatINR(t.addonsSubtotal);
  document.getElementById('discountRow').classList.toggle('hidden', !state.promoApplied || t.discount === 0);
  document.getElementById('discountVal').textContent = `-${formatINR(t.discount)}`;
  document.getElementById('taxVal').textContent = formatINR(t.tax);
  document.getElementById('totalVal').textContent = formatINR(t.total);

  const btn = document.getElementById('confirmBookingBtn');
  btn.disabled = !state.selectedHours.length;
  btn.textContent = state.selectedHours.length ? `Confirm Booking · ${formatINR(t.total)}` : 'Select slots to continue';

  const mBar = document.getElementById('mobileBar');
  mBar.classList.toggle('hidden', !state.selectedHours.length);
  document.getElementById('mobileBarCount').textContent = `${state.selectedHours.length} slot${state.selectedHours.length === 1 ? '' : 's'} selected`;
  document.getElementById('mobileBarTotal').textContent = formatINR(t.total);
}

function renderBadge() {
  const n = state.bookings.filter((b) => b.status === 'confirmed').length;
  const el = document.getElementById('bookingCountBadge');
  el.textContent = n;
  el.classList.toggle('hidden', n === 0);
}

function makeMiniQR(seedStr) {
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  const size = 9;
  const cell = 6;
  const rects = [];
  const finder = (r, c) => (r < 3 && c < 3) || (r < 3 && c >= size - 3) || (r >= size - 3 && c < 3);
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      let on = false;
      if (finder(r, c)) {
        const lr = r < 3 ? r : r - (size - 3);
        const lc = c < 3 ? c : c - (size - 3);
        on = lr === 0 || lr === 2 || lc === 0 || lc === 2 || (lr === 1 && lc === 1);
      } else {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        on = (seed & 3) !== 0;
      }
      if (on) rects.push(`<rect x="${c * cell}" y="${r * cell}" width="${cell - 0.5}" height="${cell - 0.5}" rx="1" fill="#111827"/>`);
    }
  }
  const dim = size * cell;
  return `<svg width="${dim}" height="${dim}" viewBox="0 0 ${dim} ${dim}" class="rounded-lg bg-white p-1 border border-[var(--border)]">${rects.join('')}</svg>`;
}

function openConfirm(b) {
  state.lastBooking = b;
  document.getElementById('confirmTicketContent').innerHTML = `
    <div class="flex items-center justify-between gap-3 border-b border-[var(--card-border)] pb-3 mb-3">
      <div>
        <div class="text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">Pass ID</div>
        <div class="text-xl font-extrabold text-[var(--primary)] tabular-nums">${b.id}</div>
      </div>
      ${makeMiniQR(b.id)}
    </div>
    <div class="grid grid-cols-2 gap-2.5 text-xs">
      <div><span class="block text-[var(--muted-foreground)]">Venue</span><strong class="text-[var(--foreground)]">${b.venueName}</strong></div>
      <div><span class="block text-[var(--muted-foreground)]">Pitch</span><strong class="text-[var(--foreground)]">${b.pitchName}</strong></div>
      <div><span class="block text-[var(--muted-foreground)]">Date</span><strong class="text-[var(--foreground)]">${b.dateLabel}</strong></div>
      <div><span class="block text-[var(--muted-foreground)]">Total</span><strong class="text-[var(--foreground)] tabular-nums">${formatINR(b.total)}</strong></div>
    </div>
    <div class="mt-3 border-t border-[var(--card-border)] pt-2.5 text-xs">
      <span class="text-[var(--muted-foreground)]">Slots: </span>
      <strong class="text-[var(--foreground)] tabular-nums">${b.hours.map(formatRange).join(', ')}</strong>
    </div>
  `;
  document.getElementById('confirmModal').classList.remove('hidden');
}

function openDrawer() {
  const list = document.getElementById('bookingsList');
  if (!state.bookings.length) {
    list.innerHTML = `<div class="py-12 text-center text-xs text-[var(--muted-foreground)]">No bookings yet. Pick a ground and reserve your first slot.</div>`;
  } else {
    list.innerHTML = state.bookings.map((b) => `
      <div class="rounded-xl border border-[var(--border)] bg-[var(--background)] p-3.5 space-y-1.5">
        <div class="flex items-center justify-between">
          <span class="text-xs font-extrabold text-[var(--primary)] tabular-nums">${b.id}</span>
          <span class="rounded-full px-2 py-0.5 text-xs font-bold ${b.status === 'cancelled' ? 'tint-error text-[var(--error)]' : 'tint-success text-[var(--success)]'}">${b.status === 'cancelled' ? 'Cancelled' : 'Confirmed'}</span>
        </div>
        <div class="text-sm font-bold text-[var(--foreground)]">${b.venueName}</div>
        <div class="text-xs text-[var(--muted-foreground)]">${b.pitchName} · ${b.dateLabel}</div>
        <div class="text-xs font-semibold text-[var(--foreground)] tabular-nums">${b.hours.map(formatRange).join(', ')}</div>
        <div class="flex items-center justify-between border-t border-[var(--card-border)] pt-2 mt-2">
          <span class="text-sm font-extrabold text-[var(--foreground)] tabular-nums">${formatINR(b.total)}</span>
          ${b.status === 'confirmed' ? `<button type="button" data-cancel="${b.id}" class="text-xs font-semibold text-[var(--error)] hover:underline">Cancel &amp; Release</button>` : `<span class="text-xs text-[var(--muted-foreground)]">Slots reopened</span>`}
        </div>
      </div>
    `).join('');
    list.querySelectorAll('[data-cancel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = state.bookings.find((x) => x.id === btn.dataset.cancel);
        if (target) {
          target.status = 'cancelled';
          saveBookings();
          renderBadge();
          renderVenues();
          renderSlots();
          openDrawer();
          showToast(`Cancelled ${target.id} — slots reopened`);
        }
      });
    });
  }
  document.getElementById('bookingsDrawer').classList.remove('hidden');
}

// Event Bindings
document.querySelectorAll('#sportFilterPills .sport-pill').forEach((pill) => {
  pill.addEventListener('click', () => {
    state.sportFilter = pill.dataset.sport;
    document.querySelectorAll('#sportFilterPills .sport-pill').forEach((p) => {
      const on = p === pill;
      p.className = `sport-pill shrink-0 rounded-full border px-3 py-1 text-xs font-semibold ${on ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]' : 'border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)]'}`;
    });
    renderVenues();
  });
});

document.getElementById('sortSelect').addEventListener('change', (e) => {
  state.sortBy = e.target.value;
  renderVenues();
});

document.getElementById('quickSearchBtn').addEventListener('click', () => {
  state.sportFilter = document.getElementById('quickSport').value;
  state.selectedDateIso = document.getElementById('quickDate').value;
  state.windowFilter = document.getElementById('quickTime').value;
  state.selectedHours = [];
  document.querySelectorAll('#sportFilterPills .sport-pill').forEach((p) => {
    const on = p.dataset.sport === state.sportFilter;
    p.className = `sport-pill shrink-0 rounded-full border px-3 py-1 text-xs font-semibold ${on ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]' : 'border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)]'}`;
  });
  document.querySelectorAll('#windowFilterRow .win-pill').forEach((p) => {
    const on = p.dataset.window === state.windowFilter;
    p.className = `win-pill shrink-0 rounded-full border px-3 py-1 text-xs font-semibold ${on ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]' : 'border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)]'}`;
  });
  const mv = VENUES.find((v) => state.sportFilter === 'all' || v.sport === state.sportFilter);
  if (mv && mv.id !== state.selectedVenueId) {
    state.selectedVenueId = mv.id;
    state.selectedPitchId = mv.pitches[0].id;
  }
  renderVenues();
  renderStudio();
  document.getElementById('bookingStudio').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

document.querySelectorAll('#windowFilterRow .win-pill').forEach((pill) => {
  pill.addEventListener('click', () => {
    state.windowFilter = pill.dataset.window;
    document.querySelectorAll('#windowFilterRow .win-pill').forEach((p) => {
      const on = p === pill;
      p.className = `win-pill shrink-0 rounded-full border px-3 py-1 text-xs font-semibold ${on ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]' : 'border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)]'}`;
    });
    renderSlots();
  });
});

document.getElementById('clearSlotsBtn').addEventListener('click', () => {
  state.selectedHours = [];
  renderSlots();
  renderSummary();
});

document.getElementById('applyPromoBtn').addEventListener('click', () => {
  const code = document.getElementById('promoInput').value.trim().toUpperCase();
  const msg = document.getElementById('promoMsg');
  if (code === 'FIRST10') {
    state.promoApplied = true;
    msg.textContent = 'FIRST10 applied — 10% off!';
    msg.className = 'text-xs font-semibold text-[var(--success)]';
  } else if (!code) {
    state.promoApplied = false;
    msg.textContent = '';
    msg.className = 'text-xs';
  } else {
    state.promoApplied = false;
    msg.textContent = 'Try FIRST10 for 10% off.';
    msg.className = 'text-xs text-[var(--error)]';
  }
  renderSummary();
});

document.getElementById('checkoutForm').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!state.selectedHours.length) return;
  const name = document.getElementById('playerName').value.trim();
  const phone = document.getElementById('playerPhone').value.replace(/\D/g, '');
  let ok = true;
  document.getElementById('nameError').textContent = name.length < 2 ? (ok = false, 'Enter your full name.') : '';
  document.getElementById('phoneError').textContent = phone.length !== 10 ? (ok = false, 'Enter a 10-digit number.') : '';
  if (!ok) return;

  const v = getVenue();
  const p = getPitch(v);
  const d = getDateObj(state.selectedDateIso);
  const t = computeTotals();
  const booking = {
    id: `TS-${Math.floor(1000 + Math.random() * 9000)}`,
    status: 'confirmed',
    venueId: v.id,
    venueName: v.name,
    locality: v.locality,
    pitchId: p.id,
    pitchName: p.name,
    dateIso: state.selectedDateIso,
    dateLabel: d.label,
    hours: [...state.selectedHours].sort((a, b) => a - b),
    total: t.total,
    playerName: name,
    playerPhone: phone
  };
  state.bookings.unshift(booking);
  saveBookings();
  state.selectedHours = [];
  state.selectedAddons.clear();
  renderAddons();
  renderBadge();
  renderVenues();
  renderStudio();
  openConfirm(booking);
});

document.getElementById('mobileReviewBtn').addEventListener('click', () =>
  document.getElementById('summaryCard').scrollIntoView({ behavior: 'smooth', block: 'start' })
);
document.getElementById('myBookingsBtn').addEventListener('click', openDrawer);
document.getElementById('closeDrawerBtn').addEventListener('click', () =>
  document.getElementById('bookingsDrawer').classList.add('hidden')
);
document.getElementById('bookingsDrawer').addEventListener('click', (e) => {
  if (e.target.id === 'bookingsDrawer') e.target.classList.add('hidden');
});
document.getElementById('closeConfirmModal').addEventListener('click', () =>
  document.getElementById('confirmModal').classList.add('hidden')
);
document.getElementById('confirmModal').addEventListener('click', (e) => {
  if (e.target.id === 'confirmModal') e.target.classList.add('hidden');
});
document.getElementById('viewAllBookingsBtn').addEventListener('click', () => {
  document.getElementById('confirmModal').classList.add('hidden');
  openDrawer();
});

document.getElementById('copyPassBtn').addEventListener('click', async () => {
  const b = state.lastBooking;
  if (!b) return;
  try {
    await navigator.clipboard.writeText(
      `TurfSlot ${b.id} | ${b.venueName} (${b.pitchName}) | ${b.dateLabel} | ${b.hours.map(formatRange).join(', ')} | ${formatINR(b.total)}`
    );
    showToast('Booking details copied');
  } catch {
    showToast('Unable to copy — please copy manually');
  }
});

document.getElementById('downloadIcsBtn').addEventListener('click', () => {
  const b = state.lastBooking;
  if (!b) return;
  const [y, m, d] = b.dateIso.split('-').map(Number);
  const pad = (n) => String(n).padStart(2, '0');
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'BEGIN:VEVENT',
    `UID:${b.id}@turfslot.local`,
    `DTSTART:${y}${pad(m)}${pad(d)}T${pad(Math.min(...b.hours))}0000`,
    `DTEND:${y}${pad(m)}${pad(d)}T${pad(Math.max(...b.hours) + 1)}0000`,
    `SUMMARY:${b.venueName} (${b.pitchName})`,
    `LOCATION:${b.locality}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `TurfSlot-${b.id}.ics`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast('Calendar invite downloaded');
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.getElementById('confirmModal').classList.add('hidden');
    document.getElementById('bookingsDrawer').classList.add('hidden');
  }
});

renderQuickDates();
renderAddons();
renderBadge();
renderVenues();
renderStudio();
