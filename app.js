// ==================== CONFIGURATION & LOCAL STORAGE KEYS ====================
const ADMIN_PASSCODE = 'admin123';
const STORAGE_KEYS = {
  ROOMS: 'staybukidnon_rooms_v1',
  BOOKINGS: 'staybukidnon_bookings_v1',
  ADMIN_AUTH: 'staybukidnon_admin_auth_v1'
};

let isAdminAuthenticated = sessionStorage.getItem(STORAGE_KEYS.ADMIN_AUTH) === 'true';
let unlockedBookerRef = null;
let modifyingRef = null;

const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);
const dayAfter = new Date(today);
dayAfter.setDate(dayAfter.getDate() + 2);

const formatDateISO = (d) => d.toISOString().split('T')[0];

// ==================== DEFAULT SEED DATA ====================
const DEFAULT_ROOMS = [
  {
    id: 'rm-1',
    name: 'Tankulan Highland Suite',
    lodge: 'Manolo Heritage Inn',
    location: 'Manolo Fortich',
    price: 1850,
    maxGuests: 2,
    available: true,
    featured: true,
    amenities: ['Fast Wi-Fi', 'Hot Shower', 'Aircon', 'Free Parking'],
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'rm-2',
    name: 'Foggy Pine A-Frame Cabin',
    lodge: 'Dahilayan Mist Lodges',
    location: 'Dahilayan',
    price: 3400,
    maxGuests: 4,
    available: true,
    featured: true,
    amenities: ['Pine View Deck', 'Bonfire Pit', 'Hot Shower', 'Breakfast'],
    image: 'https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'rm-3',
    name: 'Ranch View Family Room',
    lodge: 'Communal Ridge Transient',
    location: 'Impasug-ong',
    price: 2600,
    maxGuests: 5,
    available: true,
    featured: true,
    amenities: ['Mountain View', '2 Queen Beds', 'Kitchenette', 'Parking'],
    image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'rm-4',
    name: 'Kaamulan Park Deluxe',
    lodge: 'Malaybalay Cedar Hotel',
    location: 'Malaybalay',
    price: 2100,
    maxGuests: 2,
    available: true,
    featured: true,
    amenities: ['Fiber Wi-Fi', 'Aircon', 'Coffee Bar', '24/7 Desk'],
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'rm-5',
    name: 'Del Monte Golfside Studio',
    lodge: 'Camp Phillips Traveler Lodge',
    location: 'Manolo Fortich',
    price: 1600,
    maxGuests: 2,
    available: true,
    featured: false,
    amenities: ['Wi-Fi', 'Hot Shower', 'Quiet Garden', 'Parking'],
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'rm-6',
    name: 'Alomah Ridge Barkada Loft',
    lodge: 'Dahilayan Pine Crest',
    location: 'Dahilayan',
    price: 4500,
    maxGuests: 6,
    available: false,
    featured: false,
    amenities: ['6 Guests', 'Fireplace', 'Veranda', 'Free Breakfast'],
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'rm-7',
    name: 'Atugan Valley Twin Room',
    lodge: 'Impasug-ong Pine Stop',
    location: 'Impasug-ong',
    price: 1450,
    maxGuests: 2,
    available: true,
    featured: false,
    amenities: ['Twin Beds', 'Hot Shower', 'Highway Access', 'Wi-Fi'],
    image: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'rm-8',
    name: 'Sumpong Executive King',
    lodge: 'Bukidnon Highland Suites',
    location: 'Malaybalay',
    price: 2950,
    maxGuests: 3,
    available: true,
    featured: false,
    amenities: ['King Bed', 'Work Desk', 'Smart TV', 'Breakfast'],
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=900&q=80'
  }
];

const DEFAULT_BOOKINGS = [
  {
    ref: 'SB-4108',
    pin: '1234',
    roomId: 'rm-6',
    roomName: 'Alomah Ridge Barkada Loft',
    lodge: 'Dahilayan Pine Crest',
    location: 'Dahilayan',
    checkin: formatDateISO(tomorrow),
    checkout: formatDateISO(dayAfter),
    nights: 1,
    guests: 5,
    guestName: 'Maria Clara Santos',
    guestPhone: '0917 889 2210',
    guestEmail: 'mariaclara@example.com',
    notes: 'Arriving around 2:00 PM',
    total: 4700
  }
];

