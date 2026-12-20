/* Gurman Burger — app.js (single-page night-kitchen build) */
(function () {
  'use strict';

  const $ = (sel, el) => (el || document).querySelector(sel);
  const $$ = (sel, el) => Array.from((el || document).querySelectorAll(sel));

  const store = {
    get(k, fallback) {
      try {
        return localStorage.getItem(k) || fallback;
      } catch (e) {
        return fallback;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem(k, v);
      } catch (e) {
        /* private mode */
      }
    },
  };

  let lang = store.get('gurman-lang', 'mk');
  if (lang !== 'mk' && lang !== 'en') lang = 'mk';

  const t = (key) => (I18N[lang] && I18N[lang][key]) || I18N.mk[key] || key;
  const L = (obj) => (obj && obj[lang]) || (obj && obj.mk) || {};

  const FACEBOOK_URL = 'https://www.facebook.com/p/%D0%93%D1%83%D1%80%D0%BC%D0%B0%D0%BD-%D0%91%D1%83%D1%80%D0%B3%D0%B5%D1%80-100087244670672/';
  const MESSENGER_URL = 'https://m.me/100087244670672';
  const PHONE_URL = 'tel:+38976355403';
  const DIRECTIONS_URL = 'https://www.google.com/maps/search/?api=1&query=Moskovska+15%2C+Skopje';

  /* ---------- static translations ---------- */
  function applyStaticTranslations() {
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    $$('[data-i18n-placeholder]').forEach((el) => {
      el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder));
    });
    $$('[data-i18n-aria-label]').forEach((el) => {
      el.setAttribute('aria-label', t(el.dataset.i18nAriaLabel));
    });
    $$('.lang-toggle button').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });
    const titleEn = $('meta[name="title-en"]');
    if (titleEn) {
      if (!document.documentElement.dataset.titleMk) {
        document.documentElement.dataset.titleMk = document.title;
      }
      document.title = lang === 'en' ? titleEn.content : document.documentElement.dataset.titleMk;
    }
  }

  /* ---------- marquee ---------- */
  function marqueeSet(words, sep) {
    const set = document.createElement('div');
    set.className = 'mq-set';
    words.forEach((w) => {
      const span = document.createElement('span');
      span.textContent = w;
      const i = document.createElement('i');
      i.textContent = sep;
      set.append(span, i);
    });
    return set;
  }

  function renderMarquee() {
    const bigTrack = $('[data-marquee="big"]');
    if (bigTrack) {
      bigTrack.innerHTML = '';
      bigTrack.append(marqueeSet(MARQUEE_BIG[lang], '✦'), marqueeSet(MARQUEE_BIG[lang], '✦'));
    }
    const subTrack = $('[data-marquee="sub"]');
    if (subTrack) {
      const words = [t('marquee.sub1'), t('marquee.sub2'), t('marquee.sub3'), t('marquee.sub4')];
      subTrack.innerHTML = '';
      subTrack.append(marqueeSet(words, '·'), marqueeSet(words, '·'));
    }
  }

  /* ---------- home: numbered pick cards 01–04 ---------- */
  function renderPicks() {
    const grid = $('#picks-grid');
    if (!grid) return;
    grid.innerHTML = '';
    PICKS.forEach((p) => {
      const info = L(p);
      const card = document.createElement('article');
      card.className = 'pick-card' + (p.variant ? ' ' + p.variant : '');
      card.innerHTML = `
        <span class="ghost-no" aria-hidden="true">${p.no}</span>
        <div class="pick-photo"><img src="${p.img}" alt="${info.name}" width="1024" height="577" loading="lazy" /></div>
        <div class="pick-body">
          <h3>${info.name}</h3>
          <p>${info.desc}</p>
          <div class="pick-foot">
            <span class="pick-price">${p.price} ${t('common.den')}<small>+</small></span>
            <a class="pick-plus" href="#meni" aria-label="${info.name}">+</a>
          </div>
        </div>`;
      grid.appendChild(card);
    });
  }

  /* ---------- menu board ---------- */
  const menuState = { cat: 'all', q: '', sort: 'default' };

  function renderMenuBoard() {
    const grid = $('#menuGrid');
    if (!grid) return;
    const chips = $('#catRow');
    const count = $('#menuCount');
    const reset = $('#resetFilters');

    chips.innerHTML = '';
    const allChip = document.createElement('button');
    allChip.className = 'cat-chip' + (menuState.cat === 'all' ? ' active' : '');
    allChip.textContent = t('menu.all');
    allChip.addEventListener('click', () => {
      menuState.cat = 'all';
      renderMenuBoard();
    });
    chips.appendChild(allChip);
    MENU.forEach((c) => {
      const chip = document.createElement('button');
      chip.className = 'cat-chip' + (menuState.cat === c.id ? ' active' : '');
      chip.textContent = L(c).name;
      chip.addEventListener('click', () => {
        menuState.cat = c.id;
        renderMenuBoard();
      });
      chips.appendChild(chip);
    });

    const q = menuState.q.trim().toLowerCase();
    let rows = [];
    MENU.forEach((c) => {
      if (menuState.cat !== 'all' && menuState.cat !== c.id) return;
      c.items.forEach((it) => {
        const I = L(it);
        if (q && !(I.name + ' ' + I.desc).toLowerCase().includes(q)) return;
        rows.push({ cat: c, item: it, info: I });
      });
    });

    if (menuState.sort === 'price-asc') rows.sort((a, b) => a.item.price - b.item.price);
    else if (menuState.sort === 'price-desc') rows.sort((a, b) => b.item.price - a.item.price);
    else if (menuState.sort === 'name') rows.sort((a, b) => a.info.name.localeCompare(b.info.name, lang));

    grid.innerHTML = '';
    let counter = 0;

    function rowEl(r) {
      counter++;
      const row = document.createElement('div');
      row.className = 'brow';
      row.innerHTML = `
        <span class="no">${String(counter).padStart(2, '0')}</span>
        <img class="thumb" src="${r.cat.img}" alt="" loading="lazy" />
        <span class="nm"><b>${r.info.name}</b><span>${r.info.desc}</span></span>
        <span class="pr">${r.item.price} ${t('common.den')}</span>`;
      return row;
    }

    function catHead(c, n) {
      const head = document.createElement('div');
      head.className = 'menu-cat-head';
      head.innerHTML = `<h3>${L(c).name}</h3><span>${c.no} · ${n} ${n === 1 ? t('menu.item') : t('menu.items')}</span>`;
      return head;
    }

    if (menuState.sort === 'default') {
      MENU.forEach((c) => {
        const inCat = rows.filter((r) => r.cat === c);
        if (!inCat.length) return;
        grid.appendChild(catHead(c, inCat.length));
        inCat.forEach((r) => grid.appendChild(rowEl(r)));
      });
    } else {
      rows.forEach((r) => grid.appendChild(rowEl(r)));
    }

    if (!rows.length) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = t('menu.empty');
      grid.appendChild(empty);
    }

    count.textContent = `${rows.length} ${rows.length === 1 ? t('menu.item') : t('menu.items')}`;
    reset.hidden = !(menuState.cat !== 'all' || menuState.q || menuState.sort !== 'default');
  }

  function setupMenuTools() {
    const input = $('#menuSearch');
    const sort = $('#sortSel');
    const reset = $('#resetFilters');
    if (!input || !sort) return;
    input.addEventListener('input', () => {
      menuState.q = input.value;
      renderMenuBoard();
    });
    sort.addEventListener('change', () => {
      menuState.sort = sort.value;
      renderMenuBoard();
    });
    if (reset) {
      reset.addEventListener('click', () => {
        menuState.cat = 'all';
        menuState.q = '';
        menuState.sort = 'default';
        input.value = '';
        sort.value = 'default';
        renderMenuBoard();
      });
    }
  }

  /* ---------- FAQ accordion ---------- */
  function renderFaq() {
    const list = $('#faqList');
    if (!list) return;
    list.innerHTML = '';
    HELP.forEach((h) => {
      const H = L(h);
      const item = document.createElement('div');
      item.className = 'faq-item';
      const btn = document.createElement('button');
      btn.className = 'faq-q';
      btn.type = 'button';
      btn.setAttribute('aria-expanded', 'false');
      btn.innerHTML = `<span>${H.q}</span><span class="fx" aria-hidden="true">+</span>`;
      const answer = document.createElement('div');
      answer.className = 'faq-a';
      answer.innerHTML = `<div class="faq-a-in"><p>${H.a}</p></div>`;
      btn.addEventListener('click', () => {
        const open = item.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
      });
      item.append(btn, answer);
      list.appendChild(item);
    });
  }

  /* ---------- chrome: header, drawer, toggles, links ---------- */
  function setupChrome() {
    $$('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = next;
        store.set('gurman-theme', next);
      });
    });

    $$('.lang-toggle button').forEach((btn) => {
      btn.addEventListener('click', () => {
        lang = btn.dataset.lang;
        store.set('gurman-lang', lang);
        refresh();
      });
    });

    const mobileMenu = $('#mobileMenu');
    const burger = $('.nav-burger');
    if (mobileMenu && burger) {
      burger.addEventListener('click', () => {
        const open = mobileMenu.classList.toggle('open');
        burger.setAttribute('aria-expanded', String(open));
      });
      $$('a', mobileMenu).forEach((a) =>
        a.addEventListener('click', () => {
          mobileMenu.classList.remove('open');
          burger.setAttribute('aria-expanded', 'false');
        })
      );
    }

    $$('[data-facebook]').forEach((a) => (a.href = FACEBOOK_URL));
    $$('[data-messenger]').forEach((a) => (a.href = MESSENGER_URL));
    $$('[data-phone]').forEach((a) => (a.href = PHONE_URL));
    $$('[data-directions]').forEach((a) => (a.href = DIRECTIONS_URL));
  }

  /* ---------- scroll effects: progress, header, spy, reveal, toTop ---------- */
  function setupScrollEffects() {
    const header = $('#siteHeader');
    const progress = $('#progress');
    const toTop = $('#toTop');
    const tickets = $$('.ticket[data-spy]');
    const sections = tickets
      .map((tk) => document.getElementById(tk.dataset.spy))
      .filter(Boolean);

    function onScroll() {
      const y = window.scrollY;
      if (header) header.classList.toggle('scrolled', y > 10);
      if (progress) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
      }
      if (toTop) toTop.classList.toggle('show', y > 600);

      let current = '';
      const limit = y + 140;
      sections.forEach((sec) => {
        if (sec.offsetTop <= limit) current = sec.id;
      });
      tickets.forEach((tk) => tk.classList.toggle('active', tk.dataset.spy === current));
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (toTop) {
      toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    const rvEls = $$('.rv');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add('in');
              io.unobserve(en.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      rvEls.forEach((el) => io.observe(el));
    } else {
      rvEls.forEach((el) => el.classList.add('in'));
    }
  }

  function refresh() {
    applyStaticTranslations();
    renderMarquee();
    renderPicks();
    renderMenuBoard();
    renderFaq();
    const input = $('#menuSearch');
    if (input) input.setAttribute('placeholder', t('menu.search'));
    const sort = $('#sortSel');
    if (sort) sort.setAttribute('aria-label', t('menu.sortLabel'));
  }

  setupChrome();
  setupMenuTools();
  setupScrollEffects();
  refresh();
})();
