import cfg from './config.mjs';
import { T } from './i18n.mjs';
import { ARTICLES } from './articles.mjs';

export const e = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

export const telText = (s) => e(s).replace(/ /g, '&nbsp;').replace(/-/g, '&#8209;');
const LOCALES = { uk: 'uk-UA', ru: 'ru-RU', en: 'en-US' };
const defaultCur = (lang) => (lang === 'en' ? 'USD' : 'UAH');

export const href = (lang, seg = '') => (lang === cfg.defaultLang ? '/' : `/${lang}/`) + seg;
export const absUrl = (lang, seg = '') => cfg.siteUrl.replace(/\/$/, '') + href(lang, seg);

export function money(uah, lang, cur) {
  const t = T[lang];
  if (cur === 'USD') {
    const v = uah / cfg.currency.usdRate;
    const digits = v < 10 ? 2 : 0;
    return `${t.cur.USD}${v.toLocaleString(LOCALES[lang], { minimumFractionDigits: 0, maximumFractionDigits: digits })}`;
  }
  return `${uah.toLocaleString(LOCALES[lang], { maximumFractionDigits: 2 })}\u00a0${t.cur.UAH}`;
}

const pageSeg = {
  home: '',
  service: (s) => `services/${s}/`,
  kb: 'knowledge-base/',
  article: (slug) => `knowledge-base/${slug}/`,
};
export { pageSeg };

/* ---------- client data ---------- */
function clientData(lang) {
  const t = T[lang];
  const c = cfg.contacts;
  const data = {
    lang,
    locale: LOCALES[lang],
    defaultCur: defaultCur(lang),
    usdRate: cfg.currency.usdRate,
    urgentPercent: cfg.urgencyPercent,
    maketPrice: cfg.maketPrice,
    pricing: cfg.pricing,
    cur: t.cur,
    calc: t.calc,
    form: t.form,
    serviceNames: Object.fromEntries(cfg.services.map((s) => [s, t.services[s].name])),
    maxFiles: cfg.form.maxFiles,
    maxFileMb: cfg.form.maxFileMb,
    messengers: {
      viber: `viber://chat?number=${encodeURIComponent(c.viber)}`,
      telegram: `https://t.me/${c.telegram}`,
      whatsapp: `https://wa.me/${c.whatsapp}`,
    },
  };
  return JSON.stringify(data).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}

/* ---------- layout ---------- */
function header(lang, seg) {
  const t = T[lang];
  const nav = [
    [t.nav.home, href(lang)],
    [t.nav.services, `${href(lang)}#services`],
    [t.nav.prices, `${href(lang)}#prices`],
    [t.nav.kb, href(lang, pageSeg.kb)],
    [t.nav.contacts, `${href(lang)}#contacts`],
  ];
  const langs = cfg.langs
    .map(
      (l) =>
        `<a href="${href(l, seg)}" lang="${cfg.htmlLang[l]}" hreflang="${cfg.htmlLang[l]}"${l === lang ? ' aria-current="true"' : ''}>${cfg.langLabels[l]}</a>`
    )
    .join('');
  return `<header class="site-header">
  <div class="container header-row">
    <a class="brand" href="${href(lang)}" aria-label="${e(cfg.brand)}"><span class="brand-mark" aria-hidden="true"></span>PERFO<span>HUB</span></a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span class="sr-only">${e(t.menu)}</span><span class="bars" aria-hidden="true"></span></button>
    <nav id="site-nav" class="site-nav" aria-label="${e(t.menu)}">
      <ul>${nav.map(([label, url]) => `<li><a href="${url}">${e(label)}</a></li>`).join('')}</ul>
    </nav>
    <div class="tools">
      <div class="switch" role="group" aria-label="${e(t.currencyLabel)}">
        <button type="button" data-cur="UAH" aria-pressed="false">${e(t.cur.UAH.toUpperCase())}</button>
        <button type="button" data-cur="USD" aria-pressed="false">USD</button>
      </div>
      <nav class="switch lang-switch" aria-label="${e(t.langLabel)}">${langs}</nav>
      <a class="btn btn-accent btn-small header-cta" href="${href(lang)}#consult">${e(t.order)}</a>
    </div>
  </div>
</header>`;
}

