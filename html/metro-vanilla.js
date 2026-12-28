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

  window.MetroUI = {
    setTheme(theme) {
      root.setAttribute('data-theme', theme);
      showToast(`Switched to ${theme} mode.`);
    },
    toggleTheme() {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      showToast(`Switched to ${next} mode.`);
    },
    setDepth(depth) {
      root.setAttribute('data-depth', depth);
      syncControls();
      showToast(depth === 'flat3d' ? 'Flat 3D mode enabled.' : 'Flat mode enabled.');
    },
    setBlur(blur) {
      root.setAttribute('data-blur', blur);
      syncControls();
      showToast(blur === 'on' ? 'Background blur enabled.' : 'Solid surfaces enabled.');
    },
    toggleBlur() {
      const next = root.getAttribute('data-blur') === 'off' ? 'on' : 'off';
      root.setAttribute('data-blur', next);
      syncControls();
      showToast(next === 'on' ? 'Background blur enabled.' : 'Solid surfaces enabled.');
    },
    setPalette(palette) {
      root.setAttribute('data-palette', palette);
      syncControls();
      showToast(`Palette: ${palette}`);
    },
    toast: showToast,
  };

  function initCalendar(container) {
    const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const WEEKDAYS = ['Su','Mo','Tu','We','Th','Fr','Sa'];
    let cursor = new Date(2026, 11, 1);
    let selectedDay = 27;

    function render() {
      const y = cursor.getFullYear();
      const m = cursor.getMonth();
      const first = new Date(y, m, 1).getDay();
      const total = new Date(y, m + 1, 0).getDate();
      let html = `
        <div class="flex items-center justify-between mb-3">
          <button type="button" class="metro-btn-icon !w-7 !h-7" data-cal-prev aria-label="Previous month">‹</button>
          <div class="text-sm font-semibold text-[var(--ink)]">${MONTHS[m]} ${y}</div>
          <button type="button" class="metro-btn-icon !w-7 !h-7" data-cal-next aria-label="Next month">›</button>
        </div>
        <div class="grid grid-cols-7 gap-1 mb-1">
          ${WEEKDAYS.map((d) => `<div class="text-center text-[0.7rem] font-medium text-[var(--ink-3)] py-1">${d}</div>`).join('')}
        </div>
        <div class="grid grid-cols-7 gap-1">
      `;
      for (let i = 0; i < first; i++) {
        const d = new Date(y, m, -first + i + 1).getDate();
        html += `<button type="button" class="metro-cal-day" data-muted="true" disabled>${d}</button>`;
      }
      for (let d = 1; d <= total; d++) {
        const isSel = d === selectedDay;
        const isToday = y === 2026 && m === 11 && d === 28;
        html += `<button type="button" class="metro-cal-day" data-cal-day="${d}" data-selected="${isSel}" data-today="${isToday}">${d}</button>`;
      }
      html += '</div>';
      container.innerHTML = html;
    }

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
          selectedDay = Number(dayBtn.dataset.calDay);
          render();
          const dt = new Date(cursor.getFullYear(), cursor.getMonth(), selectedDay);
          showToast(`Selected ${dt.toDateString()}`);
        }
      }
    });

    render();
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
    syncControls();

    document.querySelectorAll('[data-metro-calendar]').forEach(initCalendar);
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