let rooms = JSON.parse(localStorage.getItem(STORAGE_KEYS.ROOMS)) || JSON.parse(JSON.stringify(DEFAULT_ROOMS));
let bookings = JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKINGS)) || JSON.parse(JSON.stringify(DEFAULT_BOOKINGS));

let selectedCart = {
  roomId: null,
  checkin: formatDateISO(tomorrow),
  checkout: formatDateISO(dayAfter),
  guests: 2
};

function saveState() {
  localStorage.setItem(STORAGE_KEYS.ROOMS, JSON.stringify(rooms));
  localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
}

function resetDemoData() {
  rooms = JSON.parse(JSON.stringify(DEFAULT_ROOMS));
  bookings = JSON.parse(JSON.stringify(DEFAULT_BOOKINGS));
  selectedCart.roomId = null;
  unlockedBookerRef = null;
  saveState();
  updateBadges();
  renderFeaturedRooms();
  renderBrowseRooms();
  renderOwnerDashboard();
  renderPrivateBookerView();
  showToast('Demo rooms and bookings have been reset.');
}

// ==================== INITIALIZATION & STRICT ROLE ROUTING ====================
function init() {
  document.getElementById('hero-checkin').value = formatDateISO(tomorrow);
  document.getElementById('hero-checkout').value = formatDateISO(dayAfter);

  renderFeaturedRooms();
  renderBrowseRooms();
  updateBadges();

  const urlParams = new URLSearchParams(window.location.search);
  const wantsAdminUrl = urlParams.get('admin') === '1' || window.location.hash === '#admin';

  if (isAdminAuthenticated) {
    enterAdminMode();
  } else if (wantsAdminUrl) {
    openAdminPortal();
  } else {
    enterCustomerMode('home');
  }

  if (window.lucide) lucide.createIcons();
}

function enterCustomerMode(initialPage = 'home') {
  document.getElementById('customer-nav').classList.remove('hidden');
  document.getElementById('customer-nav').classList.add('md:flex');
  document.getElementById('mobile-menu-btn').classList.remove('hidden');
  document.getElementById('admin-nav-bar').classList.add('hidden');
  document.getElementById('brand-subtitle').textContent = 'Direct Highland Stays';
  navigate(initialPage);
}

function enterAdminMode() {
  document.getElementById('customer-nav').classList.add('hidden');
  document.getElementById('customer-nav').classList.remove('md:flex');
  document.getElementById('mobile-menu-btn').classList.add('hidden');
  document.getElementById('mobile-menu').classList.add('hidden');
  document.getElementById('admin-nav-bar').classList.remove('hidden');
  document.getElementById('brand-subtitle').textContent = 'Staff & Admin Console';
  showOnlySection('admin');
  updateAdminUIState();
}

function openAdminPortal() {
  document.getElementById('customer-nav').classList.add('hidden');
  document.getElementById('customer-nav').classList.remove('md:flex');
  document.getElementById('mobile-menu-btn').classList.add('hidden');
  document.getElementById('mobile-menu').classList.add('hidden');
  showOnlySection('admin');
  updateAdminUIState();
  if (!isAdminAuthenticated) {
    setTimeout(() => document.getElementById('admin-password-input').focus(), 50);
  }
}

function exitAdminGateToCustomer() {
  if (window.history && window.history.replaceState) {
    window.history.replaceState({}, document.title, window.location.pathname);
  }
  enterCustomerMode('home');
}

function handleBrandClick() {
  if (isAdminAuthenticated) {
    enterAdminMode();
  } else {
    exitAdminGateToCustomer();
  }
}

function showOnlySection(pageId) {
  ['home', 'browse', 'summary', 'bookings', 'admin'].forEach((p) => {
    const el = document.getElementById(`page-${p}`);
    if (el) el.classList.add('hidden');
  });
  document.getElementById(`page-${pageId}`).classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (window.lucide) lucide.createIcons();
}

function navigate(pageId) {
  if (pageId === 'admin' && !isAdminAuthenticated) {
    openAdminPortal();
    return;
  }

  if (isAdminAuthenticated && pageId !== 'admin') {
    enterAdminMode();
    return;
  }

  ['home', 'browse', 'summary', 'bookings'].forEach((p) => {
    const navBtn = document.getElementById(`nav-${p}`);
    if (navBtn) {
      navBtn.classList.remove('bg-white', 'text-emerald-800', 'shadow-sm', 'font-semibold');
      navBtn.classList.add('text-slate-600', 'hover:text-slate-900');
    }
  });

  showOnlySection(pageId);

  const activeBtn = document.getElementById(`nav-${pageId}`);
  if (activeBtn) {
    activeBtn.classList.add('bg-white', 'text-emerald-800', 'shadow-sm', 'font-semibold');
    activeBtn.classList.remove('text-slate-600', 'hover:text-slate-900');
  }

  if (pageId === 'summary') renderSummaryPage();
  if (pageId === 'bookings') renderPrivateBookerView();
  if (pageId === 'browse') renderBrowseRooms();
}

