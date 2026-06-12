/* ===== State ===== */
let currentFilter = 'alle';
let currentView   = 'orte';
let activeDestId  = null;
let currentPhotoIdx = 0;
let selectedFrom  = 'München';

/* ===== Category Config ===== */
const CATS = [
  { id: 'alle',       label: 'Alle',            emoji: null },
  { id: 'see',        label: 'Am See',           emoji: '🏖' },
  { id: 'natur',      label: 'Natur & Wandern',  emoji: '🏔' },
  { id: 'aktivitaet', label: 'Aktivitäten',      emoji: '🚡' },
  { id: 'kultur',     label: 'Kultur',           emoji: '🏛' },
  { id: 'stadt',      label: 'Städte',           emoji: '🏙' },
  { id: 'indoor',     label: 'Schlechtwetter',   emoji: '🌧' }
];
const CAT_EMOJI = { see: '🏖', natur: '🏔', aktivitaet: '🚡', kultur: '🏛', stadt: '🏙', indoor: '🌧' };
const CAT_LABEL = { see: 'Am See', natur: 'Natur & Wandern', aktivitaet: 'Aktivität', kultur: 'Kultur', stadt: 'Stadt', indoor: 'Schlechtwetter' };
const CAT_COLOR = { see: '#1E5C50', natur: '#2E7D32', aktivitaet: '#7B3FA0', kultur: '#C8793A', stadt: '#1565C0', indoor: '#546E7A' };
const CAT_BG    = { see: '#1E5C5018', natur: '#2E7D3218', aktivitaet: '#7B3FA018', kultur: '#C8793A18', stadt: '#1565C018', indoor: '#546E7A18' };

/* ===== Filter Bar ===== */
function renderFilterBar() {
  const bar = document.getElementById('filter-bar');
  if (!bar) return;
  bar.innerHTML = CATS.map(c => `
    <button class="filter-btn${c.id === currentFilter ? ' active' : ''}" data-cat="${c.id}">
      ${c.emoji ? c.emoji + ' ' : ''}${c.label}
    </button>
  `).join('');
  bar.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.cat;
      renderFilterBar();
      renderDestinations();
    });
  });
}

/* ===== Destinations Grid ===== */
function renderDestinations() {
  const grid = document.getElementById('destinations-grid');
  if (!grid) return;
  const all = window.DESTINATIONS || [];
  const filtered = currentFilter === 'alle' ? all : all.filter(d => d.category === currentFilter);

  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-state">
      <div class="empty-state-icon">🗺</div>
      <div class="empty-state-text">Keine Orte für diese Kategorie</div>
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map(dest => {
    const driveLabel = dest.driveMin === 0
      ? '<span style="color:#2C7A6A;font-weight:700">Am See</span>'
      : `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> ${dest.driveMin} Min.`;
    const catLabel = CAT_LABEL[dest.category] || dest.category;
    return `<div class="dest-card" data-id="${dest.id}">
      <div class="dest-card-img-wrap">
        <img class="dest-card-img" src="${dest.photos[0]}" alt="${dest.name}" loading="lazy"
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
        <div class="dest-card-img-fallback" style="display:none">${CAT_EMOJI[dest.category] || '📍'}</div>
        <div class="dest-card-badge">${catLabel}</div>
        <div class="dest-card-drive">${driveLabel}</div>
      </div>
      <div class="dest-card-body">
        <div class="dest-card-name">${dest.name}</div>
        <div class="dest-card-sub">${dest.subtitle}</div>
        <div class="dest-card-teaser">${dest.teaser}</div>
        <div class="dest-card-arrow">Mehr erfahren ›</div>
      </div>
    </div>`;
  }).join('');

  grid.querySelectorAll('.dest-card').forEach(card => {
    card.addEventListener('click', () => openModal(card.dataset.id));
  });
}

/* ===== Modal ===== */
function openModal(destId) {
  const dest = (window.DESTINATIONS || []).find(d => d.id === destId);
  if (!dest) return;
  activeDestId = destId;
  currentPhotoIdx = 0;

  const modal = document.getElementById('dest-modal');
  const body  = document.getElementById('modal-body');
  if (!modal || !body) return;

  body.innerHTML = buildModalHTML(dest);
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  // Accordion
  document.getElementById('modal-sheet').querySelectorAll('.acc-item.expandable').forEach(item => {
    item.querySelector('.acc-header').addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.getElementById('modal-sheet').querySelectorAll('.acc-item.open').forEach(o => o.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // Photo navigation
  const sheet = document.getElementById('modal-sheet');
  if (dest.photos.length > 1) {
    sheet.querySelectorAll('.photo-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const dir = parseInt(btn.dataset.dir);
        currentPhotoIdx = (currentPhotoIdx + dir + dest.photos.length) % dest.photos.length;
        updateModalPhoto(dest);
      });
    });
    sheet.querySelectorAll('.photo-dot').forEach((dot, i) => {
      dot.addEventListener('click', () => { currentPhotoIdx = i; updateModalPhoto(dest); });
    });
  }
}

