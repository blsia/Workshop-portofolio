// ============================================================================
// 1. KONFIGURASI & DATA DUMMY AWAL
// ============================================================================

// TODO: INTEGRASI SUPABASE - Isi dengan kredensial proyek Supabase Anda
const SUPABASE_URL = 'https://lzepvyqyavdusgnvhrko.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_x-hAnBLpAAltirB_l7pr0w_5REECmRj';
// const supabaseClient = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

const FALLBACK_IMAGE = 'https://placehold.co/600x400';
const DUMMY_SESSION_KEY = 'quasitor_nexus_admin_logged_in';
const DUMMY_STORAGE_KEY = 'quasitor_nexus_portfolios';

// Data dummy awal sesuai Tema Portofolio (The Quasitor's Newsroom) & Pilar
const defaultPortfolioItems = [
  {
    id: '1',
    title: 'Eksplorasi Kotlin & Compose Multiplatform untuk Aplikasi Berita',
    category: 'Android Development',
    summary: 'Membangun antarmuka aplikasi pembaca berita lintas platform dengan Jetpack Compose dan arsitektur yang rapi.',
    content: 'Catatan teknis tentang bagaimana Kotlin Multiplatform dan Compose Multiplatform mempercepat pengembangan aplikasi Android modern tanpa mengorbankan performa UI dan kebersihan kode.',
    image_url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '2',
    title: 'Membaca Ripple Effect Geopolitik & Lonjakan Harga Minyak',
    category: 'Geopolitik & Ekonomi',
    summary: 'Analisis dampak ketegangan kawasan terhadap rantai pasok global dan sektor teknologi.',
    content: 'Rangkuman berita internasional dan pola konflik geopolitik. Melatih cara pandang gambaran besar (big picture) yang juga diterapkan saat merancang arsitektur sistem agar tahan terhadap perubahan.',
    image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '3',
    title: 'Blueprint Pipeline Data untuk Aplikasi SaaS Skala Kecil',
    category: 'Data Engineering',
    summary: 'Merancang fondasi database dan alur data backend-frontend sebelum menulis baris kode pertama.',
    content: 'Dokumentasi perancangan skema data yang terstruktur agar aplikasi Android dapat berkembang seiring zaman tanpa harus merombak fondasi yang sudah dibangun.',
    image_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80'
  }
];

function loadDummyPortfolios() {
  const saved = localStorage.getItem(DUMMY_STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      // Fallback ke default jika JSON rusak
    }
  }
  localStorage.setItem(DUMMY_STORAGE_KEY, JSON.stringify(defaultPortfolioItems));
  return [...defaultPortfolioItems];
}

function saveDummyPortfolios(items) {
  localStorage.setItem(DUMMY_STORAGE_KEY, JSON.stringify(items));
}

let portfolioItems = loadDummyPortfolios();
let lastModalTrigger = null;

// ============================================================================
// 2. FUNGSI ASYNC (SIAP INTEGRASI SUPABASE)
// ============================================================================

async function fetchPortfolios() {
  // TODO: INTEGRASI SUPABASE
  // const { data, error } = await supabaseClient
  //   .from('portfolios')
  //   .select('*')
  //   .order('created_at', { ascending: false });
  // if (error) throw error;
  // return data;
  return portfolioItems;
}

async function createPortfolio(newItem) {
  // TODO: INTEGRASI SUPABASE
  // const { data, error } = await supabaseClient
  //   .from('portfolios')
  //   .insert([newItem])
  //   .select();
  // if (error) throw error;
  // return data[0];
  const created = {
    id: String(Date.now()),
    ...newItem
  };
  portfolioItems.unshift(created);
  saveDummyPortfolios(portfolioItems);
  return created;
}

async function deletePortfolio(id) {
  // TODO: INTEGRASI SUPABASE
  // const { error } = await supabaseClient
  //   .from('portfolios')
  //   .delete()
  //   .eq('id', id);
  // if (error) throw error;
  portfolioItems = portfolioItems.filter((item) => item.id !== id);
  saveDummyPortfolios(portfolioItems);
}

async function checkAuthSession() {
  // TODO: INTEGRASI SUPABASE
  // const { data: { session } } = await supabaseClient.auth.getSession();
  // return Boolean(session);
  return sessionStorage.getItem(DUMMY_SESSION_KEY) === 'true';
}