function toggleMobileMenu() {
  document.getElementById('mobile-menu').classList.toggle('hidden');
}

// ==================== ADMIN AUTHENTICATION ====================
function submitAdminLogin(e) {
  e.preventDefault();
  const entered = document.getElementById('admin-password-input').value;
  if (entered === ADMIN_PASSCODE) {
    isAdminAuthenticated = true;
    sessionStorage.setItem(STORAGE_KEYS.ADMIN_AUTH, 'true');
    document.getElementById('admin-password-input').value = '';
    document.getElementById('admin-login-error').classList.add('hidden');
    enterAdminMode();
    showToast('Logged in as Hotel Admin.');
  } else {
    document.getElementById('admin-login-error').classList.remove('hidden');
  }
}

function logoutAdmin() {
  isAdminAuthenticated = false;
  sessionStorage.removeItem(STORAGE_KEYS.ADMIN_AUTH);
  exitAdminGateToCustomer();
  showToast('Logged out of Admin Console.');
}

function updateAdminUIState() {
  const lockedView = document.getElementById('admin-locked-view');
  const unlockedView = document.getElementById('admin-unlocked-view');

  if (isAdminAuthenticated) {
    lockedView.classList.add('hidden');
    unlockedView.classList.remove('hidden');
    renderOwnerDashboard();
  } else {
    lockedView.classList.remove('hidden');
    unlockedView.classList.add('hidden');
  }
}

// ==================== HOMEPAGE SEARCH & FEATURED ====================
function handleHeroSearch(e) {
  e.preventDefault();
  const loc = document.getElementById('hero-location').value;
  const checkin = document.getElementById('hero-checkin').value;
  const checkout = document.getElementById('hero-checkout').value;
  const guests = document.getElementById('hero-guests').value;

  if (checkin) selectedCart.checkin = checkin;
  if (checkout) selectedCart.checkout = checkout;
  selectedCart.guests = parseInt(guests, 10) || 2;

  document.getElementById('filter-location').value = loc;
  document.getElementById('filter-guests').value = guests;

  navigate('browse');
  renderBrowseRooms();
}

function renderFeaturedRooms() {
  const container = document.getElementById('featured-rooms-grid');
  const featured = rooms.filter((r) => r.featured).slice(0, 4);
  container.innerHTML = featured.map((room) => createRoomCardHTML(room, true)).join('');
  if (window.lucide) lucide.createIcons();
}

// ==================== BROWSE ROOMS (CUSTOMER VIEW) ====================
function renderBrowseRooms() {
  const loc = document.getElementById('filter-location').value;
  const maxPrice = parseInt(document.getElementById('filter-price').value, 10);
  const minGuests = parseInt(document.getElementById('filter-guests').value, 10);
  const availOnly = document.getElementById('filter-available-only').checked;

  const filtered = rooms.filter((r) => {
    if (loc !== 'All' && r.location !== loc) return false;
    if (r.price > maxPrice) return false;
    if (r.maxGuests < minGuests) return false;
    if (availOnly && !r.available) return false;
    return true;
  });

  document.getElementById('browse-results-label').textContent =
    `Showing ${filtered.length} ${filtered.length === 1 ? 'room' : 'rooms'}`;

  const grid = document.getElementById('browse-rooms-grid');
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full bg-white rounded-2xl border border-slate-200 p-10 text-center">
        <p class="font-heading font-bold text-slate-800">No rooms match your filters</p>
        <p class="text-sm text-slate-500 mt-1">Try increasing your max nightly budget or clearing location filters.</p>
        <button onclick="resetFilters()" class="mt-4 px-4 py-2 bg-emerald-700 text-white rounded-xl text-sm font-semibold">Reset Filters</button>
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map((room) => createRoomCardHTML(room, false)).join('');
  if (window.lucide) lucide.createIcons();
}

function resetFilters() {
  document.getElementById('filter-location').value = 'All';
  document.getElementById('filter-price').value = '99999';
  document.getElementById('filter-guests').value = '1';
  document.getElementById('filter-available-only').checked = false;
  renderBrowseRooms();
}

