/* ═══════════════════════════════════════════════════════
   LUMINARY — script.js
   Author: Senior Frontend Developer
   Sections: Navbar · Menu · Gallery · Lightbox · Reviews · Scroll Animations
═══════════════════════════════════════════════════════ */

'use strict';

/* ─────────────────────────────────────────────────────
   1. DATA — Menu Items
   Update image paths to /images/menu/<filename>.jpg
───────────────────────────────────────────────────── */
const MENU_DATA = [
  // Starters
  {
    category: 'Starters',
    name: 'Smoked Burrata',
    desc: 'Cold-smoked burrata with heirloom tomatoes, tarragon oil, and black lava salt.',
    price: '₹ 1,200',
    image: '/images/menu/smoked-burrata.jpg',
    badge: 'veg',
    badgeLabel: 'Veg',
  },
  {
    category: 'Starters',
    name: 'Prawn Koliwada',
    desc: 'Coastal-style tiger prawns with a fermented rice batter, curry-leaf emulsion.',
    price: '₹ 1,650',
    image: '/images/menu/prawn-koliwada.jpg',
    badge: null,
    badgeLabel: null,
  },
  {
    category: 'Starters',
    name: 'Wild Mushroom Tart',
    desc: 'Porcini & truffle tart on a buckwheat shell, topped with micro herbs.',
    price: '₹ 990',
    image: '/images/menu/mushroom-tart.jpg',
    badge: 'vegan',
    badgeLabel: 'Vegan',
  },
  {
    category: 'Starters',
    name: 'Tuna Tataki',
    desc: 'Seared yellowfin tuna, ponzu gel, radish, toasted sesame, shiso.',
    price: '₹ 1,850',
    image: '/images/menu/tuna-tataki.jpg',
    badge: 'chefs',
    badgeLabel: "Chef's Pick",
  },
  // Main Course
  {
    category: 'Main Course',
    name: 'Lamb Raan Royale',
    desc: 'Slow-braised lamb shank in a saffron-rosewater jus, served with millet khichri.',
    price: '₹ 3,200',
    image: '/images/menu/lamb-raan.jpg',
    badge: 'chefs',
    badgeLabel: "Chef's Pick",
  },
  {
    category: 'Main Course',
    name: 'Black Cod Miso',
    desc: 'Nobu-style miso-marinated black cod, bok choy, crispy quinoa.',
    price: '₹ 2,900',
    image: '/images/menu/black-cod.jpg',
    badge: null,
    badgeLabel: null,
  },
  {
    category: 'Main Course',
    name: 'Jackfruit Biryani',
    desc: 'Heritage Kaima rice, slow-cooked raw jackfruit, fried onions, saffron milk.',
    price: '₹ 1,400',
    image: '/images/menu/jackfruit-biryani.jpg',
    badge: 'vegan',
    badgeLabel: 'Vegan',
  },
  {
    category: 'Main Course',
    name: 'Wagyu Short Rib',
    desc: 'Grade A5 wagyu rib, bone-marrow jus, wasabi potato, burnt onion gel.',
    price: '₹ 5,500',
    image: '/images/menu/wagyu-rib.jpg',
    badge: null,
    badgeLabel: null,
  },
  // Desserts
  {
    category: 'Desserts',
    name: 'Mango Soufflé',
    desc: 'Alphonso mango soufflé, coconut ice cream, chilli-lime caramel.',
    price: '₹ 890',
    image: '/images/menu/mango-souffle.jpg',
    badge: 'veg',
    badgeLabel: 'Veg',
  },
  {
    category: 'Desserts',
    name: 'Dark Chocolate Sphere',
    desc: 'Valrhona 70% dome, molten salted caramel, gold leaf, cocoa crumble.',
    price: '₹ 1,100',
    image: '/images/menu/chocolate-sphere.jpg',
    badge: 'chefs',
    badgeLabel: "Chef's Pick",
  },
  {
    category: 'Desserts',
    name: 'Gulab Jamun Glacé',
    desc: 'Deconstructed classic — reduced rose syrup, cardamom espuma, pistachio tuile.',
    price: '₹ 750',
    image: '/images/menu/gulab-jamun.jpg',
    badge: 'veg',
    badgeLabel: 'Veg',
  },
  // Beverages
  {
    category: 'Beverages',
    name: 'Signature Negroni',
    desc: 'Aged rum, bitter orange liqueur, house-made vermouth, smoked rosemary.',
    price: '₹ 1,200',
    image: '/images/menu/negroni.jpg',
    badge: null,
    badgeLabel: null,
  },
  {
    category: 'Beverages',
    name: 'Blue Pea Lemonade',
    desc: 'Butterfly pea flower infusion, fresh lime, agave, tonic. Colour-changing magic.',
    price: '₹ 450',
    image: '/images/menu/blue-pea.jpg',
    badge: 'vegan',
    badgeLabel: 'Vegan',
  },
  {
    category: 'Beverages',
    name: 'Curated Wine Pairing',
    desc: 'Four-course sommelier-selected pairing — old world & new world selections.',
    price: '₹ 3,500',
    image: '/images/menu/wine-pairing.jpg',
    badge: 'chefs',
    badgeLabel: "Chef's Pick",
  },
];