async function loginAdmin(email, password) {
  // TODO: INTEGRASI SUPABASE
  // const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
  // if (error) throw error;
  // return data;
  if (!email || !password) {
    throw new Error('Email dan password wajib diisi.');
  }
  sessionStorage.setItem(DUMMY_SESSION_KEY, 'true');
  return { user: { email } };
}

async function logoutAdmin() {
  // TODO: INTEGRASI SUPABASE
  // await supabaseClient.auth.signOut();
  sessionStorage.removeItem(DUMMY_SESSION_KEY);
}

// ============================================================================
// 3. LOGIKA HALAMAN PUBLIK (index.html)
// ============================================================================

function openDetailModal(item, trigger) {
  const modal = document.getElementById('detail-modal');
  const modalImage = document.getElementById('modal-image');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalContent = document.getElementById('modal-content');

  if (!modal) return;

  lastModalTrigger = trigger || document.activeElement;
  modalImage.src = item.image_url || FALLBACK_IMAGE;
  modalImage.alt = item.title;
  modalImage.onerror = function () {
    this.onerror = null;
    this.src = FALLBACK_IMAGE;
  };
  modalCategory.textContent = item.category;
  modalTitle.textContent = item.title;
  modalContent.textContent = item.content;
  modal.classList.remove('hidden');
  document.body.classList.add('modal-open');

  const closeBtn = document.getElementById('close-modal-btn');
  if (closeBtn) closeBtn.focus();
}

function closeDetailModal() {
  const modal = document.getElementById('detail-modal');
  if (!modal || modal.classList.contains('hidden')) return;

  modal.classList.add('hidden');
  document.body.classList.remove('modal-open');

  if (lastModalTrigger && document.contains(lastModalTrigger)) {
    lastModalTrigger.focus();
  }
  lastModalTrigger = null;
}