function footer(lang) {
  const t = T[lang];
  const c = cfg.contacts;
  return `<footer class="site-footer">
  <div class="container footer-grid">
    <div>
      <p class="brand footer-brand">PERFO<span>HUB</span></p>
      <p class="muted">${e(t.home.eyebrow)}</p>
    </div>
    <nav aria-label="${e(t.footer.nav)}">
      <ul class="footer-links">
        ${cfg.services.map((s) => `<li><a href="${href(lang, pageSeg.service(s))}">${e(t.services[s].name)}</a></li>`).join('')}
        <li><a href="${href(lang, pageSeg.kb)}">${e(t.nav.kb)}</a></li>
      </ul>
    </nav>
    <address class="footer-contacts">
      <a href="tel:${e(c.phone)}">${telText(c.phoneDisplay)}</a>
      <a href="mailto:${e(c.email)}">${e(c.email)}</a>
      <span>${e(c.address[lang])}</span>
    </address>
  </div>
  <div class="container footer-bottom">© ${new Date().getFullYear()} ${e(cfg.brand)}. ${e(t.footer.rights)}</div>
</footer>`;
}

export function layout({ lang, seg, title, description, body, noindex = false }) {
  const t = T[lang];
  const full = `${title} — ${cfg.brand}`;
  const alts = cfg.langs
    .map((l) => `<link rel="alternate" hreflang="${cfg.htmlLang[l]}" href="${absUrl(l, seg)}">`)
    .join('\n');
  return `<!DOCTYPE html>
<html lang="${cfg.htmlLang[lang]}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(full)}</title>
<meta name="description" content="${e(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${absUrl(lang, seg)}">\n${alts}\n<link rel="alternate" hreflang="x-default" href="${absUrl(cfg.defaultLang, seg)}">`}
<meta property="og:type" content="website">
<meta property="og:title" content="${e(full)}">
<meta property="og:description" content="${e(description)}">
<meta property="og:locale" content="${cfg.ogLocale[lang]}">
<meta property="og:site_name" content="${e(cfg.brand)}">
<meta name="theme-color" content="#1b120c">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/css/style.css">
<noscript><style>.site-nav{display:block!important}.nav-toggle{display:none!important}</style></noscript>
</head>
<body>
<a class="skip-link" href="#main">${e(t.skip)}</a>
${header(lang, seg)}
<main id="main">
${body}
</main>
${footer(lang)}
<script type="application/json" id="site-data">${clientData(lang)}</script>
<script src="/assets/js/app.js" defer></script>
</body>
</html>
`;
}

/* ---------- blocks ---------- */
const ph = (label, caption = true) => `<div class="ph" role="img" aria-label="${e(label)}">${caption ? `<span>${e(label)}</span>` : ''}</div>`;

const ICONS = [
  '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h1M12 12h1M16 12h0M8 16h1M12 16h4"/>',
  '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
  '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
];
const icon = (i) => `<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false">${ICONS[i % ICONS.length]}</svg></span>`;

