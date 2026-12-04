/**
 * Bento Studio Portfolio — Vanilla JavaScript
 * Zero-dependency, lightweight, performant script
 * Agung Purwanto | Bento Studio & Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Theme Management (Light / Dark with localStorage)
  const htmlRoot = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const themeText = document.getElementById('theme-text');

  const getSavedTheme = () => {
    return localStorage.getItem('ap-theme') ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  };

  const applyTheme = (theme) => {
    if (theme === 'dark') {
      htmlRoot.setAttribute('data-theme', 'dark');
      if (themeText) themeText.textContent = 'Gelap';
    } else {
      htmlRoot.removeAttribute('data-theme');
      if (themeText) themeText.textContent = 'Terang';
    }
    localStorage.setItem('ap-theme', theme);
  };

  const toggleTheme = () => {
    const isDark = htmlRoot.getAttribute('data-theme') === 'dark';
    applyTheme(isDark ? 'light' : 'dark');
  };

  applyTheme(getSavedTheme());
  themeToggle?.addEventListener('click', toggleTheme);

  // 2. Robust Copy Email with Non-HTTPS / LAN Fallback
  const setupCopyEmail = (btnId, feedbackId) => {
    const btn = document.getElementById(btnId);
    const feedback = document.getElementById(feedbackId);
    if (!btn || !feedback) return;

    btn.addEventListener('click', async () => {
      const email = btn.dataset.email || 'agung@unda.ac.id';
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          // Off-screen fallback for LAN / non-secure HTTP contexts
          const temp = document.createElement('textarea');
          temp.value = email;
          temp.style.position = 'fixed';
          temp.style.left = '-9999px';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        feedback.textContent = `✓ Berhasil disalin: ${email}`;
        setTimeout(() => {
          feedback.textContent = '';
        }, 3500);
      } catch (err) {
        feedback.textContent = `Salin manual: ${email}`;
      }
    });
  };

  setupCopyEmail('copy-email-btn', 'copy-feedback');
  setupCopyEmail('copy-email-contact-btn', 'contact-copy-feedback');

  // 3. Mobile Navigation Toggle & Active Nav Chip on Scroll
  const topNav = document.getElementById('top-nav');
  const mobileNavToggle = document.getElementById('mobile-nav-toggle');
  const navChips = document.querySelectorAll('.nav-chip');
  const targetSections = ['about', 'research', 'toys', 'education', 'contact'].map(id => document.getElementById(id)).filter(Boolean);

  const setMobileNavOpen = (isOpen) => {
    if (!topNav || !mobileNavToggle) return;
    topNav.classList.toggle('open', isOpen);
    mobileNavToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  };

  mobileNavToggle?.addEventListener('click', () => {
    const isOpen = topNav?.classList.contains('open') ?? false;
    setMobileNavOpen(!isOpen);
  });

  navChips.forEach(chip => {
    chip.addEventListener('click', () => setMobileNavOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMobileNavOpen(false);
  });

  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 140;
    targetSections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navChips.forEach(chip => {
          const match = chip.getAttribute('href') === `#${id}`;
          chip.style.backgroundColor = match ? 'var(--bg-subtle)' : '';
          chip.style.color = match ? 'var(--text-primary)' : '';
          chip.style.fontWeight = match ? '600' : '500';
        });
      }
    });
  };

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // 4. Retro Game Boy Hero Console Interactive Menu
  const gbDesc = document.getElementById('gb-desc');
  const gbMenuBtns = document.querySelectorAll('.gb-menu button');
  gbMenuBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      gbMenuBtns.forEach(b => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');
      if (gbDesc && btn.dataset.t) {
        gbDesc.textContent = btn.dataset.t;
      }
    });
  });

  // 5. Interactive Avatar (Game Boy Camera DMG-01 <-> True Color)
  const avatarFrame = document.querySelector('.avatar-frame-gameboy');
  const profileImg = document.getElementById('profile-img');
  const modeLabel = document.getElementById('avatar-mode-label');
  let isRetroMode = true;

  const setAvatarVisual = (retro) => {
    if (!profileImg) return;
    profileImg.src = retro ? 'assets/profile.png' : 'assets/profile-color.jpg';
    if (modeLabel) modeLabel.textContent = retro ? 'DMG-01' : 'COLOR';
  };

  const toggleAvatarMode = () => {
    isRetroMode = !isRetroMode;
    setAvatarVisual(isRetroMode);
    avatarFrame?.setAttribute('aria-pressed', isRetroMode ? 'false' : 'true');
  };

  if (avatarFrame && profileImg) {
    avatarFrame.setAttribute('aria-pressed', 'false');
    avatarFrame.addEventListener('click', toggleAvatarMode);
    avatarFrame.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleAvatarMode();
      }
    });
    avatarFrame.addEventListener('mouseenter', () => setAvatarVisual(false));
    avatarFrame.addEventListener('mouseleave', () => {
      if (isRetroMode) setAvatarVisual(true);
    });
  }

  // 6. Dynamic Gallery Loader (reads from static gallery.json)
  const toyFramesContainer = document.querySelector('.toy-frames-pair');
  const createCameraIcon = () => {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.75');
    svg.setAttribute('class', 'frame-svg');

    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', 'M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z');
    const circle = document.createElementNS(ns, 'circle');
    circle.setAttribute('cx', '12');
    circle.setAttribute('cy', '13');
    circle.setAttribute('r', '4');

    svg.append(path, circle);
    return svg;
  };

  const buildGalleryCard = (item) => {
    const frame = document.createElement('div');
    frame.className = 'bento-frame';

    const canvas = document.createElement('div');
    canvas.className = 'frame-canvas';

    if (item.image) {
      canvas.style.padding = '0';
      canvas.style.overflow = 'hidden';
      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.title || 'Foto koleksi mainan';
      img.style.width = '100%';
      img.style.height = '100%';
      img.style.objectFit = 'cover';
      img.style.display = 'block';
      canvas.appendChild(img);
    } else {
      const tag = document.createElement('span');
      tag.className = 'frame-tag';
      tag.textContent = item.title || '';

      const sub = document.createElement('span');
      sub.className = 'frame-sub';
      sub.textContent = item.subtitle || '';

      canvas.append(createCameraIcon(), tag, sub);
    }

    const info = document.createElement('div');
    info.className = 'frame-info';
    (Array.isArray(item.specs) ? item.specs : []).forEach(spec => {
      const chip = document.createElement('span');
      chip.className = 'spec-chip';
      chip.textContent = spec;
      info.appendChild(chip);
    });

    frame.append(canvas, info);
    return frame;
  };

  if (toyFramesContainer) {
    fetch('gallery.json')
      .then(res => res.json())
      .then(items => {
        if (Array.isArray(items) && items.length > 0) {
          toyFramesContainer.replaceChildren(...items.map(buildGalleryCard));
        }
      })
      .catch(err => {
        console.debug('Menggunakan fallback galeri statis:', err.message);
      });
  }
});
