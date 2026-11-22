/*
 * js/main.js — Renderers et logique de la page d'accueil du Laboratoire d'Innovation MERA.
 * Toutes les données sont centralisées dans js/config.js.
 */
(function () {
  'use strict';
  const CONFIG = window.MERA_CONFIG;

  const qs = (sel) => document.querySelector(sel);
  const qsa = (sel) => Array.from(document.querySelectorAll(sel));
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  /* Convertit un chemin source (images/xxx.jpeg) en sa variante WebP optimisée (assets/images/xxx.webp). */
  function img(path) {
    if (!path) return '';
    const name = path.split('/').pop().replace(/\.(jpg|jpeg|png)$/i, '.webp');
    return 'assets/images/' + name;
  }

  function icon(name, opts = {}) {
    const size = opts.size ? ` width="${opts.size}" height="${opts.size}"` : '';
    const cls = opts.cls ? ` class="${opts.cls}"` : '';
    return `<svg viewBox="0 0 24 24" ${size}${cls} aria-hidden="true"><use href="assets/icons/sprite.svg#icon-${name}"></use></svg>`;
  }

  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* ---------- Hero : badge, H1 (un mot en accent), sous-titre, boutons, ligne domaines ---------- */
  const heroText = qs('.hero-text');
  if (heroText) {
    heroText.innerHTML = `
      <span class="hero-badge">${esc(CONFIG.hero.eyebrow)}</span>
      <h1 class="hero-h1">${esc(CONFIG.hero.headline)} <span class="hero-accent">${esc(CONFIG.hero.accentWord)}</span></h1>
      <p class="hero-sub">${esc(CONFIG.hero.subheadline)}</p>
      <div class="hero-cta">
        <a class="btn btn-primary" href="${esc(CONFIG.hero.ctaPrimaryHref)}">${esc(CONFIG.hero.ctaPrimary)}</a>
        <a class="btn btn-outline" href="${esc(CONFIG.hero.ctaSecondaryHref)}">${esc(CONFIG.hero.ctaSecondary)}</a>
      </div>
      <div class="hero-domains">${CONFIG.hero.domainsRow.map(d =>
        `<span class="hero-domain">${icon(d.icon, { size: 16, cls: 'hero-domain-icon' })}${esc(d.label)}</span>`
      ).join('')}</div>`;
  }

  const heroPhoto = qs('#hero-photo');
  if (heroPhoto && CONFIG.hero.teamPhoto) {
    heroPhoto.src = img(CONFIG.hero.teamPhoto);
    heroPhoto.alt = CONFIG.hero.teamPhotoAlt || 'Équipe du laboratoire — photographie';
  }

  /* ---------- À propos : texte + grille 2×2 de chiffres clés ---------- */
  const aboutDesc = qs('#about-desc');
  if (aboutDesc) aboutDesc.textContent = CONFIG.about.text;

  const aboutFigures = qs('#about-figures');
  if (aboutFigures) {
    aboutFigures.innerHTML = CONFIG.about.figures.map(f =>
      `<div class="figure"><div class="figure-icon">${icon(f.icon, { size: 22 })}</div><div class="figure-num">${esc(String(f.number))}</div><div class="figure-label">${esc(f.label)}</div></div>`
    ).join('');
  }

  /* ---------- Notre laboratoire : galerie photographique (carrousel) ---------- */
  const labourDesc = qs('#labour-desc');
  if (labourDesc) labourDesc.textContent = CONFIG.labour.text;

  const labourCarousel = document.getElementById('labour-carousel');
  if (labourCarousel && CONFIG.labour.photos.length) labourCarousel.dataset.images = CONFIG.labour.photos.map(img).join(',');

  /* ---------- Mission / Vision / Approche : 3 cartes ---------- */
  const mvaGrid = qs('#mva-grid');
  if (mvaGrid) {
    mvaGrid.innerHTML = CONFIG.missionVisionApproche.map(c =>
      `<div class="mva-card reveal">${icon(c.icon, { size: 28, cls: 'card-icon' })}<h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div>`
    ).join('');
  }

  /* ---------- Nos domaines d'intervention : grille de cartes ---------- */
  const domainesGrid = qs('#domaines-grid');
  if (domainesGrid) {
    domainesGrid.innerHTML = CONFIG.domaines.map(d =>
      `<div class="domain reveal">${icon(d.icon, { size: 28, cls: 'domain-icon' })}<h3>${esc(d.title)}</h3><p>${esc(d.desc)}</p></div>`
    ).join('');
  }

  /* ---------- Projet à l'honore : carte MERA + 3 cartes numérotées ---------- */
  const featured = qs('#featured');
  if (featured) {
    const f = CONFIG.featured;
    featured.innerHTML = `
      <div class="featured-intro">
        <h2>${esc(f.name)}</h2>
        <p class="lead">${esc(f.subtitle)}</p>
        <p class="lead">${esc(f.description)}</p>
        <div class="featured-photos">${f.photos.map(p => `<img src="${esc(img(p))}" alt="MERA — photographie du projet" loading="lazy">`).join('')}</div>
      </div>
      <div class="featured-cards">
        ${f.cards.map(c => `
          <article class="featured-card reveal">
            <div class="fc-num">${esc(c.number)}</div>
            <img class="fc-img" src="${esc(img(c.photo))}" alt="${esc(c.title)} — photographie" loading="lazy">
            <h3 class="fc-title">${esc(c.title)}</h3>
            <p class="fc-text">${esc(c.text)}</p>
          </article>`).join('')}
      </div>`;
  }

  /* ---------- Réalisations : carte Gold Award ---------- */
  const achievements = qs('#achievements');
  if (achievements) {
    const a = CONFIG.realisations.achievements[0];
    achievements.innerHTML = `
      <div class="achievement reveal">
        <div class="ach-medaille">${icon('medaille', { size: 160 })}</div>
        <div class="ach-count"><span class="counter">${esc(String(a.counter || 1))}</span><span class="counter-label">Gold Award</span></div>
        <h2 class="ach-title">${esc(a.name)}</h2>
        <p class="ach-text lead">${esc(a.text)}</p>
        <div class="ach-photos">${a.photos.map(p => `<img src="${esc(img(p))}" alt="${esc(a.name)}" loading="lazy">`).join('')}</div>
        <p class="ach-meta">${esc(a.team || 'Team 72')}</p>
      </div>`;
  }

  /* ---------- Équipe : 3 cartes (avatars, rôles masqués si vides, liens) ---------- */
  const teamGrid = qs('#team-grid');
  if (teamGrid) {
    teamGrid.innerHTML = CONFIG.team.map(m => {
      const initials = m.name.split(' ').slice(0, 3).map(s => (s || '')[0]).join('');
      const links = ['linkedin', 'email', 'whatsapp'].filter(k => m.links && m.links[k]);
      const sym = { linkedin: 'linkedin', email: 'mail', whatsapp: 'whatsapp' };
      const linkHtml = links.map(k =>
        `<a class="team-link" href="${esc(m.links[k])}" aria-label="${esc(cap(k))} de ${esc(m.name)}"><svg><use href="assets/icons/sprite.svg#icon-${sym[k]}"></use></svg></a>`
      ).join('');
      const photoHtml = m.photo
        ? `<img class="team-photo" src="${esc(img(m.photo))}" alt="Photo de ${esc(m.name)}" loading="lazy">`
        : `<div class="team-avatar">${esc(initials)}</div>`;
      return `<article class="team-card">
          ${photoHtml}
          <h3 class="team-name">${esc(m.name)}</h3>
          ${m.function ? `<p class="team-role">${esc(m.function)}</p>` : ''}
          ${m.bio ? `<p class="team-bio">${esc(m.bio)}</p>` : ''}
          <div class="team-links">${linkHtml}</div>
        </article>`;
    }).join('');
  }

  /* ---------- Contact : bouton « Nous écrire » (mailto) + rangée d'icônes sociales ---------- */
  const contactCta = qs('#contact-cta');
  if (contactCta) {
    const email = CONFIG.contact.links.email;
    contactCta.innerHTML = email ? `<a class="btn btn-primary" href="mailto:${esc(email)}">${esc(CONFIG.contact.ctaText || 'Nous écrire')}</a>` : '';
  }

  function renderSocialRow(el) {
    if (!el) return;
    const links = CONFIG.contact.links;
    const order = ['email', 'whatsapp', 'phone', 'instagram', 'linkedin', 'facebook', 'youtube', 'tiktok', 'x', 'github'];
    const labels = { email: 'E-mail', whatsapp: 'WhatsApp', phone: 'Téléphone', instagram: 'Instagram', linkedin: 'LinkedIn', facebook: 'Facebook', youtube: 'YouTube', tiktok: 'TikTok', x: 'X (Twitter)', github: 'GitHub' };
    el.innerHTML = order.filter(k => links[k]).map(k => {
      const href = links[k].startsWith('http')
        ? ` href="${esc(links[k])}" target="_blank" rel="noopener noreferrer"`
        : ` href="${esc(links[k])}"`;
      return `<a class="social-btn"${href} aria-label="${esc(labels[k])} — Laboratoire d'Innovation MERA"><svg><use href="assets/icons/sprite.svg#icon-${k}"></use></svg></a>`;
    }).join('');
  }
  renderSocialRow(qs('#contact-social'));
  renderSocialRow(qs('#footer-icons'));

  /* ---------- Projects page :MERA detail ---------- */
  const meraCarousel = document.getElementById('mera-carousel');
  if (meraCarousel && CONFIG.featured.photos.length) meraCarousel.dataset.images = CONFIG.featured.photos.map(img).join(',');

  const meraSpecs = qs('#mera-specs');
  if (meraSpecs) {
    meraSpecs.innerHTML = CONFIG.featured.specs.map(s =>
      `<li><strong>${esc(s.title)}</strong><p>${esc(s.text)}</p></li>`
    ).join('');
  }

  /* ---------- Compteurs (Gold Award) — animations lorsque chiffres vérifiés ---------- */
  document.querySelectorAll('.counter').forEach(el => {
    const target = parseInt(el.textContent, 10);
    const dur = 2600, start = performance.now();
    const tick = () => {
      const t = Math.min((performance.now() - start) / dur, 1);
      el.textContent = String(Math.round((1 - Math.pow(1 - t, 3)) * target));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });

  /* ---------- Révélation au scroll ---------- */
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    }), { threshold: 0.12 });
    qsa('.reveal').forEach(el => obs.observe(el));
  } else {
    qsa('.reveal').forEach(el => el.classList.add('visible'));
  }

  /* ---------- Mise en évidence de la navigation active ---------- */
  const navLinks = qsa('.navbar-links a.nav-link');
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const mark = () => {
    const y = window.scrollY + 160;
    let active = navLinks[0];
    sections.forEach((sec, i) => { if (sec.offsetTop <= y) active = navLinks[i]; });
    navLinks.forEach(a => a.classList.remove('active'));
    if (active) active.classList.add('active');
  };
  mark();
  window.addEventListener('scroll', mark, { passive: true });
})();