function createRoomCardHTML(room, compact) {
  const badge = room.available
    ? `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-600 text-white shadow-sm"><span class="w-1.5 h-1.5 rounded-full bg-white"></span> Available</span>`
    : `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-600 text-white shadow-sm">Booked</span>`;

  const actionBtn = room.available
    ? `<button onclick="selectRoomForBooking('${room.id}')" class="bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-4 py-2 rounded-xl text-sm transition shadow-sm">Book Now</button>`
    : `<button disabled class="bg-slate-100 text-slate-400 font-semibold px-4 py-2 rounded-xl text-sm cursor-not-allowed">Unavailable</button>`;

  return `
    <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col">
      <div class="relative h-48 overflow-hidden bg-slate-200">
        <img src="${room.image}" alt="${room.name}" class="w-full h-full object-cover">
        <div class="absolute top-3 left-3">${badge}</div>
        <div class="absolute bottom-3 left-3 bg-slate-900/75 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1 rounded-lg flex items-center gap-1">
          <i data-lucide="map-pin" class="w-3 h-3 text-emerald-400"></i> ${room.location}
        </div>
      </div>
      <div class="p-5 flex-1 flex flex-col justify-between">
        <div>
          <p class="text-xs font-semibold text-emerald-700">${room.lodge}</p>
          <h3 class="font-heading font-bold text-lg text-slate-900 mt-0.5 leading-snug">${room.name}</h3>
          <p class="text-xs text-slate-500 mt-1 flex items-center gap-1">
            <i data-lucide="users" class="w-3.5 h-3.5"></i> Up to ${room.maxGuests} guests
          </p>
          ${!compact ? `
            <div class="flex flex-wrap gap-1.5 mt-3">
              ${room.amenities.map((a) => `<span class="text-[11px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-medium">${a}</span>`).join('')}
            </div>
          ` : ''}
        </div>

        <div class="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span class="font-heading font-extrabold text-xl text-slate-900">₱${room.price.toLocaleString()}</span>
            <span class="text-xs text-slate-500">/ night</span>
          </div>
          ${actionBtn}
        </div>
      </div>
    </div>
  `;
}

