/* Gurman Burger — data & i18n (MK default / EN) */

const MENU = [
  {
    id: 'sandwiches',
    mk: {
      name: 'Сендвичи',
      desc: 'Плескавица, криспи или пилешки стек на скара — секогаш со помфрит и свежо бургер лепче.',
    },
    en: {
      name: 'Sandwiches',
      desc: 'Pljeskavica, crispy or grilled chicken — always with fries and a fresh burger bun.',
    },
    items: [
      {
        img: 'assets/images/hero-gurman-burger.jpg',
        pick: 1,
        mk: { name: 'Гурман Бургер', desc: 'Гурманска плескавица, помфрит, бургер лепче' },
        en: { name: 'Gurman Burger', desc: 'Gourmet pljeskavica, fries, burger bun' },
        price: 300,
      },
      {
        img: 'assets/images/burger-hamburger.jpg',
        pick: 4,
        mk: { name: 'Хамбургер', desc: 'Лесковачка плескавица, помфрит, бургер лепче' },
        en: { name: 'Hamburger', desc: 'Leskovac pljeskavica, fries, burger bun' },
        price: 250,
      },
      {
        img: 'assets/images/burger-chicken.jpg',
        mk: { name: 'Пилешки стек', desc: 'Пилешки стек, помфрит, бургер лепче' },
        en: { name: 'Chicken Steak', desc: 'Chicken steak, fries, burger bun' },
        price: 300,
      },
      {
        img: 'assets/images/burger-sharska.jpg',
        pick: 3,
        mk: { name: 'Шарска', desc: 'Шарска плескавица, помфрит, бургер лепче' },
        en: { name: 'Sharska', desc: 'Sharska pljeskavica, fries, burger bun' },
        price: 300,
      },
      {
        img: 'assets/images/burger-crispy.jpg',
        pick: 2,
        mk: { name: 'Криспи Бургер', desc: 'Пилешки криспи, помфрит, бургер лепче' },
        en: { name: 'Crispy Burger', desc: 'Crispy chicken, fries, burger bun' },
        price: 300,
      },
    ],
  },
  {
    id: 'toast',
    mk: { name: 'Тост', desc: 'Печен тост со врат, павлака, кашкавал и печурки.' },
    en: { name: 'Toast', desc: 'Grilled toast with neck meat, sour cream, cheese and mushrooms.' },
    items: [
      {
        img: 'assets/images/toast-gurman.jpg',
        mk: { name: 'Гурман Тост', desc: 'Врат, павлака, кашкавал, печурки' },
        en: { name: 'Gurman Toast', desc: 'Neck meat, sour cream, cheese, mushrooms' },
        price: 250,
      },
      {
        mk: { name: 'Тост со млечен кашкавал', desc: 'Млечен кашкавал' },
        en: { name: 'Toast with Melted Cheese', desc: 'Melted cheese' },
        price: 180,
      },
      {
        mk: { name: 'Тост со кулен и млечен кашкавал', desc: 'Кулен и млечен кашкавал' },
        en: { name: 'Toast with Kulen and Melted Cheese', desc: 'Kulen and melted cheese' },
        price: 200,
      },
      {
        mk: { name: 'Тост со шунка и кашкавал', desc: 'Шунка и кашкавал' },
        en: { name: 'Toast with Ham and Cheese', desc: 'Ham and cheese' },
        price: 200,
      },
    ],
  },
  {
    id: 'hotdog',
    mk: { name: 'Хот дог', desc: 'Виршла во лепче, со помфрит.' },
    en: { name: 'Hot Dog', desc: 'Sausage in a bun, with fries.' },
    items: [
      {
        img: 'assets/images/hotdog-classic.jpg',
        mk: { name: 'Хот дог со една виршла', desc: 'Една виршла, помфрит' },
        en: { name: 'Hot Dog with One Sausage', desc: 'One sausage, fries' },
        price: 200,
      },
      {
        mk: { name: 'Хот дог со две виршли', desc: 'Две виршли, помфрит' },
        en: { name: 'Hot Dog with Two Sausages', desc: 'Two sausages, fries' },
        price: 250,
      },
    ],
  },
  {
    id: 'fries',
    mk: { name: 'Помфрит', desc: 'Златен и хруплив.' },
    en: { name: 'Fries', desc: 'Golden and crispy.' },
    items: [
      {
        img: 'assets/images/fries-portion.jpg',
        mk: { name: 'Мал Помфрит', desc: 'Порција мал помфрит' },
        en: { name: 'Small Fries', desc: 'Portion of small fries' },
        price: 80,
      },
      {
        img: 'assets/images/fries-portion.jpg',
        mk: { name: 'Голем Помфрит', desc: 'Порција голем помфрит' },
        en: { name: 'Large Fries', desc: 'Portion of large fries' },
        price: 110,
      },
    ],
  },
  {
    id: 'drinks',
    mk: { name: 'Пијалаци', desc: 'Лименки 0.33л и вода.' },
    en: { name: 'Drinks', desc: '0.33l cans and water.' },
    items: [
      {
        img: 'assets/images/drinks-cold.jpg',
        mk: { name: 'Пиво Златен даб лименка', desc: 'Пиво лименка 0.33л' },
        en: { name: 'Zlaten Dab Beer (Can)', desc: 'Beer can 0.33l' },
        price: 120,
      },
      {
        mk: { name: 'Туборг лименка', desc: 'Пиво лименка 0.33л' },
        en: { name: 'Tuborg (Can)', desc: 'Beer can 0.33l' },
        price: 120,
      },
      {
        mk: { name: 'Газоза лименка', desc: 'Газиран пијалок 0.33л' },
        en: { name: 'Gazoza (Can)', desc: 'Fizzy drink 0.33l' },
        price: 80,
      },
      {
        mk: { name: 'Миринда лименка', desc: 'Газиран пијалок 0.33л' },
        en: { name: 'Mirinda (Can)', desc: 'Fizzy drink 0.33l' },
        price: 80,
      },
      {
        mk: { name: 'Пепси лименка', desc: 'Газиран пијалок 0.33л' },
        en: { name: 'Pepsi (Can)', desc: 'Fizzy drink 0.33l' },
        price: 80,
      },
      {
        mk: { name: 'Вода газирана', desc: 'Минерална газирана вода' },
        en: { name: 'Sparkling Water', desc: 'Mineral sparkling water' },
        price: 60,
      },
      {
        mk: { name: 'Вода негазирана', desc: 'Природна изворска вода' },
        en: { name: 'Still Water', desc: 'Natural spring water' },
        price: 60,
      },
    ],
  },
];

