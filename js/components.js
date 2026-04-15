/* ============================================================
   VoltDrive — Reusable UI Components
   Generates HTML strings for navbar, footer, vehicle cards,
   modals, and other shared UI elements.
   ============================================================ */

// ─── Navigation Bar ───────────────────────────────────
function renderNavbar(activePage = '') {
  return `
    <nav class="navbar" id="navbar" role="navigation" aria-label="Main navigation">
      <div class="container">
        <a href="index.html" class="nav-logo" aria-label="VoltDrive Home">
          <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="18" cy="18" r="16" stroke="url(#logoGrad)" stroke-width="2.5"/>
            <path d="M22 10L14 20h6l-2 8 8-12h-6l2-6z" fill="url(#logoGrad)"/>
            <defs>
              <linearGradient id="logoGrad" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                <stop stop-color="#0ea5e9"/>
                <stop offset="0.5" stop-color="#06b6d4"/>
                <stop offset="1" stop-color="#10b981"/>
              </linearGradient>
            </defs>
          </svg>
          <span class="logo-text">VoltDrive</span>
        </a>

        <div class="nav-links" id="navLinks">
          <a href="index.html" class="${activePage === 'home' ? 'active' : ''}">Home</a>
          <a href="vehicles.html" class="${activePage === 'vehicles' ? 'active' : ''}">Vehicles</a>
          <a href="about.html" class="${activePage === 'about' ? 'active' : ''}">About</a>
          <a href="contact.html" class="${activePage === 'contact' ? 'active' : ''}">Contact</a>
          <a href="favorites.html" class="${activePage === 'favorites' ? 'active' : ''}">Favorites</a>
        </div>

        <div class="nav-actions">
          <button class="theme-toggle btn-icon" id="themeToggle" aria-label="Toggle dark mode">🌙</button>
          <a href="favorites.html" class="btn-icon favorites-badge" aria-label="View favorites">
            ❤️
            <span class="badge-count" id="favBadge">0</span>
          </a>
          <button class="mobile-toggle" id="mobileToggle" aria-label="Toggle menu" aria-expanded="false">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  `;
}

// ─── Footer ───────────────────────────────────────────
function renderFooter() {
  return `
    <footer class="footer" role="contentinfo">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="index.html" class="nav-logo" aria-label="VoltDrive Home">
              <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="18" cy="18" r="16" stroke="url(#footGrad)" stroke-width="2.5"/>
                <path d="M22 10L14 20h6l-2 8 8-12h-6l2-6z" fill="url(#footGrad)"/>
                <defs>
                  <linearGradient id="footGrad" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#0ea5e9"/>
                    <stop offset="0.5" stop-color="#06b6d4"/>
                    <stop offset="1" stop-color="#10b981"/>
                  </linearGradient>
                </defs>
              </svg>
              <span class="logo-text">VoltDrive</span>
            </a>
            <p>Driving the future of sustainable mobility with cutting-edge electric vehicles designed for tomorrow.</p>
            <div class="footer-social">
              <a href="#" aria-label="Twitter">𝕏</a>
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="YouTube">▶</a>
              <a href="#" aria-label="LinkedIn">in</a>
            </div>
          </div>

          <div class="footer-col">
            <h4>Vehicles</h4>
            <a href="vehicles.html">All Models</a>
            <a href="vehicles.html?type=Sedan">Sedans</a>
            <a href="vehicles.html?type=SUV">SUVs</a>
            <a href="vehicles.html?type=Sports">Sports</a>
          </div>

          <div class="footer-col">
            <h4>Company</h4>
            <a href="about.html">About Us</a>
            <a href="about.html#timeline">Our Story</a>
            <a href="contact.html">Careers</a>
            <a href="contact.html">Press</a>
          </div>

          <div class="footer-col">
            <h4>Support</h4>
            <a href="contact.html">Contact Us</a>
            <a href="favorites.html">My Favorites</a>
            <a href="#">FAQ</a>
            <a href="#">Privacy Policy</a>
          </div>
        </div>

        <div class="footer-bottom">
          <p>© ${new Date().getFullYear()} VoltDrive. All rights reserved.</p>
          <p>Crafted with ⚡ for a sustainable future</p>
        </div>
      </div>
    </footer>
  `;
}

// ─── Vehicle Card ─────────────────────────────────────
function renderVehicleCard(vehicle, options = {}) {
  const { showCompare = false } = options;
  const isFav = Favorites.isFavorite(vehicle.id);
  const isCompared = Compare.getAll().includes(vehicle.id);

  return `
    <article class="vehicle-card reveal" data-id="${vehicle.id}" aria-label="${vehicle.name}">
      <div class="vehicle-card-image">
        <img src="${vehicle.image}" alt="${vehicle.name} - ${vehicle.type}" loading="lazy" />
        <span class="type-badge">${vehicle.type}</span>
        <button class="fav-btn ${isFav ? 'active' : ''}" 
                onclick="event.stopPropagation(); toggleFav('${vehicle.id}', this)"
                aria-label="${isFav ? 'Remove from' : 'Add to'} favorites">
          ${isFav ? '❤️' : '🤍'}
        </button>
      </div>
      <div class="vehicle-card-body" onclick="window.location.href='vehicle-detail.html?id=${vehicle.id}'">
        <h3>${vehicle.name}</h3>
        <p class="vehicle-year">${vehicle.brand} · ${vehicle.year}</p>
        <div class="vehicle-specs-row">
          <div class="spec-item">
            <div class="spec-icon">⚡</div>
            <div class="spec-value">${vehicle.specs.range} km</div>
            <div class="spec-label">Range</div>
          </div>
          <div class="spec-item">
            <div class="spec-icon">🔋</div>
            <div class="spec-value">${vehicle.specs.battery}</div>
            <div class="spec-label">Battery</div>
          </div>
          <div class="spec-item">
            <div class="spec-icon">⏱️</div>
            <div class="spec-value">${vehicle.specs.acceleration.split('(')[0]}</div>
            <div class="spec-label">0-100</div>
          </div>
        </div>
        <div class="vehicle-card-footer">
          <div class="vehicle-price">${formatPrice(vehicle.price)} <span>starting</span></div>
          <div class="vehicle-rating">⭐ ${vehicle.rating}</div>
        </div>
      </div>
      ${showCompare ? `
        <div style="padding: 0 var(--sp-6) var(--sp-4);">
          <button class="btn ${isCompared ? 'btn-primary' : 'btn-outline'}" style="width:100%; font-size: var(--fs-xs);"
                  onclick="event.stopPropagation(); toggleCompare('${vehicle.id}')">
            ${isCompared ? '✓ Comparing' : '⚖️ Compare'}
          </button>
        </div>
      ` : ''}
    </article>
  `;
}