function buildModalHTML(dest) {
  const hasMultiple = dest.photos.length > 1;
  const photoNav = hasMultiple ? `
    <button class="photo-btn photo-btn-prev" data-dir="-1" aria-label="Vorheriges Foto">‹</button>
    <button class="photo-btn photo-btn-next" data-dir="1" aria-label="Nächstes Foto">›</button>
    <div class="photo-nav">
      ${dest.photos.map((_, i) => `<button class="photo-dot${i === 0 ? ' active' : ''}" data-i="${i}" aria-label="Foto ${i+1}"></button>`).join('')}
    </div>` : '';

  const driveRow = dest.driveMin === 0
    ? `<div class="modal-drive-info"><span>📍</span><strong>Direkt am Achensee</strong></div>`
    : `<div class="modal-drive-info">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 16H9m10 0h3v-3.15a1 1 0 00-.84-.99L16 11l-2.7-3.6a1 1 0 00-.8-.4H5a2 2 0 00-2 2v7h3"/><circle cx="6.5" cy="16.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/></svg>
        <span>Ab Pertisau: <strong>${dest.driveMin} Min. Fahrt</strong> (${dest.driveKm} km)</span>
      </div>`;

  const highlightsHTML = `<div class="accordion">
    ${dest.highlights.map((h, i) => {
      const hasExtra = h.detail || h.url;
      return `<div class="acc-item${hasExtra ? ' expandable' : ''}" data-acc="${i}">
        <button class="acc-header" ${hasExtra ? '' : 'disabled'}>
          <span class="acc-title">${h.text}</span>
          ${hasExtra ? `<svg class="acc-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>` : '<span class="highlight-dot-sm"></span>'}
        </button>
        ${hasExtra ? `<div class="acc-body">
          ${h.detail ? `<p class="acc-detail">${h.detail}</p>` : ''}
          ${h.url ? `<a class="acc-link" href="${h.url}" target="_blank" rel="noopener">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            Offizielle Website
          </a>` : ''}
        </div>` : ''}
      </div>`;
    }).join('')}
  </div>`;

  return `
    <div class="modal-photo-wrap" id="modal-photo-wrap">
      <img class="modal-photo" id="modal-photo" src="${dest.photos[0]}" alt="${dest.name}"
        onerror="this.style.display='none';document.getElementById('modal-photo-fallback').style.display='flex'">
      <div class="modal-photo-fallback" id="modal-photo-fallback" style="display:none">${CAT_EMOJI[dest.category] || '📍'}</div>
      ${photoNav}
    </div>
    <div class="modal-content">
      <div class="modal-cat-badge" style="color:${CAT_COLOR[dest.category]};background:${CAT_BG[dest.category]}">
        ${CAT_EMOJI[dest.category] || ''} ${CAT_LABEL[dest.category] || dest.category}
      </div>
      <h2 class="modal-title">${dest.name}</h2>
      <div class="modal-subtitle">${dest.subtitle}</div>
      ${driveRow}
      <p class="modal-desc">${dest.description}</p>
      <div class="modal-section">
        <div class="modal-section-title">Highlights</div>
        ${highlightsHTML}
      </div>
      <div class="modal-section">
        <div class="modal-section-title">Insider-Tipp</div>
        <div class="tipp-box"><strong>Tipp: </strong>${dest.tipp}</div>
      </div>
      <div class="modal-section">
        <div class="modal-section-title">Anreise & Parken</div>
        <div class="anreise-box">
          <div class="anreise-label">Route</div>
          ${dest.anreise}
          <div class="parkplatz-row">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 17V7h4a3 3 0 010 6H9"/></svg>
            ${dest.parkplatz}
          </div>
        </div>
      </div>
    </div>`;
}

