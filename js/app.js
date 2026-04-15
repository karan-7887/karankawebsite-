/* ============================================================
   VoltDrive — Main Application Logic
   Shared initialization, event handlers, and global functions
   that are used across all pages.
   ============================================================ */

// ─── Global State ─────────────────────────────────────
let vehiclesData = [];

// ─── Initialize Common Elements ───────────────────────
function initApp() {
  // Theme
  Theme.init();
  Toast.init();

  // Navbar scroll behaviour
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  // Theme toggle
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => Theme.toggle());
  }

  // Mobile menu
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      navLinks.classList.toggle('open');
      const expanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', String(!expanded));
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }

  // Back to top
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('show', window.scrollY > 600);
    });
  }

  // Favorites badge
  Favorites.updateBadge();

  // Compare bar
  Compare.updateBar();

  // Scroll reveal
  ScrollReveal.init();

  // Set min date for any date inputs to today
  document.querySelectorAll('input[type="date"]').forEach(input => {
    input.min = new Date().toISOString().split('T')[0];
  });
}

// ─── Global Handler: Toggle Favorite ──────────────────
function toggleFav(vehicleId, btnEl) {
  const added = Favorites.toggle(vehicleId);
  if (btnEl) {
    btnEl.classList.toggle('active', added);
    btnEl.innerHTML = added ? '❤️' : '🤍';

    // Micro-animation
    btnEl.style.transform = 'scale(1.3)';
    setTimeout(() => { btnEl.style.transform = ''; }, 200);
  }
  // Re-render favorites page if on it
  if (typeof renderFavoritesPage === 'function') {
    renderFavoritesPage();
  }
}

// ─── Global Handler: Toggle Compare ───────────────────
function toggleCompare(vehicleId) {
  Compare.toggle(vehicleId);
  // Re-render vehicles if function exists
  if (typeof refreshVehicleCards === 'function') {
    refreshVehicleCards();
  }
  updateCompareBarItems();
}

function clearCompare() {
  Compare.clear();
  if (typeof refreshVehicleCards === 'function') {
    refreshVehicleCards();
  }
  updateCompareBarItems();
}

async function updateCompareBarItems() {
  const container = document.getElementById('compareItems');
  if (!container) return;

  if (vehiclesData.length === 0) {
    vehiclesData = await fetchVehicles();
  }

  const items = Compare.getAll();
  container.innerHTML = items.map(id => {
    const v = vehiclesData.find(v => v.id === id);
    return v ? `
      <div class="compare-item">
        ${v.name}
        <span class="remove-compare" onclick="toggleCompare('${id}')">✕</span>
      </div>
    ` : '';
  }).join('');

  const btn = document.getElementById('compareNowBtn');
  if (btn) btn.style.display = items.length === 2 ? '' : 'none';
}

// ─── Global Handler: Open Compare Modal ───────────────
async function openCompareModal() {
  const items = Compare.getAll();
  if (items.length !== 2) {
    Toast.show('Select exactly 2 vehicles to compare', 'info');
    return;
  }

  if (vehiclesData.length === 0) {
    vehiclesData = await fetchVehicles();
  }

  const v1 = vehiclesData.find(v => v.id === items[0]);
  const v2 = vehiclesData.find(v => v.id === items[1]);

  // Remove existing modal
  const existing = document.getElementById('compareModal');
  if (existing) existing.remove();

  document.body.insertAdjacentHTML('beforeend', renderCompareModal(v1, v2));
  document.body.style.overflow = 'hidden';
}

function closeCompareModal() {
  const modal = document.getElementById('compareModal');
  if (modal) {
    modal.classList.remove('show');
    setTimeout(() => modal.remove(), 300);
  }
  document.body.style.overflow = '';
}

// ─── Global Handler: Test Drive Modal ─────────────────
function openTestDriveModal(vehicleName = '') {
  // Remove existing
  const existing = document.getElementById('testDriveModal');
  if (existing) existing.remove();

  document.body.insertAdjacentHTML('beforeend', renderTestDriveModal(vehicleName));
  setTimeout(() => {
    document.getElementById('testDriveModal').classList.add('show');
    // Set min date
    const dateInput = document.getElementById('td-date');
    if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];
  }, 10);
  document.body.style.overflow = 'hidden';
}

function closeTestDriveModal() {
  const modal = document.getElementById('testDriveModal');
  if (modal) {
    modal.classList.remove('show');
    setTimeout(() => modal.remove(), 300);
  }
  document.body.style.overflow = '';
}

function handleTestDriveSubmit(e) {
  e.preventDefault();
  const formData = {
    name: document.getElementById('td-name').value,
    email: document.getElementById('td-email').value,
    phone: document.getElementById('td-phone').value,
    date: document.getElementById('td-date').value,
    vehicle: document.getElementById('td-vehicle').value
  };
  FormStore.saveTestDrive(formData);
  Toast.show('Test drive booked successfully! 🎉', 'success');
  closeTestDriveModal();
}

// ─── DOMContentLoaded ─────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initApp();
});
