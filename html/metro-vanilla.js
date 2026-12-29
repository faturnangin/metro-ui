/* ==========================================================================
   Metro UI — Zero-Dependency Vanilla JS Helper for Plain HTML Docs
   Supports:
     Theme (light/dark), Depth (flat/flat3d), Blur (on/off), 8 Palettes,
     Sidebar collapse & mobile drawer, Search (Ctrl/⌘ K), Popover,
     Tabs, Switch, Accordion, Collapsible, Dropdown, Carousel,
     Interactive Calendar, Slider readout, Approval Cards, Modals, Toast.
   ========================================================================== */

(function () {
  const root = document.documentElement;
  let toastTimer = null;

  function showToast(msg) {
    let el = document.getElementById('metro-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'metro-toast';
      el.className = 'metro-toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.innerHTML =
      '<span style="display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;border-radius:9999px;background:rgba(52,211,153,.2);color:#34d399;font-size:11px">✓</span>' +
      '<span></span>';
    el.lastElementChild.textContent = msg;
    el.style.display = 'inline-flex';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.style.display = 'none';
    }, 2600);
  }

  function syncControls() {
    const depth = root.getAttribute('data-depth') === 'flat' ? 'flat' : 'flat3d';
    const blur = root.getAttribute('data-blur') === 'off' ? 'off' : 'on';
    const palette = root.getAttribute('data-palette') || 'blue';

    document.querySelectorAll('[data-status-label]').forEach((el) => {
      el.textContent = `${depth === 'flat' ? 'Flat' : 'Flat 3D'} · Blur ${blur === 'on' ? 'On' : 'Off'}`;
    });

    document.querySelectorAll('[data-depth-btn]').forEach((btn) => {
      const active = btn.dataset.depthBtn === depth;
      btn.classList.toggle('metro-btn-primary', active);
      btn.classList.toggle('metro-btn-secondary', !active);
      btn.setAttribute('aria-pressed', String(active));
    });

    document.querySelectorAll('[data-blur-btn]').forEach((btn) => {
      const active = btn.dataset.blurBtn === blur;
      btn.classList.toggle('metro-btn-primary', active);
      btn.classList.toggle('metro-btn-secondary', !active);
      btn.setAttribute('aria-pressed', String(active));
    });

    document.querySelectorAll('[data-blur-toggle-label]').forEach((el) => {
      el.textContent = blur === 'on' ? 'Blur: On' : 'Blur: Off';
    });

    document.querySelectorAll('[data-palette-btn]').forEach((btn) => {
      const active = btn.dataset.paletteBtn === palette;
      btn.style.outline = active ? '2px solid var(--ink)' : 'none';
      btn.style.outlineOffset = active ? '1px' : '0';
    });
  }

  const STORAGE_KEYS = {
    theme: 'metro-ui-theme',
    depth: 'metro-ui-depth',
    blur: 'metro-ui-blur',
    palette: 'metro-ui-palette',
  };

  function savePref(key, val) {
    try { localStorage.setItem(key, val); } catch (e) {}
  }

  function restorePrefs() {
    try {
      const t = localStorage.getItem(STORAGE_KEYS.theme);
      const d = localStorage.getItem(STORAGE_KEYS.depth);
      const b = localStorage.getItem(STORAGE_KEYS.blur);
      const p = localStorage.getItem(STORAGE_KEYS.palette);
      if (t) root.setAttribute('data-theme', t);
      if (d) root.setAttribute('data-depth', d);
      if (b) root.setAttribute('data-blur', b);
      if (p) root.setAttribute('data-palette', p);
    } catch (e) {}
  }

  window.MetroUI = {
    setTheme(theme) {
      root.setAttribute('data-theme', theme);
      savePref(STORAGE_KEYS.theme, theme);
      showToast(`Switched to ${theme} mode.`);
    },
    toggleTheme() {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      savePref(STORAGE_KEYS.theme, next);
      showToast(`Switched to ${next} mode.`);
    },
    setDepth(depth) {
      root.setAttribute('data-depth', depth);
      savePref(STORAGE_KEYS.depth, depth);
      syncControls();
      showToast(depth === 'flat3d' ? 'Flat 3D mode enabled.' : 'Flat mode enabled.');
    },
    setBlur(blur) {
      root.setAttribute('data-blur', blur);
      savePref(STORAGE_KEYS.blur, blur);
      syncControls();
      showToast(blur === 'on' ? 'Background blur enabled.' : 'Solid surfaces enabled.');
    },
    toggleBlur() {
      const next = root.getAttribute('data-blur') === 'off' ? 'on' : 'off';
      root.setAttribute('data-blur', next);
      savePref(STORAGE_KEYS.blur, next);
      syncControls();
      showToast(next === 'on' ? 'Background blur enabled.' : 'Solid surfaces enabled.');
    },
    setPalette(palette) {
      root.setAttribute('data-palette', palette);
      savePref(STORAGE_KEYS.palette, palette);
      syncControls();
      showToast(`Palette: ${palette}`);
    },
    toast: showToast,
  };

  function buildMonthCells(y, m) {
    const first = new Date(y, m, 1).getDay();
    const total = new Date(y, m + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < first; i++) {
      cells.push({ day: new Date(y, m, -first + i + 1).getDate(), muted: true, date: new Date(y, m, -first + i + 1) });
    }
    for (let d = 1; d <= total; d++) {
      cells.push({ day: d, muted: false, date: new Date(y, m, d) });
    }
    while (cells.length % 7 !== 0) {
      const n = cells.length - first - total + 1;
      cells.push({ day: n, muted: true, date: new Date(y, m + 1, n) });
    }
    return cells;
  }

  function renderCalHeader(MONTHS, YEARS, m, y) {
    return `
      <div class="flex items-center gap-1.5 mb-3">
        <button type="button" class="metro-btn-icon !w-7 !h-7 shrink-0" data-cal-prev aria-label="Previous month">‹</button>
        <select class="metro-select !py-1 !pl-2 !pr-6 !text-xs flex-1 min-w-0" data-cal-month aria-label="Month">
          ${MONTHS.map((label, idx) => `<option value="${idx}" ${idx === m ? 'selected' : ''}>${label}</option>`).join('')}
        </select>
        <select class="metro-select !py-1 !pl-2 !pr-6 !text-xs !w-20 shrink-0" data-cal-year aria-label="Year">
          ${YEARS.map((yr) => `<option value="${yr}" ${yr === y ? 'selected' : ''}>${yr}</option>`).join('')}
        </select>
        <button type="button" class="metro-btn-icon !w-7 !h-7 shrink-0" data-cal-next aria-label="Next month">›</button>
      </div>
    `;
  }

  function initCalendar(container) {
    const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const WEEKDAYS = ['Su','Mo','Tu','We','Th','Fr','Sa'];
    const YEARS = Array.from({ length: 21 }, (_, i) => 2016 + i);
    let cursor = new Date(2026, 11, 1);
    let selected = new Date(2026, 11, 27);

    function render() {
      const y = cursor.getFullYear();
      const m = cursor.getMonth();
      const cells = buildMonthCells(y, m);
      container.innerHTML =
        renderCalHeader(MONTHS, YEARS, m, y) +
        `<div class="grid grid-cols-7 gap-1 mb-1">${WEEKDAYS.map((d) => `<div class="text-center text-[0.7rem] font-medium text-[var(--ink-3)] py-1">${d}</div>`).join('')}</div>` +
        `<div class="grid grid-cols-7 gap-1">${cells.map((c) => {
          const isSel = !c.muted && selected.getFullYear() === y && selected.getMonth() === m && selected.getDate() === c.day;
          const isToday = !c.muted && y === 2026 && m === 11 && c.day === 28;
          return `<button type="button" class="metro-cal-day" ${c.muted ? 'data-muted="true" disabled' : `data-cal-day="${c.day}"`} data-selected="${isSel}" data-today="${isToday}">${c.day}</button>`;
        }).join('')}</div>`;
    }

    container.addEventListener('change', (e) => {
      if (e.target.matches('[data-cal-month]')) {
        cursor = new Date(cursor.getFullYear(), Number(e.target.value), 1);
        render();
      } else if (e.target.matches('[data-cal-year]')) {
        cursor = new Date(Number(e.target.value), cursor.getMonth(), 1);
        render();
      }
    });

    container.addEventListener('click', (e) => {
      if (e.target.closest('[data-cal-prev]')) {
        cursor = new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1);
        render();
      } else if (e.target.closest('[data-cal-next]')) {
        cursor = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1);
        render();
      } else {
        const dayBtn = e.target.closest('[data-cal-day]');
        if (dayBtn) {
          selected = new Date(cursor.getFullYear(), cursor.getMonth(), Number(dayBtn.dataset.calDay));
          render();
          showToast(`Selected ${selected.toDateString()}`);
        }
      }
    });

    render();
  }

  function initDateRangePicker(container) {
    const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const WEEKDAYS = ['Su','Mo','Tu','We','Th','Fr','Sa'];
    const YEARS = Array.from({ length: 21 }, (_, i) => 2016 + i);
    let cursor = new Date(2026, 11, 1);
    let start = new Date(2026, 11, 10);
    let end = new Date(2026, 11, 18);
    const fmt = (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    function render() {
      const y = cursor.getFullYear();
      const m = cursor.getMonth();
      const cells = buildMonthCells(y, m);
      container.innerHTML =
        renderCalHeader(MONTHS, YEARS, m, y) +
        `<div class="grid grid-cols-7 gap-0.5 mb-1">${WEEKDAYS.map((d) => `<div class="text-center text-[0.68rem] font-medium text-[var(--ink-3)] py-1">${d}</div>`).join('')}</div>` +
        `<div class="grid grid-cols-7 gap-0.5">${cells.map((c) => {
          const ts = c.date.getTime();
          const isEndPt = !c.muted && ((start && ts === start.getTime()) || (end && ts === end.getTime()));
          const inRange = !c.muted && start && end && ts > start.getTime() && ts < end.getTime();
          return `<button type="button" class="metro-cal-day" ${c.muted ? 'data-muted="true" disabled' : `data-range-day="${c.day}"`} data-selected="${Boolean(isEndPt)}" data-in-range="${Boolean(inRange)}">${c.day}</button>`;
        }).join('')}</div>` +
        `<div class="pt-2 mt-2 border-t border-[var(--line)] text-xs text-[var(--ink-2)] flex items-center justify-between"><span>${fmt(start)}</span><span class="text-[var(--ink-3)]">→</span><span>${end ? fmt(end) : 'Pick end'}</span></div>`;
    }

    container.addEventListener('change', (e) => {
      if (e.target.matches('[data-cal-month]')) { cursor = new Date(cursor.getFullYear(), Number(e.target.value), 1); render(); }
      else if (e.target.matches('[data-cal-year]')) { cursor = new Date(Number(e.target.value), cursor.getMonth(), 1); render(); }
    });

    container.addEventListener('click', (e) => {
      if (e.target.closest('[data-cal-prev]')) { cursor = new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1); render(); }
      else if (e.target.closest('[data-cal-next]')) { cursor = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1); render(); }
      else {
        const dayBtn = e.target.closest('[data-range-day]');
        if (!dayBtn) return;
        const dt = new Date(cursor.getFullYear(), cursor.getMonth(), Number(dayBtn.dataset.rangeDay));
        if (!start || (start && end)) { start = dt; end = null; }
        else if (dt < start) { end = start; start = dt; }
        else { end = dt; showToast(`Range: ${fmt(start)} → ${fmt(end)}`); }
        render();
      }
    });

    render();
  }

  function initDateTimePicker(container) {
    let selectedDate = new Date(2026, 11, 28);
    let hour = 14;
    let minute = 30;
    const calWrap = document.createElement('div');
    const timeWrap = document.createElement('div');
    timeWrap.className = 'pt-3 mt-3 border-t border-[var(--line)] space-y-2';
    container.innerHTML = '';
    container.appendChild(calWrap);
    container.appendChild(timeWrap);
    initCalendar(calWrap);

    function renderTime() {
      const hOpts = Array.from({ length: 24 }, (_, h) => `<option value="${h}" ${h === hour ? 'selected' : ''}>${String(h).padStart(2, '0')}</option>`).join('');
      const mOpts = [0,5,10,15,20,30,45,50,55].map((m) => `<option value="${m}" ${m === minute ? 'selected' : ''}>${String(m).padStart(2, '0')}</option>`).join('');
      const label = `${selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} · ${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
      timeWrap.innerHTML = `
        <div class="flex items-center gap-2">
          <span class="text-xs font-semibold text-[var(--ink-2)] w-12">Time</span>
          <select class="metro-select !py-1 !text-xs flex-1" data-dt-hour>${hOpts}</select>
          <span class="text-[var(--ink-3)] font-bold">:</span>
          <select class="metro-select !py-1 !text-xs flex-1" data-dt-min>${mOpts}</select>
        </div>
        <div class="text-[0.72rem] font-mono text-[var(--accent)]">${label}</div>
      `;
    }

    timeWrap.addEventListener('change', (e) => {
      if (e.target.matches('[data-dt-hour]')) hour = Number(e.target.value);
      if (e.target.matches('[data-dt-min]')) minute = Number(e.target.value);
      renderTime();
    });

    calWrap.addEventListener('click', (e) => {
      const dayBtn = e.target.closest('[data-cal-day]');
      if (dayBtn) {
        const y = Number(calWrap.querySelector('[data-cal-year]')?.value || 2026);
        const m = Number(calWrap.querySelector('[data-cal-month]')?.value || 11);
        selectedDate = new Date(y, m, Number(dayBtn.dataset.calDay));
        renderTime();
      }
    });

    renderTime();
  }

  function initWin8Tilt(el) {
    let glare = el.querySelector('[data-tilt-glare]');
    if (!glare) {
      glare = document.createElement('div');
      glare.dataset.tiltGlare = 'true';
      glare.style.cssText = 'pointer-events:none;position:absolute;inset:0;border-radius:var(--r-tile);opacity:0;transition:opacity 200ms;';
      el.appendChild(glare);
    }
    el.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * 7;
      const ry = (px - 0.5) * 7;
      el.style.transition = 'transform 90ms ease-out';
      el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
      glare.style.opacity = '1';
      glare.style.background = `radial-gradient(320px circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,0.16), transparent 60%)`;
    });
    el.addEventListener('pointerdown', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.transition = 'transform 70ms ease-out';
      el.style.transform = `perspective(900px) rotateX(${((0.5 - py) * 11).toFixed(2)}deg) rotateY(${((px - 0.5) * 11).toFixed(2)}deg) scale(0.968)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transition = 'transform 340ms cubic-bezier(0.1, 0.9, 0.2, 1)';
      el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)';
      glare.style.opacity = '0';
    });
  }

  function initScrollReveal() {
    const els = document.querySelectorAll('[data-metro-reveal]');
    if (!els.length || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.setAttribute('data-visible', 'true'));
      return;
    }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-visible', 'true');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach((el) => obs.observe(el));
  }

  function initTablePagination(wrap) {
    const tbody = wrap.querySelector('tbody');
    if (!tbody) return;
    const rows = Array.from(tbody.querySelectorAll('tr'));
    const info = wrap.querySelector('[data-page-info]');
    const sizeSel = wrap.querySelector('[data-page-size]');
    const numsWrap = wrap.querySelector('[data-page-nums]');
    const prevBtn = wrap.querySelector('[data-page-prev]');
    const nextBtn = wrap.querySelector('[data-page-next]');
    let page = 1;
    let pageSize = Number(wrap.dataset.pageSize || sizeSel?.value || 5);

    function render() {
      const total = rows.length;
      const totalPages = Math.max(1, Math.ceil(total / pageSize));
      page = Math.min(Math.max(1, page), totalPages);
      const start = (page - 1) * pageSize;
      const end = Math.min(start + pageSize, total);
      rows.forEach((tr, i) => {
        tr.hidden = i < start || i >= end;
      });
      if (info) info.textContent = `Showing ${total === 0 ? 0 : start + 1}–${end} of ${total}`;
      if (prevBtn) prevBtn.disabled = page <= 1;
      if (nextBtn) nextBtn.disabled = page >= totalPages;
      if (numsWrap) {
        numsWrap.innerHTML = Array.from({ length: totalPages }, (_, i) => i + 1)
          .map((n) => `<button type="button" class="metro-page-btn" data-page-num="${n}" data-active="${n === page}">${n}</button>`)
          .join('');
      }
    }

    wrap.addEventListener('click', (e) => {
      if (e.target.closest('[data-page-prev]')) { page--; render(); }
      else if (e.target.closest('[data-page-next]')) { page++; render(); }
      else {
        const numBtn = e.target.closest('[data-page-num]');
        if (numBtn) { page = Number(numBtn.dataset.pageNum); render(); }
      }
    });
    if (sizeSel) {
      sizeSel.addEventListener('change', () => {
        pageSize = Number(sizeSel.value);
        page = 1;
        render();
      });
    }
    render();
  }

  function initSearchableSelect(wrap) {
    const label = wrap.querySelector('[data-ss-label]');
    const input = wrap.querySelector('[data-ss-search]');
    const menu = wrap.querySelector('[data-dropdown-menu]');
    const items = Array.from(wrap.querySelectorAll('[data-ss-option]'));
    if (input) {
      input.addEventListener('input', () => {
        const q = input.value.toLowerCase();
        items.forEach((btn) => {
          btn.hidden = !btn.textContent.toLowerCase().includes(q);
        });
      });
    }
    wrap.addEventListener('click', (e) => {
      const opt = e.target.closest('[data-ss-option]');
      if (opt) {
        if (label) label.textContent = opt.textContent.trim();
        items.forEach((b) => {
          b.classList.toggle('!bg-[var(--accent-soft)]', b === opt);
          b.classList.toggle('!text-[var(--accent)]', b === opt);
        });
        if (menu) menu.hidden = true;
      }
    });
  }

  function initCarousel(el) {
    const slides = Array.from(el.querySelectorAll('[data-carousel-slide]'));
    const dots = Array.from(el.querySelectorAll('[data-carousel-dot]'));
    const counter = el.querySelector('[data-carousel-count]');
    let idx = 0;

    function show(n) {
      idx = (n + slides.length) % slides.length;
      slides.forEach((s, i) => (s.hidden = i !== idx));
      dots.forEach((d, i) => {
        d.style.width = i === idx ? '1.5rem' : '0.5rem';
        d.style.opacity = i === idx ? '1' : '0.35';
      });
      if (counter) counter.textContent = `${idx + 1} / ${slides.length}`;
    }

    el.addEventListener('click', (e) => {
      if (e.target.closest('[data-carousel-prev]')) show(idx - 1);
      if (e.target.closest('[data-carousel-next]')) show(idx + 1);
      const dot = e.target.closest('[data-carousel-dot]');
      if (dot) show(Number(dot.dataset.carouselDot));
    });

    show(0);
  }

  document.addEventListener('DOMContentLoaded', () => {
    restorePrefs();
    syncControls();

    document.querySelectorAll('[data-metro-calendar]').forEach(initCalendar);
    document.querySelectorAll('[data-metro-daterange]').forEach(initDateRangePicker);
    document.querySelectorAll('[data-metro-datetime]').forEach(initDateTimePicker);
    document.querySelectorAll('[data-searchable-select]').forEach(initSearchableSelect);
    document.querySelectorAll('[data-metro-table]').forEach(initTablePagination);
    document.querySelectorAll('[data-win8-tilt]').forEach(initWin8Tilt);
    initScrollReveal();
    document.querySelectorAll('[data-metro-carousel]').forEach(initCarousel);

    // Slider live readouts
    document.querySelectorAll('[data-slider-target]').forEach((input) => {
      const target = document.getElementById(input.dataset.sliderTarget);
      const unit = input.dataset.sliderUnit || '';
      const sync = () => {
        if (target) target.textContent = `${input.value}${unit}`;
      };
      input.addEventListener('input', sync);
      sync();
    });

    // Global Search Ctrl/Cmd + K
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const m = document.getElementById('search-modal');
        if (m) {
          m.hidden = false;
          const inp = m.querySelector('input');
          if (inp) inp.focus();
        }
      }
      if (e.key === 'Escape') {
        document.querySelectorAll('.metro-modal-backdrop').forEach((m) => (m.hidden = true));
      }
    });

    // Search filter
    const searchInput = document.getElementById('metro-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        const q = searchInput.value.toLowerCase();
        document.querySelectorAll('[data-search-item]').forEach((item) => {
          item.hidden = !item.textContent.toLowerCase().includes(q);
        });
      });
    }

    // Active sidebar link on click
    function setActiveNav(id) {
      document.querySelectorAll('.metro-nav-row[data-nav-id]').forEach((btn) => {
        btn.setAttribute('data-active', btn.dataset.navId === id ? 'true' : 'false');
      });
    }

    // Delegated click handler
    document.addEventListener('click', (e) => {
      // Sidebar nav highlight & mobile close
      const navLink = e.target.closest('.metro-nav-row[data-nav-id]');
      if (navLink) {
        setActiveNav(navLink.dataset.navId);
        const drawer = document.getElementById('mobile-sidebar');
        if (drawer) drawer.hidden = true;
      }

      // Close dropdowns/popovers on outside click
      if (!e.target.closest('[data-dropdown-wrap]')) {
        document.querySelectorAll('[data-dropdown-menu]').forEach((m) => (m.hidden = true));
      }
      if (!e.target.closest('#style-popover-wrap')) {
        const sp = document.getElementById('style-popover');
        if (sp) sp.hidden = true;
      }

      // Toggle style popover
      if (e.target.closest('[data-toggle-style-popover]')) {
        const sp = document.getElementById('style-popover');
        if (sp) sp.hidden = !sp.hidden;
      }

      // Dropdown trigger
      const ddTrigger = e.target.closest('[data-dropdown-trigger]');
      if (ddTrigger) {
        const wrap = ddTrigger.closest('[data-dropdown-wrap]');
        const menu = wrap && wrap.querySelector('[data-dropdown-menu]');
        if (menu) menu.hidden = !menu.hidden;
      }

      // Collapsible sidebar group
      const grpBtn = e.target.closest('[data-toggle-group]');
      if (grpBtn) {
        const target = document.getElementById(grpBtn.dataset.toggleGroup);
        const arrow = grpBtn.querySelector('[data-grp-arrow]');
        if (target) {
          target.hidden = !target.hidden;
          if (arrow) arrow.style.transform = target.hidden ? 'rotate(-90deg)' : 'rotate(0deg)';
        }
      }

      // Mobile sidebar toggle
      if (e.target.closest('[data-open-sidebar]')) {
        const drawer = document.getElementById('mobile-sidebar');
        if (drawer) drawer.hidden = false;
      }
      if (e.target.closest('[data-close-sidebar]')) {
        const drawer = document.getElementById('mobile-sidebar');
        if (drawer) drawer.hidden = true;
      }

      // Tabs
      const tab = e.target.closest('[data-metro-tab]');
      if (tab) {
        const group = tab.dataset.metroGroup;
        const target = tab.dataset.metroTab;
        document.querySelectorAll(`[data-metro-group="${group}"]`).forEach((btn) => {
          btn.setAttribute('aria-selected', btn === tab ? 'true' : 'false');
        });
        document.querySelectorAll(`[data-metro-panel-group="${group}"]`).forEach((panel) => {
          panel.hidden = panel.dataset.metroPanel !== target;
        });
      }

      // Switch
      const sw = e.target.closest('.metro-switch');
      if (sw) {
        const checked = sw.getAttribute('aria-checked') === 'true';
        sw.setAttribute('aria-checked', String(!checked));
        sw.setAttribute('data-checked', String(!checked));
      }

      // Accordion
      const acc = e.target.closest('[data-metro-accordion]');
      if (acc) {
        const panel = acc.nextElementSibling;
        const expanded = acc.getAttribute('aria-expanded') === 'true';
        acc.setAttribute('aria-expanded', String(!expanded));
        if (panel) panel.hidden = expanded;
        const icon = acc.querySelector('[data-acc-icon]');
        if (icon) icon.textContent = expanded ? '+' : '×';
      }

      // Collapsible card
      const colBtn = e.target.closest('[data-metro-collapsible]');
      if (colBtn) {
        const panel = colBtn.nextElementSibling;
        const expanded = colBtn.getAttribute('aria-expanded') === 'true';
        colBtn.setAttribute('aria-expanded', String(!expanded));
        if (panel) panel.hidden = expanded;
      }

      // Approval actions
      const actionBtn = e.target.closest('[data-approval-action]');
      if (actionBtn) {
        const card = actionBtn.closest('.metro-approval-card');
        if (!card) return;
        const action = actionBtn.dataset.approvalAction;
        const badge = card.querySelector('[data-approval-badge]');
        if (action === 'approve') {
          card.setAttribute('data-status', 'approved');
          if (badge) { badge.className = 'metro-badge metro-badge-ok'; badge.textContent = 'Approved in preview'; }
          showToast('Approved in this example. No real email was sent.');
        } else if (action === 'hold') {
          card.setAttribute('data-status', 'held');
          if (badge) { badge.className = 'metro-badge metro-badge-neutral'; badge.textContent = 'Held in drafts'; }
          showToast('Reply paused for edits in this example.');
        } else if (action === 'reject') {
          card.setAttribute('data-status', 'cancelled');
          if (badge) { badge.className = 'metro-badge metro-badge-bad'; badge.textContent = 'Cancelled'; }
          showToast('Stopped in this example. Nothing was sent.');
        }
      }

      // Copy code helper
      const copyBtn = e.target.closest('[data-copy-text]');
      if (copyBtn) {
        navigator.clipboard?.writeText(copyBtn.dataset.copyText).catch(() => {});
        showToast('Copied to clipboard.');
      }

      // Modals
      const openModal = e.target.closest('[data-open-modal]');
      if (openModal) {
        const m = document.getElementById(openModal.dataset.openModal);
        if (m) m.hidden = false;
      }
      if (e.target.closest('[data-close-modal]')) {
        const m = e.target.closest('.metro-modal-backdrop');
        if (m) m.hidden = true;
      }
      if (e.target.classList.contains('metro-modal-backdrop')) {
        e.target.hidden = true;
      }
    });
  });
})();