// ==================== ADMIN DASHBOARD (ADMIN ONLY) ====================
function renderOwnerDashboard() {
  if (!isAdminAuthenticated) return;

  const openCount = rooms.filter((r) => r.available).length;
  document.getElementById('owner-stat-open').textContent = `${openCount} / ${rooms.length}`;
  document.getElementById('owner-stat-bookings').textContent = bookings.length;

  const totalRev = bookings.reduce((sum, b) => sum + b.total, 0);
  document.getElementById('owner-stat-revenue').textContent = `₱${totalRev.toLocaleString()}`;

  const searchInput = document.getElementById('admin-search-bookings');
  const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
  const filteredBookings = bookings.filter(
    (b) =>
      b.ref.toLowerCase().includes(query) ||
      b.guestName.toLowerCase().includes(query) ||
      b.roomName.toLowerCase().includes(query)
  );

  const bookBody = document.getElementById('owner-bookings-tbody');
  if (filteredBookings.length === 0) {
    bookBody.innerHTML = `<tr><td colspan="7" class="py-6 text-center text-slate-500 text-sm">No guest reservations found.</td></tr>`;
  } else {
    bookBody.innerHTML = filteredBookings.map((b) => `
      <tr class="hover:bg-slate-50/80">
        <td class="py-3.5 px-4">
          <div class="font-mono font-bold text-emerald-800">${b.ref}</div>
          <div class="text-[11px] font-mono text-slate-400">PIN: ${b.pin}</div>
        </td>
        <td class="py-3.5 px-4">
          <div class="font-semibold text-slate-900">${b.guestName}</div>
          <div class="text-xs text-slate-500">${b.guestPhone}</div>
          <div class="text-[11px] text-slate-400">${b.guestEmail || ''}</div>
        </td>
        <td class="py-3.5 px-4">
          <div class="font-medium text-slate-800">${b.roomName}</div>
          <div class="text-xs text-slate-500">${b.location}</div>
        </td>
        <td class="py-3.5 px-4 text-xs text-slate-600">
          <div>${b.checkin} → ${b.checkout}</div>
          <div class="text-slate-400">${b.nights}n • ${b.guests} pax</div>
        </td>
        <td class="py-3.5 px-4 text-xs text-slate-500 max-w-[160px] truncate" title="${b.notes || 'None'}">
          ${b.notes || '—'}
        </td>
        <td class="py-3.5 px-4 font-bold text-slate-900">₱${b.total.toLocaleString()}</td>
        <td class="py-3.5 px-4 text-right">
          <button onclick="cancelBookingByAdmin('${b.ref}')" class="px-2.5 py-1 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-semibold">
            Cancel
          </button>
        </td>
      </tr>
    `).join('');
  }

  const invBody = document.getElementById('owner-inventory-tbody');
  invBody.innerHTML = rooms.map((room) => `
    <tr class="hover:bg-slate-50/80">
      <td class="py-3.5 px-4">
        <div class="font-semibold text-slate-900">${room.name}</div>
        <div class="text-xs text-slate-500">${room.lodge} • Max ${room.maxGuests} pax</div>
      </td>
      <td class="py-3.5 px-4 text-slate-600">${room.location}</td>
      <td class="py-3.5 px-4 font-semibold text-slate-800">₱${room.price.toLocaleString()}</td>
      <td class="py-3.5 px-4">
        ${room.available
          ? `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">Available</span>`
          : `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-100 text-rose-800">Booked</span>`
        }
      </td>
      <td class="py-3.5 px-4 text-right">
        <button onclick="toggleRoomAvailability('${room.id}')" class="px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
          room.available
            ? 'border-rose-200 text-rose-700 hover:bg-rose-50'
            : 'border-emerald-200 text-emerald-700 hover:bg-emerald-50'
        }">
          Mark as ${room.available ? 'Booked' : 'Available'}
        </button>
      </td>
    </tr>
  `).join('');
}

function toggleRoomAvailability(roomId) {
  if (!isAdminAuthenticated) return;
  const room = rooms.find((r) => r.id === roomId);
  if (!room) return;
  room.available = !room.available;
  saveState();
  renderOwnerDashboard();
  renderFeaturedRooms();
  renderBrowseRooms();
  showToast(`${room.name} marked as ${room.available ? 'Available' : 'Booked'}`);
}

function handleAddRoom(e) {
  e.preventDefault();
  if (!isAdminAuthenticated) return;

  const name = document.getElementById('new-room-name').value.trim();
  const location = document.getElementById('new-room-location').value;
  const price = parseInt(document.getElementById('new-room-price').value, 10);
  const maxGuests = parseInt(document.getElementById('new-room-guests').value, 10);
  const available = document.getElementById('new-room-status').value === 'true';
  const rawAmenities = document.getElementById('new-room-amenities').value.trim();
  const amenities = rawAmenities
    ? rawAmenities.split(',').map((s) => s.trim()).filter(Boolean)
    : ['Wi-Fi', 'Hot Shower'];

  rooms.unshift({
    id: 'rm-' + Date.now(),
    name,
    lodge: `${location} Partner Stay`,
    location,
    price,
    maxGuests,
    available,
    featured: false,
    amenities,
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80'
  });

  saveState();
  e.target.reset();
  renderOwnerDashboard();
  renderBrowseRooms();
  showToast(`Published "${name}" to live catalog!`);
}

function cancelBookingByAdmin(refCode) {
  if (!isAdminAuthenticated) return;
  const idx = bookings.findIndex((b) => b.ref === refCode);
  if (idx === -1) return;

  const canceled = bookings[idx];
  bookings.splice(idx, 1);

  const room = rooms.find((r) => r.id === canceled.roomId);
  if (room) room.available = true;

  if (unlockedBookerRef === refCode) unlockedBookerRef = null;

  saveState();
  renderOwnerDashboard();
  renderFeaturedRooms();
  renderBrowseRooms();
  showToast(`Admin canceled reservation ${refCode}. Room reopened.`);
}

// ==================== BOOKING SUMMARY (CART) ====================
function selectRoomForBooking(roomId) {
  selectedCart.roomId = roomId;
  updateBadges();
  navigate('summary');
}

function renderSummaryPage() {
  const emptyState = document.getElementById('summary-empty-state');
  const checkoutGrid = document.getElementById('summary-checkout-grid');
  const room = rooms.find((r) => r.id === selectedCart.roomId);

  if (!room) {
    emptyState.classList.remove('hidden');
    checkoutGrid.classList.add('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  checkoutGrid.classList.remove('hidden');

  document.getElementById('summary-checkin').value = selectedCart.checkin;
  document.getElementById('summary-checkout').value = selectedCart.checkout;
  document.getElementById('summary-guests').value = Math.min(selectedCart.guests, room.maxGuests);
  document.getElementById('summary-guests').max = room.maxGuests;

  recalculateSummary();
}

function recalculateSummary() {
  const room = rooms.find((r) => r.id === selectedCart.roomId);
  if (!room) return;

  const checkinVal = document.getElementById('summary-checkin').value;
  const checkoutVal = document.getElementById('summary-checkout').value;
  selectedCart.checkin = checkinVal;
  selectedCart.checkout = checkoutVal;

  const d1 = new Date(checkinVal);
  const d2 = new Date(checkoutVal);
  let nights = Math.round((d2 - d1) / (1000 * 60 * 60 * 24));

  const warning = document.getElementById('date-warning');
  if (isNaN(nights) || nights < 1) {
    nights = 1;
    warning.classList.remove('hidden');
  } else {
    warning.classList.add('hidden');
  }

  const roomSubtotal = room.price * nights;
  const serviceFee = 200;
  const grandTotal = roomSubtotal + serviceFee;

  document.getElementById('summary-room-card').innerHTML = `
    <img src="${room.image}" alt="${room.name}" class="w-full h-44 object-cover">
    <div class="p-6">
      <span class="text-xs font-bold uppercase text-emerald-700">${room.location}</span>
      <h3 class="font-heading font-bold text-xl text-slate-900 mt-0.5">${room.name}</h3>
      <p class="text-xs text-slate-500">${room.lodge} • Max ${room.maxGuests} guests</p>

      <div class="my-5 pt-4 border-t border-slate-100 space-y-2.5 text-sm">
        <div class="flex justify-between text-slate-600">
          <span>₱${room.price.toLocaleString()} × ${nights} ${nights === 1 ? 'night' : 'nights'}</span>
          <span class="font-medium text-slate-900">₱${roomSubtotal.toLocaleString()}</span>
        </div>
        <div class="flex justify-between text-slate-600">
          <span>Cleaning & Local Eco Fee</span>
          <span class="font-medium text-slate-900">₱${serviceFee.toLocaleString()}</span>
        </div>
        <div class="pt-3 border-t border-slate-200 flex justify-between items-baseline">
          <span class="font-heading font-bold text-base text-slate-900">Total Amount</span>
          <span class="font-heading font-extrabold text-2xl text-emerald-800">₱${grandTotal.toLocaleString()}</span>
        </div>
      </div>

      <button onclick="clearCart()" class="w-full text-center text-xs font-semibold text-rose-600 hover:underline">
        Remove selected room
      </button>
    </div>
  `;
}

function clearCart() {
  selectedCart.roomId = null;
  updateBadges();
  renderSummaryPage();
}

function confirmBooking(e) {
  e.preventDefault();
  const room = rooms.find((r) => r.id === selectedCart.roomId);
  if (!room) return;

  const checkinVal = document.getElementById('summary-checkin').value;
  const checkoutVal = document.getElementById('summary-checkout').value;
  const d1 = new Date(checkinVal);
  const d2 = new Date(checkoutVal);
  let nights = Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
  if (isNaN(nights) || nights < 1) nights = 1;

  const total = room.price * nights + 200;
  const refCode = 'SB-' + Math.floor(1000 + Math.random() * 9000);
  const userPin = document.getElementById('guest-pin').value.trim();

  const newBooking = {
    ref: refCode,
    pin: userPin,
    roomId: room.id,
    roomName: room.name,
    lodge: room.lodge,
    location: room.location,
    checkin: checkinVal,
    checkout: checkoutVal,
    nights,
    guests: parseInt(document.getElementById('summary-guests').value, 10) || 2,
    guestName: document.getElementById('guest-name').value.trim(),
    guestPhone: document.getElementById('guest-phone').value.trim(),
    guestEmail: document.getElementById('guest-email').value.trim(),
    notes: document.getElementById('guest-notes').value.trim(),
    total
  };

  bookings.unshift(newBooking);

  room.available = false;
  selectedCart.roomId = null;
  unlockedBookerRef = refCode;
  saveState();

  updateBadges();
  renderFeaturedRooms();
  renderBrowseRooms();

  document.getElementById('modal-ref-code').textContent = refCode;
  document.getElementById('modal-pin-code').textContent = userPin;
  document.getElementById('modal-room-summary').textContent =
    `${room.name} (${nights}n) • ₱${total.toLocaleString()}`;
  document.getElementById('confirmation-modal').classList.remove('hidden');
  e.target.reset();
}

function closeModal() {
  document.getElementById('confirmation-modal').classList.add('hidden');
  navigate('browse');
}

function closeModalAndViewBookings() {
  document.getElementById('confirmation-modal').classList.add('hidden');
  navigate('bookings');
}

// ==================== PRIVATE BOOKER PORTAL (VIEW, MODIFY & CANCEL) ====================
function handleBookerLookup(e) {
  e.preventDefault();
  const refInput = document.getElementById('booker-ref-input').value.trim().toUpperCase();
  const pinInput = document.getElementById('booker-pin-input').value.trim();

  const match = bookings.find((b) => b.ref.toUpperCase() === refInput && b.pin === pinInput);

  if (!match) {
    unlockedBookerRef = null;
    document.getElementById('booker-result-container').innerHTML = `
      <div class="bg-rose-50 border border-rose-200 rounded-2xl p-6 text-center">
        <p class="font-heading font-bold text-rose-800 text-base">Invalid Reference Code or PIN</p>
        <p class="text-xs text-rose-600 mt-1">Make sure you entered the exact Reference Code and 4-digit PIN created during booking.</p>
      </div>`;
    return;
  }

  unlockedBookerRef = match.ref;
  renderPrivateBookerView();
  showToast(`Unlocked reservation ${match.ref}`);
}

function lockBookerView() {
  unlockedBookerRef = null;
  document.getElementById('booker-ref-input').value = '';
  document.getElementById('booker-pin-input').value = '';
  renderPrivateBookerView();
  showToast('Reservation locked.');
}

function renderPrivateBookerView() {
  const container = document.getElementById('booker-result-container');
  const myBooking = bookings.find((b) => b.ref === unlockedBookerRef);

  if (!myBooking) {
    container.innerHTML = `
      <div class="bg-white rounded-2xl border border-slate-200 p-10 text-center">
        <div class="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
          <i data-lucide="lock" class="w-6 h-6"></i>
        </div>
        <p class="font-heading font-bold text-slate-800">No Booking Unlocked Yet</p>
        <p class="text-sm text-slate-500 mt-1">For your privacy, other guests' reservations are hidden. Enter your Reference Code and PIN above to view yours.</p>
      </div>`;
    if (window.lucide) lucide.createIcons();
    return;
  }

  container.innerHTML = `
    <div class="bg-white rounded-2xl border-2 border-emerald-600/30 p-6 shadow-sm space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
        <div class="flex items-center gap-2.5">
          <span class="font-mono font-extrabold text-sm px-3 py-1 rounded-lg bg-emerald-700 text-white">${myBooking.ref}</span>
          <span class="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">Verified Booker Access</span>
        </div>
        <button onclick="lockBookerView()" class="text-xs font-semibold text-slate-500 hover:text-slate-800 underline self-start sm:self-auto">
          Hide / Lock Voucher
        </button>
      </div>

      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="space-y-1.5">
          <h3 class="font-heading font-bold text-xl text-slate-900">${myBooking.roomName}</h3>
          <p class="text-xs font-medium text-emerald-700">${myBooking.lodge} • ${myBooking.location}</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-xs text-slate-600 pt-2">
            <span><strong>Booked By:</strong> ${myBooking.guestName}</span>
            <span><strong>Contact:</strong> ${myBooking.guestPhone}</span>
            <span><strong>Check-in:</strong> ${myBooking.checkin}</span>
            <span><strong>Check-out:</strong> ${myBooking.checkout} (${myBooking.nights}n)</span>
            <span><strong>Guests:</strong> ${myBooking.guests} pax</span>
            <span><strong>Private PIN:</strong> ••••</span>
          </div>
          ${myBooking.notes ? `<p class="text-xs text-slate-500 pt-1"><strong>Note:</strong> ${myBooking.notes}</p>` : ''}
        </div>

        <div class="flex sm:flex-col items-center sm:items-end justify-between gap-3 pt-4 sm:pt-0 border-t sm:border-t-0 border-slate-100">
          <div class="text-left sm:text-right">
            <span class="block text-[11px] text-slate-400 uppercase font-bold">Total Amount</span>
            <span class="font-heading font-extrabold text-2xl text-slate-900">₱${myBooking.total.toLocaleString()}</span>
          </div>
          <div class="flex flex-wrap gap-2">
            <button onclick="openModifyModal('${myBooking.ref}')" class="px-3.5 py-2 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 text-xs font-semibold transition">
              Modify Stay
            </button>
            <button onclick="cancelMyOwnBooking('${myBooking.ref}')" class="px-3.5 py-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-semibold transition">
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
  if (window.lucide) lucide.createIcons();
}