function requestForm(lang, idp, service) {
  const t = T[lang].form;
  const messengers = `<div class="messengers">
    <p class="messengers-title">${e(t.messengersTitle)}</p>
    <div class="messenger-buttons">
      <a class="btn btn-ghost" data-messenger="viber" href="viber://chat?number=${encodeURIComponent(cfg.contacts.viber)}">Viber</a>
      <a class="btn btn-ghost" data-messenger="telegram" href="https://t.me/${e(cfg.contacts.telegram)}" target="_blank" rel="noopener">Telegram</a>
      <a class="btn btn-ghost" data-messenger="whatsapp" href="https://wa.me/${e(cfg.contacts.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a>
    </div>
    <p class="muted small">${e(t.messengersNote)}</p>
  </div>`;
  return `<div class="request">
  <form class="request-form" method="post" action="/send.php" enctype="multipart/form-data" data-request-form>
    <h3>${e(t.title)}</h3>
    <div class="form-grid">
      <div class="field"><label for="${idp}-name">${e(t.name)}</label><input id="${idp}-name" name="name" type="text" autocomplete="name" required maxlength="100"></div>
      <div class="field"><label for="${idp}-phone">${e(t.phone)}</label><input id="${idp}-phone" name="phone" type="tel" autocomplete="tel" required maxlength="30"></div>
      <div class="field"><label for="${idp}-email">${e(t.email)}</label><input id="${idp}-email" name="email" type="email" autocomplete="email" maxlength="150"></div>
      <div class="field field-wide"><label for="${idp}-message">${e(t.message)}</label><textarea id="${idp}-message" name="message" rows="3" maxlength="2000"></textarea></div>
      <div class="field field-wide"><label for="${idp}-files">${e(t.files)}</label><input id="${idp}-files" name="files[]" type="file" accept="image/jpeg,image/png,image/webp" multiple></div>
    </div>
    <div class="hp" aria-hidden="true"><label for="${idp}-website">Website</label><input id="${idp}-website" name="website" type="text" tabindex="-1" autocomplete="off"></div>
    <input type="hidden" name="lang" value="${lang}">
    <input type="hidden" name="service" value="${service || ''}">
    <input type="hidden" name="calculation" value="">
    <input type="hidden" name="page" value="">
    <label class="check"><input type="checkbox" name="consent" value="1" required><span>${e(t.consent)}</span></label>
    <button class="btn btn-accent" type="submit">${e(t.submit)}</button>
    <p class="form-status" role="status" aria-live="polite"></p>
  </form>
  ${messengers}
</div>`;
}

function priceRows(lang) {
  const t = T[lang];
  const p = cfg.pricing;
  const min = (o) => Math.min(...Object.values(o));
  const rows = [
    ['perforation_standard', min(p.perforation.rate.standard), 'perM2', 'perforation'],
    ['perforation_figured', min(p.perforation.rate.figured), 'perM2', 'perforation'],
    ['perforation_figured_stitch', min(p.perforation.rate.figured_stitch), 'perM2', 'perforation'],
    ['stitching', min(p.stitching.rate), 'perM2', 'stitching'],
    ['embroidery', min(p.embroidery.per1000Stitches), 'per1000', 'embroidery'],
    ['splitting', p.splitting.rate, 'perM2', 'splitting'],
    ['maket', cfg.maketPrice, 'fixed', null],
  ];
  return rows
    .map(([key, uah, unit, service]) => {
      const label = e(t.home.priceRows[key]);
      const name = service ? `<a href="${href(lang, pageSeg.service(service))}">${label}</a>` : label;
      const prefix = unit === 'fixed' ? '' : `<span class="from">${e(t.from)}</span> `;
      const suffix = unit === 'fixed' ? '' : ` <span class="unit">${e(t[unit])}</span>`;
      return `<li><span class="price-name">${name}</span><span class="price">${prefix}<strong data-money="${uah}">${money(uah, lang, defaultCur(lang))}</strong>${suffix}</span></li>`;
    })
    .join('\n');
}

function contactsBlock(lang) {
  const t = T[lang];
  const c = cfg.contacts;
  const map = `https://www.google.com/maps?q=${encodeURIComponent(c.mapQuery)}&hl=${lang}&z=15&output=embed`;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.mapQuery)}`;
  return `<section class="section section-dark tex" id="contacts" aria-labelledby="contacts-title">
  <div class="container">
    <h2 class="title" id="contacts-title">${e(t.home.contactsTitle)}</h2>
    <div class="contacts-grid">
      <dl class="contact-list">
        <div><dt>${e(t.contactLabels.address)}</dt><dd>${e(c.address[lang])}</dd></div>
        <div><dt>${e(t.contactLabels.phone)}</dt><dd><a href="tel:${e(c.phone)}">${telText(c.phoneDisplay)}</a></dd></div>
        <div><dt>${e(t.contactLabels.email)}</dt><dd><a href="mailto:${e(c.email)}">${e(c.email)}</a></dd></div>
        <div><dt>${e(t.contactLabels.messengers)}</dt><dd class="inline-links">
          <a href="viber://chat?number=${encodeURIComponent(c.viber)}">Viber</a>
          <a href="https://t.me/${e(c.telegram)}" target="_blank" rel="noopener">Telegram</a>
          <a href="https://wa.me/${e(c.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a></dd></div>
        <div><dt>${e(t.contactLabels.map)}</dt><dd><a href="${mapLink}" target="_blank" rel="noopener">${e(t.contactLabels.openMap)}</a></dd></div>
      </dl>
      <div class="map">
        <iframe title="${e(t.contactLabels.map)}" src="${map}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
      </div>
    </div>
  </div>