/* ─────────────────────────────────────────────────────
   2. DATA — Gallery Images
   Update paths to /images/gallery/<filename>.jpg
───────────────────────────────────────────────────── */
const GALLERY_DATA = [
  { src: '/images/gallery/dining-hall.jpg',    caption: 'The Main Dining Hall' },
  { src: '/images/gallery/plating.jpg',        caption: 'Artful Plating' },
  { src: '/images/gallery/chef-team.jpg',      caption: 'Our Chef Team' },
  { src: '/images/gallery/bar-lounge.jpg',     caption: 'The Bar Lounge' },
  { src: '/images/gallery/dessert-close.jpg',  caption: 'Dessert Detailing' },
  { src: '/images/gallery/private-room.jpg',   caption: 'Private Dining Room' },
  { src: '/images/gallery/wine-cellar.jpg',    caption: 'The Wine Cellar' },
  { src: '/images/gallery/terrace.jpg',        caption: 'Rooftop Terrace' },
];

/* ─────────────────────────────────────────────────────
   3. DATA — Reviews
───────────────────────────────────────────────────── */
const REVIEWS_DATA = [
  {
    name: 'Priya Mehta',
    meta: 'Food Critic · Times of India',
    rating: 5,
    text: 'LUMINARY is the most ambitious restaurant to open in Mumbai in a decade. The lamb raan is a spiritual experience; I am still thinking about it three weeks later.',
    avatar: '/images/avatars/priya.jpg',
  },
  {
    name: 'Arjun Kapoor',
    meta: 'Entrepreneur · Mumbai',
    rating: 5,
    text: 'We hosted our annual board dinner here and every single guest said it was the best meal of their life. The level of personal attention from the team is unmatched.',
    avatar: '/images/avatars/arjun.jpg',
  },
  {
    name: 'Isabelle Laurent',
    meta: 'Michelin Inspector · Paris',
    rating: 5,
    text: 'A rare restaurant that manages to feel both globally literate and deeply rooted in its own culture. The wine programme is particularly impressive.',
    avatar: '/images/avatars/isabelle.jpg',
  },
  {
    name: 'Rahul Singhania',
    meta: 'Executive Chef · Taj Hotels',
    rating: 5,
    text: 'Even as a chef, dining at LUMINARY humbles me. The technique is flawless and the imagination is boundless. This is what the future of Indian fine dining looks like.',
    avatar: '/images/avatars/rahul.jpg',
  },
];

/* ─────────────────────────────────────────────────────
   4. NAVBAR — Sticky + Scroll State + Hamburger
───────────────────────────────────────────────────── */
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  // Sticky state on scroll
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close menu on nav link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
})();