const HELP = [
  {
    mk: {
      q: 'Колку е цената на Гурман Бургер?',
      a: '300 ден. за целата порција — плескавица, помфрит и бургер лепче. Без доплата за лепчето.',
    },
    en: {
      q: 'How much is the Gurman Burger?',
      a: '300 den. for the full portion — pljeskavica, fries and burger bun. No extra charge for the bun.',
    },
  },
  {
    mk: { q: 'Каде се наоѓате?', a: 'Московска 15г, 1000 Скопје.' },
    en: { q: 'Where are you located?', a: 'Moskovska 15g, 1000 Skopje.' },
  },
  {
    mk: { q: 'Кое е вашето работно време?', a: '09:00–21:00 секој ден. Потврдете по телефон: 076 355 403.' },
    en: { q: 'What are your opening hours?', a: '09:00–21:00 every day. Confirm by phone: 076 355 403.' },
  },
  {
    mk: { q: 'Како да нарачам?', a: 'Најбрзо е со еден повик — 076 355 403.' },
    en: { q: 'How can I order?', a: 'Call us on 076 355 403 to order.' },
  },
  {
    mk: { q: 'Дали имате достава?', a: 'Преку Wolt — побарајте нè во апликацијата.' },
    en: { q: 'Do you deliver?', a: 'Via Wolt — find us on their app.' },
  },
  {
    mk: { q: 'Како се плаќа?', a: 'Прашајте по телефон: 076 355 403.' },
    en: { q: 'How can I pay?', a: 'Ask us by phone: 076 355 403.' },
  },
  {
    mk: {
      q: 'Дали имате вегетаријански опции?',
      a: 'Имаме тост со кашкавал, помфрит и пијалаци. Детали по телефон: 076 355 403.',
    },
    en: {
      q: 'Do you have vegetarian options?',
      a: 'We have cheese toast, fries and drinks. Details by phone: 076 355 403.',
    },
  },
  {
    mk: { q: 'Дали имате хот дог?', a: 'Да — со една или две виршли, секогаш со помфрит.' },
    en: { q: 'Do you have hot dogs?', a: 'Yes — with one or two sausages, always with fries.' },
  },
  {
    mk: { q: 'Дали помфритот е вклучен?', a: 'Секој сендвич доаѓа со помфрит и свежо бургер лепче.' },
    en: { q: 'Are fries included?', a: 'Every sandwich comes with fries and a fresh burger bun.' },
  },
  {
    mk: {
      q: 'Од каде се фотографиите и цените?',
      a: 'Менито, цените и фотографиите во менито се од објавите на Гурман Бургер на Facebook и Wolt, проверени на 17.12.2026. Насловната фотографија е дигитално обработена.',
    },
    en: {
      q: 'Where do the photos and prices come from?',
      a: 'The menu, prices and menu photos are from Gurman Burger on Facebook and Wolt, checked on 17 December 2026. The cover image is digitally enhanced.',
    },
  },
  {
    mk: { q: 'Како да ве контактирам?', a: 'Телефон: 076 355 403, или преку Facebook страницата на Гурман Бургер.' },
    en: { q: 'How can I contact you?', a: 'Phone: 076 355 403, or via the Gurman Burger Facebook page.' },
  },
];