</section>`;
}

/* ---------- pages ---------- */
export function homePage(lang) {
  const t = T[lang];
  const h = t.home;
  const offers = cfg.services
    .map((sv, i) => {
      const x = t.services[sv];
      return `<article class="offer${i % 2 ? ' reverse' : ''}">
      <div class="offer-card">
        <h3 class="dash">${e(x.name)}</h3>
        <p>${e(x.intro)}</p>
        <ul class="ticks">${x.points.map((p) => `<li>${e(p)}</li>`).join('')}</ul>
        <div class="offer-actions"><a class="btn btn-accent" href="${href(lang, pageSeg.service(sv))}">${e(h.more)}</a></div>
      </div>
      <div class="offer-media">${ph(x.name)}</div>
    </article>`;
    })
    .join('\n');
  const why = h.why.map(([a, b], i) => `<li>${icon(i)}<h3>${e(a)}</h3><p>${e(b)}</p></li>`).join('');
  const process = h.process.map(([a, b]) => `<li><h3>${e(a)}</h3><p>${e(b)}</p></li>`).join('');
  const apps = h.apps.map((a) => `<li class="tile">${ph(a, false)}<span class="tile-cap">${e(a)}</span></li>`).join('');
  const works = Array.from({ length: 6 }, () => `<li>${ph(h.worksPh)}</li>`).join('');
  const faq = h.faq.map(([q, a]) => `<details><summary>${e(q)}</summary><p>${e(a)}</p></details>`).join('');
  const reviews = cfg.reviews.length
    ? `<section class="section" aria-labelledby="reviews-title"><div class="container"><h2 class="title" id="reviews-title">${e(h.reviewsTitle)}</h2><ul class="reviews">${cfg.reviews
        .map((r) => `<li><blockquote><p>${e(r.text)}</p><footer>${e(r.name)}</footer></blockquote></li>`)
        .join('')}</ul></div></section>`
    : '';
  const body = `<section class="hero tex" aria-labelledby="hero-title">
  <div class="container hero-grid">
    <div class="hero-text">
      <p class="eyebrow">${e(h.eyebrow)}</p>
      <h1 id="hero-title">${e(h.h1)}</h1>
      <p class="lead">${e(h.lead)}</p>
      <a class="btn btn-accent btn-large" href="#services">${e(h.cta)}</a>
    </div>
    <div class="hero-media">${ph(h.worksPh)}</div>
  </div>
</section>
<section class="section" id="services" aria-labelledby="services-title">
  <div class="container">
    <h2 class="title" id="services-title">${e(h.offerTitle)}</h2>
    <div class="offers">${offers}</div>
  </div>
</section>
<section class="section section-dark tex" aria-labelledby="why-title">
  <div class="container">
    <h2 class="title" id="why-title">${e(h.whyTitle)}</h2>
    <ul class="grid grid-4 feature-list">${why}</ul>
  </div>
</section>
<section class="section section-light" aria-labelledby="process-title">
  <div class="container">
    <h2 class="title center" id="process-title">${e(h.processTitle)}</h2>
    <ol class="grid grid-4 steps">${process}</ol>
    <p class="center"><a class="btn btn-accent btn-large" href="#consult">${e(t.order)}</a></p>
  </div>
</section>
<section class="section" id="prices" aria-labelledby="prices-title">
  <div class="container prices-grid">
    <div>
      <h2 class="title" id="prices-title">${e(h.pricesTitle)}</h2>
      <ul class="price-list">${priceRows(lang)}</ul>
      <p class="muted">${e(h.pricesNote)}${cfg.pricesConfirmed ? '' : ' ' + e(t.calc.draftPrices)}</p>
    </div>
    <aside class="promo tex" aria-label="${e(h.consultTitle)}">
      <h3>${e(h.consultTitle)}</h3>
      <p>${e(h.consultLead)}</p>
      <a class="btn btn-accent" href="#consult">${e(t.order)}</a>
    </aside>
  </div>