function updateModalPhoto(dest) {
  const img = document.getElementById('modal-photo');
  const dots = document.querySelectorAll('.photo-dot');
  if (img) {
    img.style.opacity = '0';
    setTimeout(() => {
      img.src = dest.photos[currentPhotoIdx];
      img.style.opacity = '1';
    }, 150);
  }
  dots.forEach((d, i) => d.classList.toggle('active', i === currentPhotoIdx));
}

function closeModal() {
  document.getElementById('dest-modal')?.classList.add('hidden');
  document.body.style.overflow = '';
}

/* ===== Route View ===== */
function renderRoute() {
  const el = document.getElementById('route-content');
  if (!el) return;
  const routes = window.ANREISE_ROUTES || [];
  const route = routes.find(r => r.from === selectedFrom) || routes[0];
  const all = window.DESTINATIONS || [];
  const sorted = [...all].sort((a, b) => a.driveMin - b.driveMin);

  el.innerHTML = `
    <div class="route-hero">
      <h2>🚗 Anreise zum Achensee</h2>
      <p>Fahrtzeiten, Strecken und Tipps für deine Route</p>
    </div>

    <div class="from-selector">
      <label for="from-select">Startpunkt wählen</label>
      <select class="from-select" id="from-select">
        ${routes.map(r => `<option value="${r.from}"${r.from === selectedFrom ? ' selected' : ''}>${r.from}</option>`).join('')}
      </select>
    </div>

    ${route ? `<div class="route-card">
      <div class="route-card-header">
        <div class="route-meta-chip">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          ca. ${route.driveMin} Min.
        </div>
        <div class="route-meta-chip">${route.km} km</div>
        ${route.highlight ? `<div class="route-meta-chip" style="color:var(--amber)">⭐ ${route.highlight}</div>` : ''}
      </div>
      <div class="route-card-strecke">${route.strecke}</div>
      <div class="route-card-tipp">💡 ${route.tipp}</div>
    </div>` : ''}

    <div class="section-title">Tagesausflüge ab Achensee</div>
    <div class="section-sub">Fahrtzeit ab Pertisau (Achenseeufer)</div>
    <div class="daytrip-table">
      ${sorted.map(dest => `
        <div class="daytrip-row" data-id="${dest.id}">
          <div class="daytrip-icon" style="background:${CAT_BG[dest.category]}">${CAT_EMOJI[dest.category] || '📍'}</div>
          <div class="daytrip-info">
            <div class="daytrip-name">${dest.name}</div>
            <div class="daytrip-sub">${dest.subtitle}</div>
          </div>
          <div class="daytrip-drive">${dest.driveMin === 0 ? 'Am See' : dest.driveMin + ' Min.'}</div>
        </div>
      `).join('')}
    </div>`;

  document.getElementById('from-select')?.addEventListener('change', e => {
    selectedFrom = e.target.value;
    renderRoute();
  });
  el.querySelectorAll('.daytrip-row').forEach(row => {
    row.addEventListener('click', () => {
      switchView('orte');
      openModal(row.dataset.id);
    });
  });
}