// ==================== MODIFY & CANCEL RESERVATION FLOW ====================
function openModifyModal(refCode) {
  const b = bookings.find((item) => item.ref === refCode);
  if (!b) return;

  const room = rooms.find((r) => r.id === b.roomId);
  modifyingRef = refCode;

  document.getElementById('modify-ref-label').textContent = `Ref: ${b.ref}`;
  document.getElementById('modify-room-title').textContent = `${b.roomName} — ${b.lodge} (₱${room ? room.price.toLocaleString() : 0}/night)`;
  document.getElementById('modify-checkin').value = b.checkin;
  document.getElementById('modify-checkout').value = b.checkout;
  document.getElementById('modify-guests').value = b.guests;
  document.getElementById('modify-guests').max = room ? room.maxGuests : 12;
  document.getElementById('modify-phone').value = b.guestPhone;
  document.getElementById('modify-notes').value = b.notes || '';

  previewModifyTotal();
  document.getElementById('modify-booking-modal').classList.remove('hidden');
  if (window.lucide) lucide.createIcons();
}

function closeModifyModal() {
  modifyingRef = null;
  document.getElementById('modify-booking-modal').classList.add('hidden');
}

function previewModifyTotal() {
  const b = bookings.find((item) => item.ref === modifyingRef);
  if (!b) return;
  const room = rooms.find((r) => r.id === b.roomId);
  const nightlyRate = room ? room.price : Math.max(500, Math.round((b.total - 200) / b.nights));

  const d1 = new Date(document.getElementById('modify-checkin').value);
  const d2 = new Date(document.getElementById('modify-checkout').value);
  let nights = Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
  if (isNaN(nights) || nights < 1) nights = 1;

  const updatedTotal = nightlyRate * nights + 200;
  document.getElementById('modify-nights-label').textContent =
    `${nights} ${nights === 1 ? 'night' : 'nights'} + ₱200 eco fee`;
  document.getElementById('modify-total-preview').textContent = `₱${updatedTotal.toLocaleString()}`;
}