async function renderPublicPortfolio() {
  const grid = document.getElementById('portfolio-grid');
  if (!grid) return;

  const items = await fetchPortfolios();
  grid.innerHTML = '';

  items.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'card portfolio-card';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Buka detail: ${item.title}`);

    const thumbWrap = document.createElement('div');
    thumbWrap.className = 'portfolio-thumb-wrap';

    const img = document.createElement('img');
    img.src = item.image_url || FALLBACK_IMAGE;
    img.alt = item.title;
    img.onerror = function () {
      this.onerror = null;
      this.src = FALLBACK_IMAGE;
    };
    thumbWrap.appendChild(img);

    const meta = document.createElement('div');
    meta.className = 'portfolio-meta';

    const category = document.createElement('span');
    category.className = 'portfolio-category';
    category.textContent = item.category;

    const openIcon = document.createElement('span');
    openIcon.className = 'portfolio-open';
    openIcon.setAttribute('aria-hidden', 'true');
    openIcon.textContent = '↗';

    meta.append(category, openIcon);

    const title = document.createElement('h3');
    title.textContent = item.title;

    const excerpt = document.createElement('p');
    excerpt.className = 'portfolio-excerpt';
    excerpt.textContent = item.summary || '';

    const footer = document.createElement('div');
    footer.className = 'portfolio-card-footer';

    const action = document.createElement('span');
    action.textContent = 'Baca Detail';

    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '→';

    footer.append(action, arrow);

    card.append(thumbWrap, meta, title, excerpt, footer);

    const activate = () => openDetailModal(item, card);
    card.addEventListener('click', activate);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        activate();
      }
    });

    grid.appendChild(card);
  });
}

// ============================================================================
// 4. LOGIKA HALAMAN ADMIN CMS (admin.html)
// ============================================================================

async function renderAdminList() {
  const listEl = document.getElementById('admin-content-list');
  if (!listEl) return;

  const items = await fetchPortfolios();
  listEl.innerHTML = '';

  if (items.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.innerHTML =
      '<span class="empty-mark" aria-hidden="true">+</span>' +
      '<p>Belum ada konten.<span>Tambahkan konten pertama lewat form CREATE.</span></p>';
    listEl.appendChild(empty);
    return;
  }

  items.forEach((item) => {
    const row = document.createElement('div');
    row.className = 'admin-item';

    const info = document.createElement('div');
    info.className = 'admin-item-info';

    const title = document.createElement('strong');
    title.textContent = item.title;

    const category = document.createElement('span');
    category.className = 'badge';
    category.textContent = item.category;

    info.append(title, category);

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'btn btn-danger';
    deleteBtn.textContent = 'Hapus';
    deleteBtn.addEventListener('click', async () => {
      const confirmed = window.confirm(`Hapus "${item.title}"? Tindakan ini tidak bisa dibatalkan.`);
      if (!confirmed) return;

      await deletePortfolio(item.id);
      await renderAdminList();
    });

    row.append(info, deleteBtn);
    listEl.appendChild(row);
  });
}

async function updateAdminView() {
  const loginSection = document.getElementById('login-section');
  const cmsDashboard = document.getElementById('cms-dashboard');
  if (!loginSection || !cmsDashboard) return;

  const isLoggedIn = await checkAuthSession();
  if (isLoggedIn) {
    loginSection.classList.add('hidden');
    cmsDashboard.classList.remove('hidden');
    await renderAdminList();
  } else {
    loginSection.classList.remove('hidden');
    cmsDashboard.classList.add('hidden');
  }
}

// ============================================================================
// 5. INISIALISASI EVENT LISTENER (AMAN ANTAR HALAMAN)
// ============================================================================

document.addEventListener('DOMContentLoaded', async () => {
  // Halaman Publik: Render portofolio & pasang listener modal
  if (document.getElementById('portfolio-grid')) {
    await renderPublicPortfolio();
  }

  const closeModalBtn = document.getElementById('close-modal-btn');
  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeDetailModal);
  }

  const detailModal = document.getElementById('detail-modal');
  if (detailModal) {
    detailModal.addEventListener('click', (e) => {
      if (e.target === detailModal) closeDetailModal();
    });

    document.addEventListener('keydown', (e) => {
      if (detailModal.classList.contains('hidden')) return;

      if (e.key === 'Escape') {
        closeDetailModal();
        return;
      }

      if (e.key !== 'Tab') return;

      const focusables = detailModal.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  // Newsletter demo: beri umpan balik jujur, jangan pura-pura berhasil.
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = document.getElementById('newsletter-status');
      if (status) {
        status.textContent = 'Belum terhubung ke layanan email. Hubungi via Instagram untuk kontak.';
        status.classList.add('is-active');
      }
      newsletterForm.reset();
    });
  }

  // Scrollspy ringan untuk tab navigasi yang menunjuk ke section halaman ini.
  const navAnchors = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const navSections = navAnchors
    .map((anchor) => document.querySelector(anchor.getAttribute('href')))
    .filter(Boolean);

  if (navSections.length > 0 && 'IntersectionObserver' in window) {
    const setActiveNav = (id) => {
      navAnchors.forEach((anchor) => {
        const isActive = anchor.getAttribute('href') === `#${id}`;
        anchor.classList.toggle('is-active', isActive);
        if (isActive) {
          anchor.setAttribute('aria-current', 'page');
        } else {
          anchor.removeAttribute('aria-current');
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActiveNav(visible.target.id);
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.25, 0.5] }
    );

    navSections.forEach((section) => observer.observe(section));
    navAnchors.forEach((anchor) => {
      anchor.addEventListener('click', () => setActiveNav(anchor.getAttribute('href').slice(1)));
    });
  }

  // Halaman Admin: Auth Guard & Form Listeners
  if (document.getElementById('login-section') && document.getElementById('cms-dashboard')) {
    await updateAdminView();
  }

  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value.trim();
      const password = document.getElementById('login-password').value;
      const errorEl = document.getElementById('login-error');

      try {
        errorEl.classList.add('hidden');
        await loginAdmin(email, password);
        loginForm.reset();
        await updateAdminView();
      } catch (err) {
        errorEl.textContent = err.message || 'Gagal login.';
        errorEl.classList.remove('hidden');
      }
    });
  }

  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      await logoutAdmin();
      await updateAdminView();
    });
  }

  const addContentForm = document.getElementById('add-content-form');
  if (addContentForm) {
    addContentForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const newItem = {
        title: document.getElementById('content-title').value.trim(),
        category: document.getElementById('content-category').value.trim(),
        image_url: document.getElementById('content-image-url').value.trim(),
        summary: document.getElementById('content-summary').value.trim(),
        content: document.getElementById('content-content').value.trim()
      };

      await createPortfolio(newItem);
      addContentForm.reset();
      await renderAdminList();
    });
  }
});
