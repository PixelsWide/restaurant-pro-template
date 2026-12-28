/* ==========================================================================
   PIXELSWIDE RESTAURANT PRO — Vanilla JavaScript Module
   © 2026 PIXELSWIDE. All Rights Reserved.
   ========================================================================== */

const PW_DISHES = [
  {
    slug: 'dry-aged-wagyu-ribeye',
    name: '45-Day Dry-Aged Wagyu Ribeye',
    category: 'Dinner',
    price: 78,
    serving: 'Main Course · 340g',
    dietary: 'Gluten-Free',
    prepTime: '22 min',
    short: 'Hearth-seared A5 ribeye finished with smoked thyme butter, roasted shallots, and Barolo demi-glace.',
    description:
      'Sourced from pasture-raised herds and dry-aged in our Himalayan salt room for forty-five days. Seared over white oak embers, rested in clarified thyme butter, and carved tableside with caramelized shallots and Barolo reduction.',
    ingredients: [
      'A5 dry-aged Wagyu ribeye (340g)',
      'Cultured Brittany butter infused with wild thyme',
      'Slow-roasted banana shallots',
      '36-hour Barolo demi-glace jus',
      'Maldon flaky sea salt & cracked pepper'
    ],
    pairing: '2018 Barolo Riserva, Serralunga d’Alba',
    image: 'assets/images/wagyu-steak.jpg',
    alt: 'Dry-aged Wagyu ribeye steak on matte charcoal stoneware'
  },
  {
    slug: 'black-truffle-tagliolini',
    name: 'Black Truffle Tagliolini',
    category: 'Dinner',
    price: 46,
    serving: 'First or Main · 220g',
    dietary: 'Vegetarian',
    prepTime: '14 min',
    short: 'Hand-rolled egg ribbons emulsified with 36-month Parmigiano, chive oil, and shaved Périgord truffle.',
    description:
      'Rolled fresh every afternoon using organic duck yolks and stone-milled durum wheat. Tossed gently with mountain butter and aged Parmigiano-Reggiano, finished tableside with shaved winter black truffle.',
    ingredients: [
      'Handmade duck-yolk tagliolini pasta',
      'Fresh shaved Périgord black truffle',
      '36-month aged Parmigiano-Reggiano',
      'Sweet cream alpine butter',
      'Cold-pressed chive blossom oil'
    ],
    pairing: '2021 Meursault Les Narvaux, Burgundy',
    image: 'assets/images/truffle-pasta.jpg',
    alt: 'Handmade black truffle tagliolini in ceramic bowl'
  },
  {
    slug: 'diver-scallops-lobster',
    name: 'Diver Scallops & Lobster Medallion',
    category: 'Dinner',
    price: 58,
    serving: 'Main Course · 260g',
    dietary: 'Gluten-Free',
    prepTime: '18 min',
    short: 'Caramelized Atlantic scallops and butter-poached lobster over saffron champagne velouté with caviar.',
    description:
      'Hand-harvested diver scallops seared golden alongside butter-poached Maine lobster tail resting in luminous saffron and Vintage Champagne velouté with Oscietra caviar pearls.',
    ingredients: [
      'North Atlantic diver scallops (3 pcs)',
      'Butter-poached Maine lobster medallion',
      'Saffron & Vintage Champagne velouté',
      'Oscietra caviar pearls',
      'Foraged coastal sea fennel'
    ],
    pairing: '2016 Blanc de Blancs Grand Cru Champagne',
    image: 'assets/images/seafood-scallops.jpg',
    alt: 'Diver scallops and lobster medallion over saffron velouté'
  },
  {
    slug: 'neapolitan-burrata-pizza',
    name: 'Wood-Fired Burrata Sourdough Pizza',
    category: 'Lunch',
    price: 32,
    serving: 'Wood-Fired · 12-inch',
    dietary: 'Vegetarian',
    prepTime: '12 min',
    short: '72-hour fermented crust blistered in brick oven with San Marzano DOP tomatoes and torn Apulian burrata.',
    description:
      'Hand-stretched heirloom sourdough baked at 485°C inside our custom brick oven. Finished with crushed San Marzano DOP tomatoes, fresh torn burrata, basil leaves, and Sicilian olive oil.',
    ingredients: [
      '72-hour naturally leavened Type 00 dough',
      'Crushed San Marzano DOP tomatoes',
      'Fresh Apulian buffalo burrata',
      'Genovese sweet basil',
      'First-press Sicilian olive oil'
    ],
    pairing: '2022 Etna Rosso, Mount Etna',
    image: 'assets/images/artisan-pizza.jpg',
    alt: 'Wood-fired Neapolitan sourdough pizza with burrata and basil'
  },
  {
    slug: 'valrhona-gold-chocolate-tart',
    name: 'Valrhona 70% Gold Leaf Tart',
    category: 'Desserts',
    price: 22,
    serving: 'Dessert · Individual',
    dietary: 'Vegetarian',
    prepTime: '10 min',
    short: 'Silky dark ganache tart with salted espresso caramel, cacao nib tuile, and Madagascar vanilla gelato.',
    description:
      'Single-origin Valrhona Guanaja 70% chocolate poured into crisp buckwheat cocoa pastry, crowned with edible 24k gold leaf, warm espresso caramel, and Madagascar vanilla bean gelato.',
    ingredients: [
      'Valrhona Guanaja 70% dark chocolate',
      'Toasted cocoa shortcrust pastry',
      'Salted espresso caramel',
      'Vanilla bean gelato',
      'Edible 24k gold leaf'
    ],
    pairing: '10-Year Tawny Port or Double Espresso',
    image: 'assets/images/dessert-cocktail.jpg',
    alt: 'Valrhona chocolate tart with gold leaf beside coupe cocktail'
  },
  {
    slug: 'smoked-brioche-wagyu-burger',
    name: 'Smoked Brioche Wagyu Burger',
    category: 'Lunch',
    price: 34,
    serving: 'Lunch Signature · With Fries',
    dietary: 'Signature',
    prepTime: '16 min',
    short: 'Char-grilled Wagyu patty, cave-aged Comté, caramelized onion jam, and black peppercorn aioli.',
    description:
      'Bespoke Wagyu chuck and short rib seared over glowing charcoal, layered with melted 18-month cave-aged Comté, balsamic onion jam, crisp pickles, and peppercorn aioli in warm house brioche.',
    ingredients: [
      'Hand-pressed Wagyu patty (220g)',
      '18-month cave-aged Comté cheese',
      'House-baked butter brioche bun',
      'Slow-braised onion & thyme jam',
      'Tellicherry peppercorn aioli'
    ],
    pairing: '2020 Côte-Rôtie Syrah',
    image: '',
    lightArt: false,
    artNum: '06',
    artSub: 'Hearth Grill',
    alt: 'Smoked Brioche Wagyu Burger'
  },
  {
    slug: 'truffle-folded-eggs-brioche',
    name: 'Soft-Folded Truffle Eggs & Brioche',
    category: 'Breakfast',
    price: 26,
    serving: 'Breakfast · Until 11:30 AM',
    dietary: 'Vegetarian',
    prepTime: '11 min',
    short: 'Organic pasture eggs folded with cultured crème fraîche, warm brioche soldiers, and fresh chives.',
    description:
      'Pasture-raised eggs cooked gently over low heat with Normandy butter and crème fraîche, crowned with shaved seasonal truffle and fine chives beside toasted house brioche.',
    ingredients: [
      'Organic pasture-raised eggs (3)',
      'Normandy butter & crème fraîche',
      'Toasted house brioche',
      'Shaved seasonal truffle',
      'Snipped French chives'
    ],
    pairing: 'Single-Origin Pour Over Coffee',
    image: '',
    lightArt: true,
    artNum: '07',
    artSub: 'Morning Table',
    alt: 'Soft-Folded Truffle Eggs and Brioche'
  },
  {
    slug: 'amber-citrus-rosemary-coupe',
    name: 'Amber Citrus & Rosemary Coupe',
    category: 'Drinks',
    price: 19,
    serving: 'Signature Cocktail · 120ml',
    dietary: 'Vegan · Gluten-Free',
    prepTime: '4 min',
    short: 'Small-batch bourbon stirred with smoked blood orange reduction, dry vermouth, and rosemary mist.',
    description:
      'Warm oak spice balanced with bright winter citrus. Stirred crystal-clear over hand-cut ice with smoked blood orange cordial, dry vermouth, espresso bitters, and torched rosemary.',
    ingredients: [
      'Small-batch Kentucky bourbon',
      'Smoked blood orange cordial',
      'French dry vermouth',
      'Roasted coffee bitters',
      'Dehydrated citrus & rosemary'
    ],
    pairing: 'Pairs with Valrhona Tart',
    image: 'assets/images/dessert-cocktail.jpg',
    alt: 'Amber citrus coupe cocktail garnished with rosemary'
  },
  {
    slug: 'grand-cru-sommelier-flight',
    name: 'Sommelier Reserve Cellar Flight',
    category: 'Drinks',
    price: 42,
    serving: 'Wine Flight · 225ml',
    dietary: 'Gluten-Free',
    prepTime: 'Table Service',
    short: 'Three curated 75ml pours spanning vintage grower Champagne, Premier Cru white, and aged Nebbiolo.',
    description:
      'Curated by our Head Sommelier highlighting family-owned European estates practicing biodynamic viticulture. Served with printed estate tasting notes.',
    ingredients: [
      'Vintage Blanc de Blancs Champagne (75ml)',
      'Meursault Premier Cru Chardonnay (75ml)',
      'Barolo Serralunga Nebbiolo (75ml)'
    ],
    pairing: 'Ideal with the Tasting Menu',
    image: '',
    lightArt: false,
    artNum: '09',
    artSub: 'The Cellar',
    alt: 'Sommelier Reserve Cellar Flight'
  }
];