</section>
<section class="section section-dark tex" aria-labelledby="apps-title">
  <div class="container">
    <h2 class="title" id="apps-title">${e(h.appsTitle)}</h2>
    <ul class="grid grid-3 apps">${apps}</ul>
  </div>
</section>
<section class="section" aria-labelledby="works-title">
  <div class="container">
    <h2 class="title" id="works-title">${e(h.worksTitle)}</h2>
    <ul class="carousel" tabindex="0" aria-labelledby="works-title">${works}</ul>
  </div>
</section>
<section class="section section-dark tex" id="consult" aria-labelledby="consult-title">
  <div class="container narrow">
    <h2 class="title center" id="consult-title">${e(h.consultTitle)}</h2>
    <p class="lead center">${e(h.consultLead)}</p>
    ${requestForm(lang, 'c', '')}
  </div>
</section>
${reviews}
<section class="section" aria-labelledby="faq-title">
  <div class="container narrow">
    <h2 class="title" id="faq-title">${e(h.faqTitle)}</h2>
    <div class="faq">${faq}</div>
  </div>
</section>
${contactsBlock(lang)}`;
  return layout({ lang, seg: pageSeg.home, title: h.title, description: h.description, body });
}

function calcFields(lang, service) {
  const c = T[lang].calc;
  const opts = (obj) => Object.entries(obj).map(([k, v], i) => `<option value="${k}"${i === 0 ? ' selected' : ''}>${e(v)}</option>`).join('');
  const sel = (id, label, name, o) => `<div class="field"><label for="${id}">${e(label)}</label><select id="${id}" name="${name}">${opts(o)}</select></div>`;
  const num = (id, label, name, attrs) => `<div class="field"><label for="${id}">${e(label)}</label><input id="${id}" name="${name}" type="number" inputmode="decimal" ${attrs} required></div>`;
  const map = {
    type: sel('k-type', c.type, 'type', c.types),
    material: sel('k-material', c.material, 'material', c.materials),
    area: num('k-area', c.area, 'area', 'min="0.01" step="0.01" value="1"'),
    stitches: num('k-stitches', c.stitches, 'stitches', 'min="1" step="100" value="10000"'),
    width: num('k-width', c.width, 'width', 'min="0.1" step="0.1" value="10"'),
    height: num('k-height', c.height, 'height', 'min="0.1" step="0.1" value="10"'),
  };
  const order = {
    perforation: ['type', 'material', 'area'],
    stitching: ['material', 'area'],
    embroidery: ['material', 'stitches', 'width', 'height'],
    splitting: ['area'],
  };
  return order[service].map((k) => map[k]).join('\n');
}

export function servicePage(lang, service) {
  const t = T[lang];
  const s = t.services[service];
  const related = ARTICLES.filter((a) => a.services.includes(service));
  const relatedHtml = related
    .map(
      (a) => `<li><a href="${href(lang, pageSeg.article(a.slug))}">${e(a.t[lang].title)}</a></li>`
    )
    .join('');
  const body = `<section class="page-head">
  <div class="container">
    <nav class="breadcrumbs" aria-label="breadcrumb"><a href="${href(lang)}">${e(t.nav.home)}</a><span aria-hidden="true">/</span><span>${e(s.name)}</span></nav>
    <h1>${e(s.title)}</h1>
    <p class="lead">${e(s.intro)}</p>
    <ul class="points">${s.points.map((p) => `<li>${e(p)}</li>`).join('')}</ul>
  </div>
</section>
<section class="section" id="calculator" aria-labelledby="calc-title">
  <div class="container calc-layout">
    <div class="calc" data-calc="${service}" role="group" aria-labelledby="calc-title">
      <h2 class="title" id="calc-title">${e(t.calc.title)}</h2>
      ${cfg.pricesConfirmed ? '' : `<p class="notice">${e(t.calc.draftPrices)}</p>`}
      <div class="form-grid">${calcFields(lang, service)}</div>
      <label class="check"><input type="checkbox" name="urgent"><span>${e(t.calc.urgent)} (+${cfg.urgencyPercent}%)</span></label>
      <label class="check"><input type="checkbox" name="maket"><span>${e(t.calc.maket)}</span></label>
      <div class="calc-result" aria-live="polite"><p class="muted">${e(t.calc.empty)}</p></div>
      <p class="muted small">${e(t.calc.note)}</p>
    </div>
    ${requestForm(lang, 'r', service)}
  </div>