/* ─────────────────────────────────────────────────────
   5. MENU — Dynamic Rendering + Category Filter
───────────────────────────────────────────────────── */
(function initMenu() {
  const tabsEl  = document.getElementById('menuTabs');
  const gridEl  = document.getElementById('menuGrid');
  const categories = ['All', ...new Set(MENU_DATA.map(i => i.category))];
  let activeCategory = 'All';

  /** Build a single menu card HTML string */
  function buildCard(item, delay) {
    const badgeHTML = item.badge
      ? `<span class="menu-card-badge ${item.badge}">${item.badgeLabel}</span>`
      : '';

    return `
      <article class="menu-card" style="animation-delay:${delay}ms">
        <div class="menu-card-img">
          <img
            src="${item.image}"
            alt="${item.name}"
            loading="lazy"
            onerror="this.src='https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=80'"
          />
          ${badgeHTML}
        </div>
        <div class="menu-card-body">
          <p class="menu-card-category">${item.category}</p>
          <h3 class="menu-card-name">${item.name}</h3>
          <p class="menu-card-desc">${item.desc}</p>
          <div class="menu-card-footer">
            <span class="menu-card-price">${item.price}</span>
            <button class="menu-add-btn" title="Add to order" aria-label="Add ${item.name}">+</button>
          </div>
        </div>
      </article>`;
  }

  /** Render cards for the current category */
  function renderCards(category) {
    const filtered = category === 'All'
      ? MENU_DATA
      : MENU_DATA.filter(i => i.category === category);

    gridEl.innerHTML = filtered
      .map((item, idx) => buildCard(item, idx * 60))
      .join('');
  }

  /** Build tabs */
  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'tab-btn' + (cat === 'All' ? ' active' : '');
    btn.textContent = cat;
    btn.addEventListener('click', () => {
      if (cat === activeCategory) return;
      activeCategory = cat;
      tabsEl.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      // Animate grid out then in
      gridEl.style.opacity = '0';
      gridEl.style.transform = 'translateY(12px)';
      setTimeout(() => {
        renderCards(cat);
        gridEl.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        gridEl.style.opacity = '1';
        gridEl.style.transform = 'translateY(0)';
      }, 180);
    });
    tabsEl.appendChild(btn);
  });

  renderCards('All');
})();

/* ─────────────────────────────────────────────────────
   6. GALLERY — Dynamic Rendering
───────────────────────────────────────────────────── */
(function initGallery() {
  const gridEl = document.getElementById('galleryGrid');

  gridEl.innerHTML = GALLERY_DATA.map((item, idx) => `
    <div class="gallery-item" data-index="${idx}" role="button" tabindex="0" aria-label="View ${item.caption}">
      <img
        src="${item.src}"
        alt="${item.caption}"
        loading="lazy"
        onerror="this.src='https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80'"
      />
      <div class="gallery-item-overlay">
        <span class="gallery-item-caption">${item.caption}</span>
      </div>
    </div>
  `).join('');
})();

/* ─────────────────────────────────────────────────────
   7. LIGHTBOX — Open / Close / Navigate
───────────────────────────────────────────────────── */
(function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lbImg    = document.getElementById('lightboxImg');
  const lbCap    = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn  = document.getElementById('lightboxPrev');
  const nextBtn  = document.getElementById('lightboxNext');
  let currentIdx = 0;

  function openAt(idx) {
    currentIdx = (idx + GALLERY_DATA.length) % GALLERY_DATA.length;
    const item = GALLERY_DATA[currentIdx];
    lbImg.src = item.src;
    lbImg.onerror = () => { lbImg.src = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80'; };
    lbCap.textContent = item.caption;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  // Open on gallery item click
  document.getElementById('galleryGrid').addEventListener('click', e => {
    const item = e.target.closest('.gallery-item');
    if (item) openAt(parseInt(item.dataset.index, 10));
  });

  // Keyboard support for gallery items
  document.getElementById('galleryGrid').addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const item = e.target.closest('.gallery-item');
      if (item) openAt(parseInt(item.dataset.index, 10));
    }
  });

  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', () => openAt(currentIdx - 1));
  nextBtn.addEventListener('click', () => openAt(currentIdx + 1));

  // Close on overlay click
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) close();
  });

  // Keyboard navigation
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape')       close();
    if (e.key === 'ArrowLeft')    openAt(currentIdx - 1);
    if (e.key === 'ArrowRight')   openAt(currentIdx + 1);
  });

  // Touch swipe support
  let touchStartX = 0;
  lightbox.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
  lightbox.addEventListener('touchend',   e => {
    const delta = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(delta) > 50) openAt(delta < 0 ? currentIdx + 1 : currentIdx - 1);
  });
})();

