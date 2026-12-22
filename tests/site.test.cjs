/* Run with node --test. No package install or network needed. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const html = read('index.html');
const js = read('assets/app.js');
const data = vm.runInNewContext(read('assets/data.js') + '\n;({ MENU, HELP, I18N })');
const { MENU, HELP, I18N } = data;
const entries = MENU.flatMap(c => c.items);
const info = JSON.parse(html.match(/<script type="application\/ld\+json">([^]*?)<\/script>/)[1]);

test('Structured data, all five categories and 20 menu prices agree', () => {
  assert.equal(entries.length, 20);
  assert.equal(MENU.length, 5);
  assert.equal(info.menu.hasMenuSection.length, MENU.length);
  MENU.forEach((cat, n) => {
    const section = info.menu.hasMenuSection[n];
    assert.equal(cat.mk.name, section.name);
    assert.equal(section.hasMenuItem.length, cat.items.length);
    cat.items.forEach((item, i) => {
      const actual = section.hasMenuItem[i];
      assert.equal(actual.name, item.mk.name);
      assert.equal(actual.description, item.mk.desc);
      assert.equal(actual.offers.priceCurrency, 'MKD');
      assert.equal(+actual.offers.price, item.price);
      for (const lang of ['mk','en']) assert.ok(item[lang].name && item[lang].desc);
    });
  });
});

test('Each sandwich has its own real photo, and every local asset exists', () => {
  assert.equal(new Set(MENU[0].items.map(i => i.img)).size, 5);
  const src = html + read('assets/data.js') + js;
  for (const [, file] of src.matchAll(/["'](assets\/[\w./-]+\.[a-z0-9]+)["']/g)) {
    assert.ok(fs.statSync(path.join(__dirname,'..',file)).size, file);
  }
});

test('Both languages cover displayed text, accessible names and FAQ content', () => {
  assert.deepEqual(Object.keys(I18N.mk).sort(), Object.keys(I18N.en).sort());
  assert.equal(HELP.length, 11);
  for (const lang of ['mk', 'en']) {
    for (const [,key] of (html + js).matchAll(/(?:data-i18n(?:-[\w-]+)?=|\bt\()["']([\w.]+)["']/g)) {
      assert.ok(I18N[lang][key], lang + ' ' + key);
    }
    assert.ok(HELP.every(f => f[lang].q && f[lang].a));
  }
});

test('Directions and English address preserve the full street number', () => {
  assert.match(I18N.en['contact.addressV'], /15g/i);
  const maps = (html + js).match(/https:\/\/www.google.com\/maps\/search\/[^"']+/)[0];
  assert.match(new URL(maps.replace('&amp;', '&')).searchParams.get('query'), /15[гg]/i);
  for (const [,phone] of html.matchAll(/href="tel:([^"]+)"/g)) assert.equal(phone, info.telephone);
});

test('Skip link leads to the menu, and there are no dangling internal links or duplicate IDs', () => {
  assert.match(html, /class="skip" href="#meni"/);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(ids.length, new Set(ids).size);
  for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(target), target);
});

test('Navigation, search, categories and theme expose their state or label', () => {
  assert.match(html, /aria-controls="mobileMenu"/);
  assert.match(html, /<input[^>]*id="menuSearch"[^>]*aria-label/);
  assert.match(js, /aria-pressed/);
  assert.match(js, /Escape/);
});

const results = vm.runInNewContext(read('assets/data.js') + '\n;menuResults');
const search = (change, lang = 'mk') => results({cat: 'all', q: '', sort: 'default', ...change}, lang);

test('Queries in either language survive a language switch and combine with categories', () => {
  assert.equal(search({}).length, 20);
  for (const lang of ['en', 'mk']) {
    assert.equal(search({q: '  ШАРСКА  '}, lang).length, 1);
    assert.equal(search({q: 'crispy burger'}, lang)[0].item.price, 300);
    assert.equal(search({q: 'burger', cat: 'drinks'}, lang).length, 0);
    assert.equal(search({cat: 'fries'}, lang).length, 2);
    assert.equal(search({q: '  '}, lang).length, 20);
    assert.equal(search({q: '<div>nothing</div>'}, lang).length, 0);
  }
});

test('Sort is stable across categories and does not mutate recommended order', () => {
  const ascending = search({sort: 'price-asc'}).map(x => x.item.price);
  const descending = search({sort: 'price-desc'}).map(x => x.item.price);
  assert.deepEqual(descending, ascending.slice().reverse());
  assert.ok(ascending.every((p, i) => i === 0 || p >= ascending[i - 1]));
  for (const lang of ['mk', 'en']) {
    const names = search({sort: 'name'}, lang).map(x => x.item[lang].name);
    assert.ok(names.every((n, i) => i === 0 || n.localeCompare(names[i - 1], lang) >= 0));
  }
  assert.equal(search({})[0].item.en.name, 'Gurman Burger');
  assert.equal(entries.filter(i => i.pick).length, 4);
});

test('Night and daylight covers have small and full sources for each screen size', () => {
  for (const file of ['gurman-grill', 'gurman-day']) {
    for (const variant of ['', '-small']) {
      const name = 'assets/images/' + file + variant + '.webp';
      assert.ok((html + js).includes(name), name);
      assert.ok(fs.statSync(path.join(__dirname, '..', name)).size < (variant ? 120000 : 330000));
    }
  }
});

test('Toast description does not infer an unspecified meat type', () => {
  const toast = MENU.find(category => category.id === 'toast');
  assert.doesNotMatch(toast.en.desc, /pork/i);
  assert.doesNotMatch(toast.items[0].en.desc, /pork/i);
});