/* ===== Info View ===== */
function renderInfo() {
  const el = document.getElementById('info-content');
  if (!el) return;
  el.innerHTML = `
    <div class="section-title">Achensee – Wissenswertes</div>

    <div class="info-section">
      <div class="info-section-title">Der See</div>
      <div class="info-item">
        <div class="info-item-icon">🌊</div>
        <div class="info-item-body">
          <div class="info-item-label">Größe & Lage</div>
          <div class="info-item-text">Tirols größter See · 9 km lang · 930 m Seehöhe · Zwischen Karwendel und Rofan</div>
        </div>
      </div>
      <div class="info-item">
        <div class="info-item-icon">🌡</div>
        <div class="info-item-body">
          <div class="info-item-label">Wassertemperatur</div>
          <div class="info-item-text">Sommer: 18–22 °C · Der See gilt als einer der saubersten Seen Österreichs (Trinkwasserqualität)</div>
        </div>
      </div>
      <div class="info-item">
        <div class="info-item-icon">🚢</div>
        <div class="info-item-body">
          <div class="info-item-label">Seeschifffahrt</div>
          <div class="info-item-text">Tägliche Rundfahrten und Linienverbindungen zwischen Pertisau, Maurach und Achenkirch (Mai–Oktober)</div>
        </div>
      </div>
    </div>

    <div class="info-section">
      <div class="info-section-title">Praktisches</div>
      <div class="info-item">
        <div class="info-item-icon">🅿️</div>
        <div class="info-item-body">
          <div class="info-item-label">Parken am Achensee</div>
          <div class="info-item-text">Sommer kostenpflichtig (~€ 5/Tag). Frühzeitig ankommen (vor 9:00 Uhr). Maurach-Talstation ist kostenlos.</div>
        </div>
      </div>
      <div class="info-item">
        <div class="info-item-icon">🚌</div>
        <div class="info-item-body">
          <div class="info-item-label">ÖPNV</div>
          <div class="info-item-text">Achenseebahn ab Jenbach (Dampfzug, 50 Min.). Buslinie 4070 Jenbach–Achensee. Sommerticket empfohlen.</div>
        </div>
      </div>
      <div class="info-item">
        <div class="info-item-icon">🏨</div>
        <div class="info-item-body">
          <div class="info-item-label">Unterkunft</div>
          <div class="info-item-text">Hotels & Ferienwohnungen vor allem in Pertisau und Maurach. Frühzeitig buchen (Juli/August ausgebucht).</div>
        </div>
      </div>
      <div class="info-item">
        <div class="info-item-icon">📅</div>
        <div class="info-item-body">
          <div class="info-item-label">Beste Reisezeit</div>
          <div class="info-item-text">Mai–September für Baden & Wandern. Oktober für goldene Lärchen. Dezember–März für Skifahren (Rofan).</div>
        </div>
      </div>
    </div>

    <div class="info-section">
      <div class="info-section-title">Als App installieren</div>
      <div class="info-item">
        <div class="info-item-icon">📱</div>
        <div class="info-item-body">
          <div class="info-item-label">iPhone / iPad (Safari)</div>
          <div class="info-item-text">Teilen-Symbol antippen → „Zum Home-Bildschirm" → Hinzufügen</div>
        </div>
      </div>
      <div class="info-item">
        <div class="info-item-icon">🤖</div>
        <div class="info-item-body">
          <div class="info-item-label">Android (Chrome)</div>
          <div class="info-item-text">Menü (⋮) → „App installieren" → Bestätigen</div>
        </div>
      </div>
    </div>`;
}

/* ===== Weather View ===== */
const WMO = {
  0:  { emoji: '☀️',  label: 'Sonnig' },
  1:  { emoji: '🌤',  label: 'Überwiegend klar' },
  2:  { emoji: '⛅️', label: 'Teils bewölkt' },
  3:  { emoji: '☁️',  label: 'Bedeckt' },
  45: { emoji: '🌫',  label: 'Nebel' },
  48: { emoji: '🌫',  label: 'Raureif-Nebel' },
  51: { emoji: '🌦',  label: 'Leichter Niesel' },
  53: { emoji: '🌦',  label: 'Nieselregen' },
  55: { emoji: '🌧',  label: 'Starker Niesel' },
  61: { emoji: '🌦',  label: 'Leichter Regen' },
  63: { emoji: '🌧',  label: 'Regen' },
  65: { emoji: '🌧',  label: 'Starker Regen' },
  71: { emoji: '🌨',  label: 'Leichter Schneefall' },
  73: { emoji: '❄️',  label: 'Schneefall' },
  75: { emoji: '❄️',  label: 'Starker Schneefall' },
  77: { emoji: '🌨',  label: 'Schneekörner' },
  80: { emoji: '🌦',  label: 'Leichte Schauer' },
  81: { emoji: '🌧',  label: 'Schauer' },
  82: { emoji: '⛈',  label: 'Starke Schauer' },
  85: { emoji: '🌨',  label: 'Schneeschauer' },
  86: { emoji: '❄️',  label: 'Starke Schneeschauer' },
  95: { emoji: '⛈',  label: 'Gewitter' },
  96: { emoji: '⛈',  label: 'Gewitter mit Hagel' },
  99: { emoji: '⛈',  label: 'Starkes Gewitter' }
};
const DAYS_DE = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];

function wmo(code) {
  return WMO[code] || WMO[Math.floor(code / 10) * 10] || { emoji: '🌡', label: 'Wetter' };
}