// ─── Test Drive Modal ─────────────────────────────────
function renderTestDriveModal(vehicleName = '') {
  return `
    <div class="modal-overlay" id="testDriveModal" role="dialog" aria-modal="true" aria-label="Book a test drive">
      <div class="modal-backdrop" onclick="closeTestDriveModal()"></div>
      <div class="modal-body">
        <button class="modal-close" onclick="closeTestDriveModal()" aria-label="Close">✕</button>
        <h2>Book a Test Drive ${vehicleName ? `— ${vehicleName}` : ''}</h2>
        <form id="testDriveForm" onsubmit="handleTestDriveSubmit(event)">
          <div class="form-group">
            <label for="td-name">Full Name *</label>
            <input type="text" id="td-name" class="form-input" placeholder="John Doe" required />
          </div>
          <div class="form-group">
            <label for="td-email">Email *</label>
            <input type="email" id="td-email" class="form-input" placeholder="john@example.com" required />
          </div>
          <div class="form-group">
            <label for="td-phone">Phone</label>
            <input type="tel" id="td-phone" class="form-input" placeholder="+1 (555) 000-0000" />
          </div>
          <div class="form-group">
            <label for="td-date">Preferred Date *</label>
            <input type="date" id="td-date" class="form-input" required />
          </div>
          <input type="hidden" id="td-vehicle" value="${vehicleName}" />
          <button type="submit" class="btn btn-primary btn-lg" style="width:100%; margin-top: var(--sp-4);">
            Confirm Booking
          </button>
        </form>
      </div>
    </div>
  `;
}

// ─── Compare Modal ────────────────────────────────────
function renderCompareModal(vehicle1, vehicle2) {
  if (!vehicle1 || !vehicle2) return '';

  const specRows = [
    ['Type', vehicle1.type, vehicle2.type],
    ['Price', formatPrice(vehicle1.price), formatPrice(vehicle2.price)],
    ['Range', `${vehicle1.specs.range} km`, `${vehicle2.specs.range} km`],
    ['Battery', vehicle1.specs.battery, vehicle2.specs.battery],
    ['Charging', vehicle1.specs.charging, vehicle2.specs.charging],
    ['Top Speed', `${vehicle1.specs.topSpeed} km/h`, `${vehicle2.specs.topSpeed} km/h`],
    ['0-100 km/h', vehicle1.specs.acceleration, vehicle2.specs.acceleration],
    ['Motor', vehicle1.specs.motor, vehicle2.specs.motor],
    ['Seats', vehicle1.specs.seats, vehicle2.specs.seats],
    ['Cargo', vehicle1.specs.cargo, vehicle2.specs.cargo],
    ['Rating', `⭐ ${vehicle1.rating}`, `⭐ ${vehicle2.rating}`]
  ];

  return `
    <div class="compare-modal show" id="compareModal" role="dialog" aria-modal="true" aria-label="Compare vehicles">
      <div class="modal-backdrop" onclick="closeCompareModal()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="closeCompareModal()" aria-label="Close">✕</button>
        <h2 style="font-size: var(--fs-2xl);">Vehicle Comparison</h2>
        <table class="compare-table">
          <thead>
            <tr>
              <th>Specification</th>
              <th>${vehicle1.name}</th>
              <th>${vehicle2.name}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td></td>
              <td><img class="compare-img" src="${vehicle1.image}" alt="${vehicle1.name}" /></td>
              <td><img class="compare-img" src="${vehicle2.image}" alt="${vehicle2.name}" /></td>
            </tr>
            ${specRows.map(([label, v1, v2]) => `
              <tr>
                <td style="font-weight:600; color: var(--clr-text-muted);">${label}</td>
                <td>${v1}</td>
                <td>${v2}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ─── Back to Top Button ───────────────────────────────
function renderBackToTop() {
  return `<button class="back-to-top" id="backToTop" aria-label="Back to top" onclick="window.scrollTo({top:0,behavior:'smooth'})">↑</button>`;
}

// ─── Compare Bar ──────────────────────────────────────
function renderCompareBar() {
  return `
    <div class="compare-bar" id="compareBar" role="region" aria-label="Vehicle comparison">
      <span style="font-weight:600; font-size: var(--fs-sm);">Compare:</span>
      <div class="compare-items" id="compareItems"></div>
      <button class="btn btn-primary btn-sm" id="compareNowBtn" onclick="openCompareModal()" style="font-size: var(--fs-sm);">
        Compare Now
      </button>
      <button class="btn btn-secondary btn-sm" onclick="clearCompare()" style="font-size: var(--fs-sm);">
        Clear
      </button>
    </div>
  `;
}