</section>
${
  related.length
    ? `<section class="section section-dark" aria-labelledby="rel-title"><div class="container narrow"><h2 class="title" id="rel-title">${e(t.kb.related)}</h2><ul class="link-list">${relatedHtml}</ul></div></section>`
    : ''
}`;
  return layout({ lang, seg: pageSeg.service(service), title: s.title, description: s.description, body });
}

export function kbPage(lang) {
  const t = T[lang];
  const chips = [
    `<button type="button" class="chip" data-filter="all" aria-pressed="true">${e(t.kb.all)}</button>`,
    ...cfg.services.map((s) => `<button type="button" class="chip" data-filter="${s}" aria-pressed="false">${e(t.services[s].name)}</button>`),
  ].join('');
  const cards = ARTICLES.map(
    (a) => `<li class="card article-card" data-services="${a.services.join(' ')}">
      <p class="tags">${a.services.map((s) => `<span class="tag">${e(t.services[s].name)}</span>`).join('')}</p>
      <h3><a href="${href(lang, pageSeg.article(a.slug))}">${e(a.t[lang].title)}</a></h3>
      <p>${e(a.t[lang].summary)}</p>
      <a class="btn btn-ghost" href="${href(lang, pageSeg.article(a.slug))}">${e(t.kb.read)}</a>
    </li>`
  ).join('\n');
  const body = `<section class="page-head">
  <div class="container">
    <nav class="breadcrumbs" aria-label="breadcrumb"><a href="${href(lang)}">${e(t.nav.home)}</a><span aria-hidden="true">/</span><span>${e(t.kb.title)}</span></nav>
    <h1>${e(t.kb.title)}</h1>
    <p class="lead">${e(t.kb.lead)}</p>
  </div>
</section>
<section class="section" aria-labelledby="kb-filter">
  <div class="container">
    <div class="chips" role="group" aria-labelledby="kb-filter"><span id="kb-filter" class="chips-label">${e(t.kb.filter)}:</span>${chips}</div>
    <ul class="grid grid-3 article-list" data-kb-list>${cards}</ul>
    <p class="muted kb-empty" hidden>${e(t.kb.empty)}</p>
  </div>
</section>`;
  return layout({ lang, seg: pageSeg.kb, title: t.kb.title, description: t.kb.description, body });
}

export function articlePage(lang, article) {
  const t = T[lang];
  const a = article.t[lang];
  const links = article.services
    .map((s) => `<a class="btn btn-ghost" href="${href(lang, pageSeg.service(s))}">${e(t.kb.to)}: ${e(t.services[s].name)}</a>`)
    .join('');
  const body = `<article class="page-head article">
  <div class="container narrow">
    <nav class="breadcrumbs" aria-label="breadcrumb"><a href="${href(lang)}">${e(t.nav.home)}</a><span aria-hidden="true">/</span><a href="${href(lang, pageSeg.kb)}">${e(t.kb.title)}</a></nav>
    <h1>${e(a.title)}</h1>
    ${cfg.draftContent ? `<p class="notice">${e(t.kb.draft)}</p>` : ''}
    <div class="prose">${a.body.map((p) => `<p>${e(p)}</p>`).join('')}</div>
    <div class="article-actions">${links}</div>
    <p><a href="${href(lang, pageSeg.kb)}">← ${e(t.kb.back)}</a></p>
  </div>
</article>`;
  return layout({ lang, seg: pageSeg.article(article.slug), title: a.title, description: a.summary, body });
}

export function notFoundPage() {
  const lang = cfg.defaultLang;
  const t = T[lang];
  const body = `<section class="page-head"><div class="container narrow"><h1>${e(t.notFound.title)}</h1><p class="lead">${e(t.notFound.text)}</p><a class="btn btn-accent" href="${href(lang)}">${e(t.notFound.home)}</a></div></section>`;
  return layout({ lang, seg: '', title: t.notFound.title, description: t.notFound.text, body, noindex: true });
}
