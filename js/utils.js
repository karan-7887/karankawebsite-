/* ============================================================
   VoltDrive — Utility Functions
   Reusable helpers for LocalStorage, toast notifications,
   scroll animations, and other shared functionality.
   ============================================================ */

// ─── LocalStorage Helpers ─────────────────────────────
const Storage = {
  get(key, fallback = null) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : fallback;
    } catch {
      return fallback;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('LocalStorage write failed:', e);
    }
  },

  remove(key) {
    localStorage.removeItem(key);
  }
};

// ─── Favorites Management ─────────────────────────────
const Favorites = {
  KEY: 'voltdrive_favorites',

  getAll() {
    return Storage.get(this.KEY, []);
  },

  toggle(vehicleId) {
    const favs = this.getAll();
    const idx = favs.indexOf(vehicleId);
    if (idx > -1) {
      favs.splice(idx, 1);
      Toast.show('Removed from favorites', 'info');
    } else {
      favs.push(vehicleId);
      Toast.show('Added to favorites! ❤️', 'success');
    }
    Storage.set(this.KEY, favs);
    this.updateBadge();
    return idx === -1; // true = added, false = removed
  },

  isFavorite(vehicleId) {
    return this.getAll().includes(vehicleId);
  },

  updateBadge() {
    const badge = document.querySelector('.badge-count');
    if (!badge) return;
    const count = this.getAll().length;
    badge.textContent = count;
    badge.classList.toggle('show', count > 0);
  }
};

// ─── Comparison Management ────────────────────────────
const Compare = {
  KEY: 'voltdrive_compare',

  getAll() {
    return Storage.get(this.KEY, []);
  },

  toggle(vehicleId) {
    const items = this.getAll();
    const idx = items.indexOf(vehicleId);
    if (idx > -1) {
      items.splice(idx, 1);
    } else {
      if (items.length >= 2) {
        Toast.show('You can compare up to 2 vehicles', 'error');
        return false;
      }
      items.push(vehicleId);
    }
    Storage.set(this.KEY, items);
    this.updateBar();
    return true;
  },

  clear() {
    Storage.set(this.KEY, []);
    this.updateBar();
  },

  updateBar() {
    const bar = document.querySelector('.compare-bar');
    if (!bar) return;
    const items = this.getAll();
    bar.classList.toggle('show', items.length > 0);
  }
};

// ─── Form Submissions Storage ─────────────────────────
const FormStore = {
  CONTACT_KEY: 'voltdrive_contacts',
  TEST_DRIVE_KEY: 'voltdrive_test_drives',

  saveContact(data) {
    const contacts = Storage.get(this.CONTACT_KEY, []);
    contacts.push({ ...data, id: Date.now(), date: new Date().toISOString() });
    Storage.set(this.CONTACT_KEY, contacts);
  },

  saveTestDrive(data) {
    const drives = Storage.get(this.TEST_DRIVE_KEY, []);
    drives.push({ ...data, id: Date.now(), date: new Date().toISOString() });
    Storage.set(this.TEST_DRIVE_KEY, drives);
  }
};

// ─── Toast Notifications ──────────────────────────────
const Toast = {
  container: null,

  init() {
    if (!document.querySelector('.toast-container')) {
      this.container = document.createElement('div');
      this.container.className = 'toast-container';
      this.container.setAttribute('role', 'alert');
      this.container.setAttribute('aria-live', 'polite');
      document.body.appendChild(this.container);
    } else {
      this.container = document.querySelector('.toast-container');
    }
  },

  show(message, type = 'info', duration = 3000) {
    if (!this.container) this.init();

    const icons = {
      success: '✓',
      error: '✕',
      info: 'ℹ'
    };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <span class="toast-icon">${icons[type] || icons.info}</span>
      <span>${message}</span>
    `;

    this.container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('removing');
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }
};

// ─── Scroll Reveal Animations ─────────────────────────
const ScrollReveal = {
  init() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }
};

// ─── Animated Counter ─────────────────────────────────
function animateCounter(element, target, duration = 2000, suffix = '') {
  let start = 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const current = Math.floor(eased * target);

    element.textContent = current.toLocaleString() + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

// ─── Theme Management ─────────────────────────────────
const Theme = {
  KEY: 'voltdrive_theme',

  init() {
    const saved = Storage.get(this.KEY, 'light');
    document.documentElement.setAttribute('data-theme', saved);
    this.updateIcon(saved);
  },

  toggle() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    Storage.set(this.KEY, next);
    this.updateIcon(next);
  },

  updateIcon(theme) {
    const btn = document.querySelector('.theme-toggle');
    if (btn) {
      btn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
      btn.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    }
  }
};

// ─── Data Fetching ────────────────────────────────────
async function fetchVehicles() {
  try {
    const resp = await fetch('./data/vehicles.json');
    if (!resp.ok) throw new Error('Failed to load vehicles');
    return await resp.json();
  } catch (e) {
    console.error('Error fetching vehicles:', e);
    Toast.show('Failed to load vehicle data', 'error');
    return [];
  }
}

// ─── Format Currency ──────────────────────────────────
function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(price);
}

// ─── URL Parameters ───────────────────────────────────
function getUrlParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}