async function renderWeather() {
  const el = document.getElementById('wetter-content');
  if (!el) return;

  el.innerHTML = `<div class="weather-loading"><div class="weather-spinner"></div><p>Wetterdaten werden geladen…</p></div>`;

  try {
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=47.47&longitude=11.72' +
      '&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max' +
      '&timezone=Europe%2FBerlin&forecast_days=7';
    const resp = await fetch(url);
    if (!resp.ok) throw new Error('API error');
    const data = await resp.json();
    const d = data.daily;

    const todayW  = wmo(d.weathercode[0]);
    const todayMax = Math.round(d.temperature_2m_max[0]);
    const todayMin = Math.round(d.temperature_2m_min[0]);
    const todayPrec = d.precipitation_sum[0] ?? 0;
    const todayWind = Math.round(d.wind_speed_10m_max[0]);

    const forecastCards = d.weathercode.map((code, i) => {
      const w = wmo(code);
      const date = new Date(d.time[i]);
      const label = i === 0 ? 'Heute' : i === 1 ? 'Morgen' : DAYS_DE[date.getDay()];
      const prec = (d.precipitation_sum[i] ?? 0).toFixed(1);
      return `<div class="forecast-card${i === 0 ? ' today' : ''}">
        <div class="fc-day">${label}</div>
        <div class="fc-emoji">${w.emoji}</div>
        <div class="fc-temps"><span class="fc-max">${Math.round(d.temperature_2m_max[i])}°</span><span class="fc-min">${Math.round(d.temperature_2m_min[i])}°</span></div>
        ${prec > 0 ? `<div class="fc-prec">💧 ${prec} mm</div>` : '<div class="fc-prec fc-dry">–</div>'}
      </div>`;
    }).join('');

    el.innerHTML = `
      <div class="weather-hero-card">
        <div class="wh-location">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="10" r="3"/><path d="M12 21.7C17.3 17 20 13 20 10a8 8 0 10-16 0c0 3 2.7 6.9 8 11.7z"/></svg>
          Achensee, Tirol (930 m)
        </div>
        <div class="wh-main">
          <span class="wh-emoji">${todayW.emoji}</span>
          <div class="wh-temps">
            <span class="wh-max">${todayMax}°C</span>
            <span class="wh-min">/ ${todayMin}°C</span>
          </div>
        </div>
        <div class="wh-label">${todayW.label}</div>
        <div class="wh-details">
          <span>💧 ${todayPrec.toFixed(1)} mm</span>
          <span>💨 ${todayWind} km/h</span>
        </div>
      </div>

      <div class="section-title" style="padding:0 16px;margin-top:20px;margin-bottom:12px">7-Tage-Vorhersage</div>
      <div class="forecast-row">${forecastCards}</div>

      <div class="weather-hint">
        <strong>Schlechtes Wetter?</strong> Im Tab „Orte" unter <em>🌧 Schlechtwetter</em> findest du Indoor-Aktivitäten für Regentage.
      </div>

      <p class="weather-credit">Wetterdaten: <a href="https://open-meteo.com" target="_blank" rel="noopener">Open-Meteo.com</a> · Koordinaten: Pertisau/Achensee</p>`;
  } catch {
    el.innerHTML = `<div class="weather-error">
      <div style="font-size:40px;margin-bottom:12px">⚠️</div>
      <p>Wetterdaten konnten nicht geladen werden.</p>
      <p style="margin-top:8px;font-size:13px;color:var(--text-soft)">Bitte Internetverbindung prüfen.</p>
      <button onclick="renderWeather()" style="margin-top:16px;padding:10px 20px;background:var(--green);color:#fff;border:none;border-radius:8px;font-size:14px;cursor:pointer">Erneut versuchen</button>
    </div>`;
  }
}

/* ===== View Switcher ===== */
function switchView(view) {
  currentView = view;
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById(`${view}-view`)?.classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.view === view));
  if (view === 'route')  renderRoute();
  if (view === 'info')   renderInfo();
  if (view === 'wetter') renderWeather();
}

/* ===== PWA Install ===== */
let deferredInstall = null;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredInstall = e;
  document.getElementById('install-banner')?.classList.remove('hidden');
});

/* ===== Init ===== */
function init() {
  renderFilterBar();
  renderDestinations();

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  document.getElementById('modal-close')?.addEventListener('click', closeModal);
  document.getElementById('modal-overlay')?.addEventListener('click', closeModal);

  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  document.getElementById('btn-install')?.addEventListener('click', async () => {
    if (!deferredInstall) return;
    deferredInstall.prompt();
    await deferredInstall.userChoice;
    deferredInstall = null;
    document.getElementById('install-banner')?.classList.add('hidden');
  });
  document.getElementById('btn-install-dismiss')?.addEventListener('click', () => {
    document.getElementById('install-banner')?.classList.add('hidden');
  });

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }
}

document.addEventListener('DOMContentLoaded', init);