function saveModifiedBooking(e) {
  e.preventDefault();
  const b = bookings.find((item) => item.ref === modifyingRef);
  if (!b) return;

  const room = rooms.find((r) => r.id === b.roomId);
  const nightlyRate = room ? room.price : Math.max(500, Math.round((b.total - 200) / b.nights));

  const newCheckin = document.getElementById('modify-checkin').value;
  const newCheckout = document.getElementById('modify-checkout').value;
  const d1 = new Date(newCheckin);
  const d2 = new Date(newCheckout);
  let nights = Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
  if (isNaN(nights) || nights < 1) nights = 1;

  b.checkin = newCheckin;
  b.checkout = newCheckout;
  b.nights = nights;
  b.guests = parseInt(document.getElementById('modify-guests').value, 10) || b.guests;
  b.guestPhone = document.getElementById('modify-phone').value.trim();
  b.notes = document.getElementById('modify-notes').value.trim();
  b.total = nightlyRate * nights + 200;

  saveState();
  closeModifyModal();
  renderPrivateBookerView();
  showToast(`Reservation ${b.ref} updated successfully!`);
}

function cancelMyOwnBooking(refCode) {
  const idx = bookings.findIndex((b) => b.ref === refCode);
  if (idx === -1) return;

  const canceled = bookings[idx];
  bookings.splice(idx, 1);

  const room = rooms.find((r) => r.id === canceled.roomId);
  if (room) room.available = true;

  if (unlockedBookerRef === refCode) unlockedBookerRef = null;
  saveState();
  renderPrivateBookerView();
  renderFeaturedRooms();
  renderBrowseRooms();
  showToast(`Reservation ${refCode} canceled. Room is now available again.`);
}

// ==================== UTILITIES ====================
function updateBadges() {
  const cartBadge = document.getElementById('cart-badge');
  if (selectedCart.roomId) {
    cartBadge.classList.remove('hidden');
  } else {
    cartBadge.classList.add('hidden');
  }
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-message').textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 3200);
}

window.addEventListener('DOMContentLoaded', init);