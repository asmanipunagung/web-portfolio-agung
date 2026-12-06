/**
 * Analog Contact Sheet Portfolio — Vanilla JavaScript
 * Zero-dependency, static GitHub Pages compatible
 * Agung Purwanto
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Theme Management (Light Fiber Paper / Darkroom Mode)
  const htmlRoot = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const themeText = document.getElementById('theme-text');

  const getSavedTheme = () => {
    const saved = localStorage.getItem('ap-theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const applyTheme = (theme) => {
    const isDark = theme === 'dark';
    if (isDark) {
      htmlRoot.setAttribute('data-theme', 'dark');
    } else {
      htmlRoot.removeAttribute('data-theme');
    }
    if (themeText) themeText.textContent = isDark ? 'Gelap' : 'Terang';
    localStorage.setItem('ap-theme', theme);
  };

  applyTheme(getSavedTheme());
  themeToggle?.addEventListener('click', () => {
    const isDark = htmlRoot.getAttribute('data-theme') === 'dark';
    applyTheme(isDark ? 'light' : 'dark');
  });

  // 2. Robust Copy Email with Non-HTTPS / LAN Fallback
  const setupCopyEmail = (btnId, feedbackId) => {
    const btn = document.getElementById(btnId);
    const feedback = document.getElementById(feedbackId);
    if (!btn || !feedback) return;

    let timerId = null;

    btn.addEventListener('click', async () => {
      const email = btn.dataset.email || 'agung@unda.ac.id';
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement('textarea');
          temp.value = email;
          temp.style.position = 'fixed';
          temp.style.left = '-9999px';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        feedback.textContent = `Disalin ke papan klip: ${email}`;
        if (timerId) clearTimeout(timerId);
        timerId = setTimeout(() => {
          feedback.textContent = '';
        }, 3500);
      } catch (_err) {
        feedback.textContent = `Salin manual: ${email}`;
      }
    });
  };

  setupCopyEmail('copy-email-btn', 'copy-feedback');
  setupCopyEmail('copy-email-contact-btn', 'contact-copy-feedback');

  // 3. Mobile Navigation Drawer & Scrollspy
  const siteNav = document.getElementById('site-nav');
  const mobileNavToggle = document.getElementById('mobile-nav-toggle');
  const navLinks = document.querySelectorAll('.nav-link');
  const sectionIds = ['sheet', 'profile', 'workbench', 'contact'];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  const setMobileNavOpen = (isOpen) => {
    if (!siteNav || !mobileNavToggle) return;
    siteNav.classList.toggle('open', isOpen);
    mobileNavToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  };

  mobileNavToggle?.addEventListener('click', () => {
    const isOpen = siteNav?.classList.contains('open') ?? false;
    setMobileNavOpen(!isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => setMobileNavOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMobileNavOpen(false);
  });

  const updateScrollspy = () => {
    const scrollPos = window.scrollY + 120;
    let activeId = '';

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        activeId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const match = activeId !== '' && link.getAttribute('href') === `#${activeId}`;
      link.classList.toggle('is-active', match);
    });
  };

  window.addEventListener('scroll', updateScrollspy, { passive: true });
  updateScrollspy();

  // 4. Portrait Proof Plate Tone Switch (Color <-> Silver Gelatin B&W)
  const portraitImg = document.getElementById('portrait-img');
  const toneToggle = document.getElementById('portrait-tone-toggle');

  if (portraitImg && toneToggle) {
    toneToggle.addEventListener('click', () => {
      const isBw = portraitImg.classList.toggle('is-silver-bw');
      toneToggle.setAttribute('aria-pressed', isBw ? 'true' : 'false');
      toneToggle.textContent = isBw ? 'Warna asli' : 'Silver B&W';
    });
  }

  // 5. Contact Sheet Category Filter (<select> dropdown) & Dynamic gallery.json Loader
  const sheetGrid = document.getElementById('contact-sheet-grid');
  const categoryFilter = document.getElementById('sheet-category-filter');
  const sheetCount = document.getElementById('sheet-count');
  const sheetEmpty = document.getElementById('sheet-empty');

  const CATEGORY_LABELS = {
    research: 'Riset & Sistem',
    iot: 'IoT & Hardware',
    diecast: 'Diecast 1:64',
    gunpla: 'Gunpla RG',
  };

  const inferCategory = (item) => {
    if (item.category && CATEGORY_LABELS[item.category]) return item.category;
    const text = `${item.title || ''} ${item.subtitle || ''}`.toLowerCase();
    if (text.includes('gunpla') || text.includes('gundam') || text.includes('rg ') || text.includes('mecha')) {
      return 'gunpla';
    }
    if (text.includes('iot') || text.includes('esp32') || text.includes('sensor')) {
      return 'iot';
    }
    if (text.includes('riset') || text.includes('cobit') || text.includes('sistem')) {
      return 'research';
    }
    return 'diecast';
  };

  const formatFrameIndex = (num) => `${String(num).padStart(2, '0')}A`;

  const applySheetFilter = () => {
    if (!sheetGrid) return;
    const selected = categoryFilter ? categoryFilter.value : 'all';
    const frames = sheetGrid.querySelectorAll('.sheet-frame');
    let visibleCount = 0;

    frames.forEach((frame) => {
      const match = selected === 'all' || frame.dataset.category === selected;
      frame.hidden = !match;
      if (match) visibleCount += 1;
    });

    if (sheetEmpty) {
      sheetEmpty.hidden = visibleCount > 0;
    }

    if (sheetCount) {
      if (selected === 'all') {
        sheetCount.textContent = `${visibleCount} frame tercatat · Roll 2026`;
      } else {
        const label = CATEGORY_LABELS[selected] || selected;
        sheetCount.textContent = `${visibleCount} frame · ${label}`;
      }
    }
  };

  const buildGalleryFrame = (item, frameNumber) => {
    const category = inferCategory(item);
    const article = document.createElement('article');
    article.className = 'sheet-frame sheet-gallery-item';
    article.dataset.category = category;

    const filmBar = document.createElement('div');
    filmBar.className = 'film-bar';

    const idxSpan = document.createElement('span');
    idxSpan.className = 'frame-index';
    idxSpan.textContent = formatFrameIndex(frameNumber);

    const catSpan = document.createElement('span');
    catSpan.className = 'frame-cat';
    catSpan.textContent = CATEGORY_LABELS[category] || 'Koleksi';

    filmBar.append(idxSpan, catSpan);

    const viewport = document.createElement('div');
    viewport.className = 'frame-viewport';

    if (item.image) {
      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.title || 'Foto koleksi miniatur';
      img.loading = 'lazy';
      viewport.appendChild(img);
    } else {
      viewport.classList.add('frame-specimen');
      const code = document.createElement('span');
      code.className = 'specimen-code';
      code.textContent = item.title || 'Frame Koleksi';

      const sub = document.createElement('span');
      sub.className = 'specimen-sub';
      sub.textContent = item.subtitle || 'Menunggu unggahan foto di assets/gallery/';

      viewport.append(code, sub);
    }

    const caption = document.createElement('div');
    caption.className = 'frame-caption';

    const title = document.createElement('h3');
    title.className = 'frame-title';
    title.textContent = item.title || 'Frame Koleksi';

    const desc = document.createElement('p');
    desc.className = 'frame-desc';
    desc.textContent = item.subtitle || 'Dokumentasi makro dan detail koleksi miniatur.';

    const exif = document.createElement('div');
    exif.className = 'exif-line';
    const specs = Array.isArray(item.specs) && item.specs.length > 0 ? item.specs : ['35mm Makro', 'Koleksi'];
    specs.forEach((spec) => {
      const span = document.createElement('span');
      span.textContent = spec;
      exif.appendChild(span);
    });

    caption.append(title, desc, exif);
    article.append(filmBar, viewport, caption);
    return article;
  };

  categoryFilter?.addEventListener('change', applySheetFilter);

  if (sheetGrid) {
    fetch('gallery.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((items) => {
        if (!Array.isArray(items) || items.length === 0) return;

        // Replace fallback gallery frames while keeping research/IoT frames intact
        sheetGrid.querySelectorAll('.sheet-gallery-item').forEach((node) => node.remove());
        const baseCount = sheetGrid.querySelectorAll('.sheet-frame').length;

        items.forEach((item, index) => {
          sheetGrid.appendChild(buildGalleryFrame(item, baseCount + index + 1));
        });

        applySheetFilter();
      })
      .catch(() => {
        // Keep static fallback frames when opened via file:// or offline
        applySheetFilter();
      });
  }

  applySheetFilter();
});