function dishMediaHTML(dish) {
  if (dish.image) {
    return `<div class="media-box"><img src="${dish.image}" alt="${dish.alt}" loading="lazy" /></div>`;
  }
  const lightClass = dish.lightArt ? ' light' : '';
  return `
    <div class="media-box">
      <div class="editorial-card${lightClass}">
        <div class="ed-top"><span>PIXELSWIDE</span><span class="tabular">${dish.artNum || '01'}</span></div>
        <div class="ed-title">${dish.name}</div>
        <div class="ed-sub">${dish.artSub || dish.category}</div>
      </div>
    </div>`;
}

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Hero Header Transition
  const header = document.querySelector('.site-header');
  if (header && header.dataset.hero === 'true') {
    const toggleHeader = () => {
      if (window.scrollY > 40) header.classList.remove('header-hero');
      else header.classList.add('header-hero');
    };
    toggleHeader();
    window.addEventListener('scroll', toggleHeader, { passive: true });
  }

  // 2. Mobile Hamburger Drawer
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.textContent = isOpen ? '✕' : '☰';
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }

  // 3. Newsletter Validation (Footer)
  const nlForm = document.getElementById('newsletterForm');
  if (nlForm) {
    nlForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('newsletterEmail');
      const feedback = document.getElementById('newsletterMsg');
      const val = (input.value || '').trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        feedback.textContent = 'Please enter a valid email address.';
        feedback.style.color = '#f4b584';
        return;
      }
      feedback.textContent = 'Thank you for subscribing (frontend demonstration).';
      feedback.style.color = '#c9a461';
      input.value = '';
    });
  }

  // 4. Home Page Preview Menu Tabs
  const homeTabs = document.getElementById('homeMenuTabs');
  const homeGrid = document.getElementById('homeMenuGrid');
  if (homeTabs && homeGrid) {
    const renderHomePreview = (cat) => {
      const list = PW_DISHES.filter((d) => d.category === cat);
      homeGrid.innerHTML = list
        .map(
          (d) => `
          <a href="food-details.html?dish=${d.slug}" class="menu-row">
            <div>
              <div class="card-meta">${d.serving}${d.dietary ? ' · ' + d.dietary : ''}</div>
              <h3>${d.name}</h3>
              <p>${d.short}</p>
            </div>
            <span class="card-price">$${d.price}</span>
          </a>`
        )
        .join('');
    };
    renderHomePreview('Dinner');
    homeTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.tab-btn');
      if (!btn) return;
      homeTabs.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderHomePreview(btn.dataset.category);
    });
  }

  // 5. Full Menu Page Filter + Search
  const menuGrid = document.getElementById('fullMenuGrid');
  const menuTabs = document.getElementById('menuFilterTabs');
  const menuSearch = document.getElementById('menuSearchInput');
  const menuCount = document.getElementById('menuCount');
  if (menuGrid && menuTabs) {
    let activeCat = 'All';
    const renderMenu = () => {
      const q = ((menuSearch && menuSearch.value) || '').trim().toLowerCase();
      const filtered = PW_DISHES.filter((d) => {
        const okCat = activeCat === 'All' || d.category === activeCat;
        const okQ =
          !q ||
          d.name.toLowerCase().includes(q) ||
          d.short.toLowerCase().includes(q) ||
          d.ingredients.some((i) => i.toLowerCase().includes(q));
        return okCat && okQ;
      });
      if (menuCount) {
        menuCount.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'dish' : 'dishes'}`;
      }
      if (!filtered.length) {
        menuGrid.innerHTML = `<div style="grid-column:1/-1;padding:60px 24px;text-align:center;border:1px solid rgba(24,21,18,0.12);"><h3>No dishes match your search.</h3></div>`;
        return;
      }
      menuGrid.innerHTML = filtered
        .map(
          (d) => `
          <a href="food-details.html?dish=${d.slug}" class="card parchment">
            ${dishMediaHTML(d)}
            <div class="card-body">
              <div class="card-meta">${d.category}${d.dietary ? ' · ' + d.dietary : ''} · ${d.prepTime}</div>
              <div class="card-title-row">
                <h2 class="card-title">${d.name}</h2>
                <span class="card-price">$${d.price}</span>
              </div>
              <p class="card-text">${d.short}</p>
            </div>
          </a>`
        )
        .join('');
    };
    renderMenu();
    menuTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.tab-btn');
      if (!btn) return;
      menuTabs.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCat = btn.dataset.category;
      renderMenu();
    });
    if (menuSearch) menuSearch.addEventListener('input', renderMenu);
  }

  // 6. Food Details Dynamic Loader
  const detailContainer = document.getElementById('foodDetailRoot');
  if (detailContainer) {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('dish');
    const dish = PW_DISHES.find((d) => d.slug === slug) || PW_DISHES[0];
    document.getElementById('detailMedia').innerHTML = dishMediaHTML(dish);
    document.getElementById('detailMeta').textContent = `${dish.category} · ${dish.serving}${dish.dietary ? ' · ' + dish.dietary : ''}`;
    document.getElementById('detailName').textContent = dish.name;
    document.getElementById('detailPrice').textContent = `$${dish.price}.00`;
    document.getElementById('detailDesc').textContent = dish.description;
    document.getElementById('detailPairing').textContent = dish.pairing;
    document.getElementById('detailTime').textContent = dish.prepTime;
    document.getElementById('detailIngredients').innerHTML = dish.ingredients
      .map((item) => `<li style="padding:5px 0;color:#5e574e;">— ${item}</li>`)
      .join('');
    const related = PW_DISHES.filter((d) => d.slug !== dish.slug).slice(0, 3);
    document.getElementById('relatedDishesGrid').innerHTML = related
      .map(
        (d) => `
        <a href="food-details.html?dish=${d.slug}" class="card">
          ${dishMediaHTML(d)}
          <div class="card-body">
            <div class="card-title-row">
              <h3 class="card-title">${d.name}</h3>
              <span class="card-price">$${d.price}</span>
            </div>
            <div class="card-meta">${d.category} · ${d.prepTime}</div>
          </div>
        </a>`
      )
      .join('');
  }

  // 7. Reservations Form Validation & Demo Receipt
  const resForm = document.getElementById('reservationForm');
  if (resForm) {
    const dateInput = document.getElementById('resDate');
    const today = new Date().toISOString().split('T')[0];
    if (dateInput) {
      dateInput.min = today;
      const tmr = new Date();
      tmr.setDate(tmr.getDate() + 1);
      dateInput.value = tmr.toISOString().split('T')[0];
    }
    resForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('resName').value.trim();
      const email = document.getElementById('resEmail').value.trim();
      const phone = document.getElementById('resPhone').value.trim();
      const guests = document.getElementById('resGuests').value;
      const date = document.getElementById('resDate').value;
      const time = document.getElementById('resTime').value;
      const req = document.getElementById('resRequests').value.trim();

      let valid = true;
      const setErr = (id, msg) => {
        document.getElementById(id).textContent = msg;
        if (msg) valid = false;
      };
      setErr('errResName', name.length < 2 ? 'Please enter your full name.' : '');
      setErr('errResEmail', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Please enter a valid email address.' : '');
      setErr('errResPhone', !/^[+\d\s()\-]{7,}$/.test(phone) ? 'Please enter a valid phone number.' : '');
      setErr('errResDate', !date || date < today ? 'Please choose today or a future date.' : '');
      if (!valid) return;

      const ref = 'PW-' + Math.floor(100000 + Math.random() * 900000);
      resForm.classList.add('hidden');
      const conf = document.getElementById('reservationConfirmation');
      conf.classList.remove('hidden');
      document.getElementById('confSummary').innerHTML = `
        <p style="margin-bottom:8px;"><strong>Reference:</strong> ${ref}</p>
        <p style="margin-bottom:8px;"><strong>Guest:</strong> ${name} (${email})</p>
        <p style="margin-bottom:8px;"><strong>Party:</strong> ${guests}</p>
        <p style="margin-bottom:8px;"><strong>Date & Time:</strong> ${date} · ${time}</p>
        ${req ? `<p><strong>Special Requests:</strong> ${req}</p>` : ''}
      `;
    });
    const resetBtn = document.getElementById('newBookingBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        resForm.reset();
        resForm.classList.remove('hidden');
        document.getElementById('reservationConfirmation').classList.add('hidden');
      });
    }
  }

  // 8. Gallery Filter & Lightbox
  const galleryGrid = document.getElementById('galleryGrid');
  const galleryTabs = document.getElementById('galleryTabs');
  const lightbox = document.getElementById('lightbox');
  if (galleryGrid && lightbox) {
    const items = Array.from(galleryGrid.querySelectorAll('.gallery-item'));
    let activeIdx = 0;

    const getVisible = () => items.filter((el) => !el.classList.contains('hidden'));
    const openLightbox = (el) => {
      const visible = getVisible();
      activeIdx = visible.indexOf(el);
      const img = el.querySelector('img');
      const media = document.getElementById('lightboxMedia');
      media.innerHTML = img
        ? `<img src="${img.src}" alt="${img.alt}" />`
        : el.querySelector('.editorial-card').outerHTML;
      document.getElementById('lightboxTitle').textContent = el.dataset.title || '';
      document.getElementById('lightboxCaption').textContent = el.dataset.caption || '';
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    };

    items.forEach((el) => el.addEventListener('click', () => openLightbox(el)));
    document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
    document.getElementById('lightboxNext').addEventListener('click', () => {
      const v = getVisible();
      activeIdx = (activeIdx + 1) % v.length;
      openLightbox(v[activeIdx]);
    });
    document.getElementById('lightboxPrev').addEventListener('click', () => {
      const v = getVisible();
      activeIdx = (activeIdx - 1 + v.length) % v.length;
      openLightbox(v[activeIdx]);
    });
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    window.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
    });

    if (galleryTabs) {
      galleryTabs.addEventListener('click', (e) => {
        const btn = e.target.closest('.tab-btn');
        if (!btn) return;
        galleryTabs.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.category;
        items.forEach((el) => {
          if (cat === 'All' || el.dataset.category === cat) el.classList.remove('hidden');
          else el.classList.add('hidden');
        });
      });
    }
  }

  // 9. Contact Form Validation
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cName').value.trim();
      const email = document.getElementById('cEmail').value.trim();
      const subject = document.getElementById('cSubject').value.trim();
      const msg = document.getElementById('cMessage').value.trim();
      let valid = true;
      const setErr = (id, text) => {
        document.getElementById(id).textContent = text;
        if (text) valid = false;
      };
      setErr('errCName', !name ? 'Please enter your name.' : '');
      setErr('errCEmail', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Please enter a valid email.' : '');
      setErr('errCSubject', !subject ? 'Please add a subject.' : '');
      setErr('errCMessage', msg.length < 10 ? 'Please write at least 10 characters.' : '');
      if (!valid) return;
      document.getElementById('contactAlert').classList.remove('hidden');
      contactForm.reset();
    });
  }

  // 10. Blog Filter & Search
  const blogGrid = document.getElementById('blogGrid');
  const blogTabs = document.getElementById('blogTabs');
  const blogSearch = document.getElementById('blogSearch');
  if (blogGrid && blogTabs) {
    const cards = Array.from(blogGrid.querySelectorAll('.blog-card'));
    let activeCat = 'All';
    const applyFilter = () => {
      const q = ((blogSearch && blogSearch.value) || '').trim().toLowerCase();
      cards.forEach((c) => {
        const okCat = activeCat === 'All' || c.dataset.category === activeCat;
        const okQ = !q || c.textContent.toLowerCase().includes(q);
        c.classList.toggle('hidden', !(okCat && okQ));
      });
    };
    blogTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.tab-btn');
      if (!btn) return;
      blogTabs.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCat = btn.dataset.category;
      applyFilter();
    });
    if (blogSearch) blogSearch.addEventListener('input', applyFilter);
  }
});