const I18N = {
  mk: {
    'skip': 'Прескокни до менито',
    'brand': 'Гурман Бургер',
    'brand.first': 'Гурман',
    'brand.last': 'Бургер',
    'nav.home': 'Почетна',
    'nav.menu': 'Мени',
    'nav.about': 'За нас',
    'nav.help': 'Прашања',
    'nav.visit': 'Контакт',
    'nav.open': 'Отвори навигација',
    'nav.close': 'Затвори навигација',
    'nav.label': 'Главна навигација',
    'nav.up': 'Врати се на почеток',
    'a11y.theme': 'Светла тема',
    'a11y.lang': 'Јазик',
    'a11y.call': 'Јави се на 076 355 403',
    'hero.kicker': 'Свежо од скара',
    'hero.sub': 'Сочна гурманска плескавица, златен помфрит и свежо лепче. Сè во еден бургер.',
    'hero.alt': 'Гурман Бургер со плескавица, зелена салата и помфрит',
    'hero.ctaMenu': 'Види мени',
    'hero.ctaCall': 'Нарачај',
    'hero.address': 'Московска 15г, Скопје',
    'hero.hours': 'Секој ден 09:00–21:00',
    'menu.title': 'Нашето мени',
    'menu.search': 'Пребарај во менито',
    'menu.sortLabel': 'Подреди го менито',
    'menu.sortDefault': 'Препорачано',
    'menu.sortPriceAsc': 'Прво најевтини',
    'menu.sortPriceDesc': 'Прво најскапи',
    'menu.sortName': 'Име од А до Ш',
    'menu.all': 'Сите',
    'menu.categories': 'Категории на менито',
    'menu.reset': 'Исчисти филтри',
    'menu.items': 'ставки',
    'menu.item': 'ставка',
    'menu.empty': 'Нема резултати. Пробај со друг збор или исчисти ги филтрите.',
    'menu.pick': 'Избор на куќата',
    'menu.more': 'Детали за',
    'menu.close': 'Затвори детали',
    'menu.call': 'Нарачај по телефон',
    'photo.credit': 'Мени, цени и фотографии од Facebook и Wolt · Проверено на 17.12.2026',
    'about.title': 'На Московска 15г',
    'about.p1': 'Кај нас помфритот оди во бургерот. Плескавицата ја обликуваме рачно, ја печеме на скара и ја ставаме во свежо лепче со златен помфрит.',
    'about.p2': 'Повеќе ти се јаде нешто крцкаво? Пробај го криспи бургерот или избери еден од четирите тоста. Подготвуваме по нарачка, секој ден од 09 до 21 часот.',
    'about.ctaFb': 'Следи нè на Facebook',
    'about.alt': 'Пилешки стек во лепче со помфрит и свежа салата',
    'faq.title': 'Чести прашања',
    'contact.title': 'Дојди или јави се',
    'contact.location': 'Локација',
    'contact.addressV': 'Московска 15г, 1000 Скопје',
    'contact.directions': 'Отвори во Google Maps',
    'contact.hours': 'Работно време',
    'contact.hoursV': 'Секој ден од 09:00 до 21:00',
    'contact.orderTitle': 'Нарачки по телефон',
    'footer.rights': '© 2026 Гурман Бургер, Скопје',
    'common.den': 'ден.',
  },
  en: {
    'skip': 'Skip to the menu',
    'brand': 'Gurman Burger',
    'brand.first': 'Gurman',
    'brand.last': 'Burger',
    'nav.home': 'Home',
    'nav.menu': 'Menu',
    'nav.about': 'About',
    'nav.help': 'FAQ',
    'nav.visit': 'Contact',
    'nav.open': 'Open navigation',
    'nav.close': 'Close navigation',
    'nav.label': 'Main navigation',
    'nav.up': 'Back to top',
    'a11y.theme': 'Light theme',
    'a11y.lang': 'Language',
    'a11y.call': 'Call 076 355 403',
    'hero.kicker': 'Fresh off the grill',
    'hero.sub': 'A juicy hand-shaped patty, golden fries and a freshly baked bun. All in one burger.',
    'hero.alt': 'Gurman Burger with a grilled patty, lettuce and fries',
    'hero.ctaMenu': 'View menu',
    'hero.ctaCall': 'Call to order',
    'hero.address': 'Moskovska 15g, Skopje',
    'hero.hours': 'Daily 09:00–21:00',
    'menu.title': 'Our menu',
    'menu.search': 'Search the menu',
    'menu.sortLabel': 'Sort the menu',
    'menu.sortDefault': 'Recommended',
    'menu.sortPriceAsc': 'Lowest price first',
    'menu.sortPriceDesc': 'Highest price first',
    'menu.sortName': 'Name A to Z',
    'menu.all': 'All',
    'menu.categories': 'Menu categories',
    'menu.reset': 'Clear filters',
    'menu.items': 'items',
    'menu.item': 'item',
    'menu.empty': 'No matches. Try a different word or clear the filters.',
    'menu.pick': 'House picks',
    'menu.more': 'Details for',
    'menu.close': 'Close details',
    'menu.call': 'Call to order',
    'photo.credit': 'Menu, prices and menu photos from Facebook and Wolt · Checked on 17 Dec 2026',
    'about.title': 'At Moskovska 15g',
    'about.p1': 'Here the fries go inside the burger. We shape each patty by hand, cook it on the grill and tuck it into a fresh bun with golden fries.',
    'about.p2': 'Want a little more crunch? Try the crispy chicken burger or one of our four toasted sandwiches. We cook to order every day from 09:00 to 21:00.',
    'about.ctaFb': 'Follow us on Facebook',
    'about.alt': 'Grilled chicken sandwich with fries and fresh lettuce',
    'faq.title': 'Common questions',
    'contact.title': 'Visit or call',
    'contact.location': 'Location',
    'contact.addressV': 'Moskovska 15g, 1000 Skopje',
    'contact.directions': 'Open in Google Maps',
    'contact.hours': 'Opening hours',
    'contact.hoursV': 'Every day from 09:00 to 21:00',
    'contact.orderTitle': 'Phone orders',
    'footer.rights': '© 2026 Gurman Burger, Skopje',
    'common.den': 'MKD',
  },
};

/** Keep queries useful when changing languages partway through a search. */
function menuResults({ cat, q, sort }, lang) {
  const query = q.trim().toLowerCase();
  const rows = [];
  for (const category of MENU) {
    if (cat !== 'all' && category.id !== cat) continue;
    for (const item of category.items) {
      const matches = ['mk', 'en'].some(key =>
        [item[key].name, item[key].desc, category[key].name].join(' ').toLowerCase().includes(query)
      );
      if (matches) rows.push({ category, item });
    }
  }
  if (sort === 'price-asc') rows.sort((a, b) => a.item.price - b.item.price);
  if (sort === 'price-desc') rows.sort((a, b) => b.item.price - a.item.price);
  if (sort === 'name') rows.sort((a, b) => a.item[lang].name.localeCompare(b.item[lang].name, lang));
  return rows;
}