/* ─────────────────────────────────────────────────────
   8. REVIEWS SLIDER — Auto + Manual
───────────────────────────────────────────────────── */
(function initReviews() {
  const track    = document.getElementById('reviewsTrack');
  const dotsWrap = document.getElementById('sliderDots');
  const prevBtn  = document.getElementById('prevReview');
  const nextBtn  = document.getElementById('nextReview');
  let current  = 0;
  let autoTimer = null;

  /** Render stars from rating */
  function renderStars(rating) {
    return Array.from({ length: 5 }, (_, i) =>
      `<span class="star">${i < rating ? '★' : '☆'}</span>`
    ).join('');
  }

  /** Build review cards */
  track.innerHTML = REVIEWS_DATA.map(r => `
    <div class="review-card">
      <div class="review-inner glass">
        <div class="review-stars">${renderStars(r.rating)}</div>
        <p class="review-text">${r.text}</p>
        <div class="review-author">
          <img
            class="review-avatar"
            src="${r.avatar}"
            alt="${r.name}"
            loading="lazy"
            onerror="this.style.display='none'"
          />
          <div>
            <p class="review-name">${r.name}</p>
            <p class="review-meta">${r.meta}</p>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  /** Build dots */
  REVIEWS_DATA.forEach((_, idx) => {
    const dot = document.createElement('button');
    dot.className = 'dot' + (idx === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Go to review ${idx + 1}`);
    dot.addEventListener('click', () => goTo(idx));
    dotsWrap.appendChild(dot);
  });

  function goTo(idx) {
    current = (idx + REVIEWS_DATA.length) % REVIEWS_DATA.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dotsWrap.querySelectorAll('.dot').forEach((d, i) =>
      d.classList.toggle('active', i === current)
    );
    resetAuto();
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  /** Auto-advance every 5 seconds */
  function startAuto() {
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  }

  function resetAuto() {
    clearInterval(autoTimer);
    startAuto();
  }

  startAuto();

  // Touch swipe on slider
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
  track.addEventListener('touchend',   e => {
    const delta = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(delta) > 50) goTo(delta < 0 ? current + 1 : current - 1);
  });
})();

/* ─────────────────────────────────────────────────────
   9. SCROLL ANIMATIONS — IntersectionObserver
───────────────────────────────────────────────────── */
(function initScrollAnimations() {
  const targets = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  if (!('IntersectionObserver' in window)) {
    // Fallback: show all immediately
    targets.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach(el => observer.observe(el));

  // Also animate menu cards and gallery items on entry
  const gridObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.menu-card, .gallery-item').forEach((card, i) => {
            card.style.animationDelay = `${i * 60}ms`;
            card.classList.add('visible');
          });
          gridObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05 }
  );

  const menuGrid   = document.getElementById('menuGrid');
  const galleryGrid = document.getElementById('galleryGrid');
  if (menuGrid)    gridObserver.observe(menuGrid);
  if (galleryGrid) gridObserver.observe(galleryGrid);
})();

/* ─────────────────────────────────────────────────────
   10. SMOOTH SCROLL — for anchor links
───────────────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    const navH = document.getElementById('navbar').offsetHeight;
    const top  = target.getBoundingClientRect().top + window.scrollY - navH;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ─────────────────────────────────────────────────────
   11. LAZY IMAGE FALLBACKS — apply to all images
───────────────────────────────────────────────────── */
(function applyFallbacks() {
  /* Map of image path patterns → Unsplash fallback URLs */
  const fallbacks = {
    hero:    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80',
    about:   'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=80',
    menu:    'https://images.unsplash.com/photo-1484980972926-edee96e0960d?w=600&q=80',
    gallery: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
  };

  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
      const src = this.getAttribute('src') || '';
      let fallback = fallbacks.menu;
      if (src.includes('hero'))    fallback = fallbacks.hero;
      if (src.includes('about'))   fallback = fallbacks.about;
      if (src.includes('gallery')) fallback = fallbacks.gallery;
      this.src = fallback;
    }, { once: true });
  });
})();

/* ─────────────────────────────────────────────────────
   12. ACTIVE NAV LINK — highlight on scroll
───────────────────────────────────────────────────── */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  function onScroll() {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
      const top    = section.offsetTop;
      const height = section.offsetHeight;
      const id     = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(link => link.classList.remove('active-link'));
        const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);
        if (activeLink) activeLink.classList.add('active-link');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
})();
