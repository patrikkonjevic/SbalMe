<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />
  <title>SbalMě</title>
  <meta name="theme-color" content="#10b981" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="default" />
  <link rel="manifest" href="manifest.json" />
  <link rel="icon" type="image/png" href="icon.png" />
  <link rel="apple-touch-icon" href="icon.png" />
  <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0"></script>
  <style>
    :root {
      --bg: #f0fdf4;
      --surface: #ffffff;
      --surface-soft: #ecfdf5;
      --border: #d1fae5;
      --border-strong: #a7f3d0;
      --primary: #10b981;
      --primary-dark: #059669;
      --primary-light: #d1fae5;
      --text: #064e3b;
      --text-main: #1f2937;
      --text-muted: #6b7280;
      --danger: #ef4444;
      --warn: #f59e0b;
      --warn-bg: #fef3c7;
      --info: #3b82f6;
      --info-bg: #dbeafe;
      --purple: #8b5cf6;
      --purple-bg: #ede9fe;
      --radius: 14px;
      --shadow: 0 2px 10px rgba(6, 78, 59, 0.06);
    }

    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }

    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: var(--bg);
      color: var(--text-main);
      min-height: 100vh;
      padding-bottom: calc(84px + env(safe-area-inset-bottom));
    }

    body.modal-open { overflow: hidden; }

    /* Auth screen */
    .auth-wrap {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .auth-card {
      width: 100%;
      max-width: 380px;
      background: var(--surface);
      border-radius: 20px;
      padding: 28px 24px;
      box-shadow: var(--shadow);
      border: 1px solid var(--border);
      text-align: center;
    }
    .auth-logo {
      width: 72px;
      height: 72px;
      border-radius: 18px;
      margin: 0 auto 12px;
      display: block;
      object-fit: cover;
      box-shadow: 0 4px 12px rgba(16, 185, 129, 0.2);
    }
    .auth-card h1 { margin: 0 0 4px; color: var(--text); font-size: 24px; }
    .auth-card p { margin: 0 0 20px; color: var(--text-muted); font-size: 14px; }

    /* Top bar */
    .topbar {
      position: sticky;
      top: 0;
      z-index: 20;
      background: rgba(240, 253, 244, 0.92);
      backdrop-filter: blur(10px);
      padding: 12px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid var(--border);
    }
    .topbar-brand {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 800;
      font-size: 19px;
      color: var(--text);
    }
    .topbar-brand img {
      width: 30px;
      height: 30px;
      border-radius: 8px;
    }
    .topbar-right {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .sync-pill {
      border: 1px solid var(--border-strong);
      background: #fff;
      color: var(--text);
      border-radius: 999px;
      padding: 4px 10px;
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
    .sync-pill.offline { background: #fee2e2; border-color: #fecaca; color: #991b1b; }
    .sync-pill.pending { background: var(--warn-bg); border-color: #fde68a; color: #92400e; }

    .container {
      max-width: 680px;
      margin: 0 auto;
      padding: 14px 14px 24px;
    }

    /* Cards & Controls */
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 14px;
      margin-bottom: 12px;
      box-shadow: var(--shadow);
    }

    .btn {
      border: none;
      border-radius: 11px;
      padding: 10px 14px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition: transform 0.08s, opacity 0.15s;
    }
    .btn:active { transform: scale(0.97); }
    .btn-primary { background: var(--primary); color: #fff; }
    .btn-primary:hover { background: var(--primary-dark); }
    .btn-soft { background: var(--surface-soft); color: var(--text); border: 1px solid var(--border-strong); }
    .btn-ghost { background: transparent; color: var(--text-muted); padding: 6px 10px; }
    .btn-danger { background: #fee2e2; color: #b91c1c; }
    .btn-block { width: 100%; }
    .btn-sm { padding: 6px 10px; font-size: 12px; border-radius: 8px; }

    input[type="text"], input[type="email"], input[type="password"], input[type="number"], select {
      width: 100%;
      padding: 10px 12px;
      border: 1px solid var(--border-strong);
      border-radius: 10px;
      font-size: 15px;
      background: #fff;
      color: var(--text-main);
      outline: none;
    }
    input:focus, select:focus { border-color: var(--primary); box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.15); }

    label.field-label {
      display: block;
      font-size: 12px;
      font-weight: 700;
      color: var(--text);
      margin-bottom: 5px;
      text-transform: uppercase;
      letter-spacing: 0.3px;
    }
    .field { margin-bottom: 12px; }
    .row { display: flex; gap: 10px; align-items: center; }
    .row > * { flex: 1; }

    /* Number stepper (days) */
    .stepper {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: var(--surface-soft);
      border: 1px solid var(--border-strong);
      border-radius: 12px;
      padding: 4px;
    }
    .stepper button {
      width: 38px;
      height: 38px;
      border: none;
      background: #fff;
      border-radius: 9px;
      color: var(--text);
      font-size: 15px;
      font-weight: 800;
      cursor: pointer;
      box-shadow: 0 1px 3px rgba(0,0,0,0.06);
    }
    .stepper button:active { transform: scale(0.95); }
    .stepper input {
      width: 68px;
      text-align: center;
      font-weight: 800;
      font-size: 17px;
      border: none;
      background: transparent;
      padding: 6px 4px;
      box-shadow: none !important;
    }

    /* Chips */
    .chips { display: flex; flex-wrap: wrap; gap: 7px; }
    .chip {
      padding: 7px 12px;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 600;
      background: var(--surface);
      border: 1px solid var(--border-strong);
      color: var(--text-main);
      cursor: pointer;
      user-select: none;
      transition: all 0.12s;
    }
    .chip.active {
      background: var(--primary);
      border-color: var(--primary);
      color: #fff;
    }
    .chip-sm { padding: 4px 9px; font-size: 11px; }

    /* Segment toggle */
    .segment {
      display: flex;
      background: var(--primary-light);
      padding: 3px;
      border-radius: 11px;
      gap: 3px;
    }
    .segment button {
      flex: 1;
      border: none;
      background: transparent;
      padding: 8px 10px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 700;
      color: var(--text);
      cursor: pointer;
    }
    .segment button.active {
      background: #fff;
      box-shadow: 0 1px 4px rgba(0,0,0,0.08);
    }

    /* Progress bar */
    .progress-track {
      height: 10px;
      background: var(--primary-light);
      border-radius: 999px;
      overflow: hidden;
      margin: 10px 0 6px;
    }
    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #10b981, #059669);
      border-radius: 999px;
      transition: width 0.25s ease;
    }

    /* Packing list items */
    .group-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 13px;
      font-weight: 800;
      color: var(--text);
      text-transform: uppercase;
      letter-spacing: 0.4px;
      margin: 16px 2px 8px;
    }
    .item-row {
      display: flex;
      align-items: center;
      gap: 10px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 10px 12px;
      margin-bottom: 7px;
      box-shadow: 0 1px 4px rgba(6, 78, 59, 0.04);
    }
    .item-row.packed { opacity: 0.58; background: #f9fafb; }
    .item-row.packed .item-name { text-decoration: line-through; color: var(--text-muted); }

    .check-btn {
      width: 26px;
      height: 26px;
      min-width: 26px;
      border-radius: 8px;
      border: 2px solid var(--primary);
      background: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: #fff;
      font-size: 15px;
      font-weight: 900;
    }
    .check-btn.checked { background: var(--primary); }

    .item-main { flex: 1; min-width: 0; }
    .item-name { font-size: 15px; font-weight: 600; word-break: break-word; }
    .item-meta { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 3px; }

    .badge {
      font-size: 11px;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: 6px;
      background: var(--surface-soft);
      color: var(--text);
    }
    .badge-buy { background: var(--warn-bg); color: #b45309; }
    .badge-wash { background: var(--info-bg); color: #1d4ed8; }
    .badge-task { background: var(--purple-bg); color: #6d28d9; }
    .badge-skip { background: #f3f4f6; color: #6b7280; }

    .qty-ctrl {
      display: flex;
      align-items: center;
      gap: 4px;
      background: var(--surface-soft);
      border: 1px solid var(--border);
      border-radius: 9px;
      padding: 2px;
    }
    .qty-ctrl button {
      width: 26px;
      height: 26px;
      border: none;
      background: #fff;
      border-radius: 6px;
      font-weight: 800;
      color: var(--text);
      cursor: pointer;
    }
    .qty-ctrl span {
      min-width: 22px;
      text-align: center;
      font-size: 13px;
      font-weight: 700;
    }

    .more-btn {
      width: 30px;
      height: 30px;
      border: none;
      background: transparent;
      color: var(--text-muted);
      font-size: 18px;
      cursor: pointer;
      border-radius: 8px;
    }

    /* Floating Add Button */
    .fab {
      position: fixed;
      right: 18px;
      bottom: calc(82px + env(safe-area-inset-bottom));
      width: 54px;
      height: 54px;
      border-radius: 50%;
      border: none;
      background: var(--primary);
      color: #fff;
      font-size: 28px;
      font-weight: 400;
      box-shadow: 0 6px 18px rgba(16, 185, 129, 0.38);
      cursor: pointer;
      z-index: 30;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .fab:active { transform: scale(0.94); }

    /* Bottom Navigation */
    .bottom-nav {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 40;
      background: #fff;
      border-top: 1px solid var(--border);
      display: flex;
      padding: 6px 4px calc(6px + env(safe-area-inset-bottom));
      box-shadow: 0 -2px 12px rgba(6, 78, 59, 0.05);
    }
    .nav-btn {
      flex: 1;
      border: none;
      background: transparent;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 3px;
      padding: 6px 4px;
      color: var(--text-muted);
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
    }
    .nav-btn .ico { font-size: 20px; line-height: 1; }
    .nav-btn.active { color: var(--primary-dark); }

    /* Modals */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(6, 78, 59, 0.42);
      z-index: 100;
      display: flex;
      align-items: flex-end;
      justify-content: center;
    }
    .modal-sheet {
      width: 100%;
      max-width: 560px;
      max-height: 90vh;
      overflow-y: auto;
      background: #fff;
      border-radius: 20px 20px 0 0;
      padding: 18px 16px calc(20px + env(safe-area-inset-bottom));
      animation: slideUp 0.18s ease-out;
    }
    @keyframes slideUp {
      from { transform: translateY(30px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    .modal-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 14px;
    }
    .modal-head h3 { margin: 0; font-size: 18px; color: var(--text); }

    .checkbox-row {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 9px 12px;
      background: var(--surface-soft);
      border: 1px solid var(--border);
      border-radius: 10px;
      margin-bottom: 10px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 600;
    }
    .checkbox-row input { width: 18px; height: 18px; accent-color: var(--primary); }

    .empty {
      text-align: center;
      padding: 36px 20px;
      color: var(--text-muted);
    }
    .empty .big-ico { font-size: 42px; margin-bottom: 8px; }
    .empty h3 { margin: 0 0 6px; color: var(--text); }

    .toast {
      position: fixed;
      top: 16px;
      left: 50%;
      transform: translateX(-50%);
      background: var(--text);
      color: #fff;
      padding: 10px 16px;
      border-radius: 12px;
      font-size: 13px;
      font-weight: 600;
      z-index: 200;
      box-shadow: 0 6px 18px rgba(0,0,0,0.2);
    }
    .toast {
      top: auto;
      bottom: calc(150px + env(safe-area-inset-bottom));
      display: flex;
      align-items: center;
      gap: 12px;
      max-width: calc(100vw - 32px);
    }
    .toast-action {
      border: none;
      background: transparent;
      color: #6ee7b7;
      font-weight: 800;
      font-size: 13px;
      padding: 6px 4px;
      cursor: pointer;
      white-space: nowrap;
    }
    input[type="search"] {
      width: 100%;
      box-sizing: border-box;
      font-size: 16px;
      padding: 11px 12px;
      border: 1px solid var(--border-strong);
      border-radius: 10px;
      background: #fff;
      outline: none;
    }
    input[type="search"]:focus { border-color: var(--primary); box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.15); }
    .item-row { cursor: pointer; -webkit-tap-highlight-color: transparent; user-select: none; }
    .item-row:active { transform: scale(0.99); }
    .lug-progress { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
    .lug-chip {
      border: 1px solid var(--border);
      background: var(--surface-soft);
      border-radius: 999px;
      padding: 4px 10px;
      font-size: 12px;
      font-weight: 700;
      color: var(--text);
      cursor: pointer;
    }
    .lug-chip.done { background: var(--primary); border-color: var(--primary); color: #fff; }
    .confirm-backdrop { align-items: center; z-index: 150; padding: 20px; }
    .confirm-box {
      width: 100%;
      max-width: 380px;
      background: #fff;
      border-radius: 18px;
      padding: 20px 18px 16px;
      animation: slideUp 0.15s ease-out;
    }
    .confirm-box p { margin: 0 0 18px; font-size: 15px; line-height: 1.45; color: var(--text); font-weight: 600; }
    .confirm-box .row { display: flex; gap: 10px; }
    .confirm-box .row .btn { flex: 1; padding: 12px; }
    .hidden { display: none !important; }
  </style>
</head>
<body>

  <!-- AUTH -->
  <div id="authView" class="auth-wrap hidden">
    <div class="auth-card">
      <img src="icon.png" alt="SbalMě" class="auth-logo" onerror="this.style.display='none'" />
      <h1>SbalMě</h1>
      <p>Chytrý balicí seznam na každou cestu</p>
      <form id="authForm">
        <div class="field">
          <input type="email" id="authEmail" placeholder="E-mail" required autocomplete="email" />
        </div>
        <div class="field">
          <input type="password" id="authPass" placeholder="Heslo" required autocomplete="current-password" />
        </div>
        <button type="submit" class="btn btn-primary btn-block" id="authSubmitBtn">Přihlásit se</button>
      </form>
      <div style="margin-top:12px;">
        <button type="button" class="btn btn-ghost btn-sm" id="authToggleBtn">Nemáš účet? Registrovat se</button>
      </div>
      <div id="authError" style="color:var(--danger);font-size:13px;margin-top:10px;"></div>
    </div>
  </div>

  <!-- APP -->
  <div id="appView" class="hidden">
    <header class="topbar">
      <div class="topbar-brand">
        <img src="icon.png" alt="" onerror="this.style.display='none'" />
        <span>SbalMě</span>
      </div>
      <div class="topbar-right">
        <button class="sync-pill" id="syncStatusBtn" title="Stav synchronizace">🟢 Online</button>
        <button class="btn btn-ghost btn-sm" id="logoutBtn" title="Odhlásit se">Odhlásit</button>
      </div>
    </header>

    <main class="container" id="mainContent"></main>

    <button class="fab hidden" id="fabAdd" title="Přidat položku">+</button>

    <nav class="bottom-nav">
      <button class="nav-btn active" data-tab="pack">
        <span class="ico">🧳</span><span>Balení</span>
      </button>
      <button class="nav-btn" data-tab="new">
        <span class="ico">✨</span><span>Nová cesta</span>
      </button>
      <button class="nav-btn" data-tab="catalog">
        <span class="ico">📋</span><span>Katalog</span>
      </button>
      <button class="nav-btn" data-tab="history">
        <span class="ico">🗂️</span><span>Historie</span>
      </button>
    </nav>
  </div>

  <div id="modalRoot"></div>
  <div id="toast" class="toast hidden"><span id="toastMsg"></span><button id="toastAction" class="toast-action hidden"></button></div>
  <div id="confirmRoot"></div>

  <script>
    // =========================================================
    // NASTAVENÍ SUPABASE (doplň své údaje z Project Settings -> API)
    // =========================================================
    const SUPABASE_URL = 'https://nzxcgnpubmtrldahzgma.supabase.co';
    const SUPABASE_ANON_KEY = 'sb_publishable_ONTmaq5lpo-fjChiIx0fUQ_j6RKNtHT';

    const sb = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

    const CACHE_KEY = 'sbalme_cache_v1';
    const QUEUE_KEY = 'sbalme_queue_v1';

    // =========================================================
    // STAV APLIKACE
    // =========================================================
    const state = {
      user: null,
      tab: 'pack',
      catalogSubTab: 'items',
      packView: 'category',
      packFilter: 'all',
      packSearch: '',
      catalogSearch: '',
      isSignUp: false,
      isSyncing: false,

      tags: [],
      luggage: [],
      catalog: [],
      trips: [],
      allTripItems: [],
      activeTrip: null,
      activeItems: [],

      draft: {
        title: '',
        days: 4,
        can_wash: false,
        tag_ids: [],
        luggage_ids: []
      }
    };

    const DEFAULT_CATEGORIES = ['Před odjezdem', 'Doklady', 'Oblečení', 'Elektronika', 'Hygiena', 'Léky', 'Vybavení', 'Ostatní'];
    const DEFAULT_TAG_GROUPS = ['Aktivity', 'Doprava', 'Období', 'Skupina', 'Ubytování', 'Ostatní'];

    // =========================================================
    // OFFLINE CACHE & SYNCHRONIZAČNÍ FRONTA
    // =========================================================
    function makeId() {
      if (crypto && crypto.randomUUID) return crypto.randomUUID();
      return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
        const r = Math.random() * 16 | 0;
        return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
      });
    }

    function getQueue() {
      try { return JSON.parse(localStorage.getItem(QUEUE_KEY) || '[]'); }
      catch { return []; }
    }

    function setQueue(q) {
      localStorage.setItem(QUEUE_KEY, JSON.stringify(q));
      updateSyncBadge();
    }

    function sortStateLists() {
      state.tags.sort((a, b) => a.group_name.localeCompare(b.group_name, 'cs') || a.name.localeCompare(b.name, 'cs'));
      state.luggage.sort((a, b) => ((a.sort_order || 0) - (b.sort_order || 0)) || a.name.localeCompare(b.name, 'cs'));
      state.catalog.sort((a, b) => a.category.localeCompare(b.category, 'cs') || a.name.localeCompare(b.name, 'cs'));
      state.trips.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
      state.activeTrip = state.trips.find(t => t.is_active) || null;
      state.activeItems = state.activeTrip
        ? state.allTripItems.filter(i => i.trip_id === state.activeTrip.id)
        : [];
    }

    function saveLocalCache() {
      sortStateLists();
      const snapshot = {
        user: state.user ? { id: state.user.id, email: state.user.email } : null,
        tags: state.tags,
        luggage: state.luggage,
        catalog: state.catalog,
        trips: state.trips,
        allTripItems: state.allTripItems
      };
      try { localStorage.setItem(CACHE_KEY, JSON.stringify(snapshot)); } catch {}
    }

    function loadLocalCache() {
      try {
        const raw = localStorage.getItem(CACHE_KEY);
        if (!raw) return false;
        const c = JSON.parse(raw);
        state.tags = c.tags || [];
        state.luggage = c.luggage || [];
        state.catalog = c.catalog || [];
        state.trips = c.trips || [];
        state.allTripItems = c.allTripItems || [];
        if (!state.user && c.user) state.user = c.user;
        sortStateLists();
        if (state.draft.luggage_ids.length === 0 && state.luggage.length > 0) {
          state.draft.luggage_ids = state.luggage.map(l => l.id);
        }
        return true;
      } catch {
        return false;
      }
    }

    function updateSyncBadge() {
      const btn = document.getElementById('syncStatusBtn');
      if (!btn) return;
      const pending = getQueue().length;
      const online = navigator.onLine;
      btn.classList.remove('offline', 'pending');

      if (!online) {
        btn.classList.add('offline');
        btn.textContent = pending > 0 ? `🔴 Offline (${pending})` : '🔴 Offline';
      } else if (state.isSyncing) {
        btn.classList.add('pending');
        btn.textContent = '🔄 Synchronizuji...';
      } else if (pending > 0) {
        btn.classList.add('pending');
        btn.textContent = `🟠 Čeká ${pending} změn`;
      } else {
        btn.textContent = '🟢 Online';
      }
    }

    // Počítadlo lokálních změn – podle něj poznáme, že data ze serveru
    // mezitím zastarala a nesmí přepsat to, co uživatel právě naklikal.
    let localMutations = 0;

    function isNetworkError(err) {
      const msg = String(err?.message || err || '');
      return !navigator.onLine || msg.includes('Failed to fetch') || msg.includes('NetworkError') || msg.includes('offline') || msg.includes('Load failed');
    }

    function enqueueOp(op) {
      localMutations++;
      const q = getQueue();
      q.push(op);
      setQueue(q);
      saveLocalCache();
      if (navigator.onLine) syncQueue(false);
    }

    async function executeOp(op) {
      if (!sb) throw new Error('offline');
      if (op.op === 'insert') {
        const { error } = await sb.from(op.table).insert(op.payload);
        if (error) throw error;
      } else if (op.op === 'update') {
        let q = sb.from(op.table).update(op.payload);
        if (op.ids) q = q.in('id', op.ids);
        else q = q.eq('id', op.id);
        const { error } = await q;
        if (error) throw error;
      } else if (op.op === 'delete') {
        const { error } = await sb.from(op.table).delete().eq('id', op.id);
        if (error) throw error;
      } else if (op.op === 'create_trip') {
        // Cesta + položky jako jeden celek. Upsert s ignoreDuplicates dělá
        // opakovaný pokus po výpadku sítě bezpečným (nic se nezdvojí).
        const opts = { onConflict: 'id', ignoreDuplicates: true };
        const tripRes = await sb.from('pack_trips').upsert(op.trip, opts);
        if (tripRes.error) throw tripRes.error;
        if (op.items && op.items.length > 0) {
          const itemsRes = await sb.from('pack_trip_items').upsert(op.items, opts);
          if (itemsRes.error) {
            // Chyba databáze (ne sítě) -> nenecháme na serveru prázdnou cestu
            if (!isNetworkError(itemsRes.error)) {
              await sb.from('pack_trips').delete().eq('id', op.trip.id);
            }
            throw itemsRes.error;
          }
        }
      }
    }

    async function syncQueue(showFeedback = false) {
      if (state.isSyncing || !navigator.onLine || !sb) {
        updateSyncBadge();
        return;
      }
      if (getQueue().length === 0) {
        updateSyncBadge();
        if (showFeedback) {
          await loadAllData();
          showToast('Vše je aktuální');
        }
        return;
      }

      state.isSyncing = true;
      updateSyncBadge();

      // Odebere první operaci z fronty. Frontu VŽDY čteme znovu z localStorage,
      // protože během čekání na server mohly přibýt nové operace (např. položky
      // nové cesty) – dřív se přepisovaly starou kopií fronty a ztrácely se.
      const dropHead = () => {
        const cur = getQueue();
        cur.shift();
        localStorage.setItem(QUEUE_KEY, JSON.stringify(cur));
      };

      let syncedCount = 0;
      let skippedCount = 0;
      let lastError = '';
      while (getQueue().length > 0) {
        const op = getQueue()[0];
        try {
          await executeOp(op);
          dropHead();
          syncedCount++;
        } catch (err) {
          // Síťová chyba -> zkusíme později, zbytek zůstává ve frontě
          const msg = String(err?.message || err || '');
          if (isNetworkError(err)) {
            break;
          }
          // Jiná DB chyba (např. duplicitní ID z předchozího pokusu) -> přeskočíme problematickou operaci
          console.warn('Sync op skipped:', op, err);
          skippedCount++;
          lastError = msg;
          dropHead();
        }
      }
      const q = getQueue();

      state.isSyncing = false;
      updateSyncBadge();
      if (skippedCount > 0) {
        showToast(`⚠️ ${skippedCount} změn se nepodařilo uložit: ${lastError.slice(0, 80)}`);
      }

      // Celá data ze serveru stahujeme jen když je to potřeba: při ručním
      // stisku synchronizace, nebo když se nějaká změna neuložila a lokální
      // stav se tak mohl rozejít se serverem. Běžné změny už máme lokálně.
      if (q.length === 0 && (skippedCount > 0 || showFeedback)) {
        await loadAllData();
        if (showFeedback && syncedCount > 0) showToast(`Synchronizováno (${syncedCount} změn)`);
        else if (showFeedback) showToast('Vše je aktuální');
      } else if (showFeedback && q.length > 0) {
        showToast('Synchronizace se nezdařila, zkusím později');
      }
    }

    // =========================================================
    // POMOCNÉ FUNKCE
    // =========================================================
    function esc(str) {
      return String(str ?? '').replace(/[&<>"']/g, m => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
      }[m]));
    }

    // Toast s volitelným tlačítkem (např. "Vrátit")
    function showToast(msg, action = null, duration = 2400) {
      const el = document.getElementById('toast');
      const btn = document.getElementById('toastAction');
      document.getElementById('toastMsg').textContent = msg;
      if (action) {
        btn.textContent = action.label;
        btn.classList.remove('hidden');
        btn.onclick = () => {
          btn.onclick = null;
          el.classList.add('hidden');
          action.run();
        };
      } else {
        btn.classList.add('hidden');
        btn.onclick = null;
      }
      el.classList.remove('hidden');
      clearTimeout(window._toastTimer);
      window._toastTimer = setTimeout(() => el.classList.add('hidden'), action ? Math.max(duration, 5000) : duration);
    }

    // Vlastní potvrzovací okno místo systémového confirm()
    function askConfirm(message, { okText = 'Potvrdit', danger = false } = {}) {
      return new Promise(resolve => {
        const root = document.getElementById('confirmRoot');
        root.innerHTML = `
          <div class="modal-backdrop confirm-backdrop" id="confirmBackdrop">
            <div class="confirm-box" role="dialog" aria-modal="true">
              <p>${esc(message)}</p>
              <div class="row">
                <button class="btn btn-soft" id="confirmNo">Zrušit</button>
                <button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" id="confirmYes">${esc(okText)}</button>
              </div>
            </div>
          </div>`;
        const done = (val) => { root.innerHTML = ''; resolve(val); };
        document.getElementById('confirmYes').onclick = () => done(true);
        document.getElementById('confirmNo').onclick = () => done(false);
        document.getElementById('confirmBackdrop').onclick = (e) => {
          if (e.target.id === 'confirmBackdrop') done(false);
        };
      });
    }

    // Smazání s možností vrátit: z obrazovky zmizí hned, na server se
    // smazání odešle až po 5 s (pokud uživatel nestiskne "Vrátit").
    const pendingDeletes = new Map();
    function deleteWithUndo({ key, message, remove, restore, ops }) {
      remove();
      render();
      const commit = () => {
        if (!pendingDeletes.has(key)) return;
        pendingDeletes.delete(key);
        ops.forEach(op => enqueueOp(op));
      };
      const timer = setTimeout(commit, 5500);
      pendingDeletes.set(key, { timer, commit });
      showToast(message, {
        label: 'Vrátit',
        run: () => {
          clearTimeout(timer);
          pendingDeletes.delete(key);
          restore();
          render();
        }
      }, 5000);
    }
    function flushPendingDeletes() {
      Array.from(pendingDeletes.values()).forEach(p => { clearTimeout(p.timer); p.commit(); });
    }

    function haptic(ms = 12) {
      try { if (navigator.vibrate) navigator.vibrate(ms); } catch {}
    }

    // Hledání bez ohledu na diakritiku a velikost písmen
    function normalize(str) {
      return String(str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    }

    function openModal(html) {
      document.body.classList.add('modal-open');
      const root = document.getElementById('modalRoot');
      root.innerHTML = `<div class="modal-backdrop" id="modalBackdrop"><div class="modal-sheet">${html}</div></div>`;
      document.getElementById('modalBackdrop').addEventListener('click', (e) => {
        if (e.target.id === 'modalBackdrop') closeModal();
      });
    }

    function closeModal() {
      document.body.classList.remove('modal-open');
      document.getElementById('modalRoot').innerHTML = '';
    }

    function daysLabel(n) {
      return n === 1 ? 'den' : (n >= 2 && n <= 4) ? 'dny' : 'dní';
    }

    function calcQuantity(item, days, canWash) {
      if (item.is_task) return 1;
      const d = Math.max(1, Number(days) || 1);
      const param = Math.max(1, Number(item.qty_param) || 1);
      const extra = Number(item.qty_extra) || 0;
      let q = 1;
      if (item.qty_mode === 'fixed') q = param;
      else if (item.qty_mode === 'per_day') q = d * param + extra;
      else if (item.qty_mode === 'per_x_days') q = Math.ceil(d / param) + extra;

      if (canWash && item.wash_cap && Number(item.wash_cap) > 0) {
        q = Math.min(q, Number(item.wash_cap));
      }
      return Math.max(1, q);
    }

    function formatFormula(item) {
      if (item.is_task) return 'Úkol';
      let s = '';
      if (item.qty_mode === 'fixed') s = `Fixně ${item.qty_param}×`;
      else if (item.qty_mode === 'per_day') s = `${item.qty_param > 1 ? item.qty_param + '×' : ''}N${item.qty_extra ? ' + ' + item.qty_extra : ''}`;
      else if (item.qty_mode === 'per_x_days') s = `1× za ${item.qty_param} dny${item.qty_extra ? ' + ' + item.qty_extra : ''}`;
      if (item.wash_cap) s += ` (pračka max ${item.wash_cap})`;
      return s;
    }

    function matchesTags(catalogItem, selectedTagIds) {
      const req = catalogItem.tag_ids || [];
      if (req.length === 0) return true;
      if (catalogItem.match_all_tags) {
        return req.every(id => selectedTagIds.includes(id));
      }
      return req.some(id => selectedTagIds.includes(id));
    }

    function getLuggageName(id) {
      const l = state.luggage.find(x => x.id === id);
      return l ? `${l.icon} ${l.name}` : '📦 Nezařazeno';
    }

    function getTagName(id) {
      const t = state.tags.find(x => x.id === id);
      return t ? t.name : '';
    }

    function getAllCategories() {
      const set = new Set(DEFAULT_CATEGORIES);
      state.catalog.forEach(i => i.category && set.add(i.category));
      state.activeItems.forEach(i => i.category && set.add(i.category));
      return Array.from(set).sort((a, b) => a.localeCompare(b, 'cs'));
    }

    // Výběr kategorie jako rozbalovací seznam (stejně jako zavazadlo).
    // Poslední volba "+ Nová kategorie…" odkryje textové pole.
    function categoryFieldHtml(id, selected) {
      const cats = getAllCategories();
      const sel = selected || 'Ostatní';
      if (!cats.includes(sel)) cats.push(sel);
      return `
        <select id="${id}" data-cat-select="${id}New">
          ${cats.map(c => `<option value="${esc(c)}" ${c === sel ? 'selected' : ''}>${esc(c)}</option>`).join('')}
          <option value="__new__">+ Nová kategorie…</option>
        </select>
        <input type="text" id="${id}New" class="hidden" placeholder="Název nové kategorie..." style="margin-top:8px;" />`;
    }

    function readCategory(id) {
      const sel = document.getElementById(id);
      if (!sel) return 'Ostatní';
      if (sel.value === '__new__') {
        return document.getElementById(id + 'New').value.trim() || 'Ostatní';
      }
      return sel.value || 'Ostatní';
    }

    document.addEventListener('change', (e) => {
      const sel = e.target.closest && e.target.closest('select[data-cat-select]');
      if (!sel) return;
      const inp = document.getElementById(sel.dataset.catSelect);
      const isNew = sel.value === '__new__';
      inp.classList.toggle('hidden', !isNew);
      inp.required = isNew;
      if (isNew) inp.focus();
    });

    function getAllTagGroups() {
      const set = new Set(DEFAULT_TAG_GROUPS);
      state.tags.forEach(t => t.group_name && set.add(t.group_name));
      return Array.from(set).sort((a, b) => a.localeCompare(b, 'cs'));
    }

    function buildGroupSelectOptions(selectedGroup) {
      const groups = getAllTagGroups();
      return groups.map(g => `<option value="${esc(g)}" ${g === selectedGroup ? 'selected' : ''}>${esc(g)}</option>`).join('') +
        `<option value="__new__">+ Přidat novou skupinu…</option>`;
    }

    // =========================================================
    // NAČÍTÁNÍ DAT (ONLINE + OFFLINE FALLBACK)
    // =========================================================
    // Souběžná volání (start appky, přihlášení, synchronizace) sdílí jedno
    // načítání, místo aby každé stahovalo všechno znovu.
    let loadPromise = null;
    function loadAllData() {
      if (!loadPromise) {
        loadPromise = doLoadAllData().finally(() => { loadPromise = null; });
      }
      return loadPromise;
    }

    async function doLoadAllData() {
      updateSyncBadge();
      if (!navigator.onLine || !sb) {
        loadLocalCache();
        render();
        return;
      }

      // Pokud čekají neodeslané offline změny, nejdřív je odešleme, ať je nepřepíšeme starými daty ze serveru
      if (getQueue().length > 0 && !state.isSyncing) {
        await syncQueue(false);
      }
      if (getQueue().length > 0) {
        loadLocalCache();
        render();
        return;
      }

      const mutationsAtStart = localMutations;
      try {
        // Položky stahujeme jen pro aktivní cestu – historie se dotahuje
        // až při otevření (viz loadTripItems), ať objem dat neroste s každou cestou.
        const [tagsRes, lugRes, catRes, tripsRes] = await Promise.all([
          sb.from('pack_tags').select('*'),
          sb.from('pack_luggage').select('*'),
          sb.from('pack_catalog').select('*'),
          sb.from('pack_trips').select('*')
        ]);
        for (const r of [tagsRes, lugRes, catRes, tripsRes]) {
          if (r.error) throw r.error;
        }

        const activeIds = (tripsRes.data || []).filter(t => t.is_active).map(t => t.id);
        let activeItems = [];
        if (activeIds.length > 0) {
          const itemsRes = await sb.from('pack_trip_items').select('*')
            .in('trip_id', activeIds)
            .order('created_at', { ascending: true });
          if (itemsRes.error) throw itemsRes.error;
          activeItems = itemsRes.data || [];
        }

        // Uživatel mezitím něco změnil -> data ze serveru jsou zastaralá,
        // nepoužijeme je (jeho změna se právě odesílá).
        if (localMutations !== mutationsAtStart || getQueue().length > 0 || pendingDeletes.size > 0) {
          updateSyncBadge();
          render();
          return;
        }

        const serverTripIds = new Set((tripsRes.data || []).map(t => t.id));
        const activeSet = new Set(activeIds);
        // Položky archivovaných cest, které už máme v cache, si necháme
        const keptHistoryItems = state.allTripItems.filter(i => serverTripIds.has(i.trip_id) && !activeSet.has(i.trip_id));

        state.tags = tagsRes.data || [];
        state.luggage = lugRes.data || [];
        state.catalog = catRes.data || [];
        state.trips = tripsRes.data || [];
        state.allTripItems = [...keptHistoryItems, ...activeItems];

        saveLocalCache();
        if (state.draft.luggage_ids.length === 0 && state.luggage.length > 0) {
          state.draft.luggage_ids = state.luggage.map(l => l.id);
        }
      } catch (err) {
        // Chyba při načítání -> zůstáváme u lokální cache, nic nepřepisujeme
        console.warn('Načtení dat selhalo:', err);
        loadLocalCache();
      }

      updateSyncBadge();
      render();
    }

    // Dotáhne položky jedné cesty (pro detail v historii)
    async function loadTripItems(tripId) {
      const local = state.allTripItems.filter(i => i.trip_id === tripId);
      if (local.length > 0 || !navigator.onLine || !sb) return local;
      const res = await sb.from('pack_trip_items').select('*').eq('trip_id', tripId);
      if (res.error || !res.data) return local;
      state.allTripItems.push(...res.data);
      saveLocalCache();
      return res.data;
    }

    // =========================================================
    // HLAVNÍ RENDER
    // =========================================================
    function render() {
      document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === state.tab);
      });

      const fab = document.getElementById('fabAdd');
      const main = document.getElementById('mainContent');

      if (state.tab === 'pack') {
        fab.classList.toggle('hidden', !state.activeTrip);
        main.innerHTML = renderPackTab();
        bindPackEvents();
      } else if (state.tab === 'new') {
        fab.classList.add('hidden');
        main.innerHTML = renderNewTripTab();
        bindNewTripEvents();
      } else if (state.tab === 'catalog') {
        fab.classList.toggle('hidden', state.catalogSubTab !== 'items');
        main.innerHTML = renderCatalogTab();
        bindCatalogEvents();
      } else if (state.tab === 'history') {
        fab.classList.add('hidden');
        main.innerHTML = renderHistoryTab();
        bindHistoryEvents();
      }
    }

    // =========================================================
    // TAB 1: BALENÍ (AKTIVNÍ CESTA)
    // =========================================================
    function renderPackTab() {
      const trip = state.activeTrip;
      if (!trip) {
        return `
          <div class="card empty">
            <div class="big-ico">🧳</div>
            <h3>Žádná aktivní cesta</h3>
            <p>Naplň si Katalog nebo rovnou naklikej novou dovolenou.</p>
            <div style="display:flex;gap:8px;justify-content:center;margin-top:14px;">
              <button class="btn btn-primary" onclick="switchTab('new')">✨ Nová cesta</button>
              <button class="btn btn-soft" onclick="switchTab('catalog')">📋 Katalog</button>
            </div>
          </div>`;
      }

      const activePool = state.activeItems.filter(i => i.status !== 'skipped');
      const packedCount = activePool.filter(i => i.status === 'packed').length;
      const totalCount = activePool.length;
      const pct = totalCount ? Math.round((packedCount / totalCount) * 100) : 0;

      const tripTagChips = (trip.selected_tag_ids || []).map(id => getTagName(id)).filter(Boolean)
        .sort((a, b) => a.localeCompare(b, 'cs'))
        .map(n => `<span class="badge">${esc(n)}</span>`).join('');

      // Postup po zavazadlech (bez úkolů a vynechaných věcí)
      const lugStats = new Map();
      activePool.filter(i => !i.is_task).forEach(i => {
        const k = i.luggage_id || '';
        if (!lugStats.has(k)) lugStats.set(k, { done: 0, total: 0 });
        const st = lugStats.get(k);
        st.total++;
        if (i.status === 'packed') st.done++;
      });
      const lugOrder = [...state.luggage.map(l => l.id), ''];
      const lugProgressHtml = lugStats.size === 0 ? '' : `
        <div class="lug-progress">
          ${lugOrder.filter(id => lugStats.has(id)).map(id => {
            const st = lugStats.get(id);
            const done = st.done === st.total;
            return `<button class="lug-chip ${done ? 'done' : ''}" data-lugjump="1">${esc(getLuggageName(id || null))} ${st.done}/${st.total}${done ? ' ✓' : ''}</button>`;
          }).join('')}
        </div>`;

      return `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
            <div>
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <h2 style="margin:0;font-size:20px;color:var(--text);">${esc(trip.title)}</h2>
                ${trip.is_return_mode ? `<span class="badge badge-wash">🏠 Zpátky domů</span>` : ''}
              </div>
              <div style="font-size:13px;color:var(--text-muted);margin-top:3px;">
                ${trip.days} ${daysLabel(trip.days)} ${trip.can_wash ? '• 🧺 Pračka' : ''}
              </div>
            </div>
            <button class="btn btn-soft btn-sm" id="tripMenuBtn">⚙️ Cesta</button>
          </div>

          ${tripTagChips ? `<div class="chips" style="margin-top:8px;">${tripTagChips}</div>` : ''}

          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;color:var(--text);">
            <span>Sbaleno ${packedCount} z ${totalCount}</span>
            <span>${pct} %</span>
          </div>
          ${lugProgressHtml}
        </div>

        <div class="segment" style="margin-bottom:10px;">
          <button class="${state.packView === 'category' ? 'active' : ''}" data-view="category">Podle kategorií</button>
          <button class="${state.packView === 'luggage' ? 'active' : ''}" data-view="luggage">Podle zavazadel</button>
        </div>

        <div class="chips" style="margin-bottom:8px;">
          <button class="chip chip-sm ${state.packFilter === 'all' ? 'active' : ''}" data-filter="all">Vše (${totalCount})</button>
          <button class="chip chip-sm ${state.packFilter === 'todo' ? 'active' : ''}" data-filter="todo">Zbývá (${totalCount - packedCount})</button>
          <button class="chip chip-sm ${state.packFilter === 'prep' ? 'active' : ''}" data-filter="prep">Koupit / Vyprat</button>
          <button class="chip chip-sm ${state.packFilter === 'skipped' ? 'active' : ''}" data-filter="skipped">Neberu (${state.activeItems.length - totalCount})</button>
        </div>

        <div class="field" style="margin-bottom:6px;">
          <input type="search" id="packSearch" placeholder="🔍 Hledat v seznamu…" value="${esc(state.packSearch)}" autocomplete="off" enterkeyhint="search" />
        </div>

        <div id="packList">${renderPackListHtml()}</div>
      `;
    }

    function renderPackListHtml() {
      const q = normalize(state.packSearch.trim());
      const filtered = state.activeItems.filter(i => {
        if (state.packFilter === 'all') return i.status !== 'skipped';
        if (state.packFilter === 'todo') return i.status === 'todo' || i.status === 'to_buy' || i.status === 'to_wash';
        if (state.packFilter === 'prep') return i.status === 'to_buy' || i.status === 'to_wash';
        if (state.packFilter === 'skipped') return i.status === 'skipped';
        return true;
      }).filter(i => !q || normalize(i.name).includes(q) || normalize(i.category).includes(q));

      const groups = new Map();
      filtered.forEach(item => {
        const key = state.packView === 'category'
          ? (item.is_task ? '⚡ Před odjezdem' : (item.category || 'Ostatní'))
          : (item.is_task ? '⚡ Úkoly před odjezdem' : getLuggageName(item.luggage_id));
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(item);
      });

      const statusOrder = { to_buy: 0, to_wash: 1, todo: 2, packed: 3, skipped: 4 };
      groups.forEach(arr => arr.sort((a, b) => (statusOrder[a.status] ?? 2) - (statusOrder[b.status] ?? 2) || a.name.localeCompare(b.name, 'cs')));

      let listHtml = '';
      if (filtered.length === 0) {
        listHtml = `<div class="empty"><p>${q ? 'Nic takového v seznamu není.' : 'V tomto filtru nic není.'}</p></div>`;
      } else {
        const sortedKeys = Array.from(groups.keys()).sort((a, b) => {
          if (a.startsWith('⚡')) return -1;
          if (b.startsWith('⚡')) return 1;
          return a.localeCompare(b, 'cs');
        });

        sortedKeys.forEach(key => {
          const items = groups.get(key);
          const doneInGroup = items.filter(x => x.status === 'packed').length;
          listHtml += `
            <div class="group-header">
              <span>${esc(key)}</span>
              <span style="color:var(--text-muted);font-weight:600;">${doneInGroup}/${items.length}</span>
            </div>`;
          items.forEach(item => {
            const isPacked = item.status === 'packed';
            const badges = [];
            if (item.status === 'to_buy') badges.push(`<span class="badge badge-buy">🛒 Koupit</span>`);
            if (item.status === 'to_wash') badges.push(`<span class="badge badge-wash">🫧 Vyprat</span>`);
            if (item.status === 'skipped') badges.push(`<span class="badge badge-skip">Skryto</span>`);
            if (item.is_task) badges.push(`<span class="badge badge-task">Úkol</span>`);
            if (!item.is_task && state.packView === 'category') {
              badges.push(`<span class="badge">${esc(getLuggageName(item.luggage_id))}</span>`);
            }
            if (!item.is_task && state.packView === 'luggage') {
              badges.push(`<span class="badge">${esc(item.category)}</span>`);
            }

            listHtml += `
              <div class="item-row ${isPacked ? 'packed' : ''}" data-row-id="${item.id}">
                <button class="check-btn ${isPacked ? 'checked' : ''}" data-action="toggle" data-id="${item.id}">
                  ${isPacked ? '✓' : ''}
                </button>
                <div class="item-main">
                  <div class="item-name">${esc(item.name)}</div>
                  ${badges.length ? `<div class="item-meta">${badges.join('')}</div>` : ''}
                </div>
                ${!item.is_task ? `
                  <div class="qty-ctrl">
                    <button data-action="dec" data-id="${item.id}">−</button>
                    <span>${item.quantity}</span>
                    <button data-action="inc" data-id="${item.id}">+</button>
                  </div>` : ''}
                <button class="more-btn" data-action="menu" data-id="${item.id}">⋮</button>
              </div>`;
          });
        });
      }

      return listHtml;
    }

    function bindPackEvents() {
      document.querySelectorAll('[data-view]').forEach(b => b.onclick = () => {
        state.packView = b.dataset.view;
        render();
      });
      document.querySelectorAll('[data-filter]').forEach(b => b.onclick = () => {
        state.packFilter = b.dataset.filter;
        render();
      });

      const tripMenuBtn = document.getElementById('tripMenuBtn');
      if (tripMenuBtn) tripMenuBtn.onclick = openTripMenuModal;

      document.querySelectorAll('[data-lugjump]').forEach(b => b.onclick = () => {
        state.packView = 'luggage';
        render();
      });

      // Hledání překresluje jen seznam, ať pole neztratí fokus a klávesnice nezmizí
      const searchEl = document.getElementById('packSearch');
      if (searchEl) searchEl.oninput = () => {
        state.packSearch = searchEl.value;
        document.getElementById('packList').innerHTML = renderPackListHtml();
        bindPackListEvents();
      };

      bindPackListEvents();
    }

    function bindPackListEvents() {
      // Ťuknutí kamkoliv na řádek = odškrtnout (kromě tlačítek počtu a menu)
      document.querySelectorAll('[data-row-id]').forEach(row => {
        row.onclick = (e) => {
          if (e.target.closest('[data-action]')) return;
          const btn = row.querySelector('[data-action="toggle"]');
          if (btn) btn.click();
        };
      });

      document.querySelectorAll('#packList [data-action]').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const id = btn.dataset.id;
          const action = btn.dataset.action;
          const item = state.activeItems.find(x => x.id === id);
          if (!item) return;

          if (action === 'toggle') {
            const nextStatus = item.status === 'packed' ? 'todo' : 'packed';
            item.status = nextStatus;
            haptic(nextStatus === 'packed' ? 15 : 8);
            render();
            enqueueOp({ op: 'update', table: 'pack_trip_items', id, payload: { status: nextStatus } });
          } else if (action === 'inc') {
            item.quantity += 1;
            render();
            enqueueOp({ op: 'update', table: 'pack_trip_items', id, payload: { quantity: item.quantity } });
          } else if (action === 'dec' && item.quantity > 1) {
            item.quantity -= 1;
            render();
            enqueueOp({ op: 'update', table: 'pack_trip_items', id, payload: { quantity: item.quantity } });
          } else if (action === 'menu') {
            openTripItemModal(item);
          }
        };
      });
    }

    function openTripMenuModal() {
      const trip = state.activeTrip;
      openModal(`
        <div class="modal-head">
          <h3>Možnosti cesty</h3>
          <button class="btn btn-ghost" onclick="closeModal()">✕</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <button class="btn btn-soft btn-block" id="btnEditTrip">
            ✏️ Upravit název a parametry cesty
          </button>
          <button class="btn btn-soft btn-block" id="btnShareTrip">
            📤 Sdílet seznam (text)
          </button>
          <button class="btn btn-soft btn-block" id="btnReturnMode">
            🔄 Balím zpátky domů (odškrtnout nespotřební věci)
          </button>
          <button class="btn btn-primary btn-block" id="btnArchiveTrip">
            📦 Ukončit cestu a přesunout do historie
          </button>
          <button class="btn btn-danger btn-block" id="btnDeleteTrip">
            🗑️ Smazat cestu úplně
          </button>
        </div>
      `);

      document.getElementById('btnEditTrip').onclick = () => openEditTripModal(trip);
      document.getElementById('btnShareTrip').onclick = () => { closeModal(); shareTrip(trip); };

      document.getElementById('btnReturnMode').onclick = async () => {
        if (!await askConfirm('Odškrtnout sbalené věci pro cestu zpět domů? Úkoly a spotřební věci zůstanou vynechané.', { okText: 'Odškrtnout' })) return;
        const toReset = state.activeItems.filter(i => i.status === 'packed' && !i.is_task && !i.is_consumable);
        const idsToReset = toReset.map(i => i.id);
        toReset.forEach(i => i.status = 'todo');
        trip.is_return_mode = true;

        if (idsToReset.length > 0) {
          enqueueOp({ op: 'update', table: 'pack_trip_items', ids: idsToReset, payload: { status: 'todo' } });
        }
        enqueueOp({ op: 'update', table: 'pack_trips', id: trip.id, payload: { is_return_mode: true } });
        closeModal();
        render();
        showToast('Přepnuto na balení zpátky domů', {
          label: 'Vrátit',
          run: () => {
            toReset.forEach(i => i.status = 'packed');
            trip.is_return_mode = false;
            if (idsToReset.length > 0) {
              enqueueOp({ op: 'update', table: 'pack_trip_items', ids: idsToReset, payload: { status: 'packed' } });
            }
            enqueueOp({ op: 'update', table: 'pack_trips', id: trip.id, payload: { is_return_mode: false } });
            render();
          }
        });
      };

      document.getElementById('btnArchiveTrip').onclick = () => {
        trip.is_active = false;
        enqueueOp({ op: 'update', table: 'pack_trips', id: trip.id, payload: { is_active: false } });
        closeModal();
        showToast('Cesta přesunuta do historie');
        render();
      };

      document.getElementById('btnDeleteTrip').onclick = async () => {
        if (!await askConfirm(`Smazat cestu „${trip.title}“ včetně celého seznamu? Tohle nejde vrátit.`, { okText: 'Smazat', danger: true })) return;
        state.trips = state.trips.filter(t => t.id !== trip.id);
        state.allTripItems = state.allTripItems.filter(i => i.trip_id !== trip.id);
        enqueueOp({ op: 'delete', table: 'pack_trips', id: trip.id });
        closeModal();
        showToast('Cesta smazána');
        render();
      };
    }

    // Seznam jako prostý text: přes systémové sdílení (WhatsApp, Messenger, mail…),
    // jinak zkopírovat do schránky
    function buildTripText(trip, onlyRemaining) {
      const items = state.allTripItems.filter(i => i.trip_id === trip.id && i.status !== 'skipped')
        .filter(i => !onlyRemaining || i.status !== 'packed');
      const groups = new Map();
      items.forEach(i => {
        const k = i.is_task ? '⚡ Před odjezdem' : (i.category || 'Ostatní');
        if (!groups.has(k)) groups.set(k, []);
        groups.get(k).push(i);
      });
      const keys = Array.from(groups.keys()).sort((a, b) => a.startsWith('⚡') ? -1 : b.startsWith('⚡') ? 1 : a.localeCompare(b, 'cs'));
      let out = `🧳 ${trip.title} (${trip.days} ${daysLabel(trip.days)})${onlyRemaining ? ' – zbývá sbalit' : ''}\n`;
      keys.forEach(k => {
        out += `\n${k.toUpperCase()}\n`;
        groups.get(k).sort((a, b) => a.name.localeCompare(b.name, 'cs')).forEach(i => {
          const mark = i.status === 'packed' ? '✅' : '⬜';
          const qty = !i.is_task && i.quantity > 1 ? ` ${i.quantity}×` : '';
          const note = i.status === 'to_buy' ? ' (koupit)' : i.status === 'to_wash' ? ' (vyprat)' : '';
          out += `${mark} ${i.name}${qty}${note}\n`;
        });
      });
      return out.trim();
    }

    function shareTrip(trip) {
      openModal(`
        <div class="modal-head">
          <h3>Sdílet seznam</h3>
          <button class="btn btn-ghost" onclick="closeModal()">✕</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <button class="btn btn-primary btn-block" data-share="all">📋 Celý seznam</button>
          <button class="btn btn-soft btn-block" data-share="remaining">⏳ Jen co zbývá sbalit</button>
        </div>
      `);
      document.querySelectorAll('[data-share]').forEach(b => b.onclick = async () => {
        const text = buildTripText(trip, b.dataset.share === 'remaining');
        closeModal();
        try {
          if (navigator.share) {
            await navigator.share({ title: trip.title, text });
            return;
          }
        } catch (err) {
          if (err && err.name === 'AbortError') return; // uživatel sdílení zavřel
        }
        try {
          await navigator.clipboard.writeText(text);
          showToast('Seznam zkopírován do schránky');
        } catch {
          showToast('Sdílení se nepodařilo');
        }
      });
    }

    function openEditTripModal(trip) {
      openModal(`
        <div class="modal-head">
          <h3>Upravit cestu</h3>
          <button class="btn btn-ghost" onclick="closeModal()">✕</button>
        </div>
        <form id="editTripForm">
          <div class="field">
            <label class="field-label">Název cesty</label>
            <input type="text" id="etTitle" value="${esc(trip.title)}" required />
          </div>
          <div class="field">
            <label class="field-label">Délka pobytu (dny)</label>
            <div class="stepper">
              <button type="button" id="etDaysDec">▼</button>
              <input type="number" id="etDays" inputmode="numeric" min="1" max="180" value="${trip.days}" />
              <button type="button" id="etDaysInc">▲</button>
            </div>
          </div>
          <label class="checkbox-row">
            <input type="checkbox" id="etWash" ${trip.can_wash ? 'checked' : ''} />
            <span>🧺 Možnost prát během cesty</span>
          </label>
          <button type="submit" class="btn btn-primary btn-block">Uložit změny</button>
        </form>
      `);

      const dInput = document.getElementById('etDays');
      document.getElementById('etDaysDec').onclick = () => {
        dInput.value = Math.max(1, (parseInt(dInput.value) || 1) - 1);
      };
      document.getElementById('etDaysInc').onclick = () => {
        dInput.value = Math.min(180, (parseInt(dInput.value) || 0) + 1);
      };
      dInput.onblur = () => {
        const v = parseInt(dInput.value);
        if (!v || v < 1) dInput.value = 1;
      };

      document.getElementById('editTripForm').onsubmit = (e) => {
        e.preventDefault();
        const title = document.getElementById('etTitle').value.trim() || trip.title;
        const days = Math.max(1, parseInt(dInput.value) || 1);
        const can_wash = document.getElementById('etWash').checked;
        Object.assign(trip, { title, days, can_wash });
        enqueueOp({ op: 'update', table: 'pack_trips', id: trip.id, payload: { title, days, can_wash } });
        closeModal();
        showToast('Cesta upravena');
        render();
      };
    }

    function openTripItemModal(item) {
      const lugOpts = `<option value="">📦 Nezařazeno</option>` +
        state.luggage.map(l => `<option value="${l.id}" ${item.luggage_id === l.id ? 'selected' : ''}>${esc(l.icon + ' ' + l.name)}</option>`).join('');

      openModal(`
        <div class="modal-head">
          <h3>Upravit položku</h3>
          <button class="btn btn-ghost" onclick="closeModal()">✕</button>
        </div>
        <div class="field">
          <label class="field-label">Název</label>
          <input type="text" id="editItemName" value="${esc(item.name)}" />
        </div>
        <div class="field">
          <label class="field-label">Stav položky</label>
          <div class="chips" id="statusChips">
            <button type="button" class="chip ${item.status === 'todo' ? 'active' : ''}" data-st="todo">K zabalení</button>
            <button type="button" class="chip ${item.status === 'packed' ? 'active' : ''}" data-st="packed">✓ Sbaleno</button>
            <button type="button" class="chip ${item.status === 'to_buy' ? 'active' : ''}" data-st="to_buy">🛒 Koupit</button>
            <button type="button" class="chip ${item.status === 'to_wash' ? 'active' : ''}" data-st="to_wash">🫧 Vyprat</button>
            <button type="button" class="chip ${item.status === 'skipped' ? 'active' : ''}" data-st="skipped">Tentokrát neberu</button>
          </div>
        </div>
        ${!item.is_task ? `
        <div class="field">
          <label class="field-label">Zavazadlo</label>
          <select id="editItemLug">${lugOpts}</select>
        </div>` : ''}
        <div class="field">
          <label class="field-label">Kategorie</label>
          ${categoryFieldHtml('editItemCat', item.category)}
        </div>
        <div class="row" style="margin-top:16px;">
          <button class="btn btn-danger" id="delTripItemBtn">Smazat</button>
          <button class="btn btn-primary" id="saveTripItemBtn">Uložit</button>
        </div>
      `);

      let chosenStatus = item.status;
      document.querySelectorAll('#statusChips .chip').forEach(c => c.onclick = () => {
        chosenStatus = c.dataset.st;
        document.querySelectorAll('#statusChips .chip').forEach(x => x.classList.remove('active'));
        c.classList.add('active');
      });

      document.getElementById('saveTripItemBtn').onclick = () => {
        const lugEl = document.getElementById('editItemLug');
        const payload = {
          name: document.getElementById('editItemName').value.trim() || item.name,
          status: chosenStatus,
          category: readCategory('editItemCat'),
          luggage_id: lugEl ? (lugEl.value || null) : null
        };
        const before = { name: item.name, status: item.status, category: item.category, luggage_id: item.luggage_id };
        Object.assign(item, payload);
        enqueueOp({ op: 'update', table: 'pack_trip_items', id: item.id, payload });
        closeModal();
        render();
        if (before.status !== payload.status && payload.status === 'skipped') {
          showToast(`Tentokrát neberu: ${item.name}`, {
            label: 'Vrátit',
            run: () => {
              Object.assign(item, before);
              enqueueOp({ op: 'update', table: 'pack_trip_items', id: item.id, payload: before });
              render();
            }
          });
        }
      };

      document.getElementById('delTripItemBtn').onclick = () => {
        closeModal();
        const idx = state.allTripItems.indexOf(item);
        deleteWithUndo({
          key: 'item:' + item.id,
          message: `Smazáno: ${item.name}`,
          remove: () => { state.allTripItems = state.allTripItems.filter(x => x.id !== item.id); saveLocalCache(); },
          restore: () => { state.allTripItems.splice(Math.max(0, idx), 0, item); saveLocalCache(); },
          ops: [{ op: 'delete', table: 'pack_trip_items', id: item.id }]
        });
      };
    }

    function openQuickAddModal() {
      const lugOpts = `<option value="">📦 Nezařazeno</option>` +
        state.luggage.map(l => `<option value="${l.id}">${esc(l.icon + ' ' + l.name)}</option>`).join('');

      openModal(`
        <div class="modal-head">
          <h3>Přidat do aktuální cesty</h3>
          <button class="btn btn-ghost" onclick="closeModal()">✕</button>
        </div>
        <form id="quickAddForm">
          <div class="field">
            <label class="field-label">Název položky</label>
            <input type="text" id="qaName" required placeholder="Např. Sluneční brýle" />
          </div>
          <div class="row">
            <div class="field">
              <label class="field-label">Kategorie</label>
              ${categoryFieldHtml('qaCat', 'Ostatní')}
            </div>
            <div class="field" style="max-width:90px;">
              <label class="field-label">Počet</label>
              <input type="number" id="qaQty" value="1" min="1" />
            </div>
          </div>
          <div class="field">
            <label class="field-label">Zavazadlo</label>
            <select id="qaLug">${lugOpts}</select>
          </div>
          <label class="checkbox-row">
            <input type="checkbox" id="qaTask" />
            <span>Je to úkol před odjezdem</span>
          </label>
          <label class="checkbox-row">
            <input type="checkbox" id="qaSaveCatalog" checked />
            <span>Uložit i do hlavního katalogu pro příště</span>
          </label>
          <button type="submit" class="btn btn-primary btn-block">Přidat do seznamu</button>
        </form>
      `);

      document.getElementById('quickAddForm').onsubmit = (e) => {
        e.preventDefault();
        const name = document.getElementById('qaName').value.trim();
        const category = readCategory('qaCat');
        const is_task = document.getElementById('qaTask').checked;
        const quantity = is_task ? 1 : Math.max(1, parseInt(document.getElementById('qaQty').value) || 1);
        const luggage_id = is_task ? null : (document.getElementById('qaLug').value || null);
        const saveCat = document.getElementById('qaSaveCatalog').checked;

        let catalog_item_id = null;
        if (saveCat) {
          catalog_item_id = makeId();
          const catRow = {
            id: catalog_item_id, name, category, default_luggage_id: luggage_id,
            is_task, is_consumable: false, qty_mode: 'fixed', qty_param: quantity,
            qty_extra: 0, wash_cap: null, tag_ids: [], match_all_tags: false
          };
          state.catalog.push(catRow);
          enqueueOp({ op: 'insert', table: 'pack_catalog', payload: catRow });
        }

        const itemRow = {
          id: makeId(),
          trip_id: state.activeTrip.id,
          catalog_item_id, name, category, luggage_id, quantity, is_task,
          is_consumable: false, status: 'todo', created_at: new Date().toISOString()
        };
        state.allTripItems.push(itemRow);
        enqueueOp({ op: 'insert', table: 'pack_trip_items', payload: itemRow });
        closeModal();
        showToast('Položka přidána');
        render();
      };
    }

    // =========================================================
    // TAB 2: NOVÁ CESTA
    // =========================================================
    function renderNewTripTab() {
      const d = state.draft;
      const previewItems = state.catalog.filter(item => matchesTags(item, d.tag_ids));

      const groupedTags = new Map();
      state.tags.forEach(t => {
        const g = t.group_name || 'Ostatní';
        if (!groupedTags.has(g)) groupedTags.set(g, []);
        groupedTags.get(g).push(t);
      });

      let tagsHtml = '';
      if (state.tags.length === 0) {
        tagsHtml = `<p style="font-size:13px;color:var(--text-muted);margin:0;">Zatím nemáš žádné tagy. Přidej si je v Katalogu → Tagy.</p>`;
      } else {
        groupedTags.forEach((arr, group) => {
          tagsHtml += `
            <div style="margin-bottom:10px;">
              <div class="field-label">${esc(group)}</div>
              <div class="chips">
                ${arr.map(t => `<button type="button" class="chip ${d.tag_ids.includes(t.id) ? 'active' : ''}" data-dtag="${t.id}">${esc(t.name)}</button>`).join('')}
              </div>
            </div>`;
        });
      }

      const lugHtml = state.luggage.length === 0
        ? `<p style="font-size:13px;color:var(--text-muted);margin:0;">Zatím nemáš žádná zavazadla (Katalog → Zavazadla).</p>`
        : `<div class="chips">${state.luggage.map(l =>
            `<button type="button" class="chip ${d.luggage_ids.includes(l.id) ? 'active' : ''}" data-dlug="${l.id}">${esc(l.icon + ' ' + l.name)}</button>`
          ).join('')}</div>`;

      return `
        <div class="card">
          <h2 style="margin:0 0 14px;color:var(--text);font-size:19px;">Naplánovat novou cestu</h2>
          <div class="field">
            <label class="field-label">Název cesty</label>
            <input type="text" id="newTitle" value="${esc(d.title)}" placeholder="Např. Itálie u moře, Víkend na horách..." />
          </div>
          <div class="field">
            <label class="field-label">Délka pobytu</label>
            <div style="display:flex;align-items:center;gap:10px;">
              <div class="stepper">
                <button type="button" id="daysDecBtn" aria-label="Ubrat den">▼</button>
                <input type="number" id="newDaysNum" inputmode="numeric" min="1" max="180" value="${d.days}" />
                <button type="button" id="daysIncBtn" aria-label="Přidat den">▲</button>
              </div>
              <span id="daysWord" style="font-weight:700;color:var(--text);">${daysLabel(d.days)}</span>
            </div>
          </div>
          <label class="checkbox-row">
            <input type="checkbox" id="newWash" ${d.can_wash ? 'checked' : ''} />
            <span>🧺 Možnost prát během cesty</span>
          </label>
        </div>

        <div class="card">
          <label class="field-label">Dostupná zavazadla pro tuto cestu</label>
          ${lugHtml}
        </div>

        <div class="card">
          <div style="font-weight:800;color:var(--text);margin-bottom:10px;">Parametry cesty (tagy)</div>
          ${tagsHtml}
        </div>

        <button class="btn btn-primary btn-block" id="generateTripBtn" style="padding:14px;font-size:16px;">
          ✨ Vygenerovat seznam (${previewItems.length} položek)
        </button>
      `;
    }

    function bindNewTripEvents() {
      const titleEl = document.getElementById('newTitle');
      const numEl = document.getElementById('newDaysNum');
      const wordEl = document.getElementById('daysWord');
      const washEl = document.getElementById('newWash');

      titleEl.oninput = () => state.draft.title = titleEl.value;

      const setDays = (v, updateInput = true) => {
        const clamped = Math.min(180, Math.max(1, v));
        state.draft.days = clamped;
        if (updateInput) numEl.value = clamped;
        wordEl.textContent = daysLabel(clamped);
      };

      document.getElementById('daysDecBtn').onclick = () => setDays((parseInt(numEl.value) || 1) - 1);
      document.getElementById('daysIncBtn').onclick = () => setDays((parseInt(numEl.value) || 0) + 1);

      numEl.oninput = () => {
        if (numEl.value === '') return;
        const parsed = parseInt(numEl.value);
        if (!isNaN(parsed) && parsed >= 1) {
          state.draft.days = Math.min(180, parsed);
          wordEl.textContent = daysLabel(state.draft.days);
        }
      };
      numEl.onblur = () => {
        const parsed = parseInt(numEl.value);
        setDays(isNaN(parsed) ? 1 : parsed, true);
      };

      washEl.onchange = () => state.draft.can_wash = washEl.checked;

      document.querySelectorAll('[data-dtag]').forEach(btn => btn.onclick = () => {
        const id = btn.dataset.dtag;
        const idx = state.draft.tag_ids.indexOf(id);
        if (idx >= 0) state.draft.tag_ids.splice(idx, 1);
        else state.draft.tag_ids.push(id);
        render();
      });

      document.querySelectorAll('[data-dlug]').forEach(btn => btn.onclick = () => {
        const id = btn.dataset.dlug;
        const idx = state.draft.luggage_ids.indexOf(id);
        if (idx >= 0) state.draft.luggage_ids.splice(idx, 1);
        else state.draft.luggage_ids.push(id);
        render();
      });

      document.getElementById('generateTripBtn').onclick = async () => {
        const finalDays = Math.max(1, parseInt(numEl.value) || state.draft.days || 1);
        state.draft.days = finalDays;
        const title = state.draft.title.trim() || `Cesta (${new Date().toLocaleDateString('cs-CZ')})`;

        if (state.activeTrip) {
          if (!await askConfirm(`Máš rozpracovanou cestu „${state.activeTrip.title}“. Přesunout ji do historie a založit novou?`, { okText: 'Založit novou' })) return;
          const oldId = state.activeTrip.id;
          state.activeTrip.is_active = false;
          enqueueOp({ op: 'update', table: 'pack_trips', id: oldId, payload: { is_active: false } });
        }

        const newTripId = makeId();
        const newTrip = {
          id: newTripId,
          title,
          days: finalDays,
          can_wash: state.draft.can_wash,
          selected_tag_ids: [...state.draft.tag_ids],
          selected_luggage_ids: [...state.draft.luggage_ids],
          is_active: true,
          is_return_mode: false,
          created_at: new Date().toISOString()
        };
        state.trips.unshift(newTrip);

        const matched = state.catalog.filter(item => matchesTags(item, state.draft.tag_ids));
        let newRows = [];
        if (matched.length > 0) {
          const rows = matched.map(item => ({
            id: makeId(),
            trip_id: newTripId,
            catalog_item_id: item.id,
            name: item.name,
            category: item.category,
            luggage_id: item.is_task ? null : (state.draft.luggage_ids.includes(item.default_luggage_id) ? item.default_luggage_id : null),
            quantity: calcQuantity(item, finalDays, state.draft.can_wash),
            status: 'todo',
            is_task: item.is_task,
            is_consumable: item.is_consumable,
            created_at: new Date().toISOString()
          }));
          state.allTripItems.push(...rows);
          newRows = rows;
        }
        enqueueOp({ op: 'create_trip', trip: newTrip, items: newRows });

        state.draft.title = '';
        state.tab = 'pack';
        showToast(`Seznam vytvořen (${matched.length} položek)`);
        render();
      };
    }

    // =========================================================
    // TAB 3: KATALOG (POLOŽKY / TAGY / ZAVAZADLA)
    // =========================================================
    function renderCatalogItemsHtml() {
      const q = state.catalogSearch.trim().toLowerCase();
      const list = state.catalog.filter(i =>
        !q || i.name.toLowerCase().includes(q) || i.category.toLowerCase().includes(q)
      );

      if (list.length === 0) {
        return `
          <div class="card empty">
            <div class="big-ico">📋</div>
            <h3>${q ? 'Nic nenalezeno' : 'Katalog je zatím prázdný'}</h3>
            <p>${q ? 'Zkus jiný hledaný výraz.' : 'Klikni na zelené <strong>+</strong> vpravo dole a přidej si první položku.'}</p>
          </div>`;
      }

      return list.map(item => {
        const tagBadges = (item.tag_ids || []).length === 0
          ? `<span class="badge">Vždy</span>`
          : (item.tag_ids || []).map(id => getTagName(id)).filter(Boolean)
              .sort((a, b) => a.localeCompare(b, 'cs'))
              .map(n => `<span class="badge">${esc(n)}</span>`).join('') +
            (item.match_all_tags && item.tag_ids.length > 1 ? `<span class="badge badge-task">Všechny tagy</span>` : '');

        return `
          <div class="item-row" style="cursor:pointer;" data-edit-cat="${item.id}">
            <div class="item-main">
              <div class="item-name">${esc(item.name)}</div>
              <div class="item-meta">
                <span class="badge">${esc(item.category)}</span>
                <span class="badge">${esc(formatFormula(item))}</span>
                ${!item.is_task && item.default_luggage_id ? `<span class="badge">${esc(getLuggageName(item.default_luggage_id))}</span>` : ''}
                ${item.is_consumable ? `<span class="badge badge-buy">Spotřební</span>` : ''}
                ${tagBadges}
              </div>
            </div>
            <span style="color:var(--text-muted);font-size:16px;">✎</span>
          </div>`;
      }).join('');
    }

    function bindCatalogItemClicks() {
      document.querySelectorAll('[data-edit-cat]').forEach(el => el.onclick = () => {
        const item = state.catalog.find(x => x.id === el.dataset.editCat);
        if (item) openCatalogItemModal(item);
      });
    }

    function renderCatalogTab() {
      let body = '';
      if (state.catalogSubTab === 'items') {
        body = `
          <div class="field">
            <input type="text" id="catSearch" value="${esc(state.catalogSearch)}" placeholder="Hledat v katalogu..." />
          </div>
          <div id="catItemsList">${renderCatalogItemsHtml()}</div>`;
      } else if (state.catalogSubTab === 'tags') {
        body = `
          <div class="card">
            <form id="addTagForm">
              <div class="field">
                <label class="field-label">Skupina</label>
                <select id="tagGroupSelect">${buildGroupSelectOptions('Aktivity')}</select>
                <input type="text" id="tagGroupNew" class="hidden" placeholder="Název nové skupiny..." style="margin-top:8px;" />
              </div>
              <div class="field">
                <label class="field-label">Název tagu</label>
                <input type="text" id="tagName" placeholder="Např. Léto, Hory..." required />
              </div>
              <button type="submit" class="btn btn-primary btn-block">+ Přidat tag</button>
            </form>
          </div>`;

        if (state.tags.length === 0) {
          body += `<div class="empty"><p>Zatím žádné tagy.</p></div>`;
        } else {
          const grouped = new Map();
          state.tags.forEach(t => {
            if (!grouped.has(t.group_name)) grouped.set(t.group_name, []);
            grouped.get(t.group_name).push(t);
          });
          grouped.forEach((arr, grp) => {
            body += `<div class="group-header"><span>${esc(grp)}</span></div><div class="chips">`;
            arr.forEach(t => {
              body += `<button type="button" class="chip" data-edit-tag="${t.id}" title="Klikni pro úpravu">
                ${esc(t.name)} <span style="opacity:0.5;font-size:11px;margin-left:3px;">✎</span>
              </button>`;
            });
            body += `</div>`;
          });
        }
      } else if (state.catalogSubTab === 'luggage') {
        body = `
          <div class="card">
            <form id="addLugForm">
              <div class="row">
                <div class="field" style="max-width:74px;">
                  <label class="field-label">Ikona</label>
                  <input type="text" id="lugIcon" value="🎒" required />
                </div>
                <div class="field">
                  <label class="field-label">Název zavazadla</label>
                  <input type="text" id="lugName" placeholder="Např. Příruční batoh, Kufr" required />
                </div>
              </div>
              <button type="submit" class="btn btn-primary btn-block">+ Přidat zavazadlo</button>
            </form>
          </div>`;

        if (state.luggage.length === 0) {
          body += `<div class="empty"><p>Zatím žádná zavazadla.</p></div>`;
        } else {
          state.luggage.forEach(l => {
            body += `
              <div class="item-row" style="cursor:pointer;" data-edit-lug="${l.id}">
                <div class="item-main"><div class="item-name">${esc(l.icon + ' ' + l.name)}</div></div>
                <span style="color:var(--text-muted);font-size:16px;">✎</span>
              </div>`;
          });
        }
      }

      return `
        <div class="segment" style="margin-bottom:12px;">
          <button class="${state.catalogSubTab === 'items' ? 'active' : ''}" data-csub="items">Položky (${state.catalog.length})</button>
          <button class="${state.catalogSubTab === 'tags' ? 'active' : ''}" data-csub="tags">Tagy (${state.tags.length})</button>
          <button class="${state.catalogSubTab === 'luggage' ? 'active' : ''}" data-csub="luggage">Zavazadla (${state.luggage.length})</button>
        </div>
        ${body}
      `;
    }

    function bindCatalogEvents() {
      document.querySelectorAll('[data-csub]').forEach(b => b.onclick = () => {
        state.catalogSubTab = b.dataset.csub;
        render();
      });

      const searchEl = document.getElementById('catSearch');
      if (searchEl) {
        searchEl.oninput = () => {
          state.catalogSearch = searchEl.value;
          document.getElementById('catItemsList').innerHTML = renderCatalogItemsHtml();
          bindCatalogItemClicks();
        };
      }
      bindCatalogItemClicks();

      const groupSel = document.getElementById('tagGroupSelect');
      const groupNew = document.getElementById('tagGroupNew');
      if (groupSel && groupNew) {
        groupSel.onchange = () => {
          const isNew = groupSel.value === '__new__';
          groupNew.classList.toggle('hidden', !isNew);
          groupNew.required = isNew;
          if (isNew) groupNew.focus();
        };
      }

      const addTagForm = document.getElementById('addTagForm');
      if (addTagForm) addTagForm.onsubmit = (e) => {
        e.preventDefault();
        const group_name = groupSel.value === '__new__'
          ? (groupNew.value.trim() || 'Ostatní')
          : groupSel.value;
        const name = document.getElementById('tagName').value.trim();
        if (!name) return;
        const row = { id: makeId(), group_name, name, sort_order: 0 };
        state.tags.push(row);
        enqueueOp({ op: 'insert', table: 'pack_tags', payload: row });
        showToast('Tag přidán');
        render();
      };

      document.querySelectorAll('[data-edit-tag]').forEach(b => b.onclick = () => {
        const tag = state.tags.find(x => x.id === b.dataset.editTag);
        if (tag) openEditTagModal(tag);
      });

      const addLugForm = document.getElementById('addLugForm');
      if (addLugForm) addLugForm.onsubmit = (e) => {
        e.preventDefault();
        const icon = document.getElementById('lugIcon').value.trim() || '🎒';
        const name = document.getElementById('lugName').value.trim();
        if (!name) return;
        const row = { id: makeId(), icon, name, sort_order: state.luggage.length + 1 };
        state.luggage.push(row);
        enqueueOp({ op: 'insert', table: 'pack_luggage', payload: row });
        showToast('Zavazadlo přidáno');
        render();
      };

      document.querySelectorAll('[data-edit-lug]').forEach(el => el.onclick = () => {
        const lug = state.luggage.find(x => x.id === el.dataset.editLug);
        if (lug) openEditLuggageModal(lug);
      });
    }

    function openEditTagModal(tag) {
      openModal(`
        <div class="modal-head">
          <h3>Upravit tag</h3>
          <button class="btn btn-ghost" onclick="closeModal()">✕</button>
        </div>
        <form id="editTagForm">
          <div class="field">
            <label class="field-label">Skupina</label>
            <select id="etgSelect">${buildGroupSelectOptions(tag.group_name)}</select>
            <input type="text" id="etgNew" class="hidden" placeholder="Název nové skupiny..." style="margin-top:8px;" />
          </div>
          <div class="field">
            <label class="field-label">Název tagu</label>
            <input type="text" id="etgName" value="${esc(tag.name)}" required />
          </div>
          <div class="row" style="margin-top:16px;">
            <button type="button" class="btn btn-danger" id="etgDelete">Smazat</button>
            <button type="submit" class="btn btn-primary">Uložit</button>
          </div>
        </form>
      `);

      const sel = document.getElementById('etgSelect');
      const inpNew = document.getElementById('etgNew');
      sel.onchange = () => {
        const isNew = sel.value === '__new__';
        inpNew.classList.toggle('hidden', !isNew);
        inpNew.required = isNew;
        if (isNew) inpNew.focus();
      };

      document.getElementById('etgDelete').onclick = () => {
        closeModal();
        deleteWithUndo({
          key: 'tag:' + tag.id,
          message: `Tag „${tag.name}“ smazán`,
          remove: () => { state.tags = state.tags.filter(t => t.id !== tag.id); saveLocalCache(); },
          restore: () => { state.tags.push(tag); saveLocalCache(); },
          ops: [{ op: 'delete', table: 'pack_tags', id: tag.id }]
        });
      };

      document.getElementById('editTagForm').onsubmit = (e) => {
        e.preventDefault();
        const group_name = sel.value === '__new__' ? (inpNew.value.trim() || 'Ostatní') : sel.value;
        const name = document.getElementById('etgName').value.trim();
        if (!name) return;
        tag.group_name = group_name;
        tag.name = name;
        enqueueOp({ op: 'update', table: 'pack_tags', id: tag.id, payload: { group_name, name } });
        closeModal();
        showToast('Tag upraven');
        render();
      };
    }

    function openEditLuggageModal(lug) {
      openModal(`
        <div class="modal-head">
          <h3>Upravit zavazadlo</h3>
          <button class="btn btn-ghost" onclick="closeModal()">✕</button>
        </div>
        <form id="editLugForm">
          <div class="row">
            <div class="field" style="max-width:74px;">
              <label class="field-label">Ikona</label>
              <input type="text" id="elIcon" value="${esc(lug.icon)}" required />
            </div>
            <div class="field">
              <label class="field-label">Název zavazadla</label>
              <input type="text" id="elName" value="${esc(lug.name)}" required />
            </div>
          </div>
          <div class="row" style="margin-top:16px;">
            <button type="button" class="btn btn-danger" id="elDelete">Smazat</button>
            <button type="submit" class="btn btn-primary">Uložit</button>
          </div>
        </form>
      `);

      document.getElementById('elDelete').onclick = () => {
        closeModal();
        deleteWithUndo({
          key: 'lug:' + lug.id,
          message: `Zavazadlo „${lug.name}“ smazáno`,
          remove: () => { state.luggage = state.luggage.filter(l => l.id !== lug.id); saveLocalCache(); },
          restore: () => { state.luggage.push(lug); saveLocalCache(); },
          ops: [{ op: 'delete', table: 'pack_luggage', id: lug.id }]
        });
      };

      document.getElementById('editLugForm').onsubmit = (e) => {
        e.preventDefault();
        const icon = document.getElementById('elIcon').value.trim() || '🎒';
        const name = document.getElementById('elName').value.trim();
        if (!name) return;
        lug.icon = icon;
        lug.name = name;
        enqueueOp({ op: 'update', table: 'pack_luggage', id: lug.id, payload: { icon, name } });
        closeModal();
        showToast('Zavazadlo upraveno');
        render();
      };
    }

    function openCatalogItemModal(existing = null) {
      const it = existing || {
        name: '', category: 'Oblečení', default_luggage_id: '', is_task: false, is_consumable: false,
        qty_mode: 'fixed', qty_param: 1, qty_extra: 0, wash_cap: '', tag_ids: [], match_all_tags: false
      };

      const lugOpts = `<option value="">📦 Nezařazeno</option>` +
        state.luggage.map(l => `<option value="${l.id}" ${it.default_luggage_id === l.id ? 'selected' : ''}>${esc(l.icon + ' ' + l.name)}</option>`).join('');

      const selectedTags = new Set(it.tag_ids || []);
      const sortedTags = [...state.tags].sort((a, b) => a.name.localeCompare(b.name, 'cs'));

      openModal(`
        <div class="modal-head">
          <h3>${existing ? 'Upravit položku' : 'Nová položka do katalogu'}</h3>
          <button class="btn btn-ghost" onclick="closeModal()">✕</button>
        </div>
        <form id="catItemForm">
          <div class="field">
            <label class="field-label">Název</label>
            <input type="text" id="ciName" value="${esc(it.name)}" required placeholder="Např. Spodní prádlo, Pas, Vynést koš" />
          </div>
          <div class="field">
            <label class="field-label">Kategorie</label>
            ${categoryFieldHtml('ciCat', it.category)}
          </div>
          <label class="checkbox-row">
            <input type="checkbox" id="ciTask" ${it.is_task ? 'checked' : ''} />
            <span>⚡ Úkol před odjezdem (bez počtu a zavazadla)</span>
          </label>
          <div id="ciPhysBlock" class="${it.is_task ? 'hidden' : ''}">
            <div class="field">
              <label class="field-label">Výchozí zavazadlo</label>
              <select id="ciLug">${lugOpts}</select>
            </div>
            <div class="field">
              <label class="field-label">Vzorec pro počet kusů</label>
              <select id="ciMode">
                <option value="fixed" ${it.qty_mode === 'fixed' ? 'selected' : ''}>Fixní počet</option>
                <option value="per_day" ${it.qty_mode === 'per_day' ? 'selected' : ''}>Na každý den (N × počet + rezerva)</option>
                <option value="per_x_days" ${it.qty_mode === 'per_x_days' ? 'selected' : ''}>1 ks na každých X dní (+ rezerva)</option>
              </select>
            </div>
            <div class="row">
              <div class="field">
                <label class="field-label" id="ciParamLabel">Počet / X dní</label>
                <input type="number" id="ciParam" value="${it.qty_param}" min="1" />
              </div>
              <div class="field">
                <label class="field-label">Rezerva (+ ks)</label>
                <input type="number" id="ciExtra" value="${it.qty_extra || 0}" min="0" />
              </div>
              <div class="field">
                <label class="field-label">Max při praní</label>
                <input type="number" id="ciWashCap" value="${it.wash_cap || ''}" min="1" placeholder="–" />
              </div>
            </div>
            <label class="checkbox-row">
              <input type="checkbox" id="ciCons" ${it.is_consumable ? 'checked' : ''} />
              <span>Spotřební věc (neřešit při balení zpátky domů)</span>
            </label>
          </div>

          <div class="field">
            <label class="field-label">Kdy se zobrazí (prázdné = Vždy)</label>
            <div class="chips" id="ciTags">
              ${sortedTags.length === 0 ? '<span style="font-size:12px;color:var(--text-muted);">Zatím nemáš žádné tagy</span>' :
                sortedTags.map(t => `<button type="button" class="chip chip-sm ${selectedTags.has(t.id) ? 'active' : ''}" data-ctag="${t.id}">${esc(t.name)}</button>`).join('')}
            </div>
          </div>

          <label class="checkbox-row">
            <input type="checkbox" id="ciMatchAll" ${it.match_all_tags ? 'checked' : ''} />
            <span>Musí platit VŠECHNY zvolené tagy (AND)</span>
          </label>

          <div class="row" style="margin-top:14px;">
            ${existing ? `<button type="button" class="btn btn-danger" id="ciDeleteBtn">Smazat</button>` : ''}
            <button type="submit" class="btn btn-primary">Uložit do katalogu</button>
          </div>
        </form>
      `);

      document.getElementById('ciTask').onchange = (e) => {
        document.getElementById('ciPhysBlock').classList.toggle('hidden', e.target.checked);
      };

      document.querySelectorAll('#ciTags [data-ctag]').forEach(btn => btn.onclick = () => {
        const id = btn.dataset.ctag;
        if (selectedTags.has(id)) { selectedTags.delete(id); btn.classList.remove('active'); }
        else { selectedTags.add(id); btn.classList.add('active'); }
      });

      if (existing) {
        document.getElementById('ciDeleteBtn').onclick = () => {
          closeModal();
          deleteWithUndo({
            key: 'cat:' + existing.id,
            message: `Smazáno z katalogu: ${existing.name}`,
            remove: () => { state.catalog = state.catalog.filter(c => c.id !== existing.id); saveLocalCache(); },
            restore: () => { state.catalog.push(existing); saveLocalCache(); },
            ops: [{ op: 'delete', table: 'pack_catalog', id: existing.id }]
          });
        };
      }

      document.getElementById('catItemForm').onsubmit = (e) => {
        e.preventDefault();
        const is_task = document.getElementById('ciTask').checked;
        const washCapVal = document.getElementById('ciWashCap').value;
        const payload = {
          name: document.getElementById('ciName').value.trim(),
          category: readCategory('ciCat'),
          is_task,
          is_consumable: is_task ? false : document.getElementById('ciCons').checked,
          default_luggage_id: is_task ? null : (document.getElementById('ciLug').value || null),
          qty_mode: is_task ? 'fixed' : document.getElementById('ciMode').value,
          qty_param: is_task ? 1 : Math.max(1, parseInt(document.getElementById('ciParam').value) || 1),
          qty_extra: is_task ? 0 : Math.max(0, parseInt(document.getElementById('ciExtra').value) || 0),
          wash_cap: (!is_task && washCapVal) ? Math.max(1, parseInt(washCapVal)) : null,
          tag_ids: Array.from(selectedTags),
          match_all_tags: document.getElementById('ciMatchAll').checked
        };

        if (existing) {
          Object.assign(existing, payload);
          enqueueOp({ op: 'update', table: 'pack_catalog', id: existing.id, payload });
        } else {
          const row = { id: makeId(), ...payload };
          state.catalog.push(row);
          enqueueOp({ op: 'insert', table: 'pack_catalog', payload: row });
        }
        closeModal();
        showToast('Uloženo');
        render();
      };
    }

    // =========================================================
    // TAB 4: HISTORIE (FUNGUJE I OFFLINE)
    // =========================================================
    function renderHistoryTab() {
      const archived = state.trips.filter(t => !t.is_active);
      if (archived.length === 0) {
        return `<div class="card empty"><div class="big-ico">🗂️</div><h3>Historie je prázdná</h3><p>Ukončené cesty se objeví tady a můžeš je kdykoliv znovu použít jako šablonu.</p></div>`;
      }

      return archived.map(t => {
        const dt = new Date(t.created_at).toLocaleDateString('cs-CZ');
        const tags = (t.selected_tag_ids || []).map(id => getTagName(id)).filter(Boolean)
          .sort((a, b) => a.localeCompare(b, 'cs'))
          .map(n => `<span class="badge">${esc(n)}</span>`).join('');
        return `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
              <div>
                <div style="font-weight:800;font-size:16px;color:var(--text);">${esc(t.title)}</div>
                <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${dt} • ${t.days} ${daysLabel(t.days)} ${t.can_wash ? '• 🧺 Pračka' : ''}</div>
              </div>
              <button class="btn btn-soft btn-sm" data-reuse="${t.id}">♻️ Použít</button>
            </div>
            ${tags ? `<div class="chips" style="margin-top:8px;">${tags}</div>` : ''}
            <div style="display:flex;gap:8px;margin-top:10px;">
              <button class="btn btn-ghost btn-sm" data-view-hist="${t.id}">Zobrazit seznam</button>
              <button class="btn btn-ghost btn-sm" style="color:var(--danger);" data-del-hist="${t.id}">Smazat</button>
            </div>
          </div>`;
      }).join('');
    }

    function bindHistoryEvents() {
      document.querySelectorAll('[data-reuse]').forEach(b => b.onclick = () => {
        const t = state.trips.find(x => x.id === b.dataset.reuse);
        if (!t) return;
        state.draft = {
          title: t.title,
          days: t.days,
          can_wash: t.can_wash,
          tag_ids: [...(t.selected_tag_ids || [])],
          luggage_ids: [...(t.selected_luggage_ids || [])]
        };
        switchTab('new');
        showToast('Šablona načtena do Nové cesty');
      });

      document.querySelectorAll('[data-view-hist]').forEach(b => b.onclick = async () => {
        const t = state.trips.find(x => x.id === b.dataset.viewHist);
        if (!t) return;
        const items = (await loadTripItems(t.id))
          .filter(i => i.status !== 'skipped')
          .sort((a, b) => a.category.localeCompare(b.category, 'cs') || a.name.localeCompare(b.name, 'cs'));

        const rows = items.map(i =>
          `<div style="display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid var(--border);font-size:14px;">
            <span>${i.status === 'packed' ? '✅' : '⬜'} ${esc(i.name)}</span>
            <strong>${i.is_task ? 'Úkol' : i.quantity + '×'}</strong>
          </div>`
        ).join('') || '<p>Žádné položky.</p>';

        openModal(`
          <div class="modal-head">
            <h3>${esc(t.title)}</h3>
            <button class="btn btn-ghost" onclick="closeModal()">✕</button>
          </div>
          ${rows}
        `);
      });

      document.querySelectorAll('[data-del-hist]').forEach(b => b.onclick = async () => {
        const ht = state.trips.find(x => x.id === b.dataset.delHist);
        if (!await askConfirm(`Smazat cestu „${ht ? ht.title : ''}“ z historie? Tohle nejde vrátit.`, { okText: 'Smazat', danger: true })) return;
        const id = b.dataset.delHist;
        state.trips = state.trips.filter(t => t.id !== id);
        state.allTripItems = state.allTripItems.filter(i => i.trip_id !== id);
        enqueueOp({ op: 'delete', table: 'pack_trips', id });
        render();
      });
    }

    // =========================================================
    // NAVIGACE, AUTH A SÍŤOVÉ UDÁLOSTI
    // =========================================================
    function switchTab(tab) {
      state.tab = tab;
      render();
    }

    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.onclick = () => switchTab(btn.dataset.tab);
    });

    document.getElementById('fabAdd').onclick = () => {
      if (state.tab === 'pack') openQuickAddModal();
      else if (state.tab === 'catalog') openCatalogItemModal(null);
    };

    document.getElementById('syncStatusBtn').onclick = () => {
      if (!navigator.onLine) {
        showToast('Jsi offline. Změny se uloží a odešlou po připojení.');
      } else {
        syncQueue(true);
      }
    };

    document.getElementById('authToggleBtn').onclick = () => {
      state.isSignUp = !state.isSignUp;
      document.getElementById('authSubmitBtn').textContent = state.isSignUp ? 'Vytvořit účet' : 'Přihlásit se';
      document.getElementById('authToggleBtn').textContent = state.isSignUp ? 'Už máš účet? Přihlásit se' : 'Nemáš účet? Registrovat se';
      document.getElementById('authError').textContent = '';
    };

    document.getElementById('authForm').onsubmit = async (e) => {
      e.preventDefault();
      if (!navigator.onLine || !sb) {
        document.getElementById('authError').textContent = 'Pro první přihlášení potřebuješ připojení k internetu.';
        return;
      }
      const email = document.getElementById('authEmail').value.trim();
      const password = document.getElementById('authPass').value;
      const errEl = document.getElementById('authError');
      errEl.textContent = '';

      const res = state.isSignUp
        ? await sb.auth.signUp({ email, password })
        : await sb.auth.signInWithPassword({ email, password });

      if (res.error) {
        errEl.textContent = res.error.message;
      } else if (state.isSignUp) {
        showToast('Účet vytvořen! Pokud máš zapnuté potvrzení e-mailu, zkontroluj schránku.');
      }
    };

    document.getElementById('logoutBtn').onclick = async () => {
      flushPendingDeletes();
      if (getQueue().length > 0 && !await askConfirm('Máš neodeslané offline změny. Když se teď odhlásíš, ztratí se. Opravdu se odhlásit?', { okText: 'Odhlásit', danger: true })) return;
      localStorage.removeItem(CACHE_KEY);
      localStorage.removeItem(QUEUE_KEY);
      if (sb && navigator.onLine) await sb.auth.signOut();
      state.user = null;
      showAppOrAuth();
    };

    function showAppOrAuth() {
      const loggedIn = !!state.user;
      document.getElementById('authView').classList.toggle('hidden', loggedIn);
      document.getElementById('appView').classList.toggle('hidden', !loggedIn);
      updateSyncBadge();
    }

    // Automatická synchronizace po obnovení připojení nebo návratu do aplikace
    window.addEventListener('online', () => {
      updateSyncBadge();
      if (state.user) syncQueue(true);
    });
    window.addEventListener('offline', () => {
      updateSyncBadge();
      showToast('Offline režim – změny se ukládají lokálně');
    });
    document.addEventListener('visibilitychange', () => {
      // Appka jde na pozadí -> čekající smazání hned odešleme, ať se neztratí
      if (document.visibilityState === 'hidden') flushPendingDeletes();
      // Po návratu do appky odešleme čekající změny a dotáhneme novinky
      // (např. z jiného zařízení) – nejvýš jednou za 30 s.
      if (document.visibilityState === 'visible' && navigator.onLine && state.user) {
        const now = Date.now();
        if (now - (window._lastVisibleLoad || 0) > 30000) {
          window._lastVisibleLoad = now;
          loadAllData();
        } else {
          syncQueue(false);
        }
      }
    });

    // Start aplikace (okamžitě zobrazí lokální cache, pokud existuje)
    (async function initApp() {
      const hasCache = loadLocalCache();
      if (hasCache && state.user) {
        showAppOrAuth();
        render();
      }

      if (sb) {
        sb.auth.onAuthStateChange((event, session) => {
          // Úvodní relaci (INITIAL_SESSION) a obnovu tokenu řeší getSession níže,
          // tady reagujeme jen na skutečné přihlášení – jinak se data stahovala dvakrát.
          if (event === 'INITIAL_SESSION' || event === 'TOKEN_REFRESHED') return;
          if (session?.user) {
            const isNewLogin = state.user?.id !== session.user.id;
            state.user = session.user;
            showAppOrAuth();
            if (isNewLogin) loadAllData();
          } else if (navigator.onLine) {
            state.user = null;
            showAppOrAuth();
          }
        });

        try {
          const { data } = await sb.auth.getSession();
          if (data?.session?.user) {
            state.user = data.session.user;
            showAppOrAuth();
            loadAllData();
          } else if (!hasCache || navigator.onLine) {
            state.user = null;
            showAppOrAuth();
          }
        } catch {
          // Offline při startu -> zůstaneme na lokální cache
          showAppOrAuth();
        }
      } else {
        showAppOrAuth();
      }
    })();

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  </script>
</body>
</html>
