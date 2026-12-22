/* Gurman Burger — progressive enhancements for the bilingual menu. */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const root = document.documentElement;
  const mkTitle = document.title;
  const header = $('#siteHeader');
  const menu = $('#mobileMenu');
  const burger = $('.nav-burger');
  const themeButton = $('[data-theme-toggle]');
  const search = $('#menuSearch');
  const sort = $('#sortSel');
  const reset = $('#resetFilters');
  const grid = $('#menuGrid');
  const dialog = $('#itemDetails');
  const state = { cat: 'all', q: search.value, sort: sort.value };
  const t = key => I18N[root.lang][key];

  function remember(key, value) {
    try {
      localStorage.setItem('gurman-' + key, value);
    } catch {
      // Storage is optional. The current page still reflects the change.
    }
  }

  function node(tag, classes, text) {
    const el = document.createElement(tag);
    if (classes) el.className = classes;
    if (text) el.textContent = text;
    return el;
  }

  function icon(id) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'icon icon-' + id);
    svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS(ns, 'use');
    use.setAttribute('href', 'assets/icons.svg#' + id);
    svg.append(use);
    return svg;
  }

  const cover = $('#heroPhoto');
  const night = cover.srcset;

  function syncTheme() {
    const light = root.dataset.theme === 'light';
    cover.srcset = light ? cover.dataset.day : night;
    themeButton.setAttribute('aria-pressed', String(light));
    $('meta[name="theme-color"]').content = light ? '#fff8ed' : '#100e0c';
  }

  themeButton.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    remember('theme', root.dataset.theme);
    syncTheme();
  });

  function setNav(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', t(open ? 'nav.close' : 'nav.open'));
    if (open) $('a', menu).focus({ preventScroll: true });
  }

  burger.addEventListener('click', () => setNav(!menu.classList.contains('open')));
  document.addEventListener('click', event => {
    if (menu.classList.contains('open') && !burger.contains(event.target)) setNav(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      setNav(false);
      burger.focus();
    }
  });
  document.addEventListener('focusin', event => {
    if (menu.classList.contains('open') && !menu.contains(event.target) && !burger.contains(event.target)) {
      setNav(false);
    }
  });
  window.matchMedia('(max-width: 61.99rem)').addEventListener('change', () => setNav(false));

  const links = $$('a[href^="#"]', menu);
  const sections = links.map(a => $(a.hash));
  function syncLocation() {
    const line = header.getBoundingClientRect().bottom + 48;
    let active = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= line) active = i;
    });
    if (window.scrollY + window.innerHeight >= root.scrollHeight - 2) active = links.length - 1;
    links.forEach((link, i) => {
      if (i === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', syncLocation, { passive: true });
  window.addEventListener('resize', syncLocation);
  if ('ResizeObserver' in window) new ResizeObserver(syncLocation).observe(document.body);

  // Create the controls once so filtering leaves keyboard focus on the same button.
  const categories = [{ id: 'all' }, ...MENU];
  const chips = categories.map(category => {
    const chip = node('button', 'cat-chip');
    chip.type = 'button';
    chip.append(icon(category.id), node('span'));
    chip.addEventListener('click', () => {
      state.cat = category.id;
      renderResults();
      $('#meni').scrollIntoView({ block: 'start' });
    });
    if (category.id !== 'all') $('#catRow').append(node('span', 'divider'));
    $('#catRow').append(chip);
    return chip;
  });

  function photo({ item, category }) {
    if (!item.img) return icon(category.id);
    const img = node('img');
    img.src = item.img;
    img.alt = '';
    img.loading = 'lazy';
    img.addEventListener('error', () => img.replaceWith(icon(category.id)), { once: true });
    return img;
  }

  const price = item => item.price + ' ' + t('common.den');

  function showDetails(row) {
    const info = row.item[root.lang];
    $('#dishName').textContent = info.name;
    $('#dishDescription').textContent = info.desc;
    $('#dishPrice').textContent = price(row.item);
    $('#dishPhoto').replaceChildren(photo(row));
    dialog.showModal();
  }

  $('[data-close]', dialog).addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });

  function menuItem(row, featured) {
    const { item } = row;
    const info = item[root.lang];
    const button = node('button', featured ? 'pick-card' : 'brow');
    button.type = 'button';
    button.setAttribute('aria-haspopup', 'dialog');
    const picture = node('span', featured ? 'pick-photo' : 'thumb');
    picture.append(photo(row));
    const label = node('span', 'nm');
    label.append(node('b', '', info.name), node('span', '', info.desc));
    const cost = node('span', 'pr', price(item));
    const details = node('span', 'more');
    details.append(node('span', 'sr', t('menu.more') + ' ' + info.name), icon('info'));
    button.append(picture, label, cost, details);
    button.addEventListener('click', () => showDetails(row));
    return button;
  }

  function renderResults() {
    const rows = menuResults(state, root.lang);
    const full = state.cat === 'all' && !state.q.trim() && state.sort === 'default';
    const content = document.createDocumentFragment();
    if (full) {
      const picks = node('div', 'pick-grid');
      picks.id = 'picks-grid';
      picks.setAttribute('role', 'group');
      picks.setAttribute('aria-label', t('menu.pick'));
      const featured = rows.filter(row => row.item.pick).sort((a, b) => a.item.pick - b.item.pick);
      for (const row of featured) picks.append(menuItem(row, true));
      content.append(picks);
    }
    const board = node('div', 'board');
    for (const row of rows) {
      if (!full || !row.item.pick) board.append(menuItem(row, false));
    }
    content.append(rows.length ? board : node('p', 'empty-state', t('menu.empty')));
    grid.replaceChildren(content);
    chips.forEach((chip, i) => {
      chip.setAttribute('aria-pressed', String(categories[i].id === state.cat));
    });
    $('#menuCount').textContent = rows.length + ' ' + t(rows.length === 1 ? 'menu.item' : 'menu.items');
    reset.hidden = full && state.q === '';
  }

  search.addEventListener('input', () => {
    state.q = search.value;
    renderResults();
  });
  sort.addEventListener('change', () => {
    state.sort = sort.value;
    renderResults();
  });
  reset.addEventListener('click', () => {
    state.cat = 'all';
    state.q = search.value = '';
    state.sort = sort.value = 'default';
    renderResults();
    search.focus({ preventScroll: true });
  });

  const questions = HELP.map(() => {
    const item = node('details', 'faq-item');
    item.append(node('summary', 'faq-q'), node('p', 'faq-a'));
    $('#faqList').append(item);
    return item;
  });

  function translate() {
    const lang = root.lang;
    document.title = lang === 'en' ? $('meta[name="title-en"]').content : mkTitle;
    $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    for (const attr of ['aria-label', 'alt', 'placeholder']) {
      const key = 'data-i18n-' + attr;
      $$('[' + key + ']').forEach(el => el.setAttribute(attr, t(el.getAttribute(key))));
    }
    $$('[data-lang]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.lang === lang)));
    chips.forEach((chip, i) => {
      $('span', chip).textContent = i ? categories[i][lang].name : t('menu.all');
    });
    questions.forEach((item, i) => {
      $('summary', item).textContent = HELP[i][lang].q;
      $('p', item).textContent = HELP[i][lang].a;
    });
    renderResults();
  }

  $$('[data-lang]').forEach(btn => btn.addEventListener('click', () => {
    root.lang = btn.dataset.lang;
    remember('lang', root.lang);
    translate();
  }));

  // Reflect any form values restored when navigating back to the page.
  window.addEventListener('pageshow', event => {
    if (event.persisted) {
      state.q = search.value;
      state.sort = sort.value;
      renderResults();
    }
  });
  $('#heroPrice').textContent = MENU[0].items[0].price;
  syncTheme();
  translate();
  syncLocation();
  // Preserve bookmarks to the former separate picks section.
  if (location.hash === '#' + encodeURIComponent('izборот')) $('#meni').scrollIntoView();
})();
