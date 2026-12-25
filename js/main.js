(() => {
  'use strict';

  document.documentElement.classList.add('js');

  const config = window.SITE_CONFIG;
  const translations = window.SITE_TRANSLATIONS;
  const galleryItems = window.GALLERY_ITEMS;
  const AGE_SESSION_KEY = 'tiosam13-age-confirmed';

  let currentLanguage = 'en';
  let currentCurrency = 'usd';
  let sfwFilter = 'all';
  let nsfwFilter = 'semi-realistic';
  let ageConfirmed = false;
  let toastTimer;
  let lightboxTrigger = null;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const elements = {
    menuToggle: $('#menuToggle'),
    primaryNav: $('#primaryNav'),
    languageToggle: $('#languageToggle'),
    priceGrid: $('#priceGrid'),
    sfwGallery: $('#sfwGallery'),
    featuredGrid: $('#featuredGrid'),
    nsfwGallery: $('#nsfwGallery'),
    ageGate: $('#ageGate'),
    openAgeGate: $('#openAgeGate'),
    closeAgeGate: $('#closeAgeGate'),
    confirmAge: $('#confirmAge'),
    cancelAge: $('#cancelAge'),
    adultLocked: $('#adultLocked'),
    adultContent: $('#adultContent'),
    lightbox: $('#lightbox'),
    lightboxImage: $('#lightboxImage'),
    lightboxCaption: $('#lightboxCaption'),
    toast: $('#toast')
  };

  function t(key) {
    return translations[currentLanguage][key] || translations.en[key] || key;
  }

  function applyTranslations() {
    document.documentElement.lang = currentLanguage === 'pt' ? 'pt-BR' : 'en';
    $$('[data-i18n]').forEach((node) => {
      const key = node.dataset.i18n;
      if (translations[currentLanguage][key]) node.innerHTML = translations[currentLanguage][key];
    });
    elements.languageToggle.innerHTML = currentLanguage === 'en' ? 'PT <span aria-hidden="true">↗</span>' : 'EN <span aria-hidden="true">↗</span>';
    elements.languageToggle.setAttribute('aria-label', currentLanguage === 'en' ? 'Switch language to Portuguese' : 'Mudar idioma para inglês');
    document.title = currentLanguage === 'en'
      ? 'TioSam13 — Digital Artist & Character Illustrator'
      : 'TioSam13 — Artista Digital & Ilustrador de Personagens';
    renderPricing();
    renderSfwGallery();
    renderFeatured();
    if (ageConfirmed) renderNsfwGallery();
    updateMenuLabel();
  }

  function formatPrice(value, currency = currentCurrency) {
    if (value === null || value === undefined || value === '') return t('quote');
    if (currency === 'brl') {
      return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(value);
    }
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
  }

  function priceCard(index, styleTitle, styleDescription, values) {
    const bustIsQuote = values.bustUp === null || values.bustUp === undefined;
    const thighIsQuote = values.thighUp === null || values.thighUp === undefined;
    return `
      <article class="price-card style-price-card reveal">
        <div class="price-card-header"><h3>${styleTitle}</h3><span class="price-index">0${index}</span></div>
        <p class="price-card-description">${styleDescription}</p>
        <div class="price-option-row">
          <div class="price-option-copy"><strong>${t('bustName')}</strong><span>${t('bustDesc')}</span></div>
          <strong class="price-amount${bustIsQuote ? ' is-quote' : ''}">${formatPrice(values.bustUp)}</strong>
        </div>
        <div class="price-option-row">
          <div class="price-option-copy"><strong>${t('thighName')}</strong><span>${t('thighDesc')}</span></div>
          <strong class="price-amount${thighIsQuote ? ' is-quote' : ''}">${formatPrice(values.thighUp)}</strong>
        </div>
        <p class="price-card-footnote">${currentCurrency === 'brl' ? (currentLanguage === 'pt' ? 'Preço em reais — edite em js/config.js' : 'BRL price — edit in js/config.js') : (currentLanguage === 'pt' ? 'Valor-base em dólar americano' : 'Base price in US dollars')}</p>
      </article>`;
  }

  function renderPricing() {
    const values = config.prices[currentCurrency];
    elements.priceGrid.innerHTML = [
      priceCard(1, t('styleSemi'), t('styleSemiDesc'), values['semi-realistic']),
      priceCard(2, t('styleAnime'), t('styleAnimeDesc'), values.anime),
      priceCard(3, t('styleFurry'), t('styleFurryDesc'), values.furry)
    ].join('');

    $('#backgroundPrice').textContent = values.detailedBackground == null ? t('quote') : `+${formatPrice(values.detailedBackground)}`;
    $('#rightsPrice').textContent = values.commercialRights == null ? t('quote') : `+${formatPrice(values.commercialRights)}`;
    observeReveals();
  }

  function categoryLabel(style) {
    const labels = {
      'semi-realistic': currentLanguage === 'pt' ? 'Semi-realista' : 'Semi-realistic',
      anime: 'Anime',
      furry: 'Furry'
    };
    return labels[style] || t('artCaption');
  }

  // Each artwork can have a lightweight thumbnail and a separate full-size file.
  // The legacy `src` property remains supported for existing gallery entries.
  function getThumbnailSource(item) {
    return item.thumbnail || item.src || item.full || '';
  }

  function getFullSource(item) {
    return item.full || item.src || item.thumbnail || '';
  }

  function createArtworkCard(item, index, isNsfw = false) {
    const card = document.createElement('button');
    card.type = 'button';
    // Artwork cards stay visible independently from the scroll-reveal animation.
    // This avoids invisible-but-clickable thumbnails on browsers where the observer
    // does not fire as expected.
    card.className = `artwork-card${isNsfw ? ' nsfw-artwork' : ''}`;
    card.dataset.artworkId = item.id;
    card.setAttribute('aria-label', `${categoryLabel(item.style)} — ${item.alt}`);

    const imageWrap = document.createElement('span');
    imageWrap.className = 'artwork-image-wrap';

    const placeholder = document.createElement('span');
    placeholder.className = 'artwork-placeholder';
    const thumbnailSrc = getThumbnailSource(item);
    const fullSrc = getFullSource(item);
    const placeholderPath = thumbnailSrc || fullSrc;
    placeholder.innerHTML = `<span>${t('noArt')}<small>${placeholderPath ? placeholderPath.split('/').slice(-2).join('/') : item.id}</small></span>`;
    imageWrap.appendChild(placeholder);

    const img = document.createElement('img');
    img.alt = item.alt;
    img.loading = index < 4 ? 'eager' : 'lazy';
    img.decoding = 'async';
    img.draggable = false;
    img.dataset.src = thumbnailSrc;
    img.addEventListener('load', () => { placeholder.hidden = true; }, { once: true });
    img.addEventListener('error', () => { img.remove(); }, { once: true });
    imageWrap.appendChild(img);
    if ((!isNsfw || ageConfirmed) && thumbnailSrc) {
      img.src = thumbnailSrc;
      // Cached images can finish loading before the load handler is observed.
      if (img.complete && img.naturalWidth > 0) placeholder.hidden = true;
    }
    card.appendChild(imageWrap);

    const meta = document.createElement('span');
    meta.className = 'artwork-meta';
    meta.innerHTML = `<span>${categoryLabel(item.style)}</span><span>${String(index + 1).padStart(2, '0')}</span>`;
    card.appendChild(meta);
    card.addEventListener('click', () => openLightbox(item, isNsfw, card));
    if (isNsfw) {
      card.addEventListener('contextmenu', (event) => event.preventDefault());
      card.addEventListener('dragstart', (event) => event.preventDefault());
      card.addEventListener('selectstart', (event) => event.preventDefault());
    }
    return card;
  }

  function renderStylePreviews() {
    $$('[data-style-art]').forEach((container) => {
      const style = container.dataset.styleArt;
      const item = galleryItems.find((entry) =>
        entry.audience === 'sfw' && entry.style === style && entry.featured && getThumbnailSource(entry)
      ) || galleryItems.find((entry) =>
        entry.audience === 'sfw' && entry.style === style && getThumbnailSource(entry)
      );

      const previousImage = $('.style-card-preview', container);
      if (previousImage) previousImage.remove();
      container.classList.remove('has-art');
      if (!item) return;

      const image = document.createElement('img');
      image.className = 'style-card-preview';
      image.alt = `${categoryLabel(style)} artwork preview`;
      image.loading = 'eager';
      image.decoding = 'async';
      image.draggable = false;
      image.addEventListener('load', () => container.classList.add('has-art'), { once: true });
      image.addEventListener('error', () => {
        image.remove();
        container.classList.remove('has-art');
      }, { once: true });
      container.prepend(image);
      image.src = getThumbnailSource(item);
      if (image.complete && image.naturalWidth > 0) container.classList.add('has-art');
    });
  }

  function renderSfwGallery() {
    const items = galleryItems.filter((item) => item.audience === 'sfw' && (sfwFilter === 'all' || item.style === sfwFilter));
    elements.sfwGallery.replaceChildren();
    items.forEach((item, index) => elements.sfwGallery.appendChild(createArtworkCard(item, index)));
    observeReveals();
  }

  function renderFeatured() {
    const items = galleryItems.filter((item) => item.audience === 'sfw' && item.featured).slice(0, 4);
    elements.featuredGrid.replaceChildren();
    items.forEach((item, index) => elements.featuredGrid.appendChild(createArtworkCard(item, index)));
    observeReveals();
  }

  function renderNsfwGallery() {
    if (!ageConfirmed) return;
    const items = galleryItems.filter((item) => item.audience === 'nsfw' && item.style === nsfwFilter);
    elements.nsfwGallery.replaceChildren();
    items.forEach((item, index) => elements.nsfwGallery.appendChild(createArtworkCard(item, index, true)));
    observeReveals();
  }

  function setFilterButtons(container, value) {
    $$('button[data-filter]', container).forEach((button) => {
      const active = button.dataset.filter === value;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  function setCurrency(currency) {
    if (!['usd', 'brl'].includes(currency)) return;
    currentCurrency = currency;
    $$('.currency-button').forEach((button) => {
      const active = button.dataset.currency === currency;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    renderPricing();
  }

  function openAgeGate() {
    elements.ageGate.hidden = false;
    document.body.classList.add('modal-open');
    elements.confirmAge.focus();
  }

  function closeAgeGate() {
    elements.ageGate.hidden = true;
    document.body.classList.remove('modal-open');
    elements.openAgeGate.focus();
  }

  function enterAdultGallery() {
    ageConfirmed = true;
    try { sessionStorage.setItem(AGE_SESSION_KEY, 'yes'); } catch (error) { /* Private browsing may block storage. */ }
    elements.adultLocked.hidden = true;
    elements.adultContent.hidden = false;
    nsfwFilter = 'semi-realistic';
    setFilterButtons($('#nsfwFilters'), nsfwFilter);
    renderNsfwGallery();
    closeAgeGate();
  }

  function leaveAdultGallery() {
    ageConfirmed = false;
    try { sessionStorage.removeItem(AGE_SESSION_KEY); } catch (error) { /* Ignore storage restrictions. */ }
    elements.nsfwGallery.replaceChildren();
    elements.adultContent.hidden = true;
    elements.adultLocked.hidden = false;
    elements.openAgeGate.focus();
  }

  function openLightbox(item, isNsfw, trigger = document.activeElement) {
    const lightboxDialog = $('.lightbox-dialog');
    const image = elements.lightboxImage;
    const fullSource = getFullSource(item);
    const thumbnailSource = getThumbnailSource(item);
    let thumbnailFallbackUsed = false;

    lightboxTrigger = trigger;
    image.onerror = () => {
      if (!thumbnailFallbackUsed && thumbnailSource && thumbnailSource !== fullSource) {
        thumbnailFallbackUsed = true;
        image.src = thumbnailSource;
        return;
      }
      image.onerror = null;
      image.removeAttribute('src');
      showToast(t('imageUnavailable'));
    };
    image.src = fullSource;
    image.alt = item.alt;
    image.draggable = false;
    elements.lightboxCaption.textContent = `${categoryLabel(item.style)} · ${t('artCaption')}`;
    lightboxDialog.classList.toggle('is-nsfw', Boolean(isNsfw));
    elements.lightbox.classList.toggle('is-nsfw', Boolean(isNsfw));
    elements.lightbox.hidden = false;
    document.body.classList.add('modal-open');
    $('#closeLightbox').focus();
  }

  function closeLightbox() {
    elements.lightbox.hidden = true;
    elements.lightboxImage.onerror = null;
    elements.lightboxImage.removeAttribute('src');
    $('.lightbox-dialog').classList.remove('is-nsfw');
    elements.lightbox.classList.remove('is-nsfw');
    document.body.classList.remove('modal-open');
    if (lightboxTrigger && lightboxTrigger.isConnected) lightboxTrigger.focus();
    lightboxTrigger = null;
  }

  function showToast(message) {
    elements.toast.textContent = message;
    elements.toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => elements.toast.classList.remove('is-visible'), 2600);
  }

  async function copyDiscord() {
    const username = config.discord;
    try {
      await navigator.clipboard.writeText(username);
      showToast(t('copied'));
    } catch (error) {
      showToast(`${t('copyFailed')}${username}`);
    }
  }

  function updateMenuLabel() {
    if (!elements.menuToggle) return;
    elements.menuToggle.setAttribute('aria-label', elements.menuToggle.getAttribute('aria-expanded') === 'true' ? t('menuClose') : t('menuOpen'));
  }

  function closeMobileMenu() {
    elements.primaryNav.classList.remove('is-open');
    elements.menuToggle.setAttribute('aria-expanded', 'false');
    updateMenuLabel();
  }

  let revealObserver;
  function observeReveals() {
    if (!('IntersectionObserver' in window)) {
      $$('.reveal').forEach((element) => element.classList.add('is-visible'));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
    }
    $$('.reveal:not(.is-visible)').forEach((element) => revealObserver.observe(element));
  }

  function attachEvents() {
    elements.menuToggle.addEventListener('click', () => {
      const open = elements.menuToggle.getAttribute('aria-expanded') !== 'true';
      elements.menuToggle.setAttribute('aria-expanded', String(open));
      elements.primaryNav.classList.toggle('is-open', open);
      updateMenuLabel();
    });
    $$('#primaryNav a').forEach((link) => link.addEventListener('click', closeMobileMenu));

    elements.languageToggle.addEventListener('click', () => {
      currentLanguage = currentLanguage === 'en' ? 'pt' : 'en';
      applyTranslations();
    });
    $$('.currency-button').forEach((button) => button.addEventListener('click', () => setCurrency(button.dataset.currency)));

    $$('#sfwFilters button').forEach((button) => button.addEventListener('click', () => {
      sfwFilter = button.dataset.filter;
      setFilterButtons($('#sfwFilters'), sfwFilter);
      renderSfwGallery();
    }));
    $$('#nsfwFilters button').forEach((button) => button.addEventListener('click', () => {
      nsfwFilter = button.dataset.filter;
      setFilterButtons($('#nsfwFilters'), nsfwFilter);
      renderNsfwGallery();
    }));

    elements.openAgeGate.addEventListener('click', openAgeGate);
    elements.closeAgeGate.addEventListener('click', closeAgeGate);
    elements.cancelAge.addEventListener('click', closeAgeGate);
    elements.confirmAge.addEventListener('click', enterAdultGallery);
    $('#leaveAdultGallery').addEventListener('click', leaveAdultGallery);
    elements.ageGate.addEventListener('click', (event) => { if (event.target === elements.ageGate) closeAgeGate(); });

    $('#closeLightbox').addEventListener('click', closeLightbox);
    elements.lightbox.addEventListener('click', (event) => { if (event.target === elements.lightbox) closeLightbox(); });
    elements.lightbox.addEventListener('contextmenu', (event) => {
      if (elements.lightbox.classList.contains('is-nsfw')) event.preventDefault();
    });
    elements.lightbox.addEventListener('dragstart', (event) => {
      if (elements.lightbox.classList.contains('is-nsfw')) event.preventDefault();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        if (!elements.lightbox.hidden) closeLightbox();
        else if (!elements.ageGate.hidden) closeAgeGate();
        else closeMobileMenu();
      }
    });

    $('#copyDiscord').addEventListener('click', copyDiscord);
    $('#currentYear').textContent = new Date().getFullYear();

    // Disable basic save/drag/context-menu actions only inside the mature artwork area.
    $('#adultArea').addEventListener('contextmenu', (event) => {
      if (event.target.closest('.nsfw-artwork, .nsfw-grid, .lightbox-dialog')) event.preventDefault();
    });
    $('#adultArea').addEventListener('dragstart', (event) => {
      if (event.target.closest('.nsfw-artwork, .nsfw-grid')) event.preventDefault();
    });
    $('#adultArea').addEventListener('selectstart', (event) => {
      if (event.target.closest('.nsfw-artwork, .nsfw-grid')) event.preventDefault();
    });
  }

  function initialise() {
    const heroImage = $('.hero-featured-image');
    if (heroImage) {
      const markHeroImageLoaded = () => heroImage.closest('.hero-art-placeholder').classList.add('has-art');
      heroImage.addEventListener('load', markHeroImageLoaded, { once: true });
      heroImage.addEventListener('error', () => heroImage.remove(), { once: true });
      if (heroImage.complete && heroImage.naturalWidth > 0) markHeroImageLoaded();
    }

    // Link destinations are sourced from one editable configuration file.
    $('a[href="https://www.patreon.com/cw/tiosam"]').href = config.links.patreon;
    $('a[href="https://tiosam13.itch.io/"]').href = config.links.store;
    $('a[href="https://www.deviantart.com/tiosam13"]').href = config.links.deviantArt;
    $('a[href="https://www.artstation.com/tiosam13"]').href = config.links.artStation;
    $('a[href="https://www.pixiv.net/en/users/60523683"]').href = config.links.pixiv;
    $('a[href="https://x.com/tio_sam13"]').href = config.links.x;
    $$('a[href^="mailto:"]').forEach((link) => {
      if (link.id === 'commissionEmail' || link.textContent.trim() === 'Email') {
        link.href = `mailto:${config.email}?subject=${encodeURIComponent(currentLanguage === 'pt' ? 'Pedido de comissão' : 'Commission Inquiry')}`;
      }
    });

    attachEvents();
    renderStylePreviews();
    applyTranslations();
    setFilterButtons($('#sfwFilters'), sfwFilter);
    setCurrency('usd');

    try {
      ageConfirmed = sessionStorage.getItem(AGE_SESSION_KEY) === 'yes';
    } catch (error) { ageConfirmed = false; }
    if (ageConfirmed) {
      elements.adultLocked.hidden = true;
      elements.adultContent.hidden = false;
      renderNsfwGallery();
    }
    observeReveals();
  }

  initialise();
})();
