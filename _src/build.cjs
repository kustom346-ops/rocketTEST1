const fs = require("fs");
const path = require("path");

const OUT = path.resolve(__dirname, "..");

const PHONE = "+7 (925) 925-41-47";
const PHONE_HREF = "tel:+79259254147";
const EMAIL = "info@lombardraketa.ru";
const ADDRESS = "Москва, Краснобогатырская, 27";
const HOURS = "Ежедневно 09:00—21:00";
const CBR_URL = "https://www.cbr.ru/lombard/";
const LEGAL_NAME =
  "Общество с ограниченной ответственностью Ломбард «Ракета»";

const MAP_LON = "37.704188";
const MAP_LAT = "55.810906";
const MAP_ZOOM = "16";
const MAP_EMBED = `https://yandex.ru/map-widget/v1/?ll=${MAP_LON}%2C${MAP_LAT}&amp;z=${MAP_ZOOM}&amp;pt=${MAP_LON}%2C${MAP_LAT}%2Cpm2rdm`;
const MAP_LINK = `https://yandex.ru/maps/?ll=${MAP_LON}%2C${MAP_LAT}&amp;z=${MAP_ZOOM}&amp;pt=${MAP_LON}%2C${MAP_LAT}%2Cpm2rdm`;

const ARROW = `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function mark(dot) {
  return `<svg class="brand__mark" viewBox="0 0 48 48" fill="none" aria-hidden="true">
<circle cx="24" cy="24" r="23" stroke="currentColor" stroke-width="1" opacity=".45"/>
<path d="M24 9c4.4 3.8 6.6 8.6 6.6 13.9 0 2.5-.6 4.9-1.6 7.1H19c-1-2.2-1.6-4.6-1.6-7.1C17.4 17.6 19.6 12.8 24 9Z" fill="currentColor"/>
<circle cx="24" cy="20.5" r="2.4" fill="${dot}"/>
<path d="M17.8 26.8 12 31.6l1.2-6.2M30.2 26.8l5.8 4.8-1.2-6.2" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M21.7 33.4 24 38.5l2.3-5.1" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
</svg>`;
}

const NAV = [
  { href: "uslugi.html", label: "Что принимаем", key: "uslugi" },
  { href: "tarify.html", label: "Тарифы", key: "tarify" },
  { href: "novosti.html", label: "Новости", key: "news" },
  { href: "kak-eto-rabotaet.html", label: "Как это работает", key: "how" },
  { href: "o-lombarde.html", label: "О ломбарде", key: "about" },
  { href: "voprosy.html", label: "Вопросы", key: "faq" },
  { href: "kontakty.html", label: "Контакты", key: "contacts" }
];

function navLinks(active, cls) {
  return NAV.map(function (item) {
    var current = active === item.key;
    return `<a class="${cls}${current ? " is-active" : ""}" href="${item.href}"${
      current ? ' aria-current="page"' : ""
    }>${item.label}</a>`;
  }).join("");
}

function header(active) {
  return `<header class="site-head" id="siteHead">
  <div class="topline">
    <div class="container topline__in">
      <span class="topline__item"><span class="topline__dot"></span> Ломбард «Ракета» · Москва</span>
      <span class="topline__item topline__item--place">Краснобогатырская, 27 · ежедневно 09:00—21:00</span>
      <a class="topline__phone" href="${PHONE_HREF}">${PHONE}</a>
    </div>
  </div>
  <div class="headbar">
    <div class="container headbar__in">
      <a class="brand" href="index.html" aria-label="Ломбард Ракета — на главную">
        ${mark("#eceae7")}
        <span class="brand__text"><span class="brand__name">РАКЕТА</span><span class="brand__sub">Ломбард</span></span>
      </a>
      <nav class="nav" aria-label="Основная навигация">${navLinks(active, "nav__link")}</nav>
      <div class="headbar__actions">
        <a class="btn btn--primary" href="tarify.html#calc">Оценить залог ${ARROW}</a>
        <button class="burger" id="burger" aria-label="Открыть меню" aria-expanded="false" aria-controls="drawer"><span></span></button>
      </div>
    </div>
  </div>
</header>

<div class="drawer" id="drawer" aria-hidden="true">
  <div class="drawer__top">
    <a class="brand" href="index.html">
      ${mark("#eceae7")}
      <span class="brand__text"><span class="brand__name">РАКЕТА</span><span class="brand__sub">Ломбард</span></span>
    </a>
    <button class="drawer__close" id="drawerClose" aria-label="Закрыть меню">×</button>
  </div>
  <nav class="drawer__nav" aria-label="Мобильная навигация">
    ${NAV.map(function (i) {
      return `<a href="${i.href}"${
        active === i.key ? ' aria-current="page"' : ""
      }>${i.label}</a>`;
    }).join("")}
  </nav>
  <div class="drawer__foot">
    <p class="drawer__meta">Краснобогатырская, 27 · ежедневно 09:00—21:00</p>
    <a class="drawer__phone" href="${PHONE_HREF}">${PHONE}</a>
    <a class="btn btn--primary" href="${PHONE_HREF}">Позвонить ${ARROW}</a>
  </div>
</div>`;
}

function cbrBadge() {
  return `<a class="cbr-badge" href="${CBR_URL}" target="_blank" rel="noopener">
      <span class="cbr-badge__mark" aria-hidden="true">
        <svg viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="22.5" stroke="currentColor" stroke-opacity=".45"/>
          <path d="M24 8.6 39 17.2H9L24 8.6Z" fill="currentColor"/>
          <path d="M13.4 20.4h3.2v13.4h-3.2zM22.4 20.4h3.2v13.4h-3.2zM31.4 20.4h3.2v13.4h-3.2z" fill="currentColor"/>
          <path d="M9.6 35.6h28.8v3.4H9.6z" fill="currentColor"/>
        </svg>
      </span>
      <span class="cbr-badge__text">
        <b>Состоим в реестре ломбардов Банка России</b>
        <span>${LEGAL_NAME} — запись в государственном реестре ломбардов</span>
      </span>
      <span class="cbr-badge__arrow">${ARROW}</span>
    </a>`;
}

function footer() {
  return `<footer class="site-footer">
  <div class="container">
    <div class="foot__grid">
      <div class="foot__brand">
        <a class="brand" href="index.html">
          ${mark("#17110f")}
          <span class="brand__text"><span class="brand__name">РАКЕТА</span><span class="brand__sub">Ломбард</span></span>
        </a>
        <p>Займы под залог ценных вещей с прозрачными условиями и собственной экспертизой. Оцениваем честно — выдаём сразу.</p>
      </div>

      <div>
        <p class="foot__title">Разделы</p>
        <ul class="foot__list">
          ${NAV.map(function (i) {
            return `<li><a href="${i.href}">${i.label}</a></li>`;
          }).join("")}
        </ul>
      </div>

      <div>
        <p class="foot__title">Документы</p>
        <ul class="foot__list">
          <li><a href="o-lombarde.html#documents">Договор займа</a></li>
          <li><a href="o-lombarde.html#documents">Залоговый билет</a></li>
          <li><a href="kak-eto-rabotaet.html#storage">Условия хранения</a></li>
          <li><a href="politika.html">Политика конфиденциальности</a></li>
        </ul>
      </div>

      <div>
        <p class="foot__title">Контакты</p>
        <ul class="foot__list foot__list--plain">
          <li>${ADDRESS}</li>
          <li><a href="${PHONE_HREF}">${PHONE}</a></li>
          <li>${HOURS}</li>
          <li><a href="mailto:${EMAIL}">${EMAIL}</a></li>
        </ul>
      </div>
    </div>

    ${cbrBadge()}

    <div class="foot__bottom">
      <span>© 2026 Ломбард «Ракета»</span>
      <p>Деятельность ломбарда осуществляется в соответствии с Федеральным законом № 196-ФЗ «О ломбардах». Ставки указаны в процентах в день. Информация на сайте не является публичной офертой.</p>
    </div>
  </div>
</footer>`;
}

function rocketSvg(uid) {
  return `<svg viewBox="0 0 150 80" aria-hidden="true" focusable="false">
                <defs>
                  <linearGradient id="rk-body-${uid}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#fbfdff"/>
                    <stop offset=".42" stop-color="#dfe8ef"/>
                    <stop offset=".72" stop-color="#aab8c4"/>
                    <stop offset="1" stop-color="#6f7d89"/>
                  </linearGradient>
                  <linearGradient id="rk-nose-${uid}" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stop-color="#ffa863"/>
                    <stop offset=".5" stop-color="#ef6321"/>
                    <stop offset="1" stop-color="#b63a07"/>
                  </linearGradient>
                  <linearGradient id="rk-fin-${uid}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#e85c22"/>
                    <stop offset="1" stop-color="#a5340a"/>
                  </linearGradient>
                  <radialGradient id="rk-glass-${uid}" cx=".35" cy=".3" r=".8">
                    <stop offset="0" stop-color="#eaf9ff"/>
                    <stop offset=".55" stop-color="#9fd4f0"/>
                    <stop offset="1" stop-color="#4f8fb5"/>
                  </radialGradient>
                  <linearGradient id="rk-flame-${uid}" x1="1" y1="0" x2="0" y2="0">
                    <stop offset="0" stop-color="#fff6dc"/>
                    <stop offset=".3" stop-color="#ffcf72"/>
                    <stop offset=".65" stop-color="#ff8a1f"/>
                    <stop offset="1" stop-color="#ff5c00" stop-opacity="0"/>
                  </linearGradient>
                  <radialGradient id="rk-glow-${uid}">
                    <stop offset="0" stop-color="#ff8a2b" stop-opacity=".75"/>
                    <stop offset="1" stop-color="#ff8a2b" stop-opacity="0"/>
                  </radialGradient>
                </defs>
                <circle cx="16" cy="40" r="15" fill="url(#rk-glow-${uid})"/>
                <g class="flame">
                  <path d="M 26 33 C 15 28 4 32 1 40 C 4 48 15 52 26 47 Z" fill="url(#rk-flame-${uid})"/>
                  <path d="M 24 36.5 C 16 34 9 37 6.5 40 C 9 43 16 46 24 43.5 Z" fill="#ffe0a8"/>
                  <circle cx="11" cy="40" r="2.6" fill="#fffaf0"/>
                </g>
                <rect x="24" y="30" width="19" height="20" rx="6" fill="#33404c"/>
                <path d="M 50 24 L 28 9 C 23.5 6.5 20.5 10.5 23 15 L 36 27 Z" fill="url(#rk-fin-${uid})"/>
                <path d="M 50 56 L 28 71 C 23.5 73.5 20.5 69.5 23 65 L 36 53 Z" fill="url(#rk-fin-${uid})"/>
                <rect x="38" y="23" width="66" height="34" rx="17" fill="url(#rk-body-${uid})" stroke="rgba(255,255,255,.55)" stroke-width="1.2"/>
                <path d="M 102 23 C 118 26 130 34 139 40 C 130 46 118 54 102 57 Z" fill="url(#rk-nose-${uid})" stroke="rgba(255,255,255,.35)" stroke-width="1.2"/>
                <circle cx="80" cy="40" r="11.5" fill="url(#rk-glass-${uid})" stroke="#2c3a46" stroke-width="3"/>
                <path d="M 73 34.5 C 75.5 32.6 79 32.2 82 33.2" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="2.2" stroke-linecap="round"/>
                <path d="M 44 27.5 C 62 25 80 25.5 96 28" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="2" stroke-linecap="round"/>
              </svg>`;
}

const INTRO = `<div class="intro" id="intro" aria-hidden="true">
  <div class="intro__stage">
    <div class="orbit" data-orbit data-speed="3000">
      <div class="orbit__scene">
        <span class="orbit__glow"></span>
        <svg class="orbit__ring orbit__ring--back" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
          <g transform="translate(200 215) rotate(-14)">
            <path d="M -168 0 A 168 76 0 0 1 168 0"/>
          </g>
        </svg>
        <div class="orbit__sphere"></div>
        <svg class="orbit__ring orbit__ring--front" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
          <g transform="translate(200 215) rotate(-14)">
            <path d="M -168 0 A 168 76 0 0 0 168 0"/>
          </g>
        </svg>
        <div class="orbit__rocket">${rocketSvg("intro")}</div>
      </div>
    </div>
  </div>
  <div class="intro__brand">
    <span class="intro__word">Ракета</span>
    <span class="intro__sub">ломбард · Москва</span>
    <span class="intro__line"><i></i></span>
  </div>
  <span class="intro__hint">нажмите, чтобы войти</span>
</div>`;

function page(opts) {
  return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${opts.title}</title>
<meta name="description" content="${opts.description}">
<meta name="theme-color" content="#eceae7">
<meta property="og:type" content="website">
<meta property="og:title" content="${opts.title}">
<meta property="og:description" content="${opts.description}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' rx='8' fill='%23c0492f'/%3E%3Cpath d='M24 9c4.4 3.8 6.6 8.6 6.6 13.9 0 2.5-.6 4.9-1.6 7.1H19c-1-2.2-1.6-4.6-1.6-7.1C17.4 17.6 19.6 12.8 24 9Z' fill='%23faf6f1'/%3E%3Ccircle cx='24' cy='20.5' r='2.4' fill='%23c0492f'/%3E%3Cpath d='M17.8 26.8 12 31.6l1.2-6.2M30.2 26.8l5.8 4.8-1.2-6.2' fill='none' stroke='%23faf6f1' stroke-width='1.5' stroke-linejoin='round'/%3E%3Cpath d='M21.7 33.4 24 38.5l2.3-5.1' fill='none' stroke='%23faf6f1' stroke-width='1.3' stroke-linecap='round'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=JetBrains+Mono:wght@400;500&family=Manrope:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/tokens.css">
<link rel="stylesheet" href="assets/css/preview.css">
<link rel="stylesheet" href="assets/css/orbit.css">
<style>
html.intro-pending,
html.intro-pending body { overflow: hidden; height: 100%; background: #0b1014; }
html.intro-pending body > :not(.intro) { visibility: hidden; }
html.intro-pending .intro { display: flex; position: fixed; inset: 0; background: #0b1014; }
</style>
<script>
(function () {
  try {
    var seen = false;
    try { seen = sessionStorage.getItem("lux_intro_seen") === "1"; } catch (e) {}
    if (seen || location.hash) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("intro-pending");
  } catch (e) {}
})();
</script>
</head>
<body>

${INTRO}

${header(opts.active)}

<main id="top">
${opts.content}
</main>

${footer()}

<script src="assets/js/lux.js"></script>
</body>
</html>
`;
}

function pageHero(o) {
  return `<section class="page-hero">
  <div class="container">
    <nav class="crumbs" aria-label="Хлебные крошки">
      <a href="index.html">Главная</a><span class="crumbs__sep"></span><span aria-current="page">${o.crumb}</span>
    </nav>
    <div class="page-hero__grid">
      <div>
        <p class="eyebrow" data-reveal>${o.eyebrow}</p>
        <h1 data-reveal style="--d:.06s">${o.title}</h1>
        <p class="lead" data-reveal style="--d:.1s">${o.lead}</p>
      </div>
      ${
        o.meta
          ? `<div class="page-hero__meta" data-reveal style="--d:.14s">${o.meta
              .map(function (m) {
                return `<div><span>${m[0]}</span><b>${m[1]}</b></div>`;
              })
              .join("")}</div>`
          : ""
      }
    </div>
  </div>
</section>`;
}

function sectionHead(o) {
  return `<div class="section-head">
    <div>
      <p class="eyebrow" data-reveal>${o.eyebrow}</p>
      <h2 data-reveal style="--d:.06s">${o.title}</h2>
    </div>
    ${o.lead ? `<p class="lead" data-reveal style="--d:.1s">${o.lead}</p>` : ""}
  </div>`;
}

const SERVICES = [
  {
    id: "zoloto",
    n: "01",
    title: "Золото",
    desc: "Украшения, лом, слитки, монеты. Любая проба — от 375 до 999.",
    rate: "от 0,5 % в день",
    small: "оценка 10 минут",
    img: "hero-gold.jpg",
    alt: "Золотые слитки и украшения"
  },
  {
    id: "serebro",
    n: "02",
    title: "Серебро",
    desc: "Столовое серебро, украшения, слитки и монеты. Принимаем гарнитуры и наборы.",
    rate: "от 0,7 % в день",
    small: "оценка 10 минут",
    img: "silver-set.jpg",
    alt: "Серебряные столовые приборы"
  }
];

function servicesRows(prefix) {
  return `<div class="rate-list">${SERVICES.map(function (s, i) {
    return `<a class="rate-row" href="${prefix}${s.id}" data-reveal${
      i ? ` style="--d:${(i * 0.05).toFixed(2)}s"` : ""
    }>
      <span class="rate-row__idx">${s.n}</span>
      <span class="rate-row__thumb"><img src="assets/img/${s.img}" alt="${s.alt}" width="92" height="92"></span>
      <div>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
      </div>
      <span class="rate-row__rate">${s.rate}<small>${s.small}</small></span>
      <span class="rate-row__arrow">${ARROW}</span>
    </a>`;
  }).join("")}</div>`;
}

function calculator(o) {
  return `<section class="section calc-section" id="calc">
  <div class="container calc-wrap">
    <div class="calc-copy">
      <p class="eyebrow" data-reveal>${o.eyebrow}</p>
      <h2 data-reveal style="--d:.06s">${o.title}</h2>
      <p class="lead" data-reveal style="--d:.1s">${o.lead}</p>
      <div class="calc-aside" data-reveal style="--d:.14s">
        <div class="calc-aside__row"><span>Ставка по договору</span><b id="rateOut">0,8 % в день</b></div>
        <div class="calc-aside__row"><span>Первый день залога</span><b>0 %</b></div>
        <div class="calc-aside__row"><span>Оценка и хранение</span><b>0 ₽</b></div>
        <div class="calc-aside__row"><span>Выдача</span><b>наличными или на карту</b></div>
      </div>
    </div>

    <div class="calc" data-reveal style="--d:.18s">
      <div class="field">
        <label class="field__label" for="tariff">Тариф</label>
        <select class="field__select" id="tariff">
          ${TARIFFS.map(function (t) {
            return `<option value="${t.value}">${t.name} — ${t.rate} % в день · ${t.sum}</option>`;
          }).join("")}
        </select>
      </div>

      <div class="field">
        <div class="field__top">
          <label class="field__label" for="amount">Сумма займа</label>
          <span class="field__val" id="amountOut"><b>60 000</b> ₽</span>
        </div>
        <input type="range" id="amount" min="5000" max="500000" step="1000" value="60000" aria-describedby="calcNote">
        <div class="field__scale"><span>5 000 ₽</span><span>500 000 ₽</span></div>
      </div>

      <div class="field">
        <div class="field__top">
          <label class="field__label" for="term">Срок займа</label>
          <span class="field__val" id="termOut"><b>30</b> дней</span>
        </div>
        <input type="range" id="term" min="7" max="90" step="1" value="30" aria-describedby="calcNote">
        <div class="field__scale"><span>7 дней</span><span>90 дней</span></div>
      </div>

      <div class="calc__result">
        <span class="calc__label">К возврату через <span id="termEcho">30</span> дней</span>
        <span class="calc__label" style="text-align:right">Переплата <b id="overOut">10 800</b> ₽</span>
        <div class="calc__sum"><span id="totalOut">70 800</span> <small>₽</small></div>
      </div>
      <p class="calc__note" id="calcNote">Проценты начисляем со второго дня: первый день залога — бесплатно. Расчёт предварительный, итоговая сумма зависит от оценки изделия и фиксируется в залоговом билете.</p>
    </div>
  </div>
</section>`;
}

const TARIFFS = [
  {
    id: "standart",
    name: "Стандарт",
    rate: "0,8",
    value: "0.8",
    sum: "до 30 000 ₽",
    term: "до 30 дней",
    desc: "Небольшие суммы и короткие сроки",
    tag: ""
  },
  {
    id: "serebro",
    name: "Серебро",
    rate: "0,7",
    value: "0.7",
    sum: "до 100 000 ₽",
    term: "до 60 дней",
    desc: "Серебро и столовые наборы",
    tag: ""
  },
  {
    id: "comfort",
    name: "Комфорт",
    rate: "0,6",
    value: "0.6",
    sum: "до 150 000 ₽",
    term: "до 60 дней",
    desc: "Оптимально для золота",
    tag: "Чаще выбирают"
  },
  {
    id: "vygodny",
    name: "Выгодный",
    rate: "0,45",
    value: "0.45",
    sum: "от 150 000 ₽",
    term: "до 90 дней",
    desc: "Крупные залоги и коллекционные вещи",
    tag: ""
  }
];

function plans(calcHref) {
  return `<div class="plans">${TARIFFS.map(function (t, i) {
    var featured = t.tag ? " plan--featured" : "";
    var delay = i ? ` style="--d:${(i * 0.06).toFixed(2)}s"` : "";
    return `<article class="plan${featured}" data-reveal${delay}>
      ${t.tag ? `<span class="plan__tag">${t.tag}</span>` : ""}
      <h3 class="plan__name">${t.name}</h3>
      <p class="plan__desc">${t.desc}</p>
      <div class="plan__price"><b>${t.rate}</b><span>% в день</span></div>
      <ul>
        <li>Сумма ${t.sum}</li>
        <li>Срок ${t.term}</li>
        <li>Оценка и хранение — 0 ₽</li>
        <li>Первый день — без процентов</li>
      </ul>
      <a class="btn btn--ghost" href="${calcHref}">Рассчитать</a>
    </article>`;
  }).join("")}</div>`;
}

function stepsBlock() {
  const steps = [
    ["01", "Визит", "Приходите в офис с изделием и паспортом. Администратор принимает вещь и оформляет заявку."],
    ["02", "Оценка", "Эксперт проверяет пробу, массу и состояние — при вас, на поверенных весах. Бесплатно."],
    ["03", "Договор", "Подписываем залоговый билет: сумма, срок, ставка. Все условия — на одной странице."],
    ["04", "Выдача", "Деньги наличными в офисе или переводом на карту. Изделие уезжает в сейф."]
  ];
  return `<div class="steps">${steps
    .map(function (s, i) {
      return `<div class="step" data-reveal${i ? ` style="--d:${(i * 0.07).toFixed(2)}s"` : ""}>
        <span class="step__n">${s[0]}</span>
        <h3>${s[1]}</h3>
        <p>${s[2]}</p>
      </div>`;
    })
    .join("")}</div>`;
}

function faqList(items, openIndex) {
  return `<div class="faq__list">${items
    .map(function (it, i) {
      return `<details class="faq__item"${i === openIndex ? " open" : ""}>
        <summary>${it.q}<span class="faq__icon" aria-hidden="true"></span></summary>
        <div class="faq__answer">${it.a}</div>
      </details>`;
    })
    .join("")}</div>`;
}

function cta(o) {
  o = o || {};
  return `<section class="cta">
  <div class="container">
    <div>
      <h2 data-reveal>${o.title || "Принесите изделие — <em>оценим бесплатно</em>"}</h2>
      <p class="cta__lead" data-reveal style="--d:.06s">${
        o.lead ||
        "Оценка занимает 10–15 минут и ни к чему не обязывает. Если условия не подойдут, вы просто заберёте вещь."
      }</p>
      <div class="cta__actions" data-reveal style="--d:.12s">
        <a class="btn btn--cream" href="${PHONE_HREF}">Позвонить и записаться ${ARROW}</a>
        <a class="btn btn--light" href="${o.secondaryHref || "tarify.html"}">${
    o.secondaryLabel || "Тарифы"
  }</a>
      </div>
    </div>

    <div class="cta__card" data-reveal style="--d:.1s">
      <p class="mono">Офис на Краснобогатырской</p>
      <a class="cta__phone" href="${PHONE_HREF}">${PHONE}</a>
      <div class="cta__row"><span>Ежедневно, без выходных</span><span>09:00—21:00</span></div>
      <div class="cta__row"><span>${ADDRESS}</span><span>м. Преображенская площадь · 1,95 км</span></div>
    </div>
  </div>
</section>`;
}

function aboutBlock(o) {
  o = o || {};
  return `<div class="container about">
    <div class="about__media" data-reveal>
      <div class="frame">
        <span class="tick tick--tl"></span><span class="tick tick--tr"></span>
        <span class="tick tick--bl"></span><span class="tick tick--br"></span>
        <div class="frame__inner">
          <img src="assets/img/lombard-office.jpg" alt="Вход в ломбард «Ракета»: красная вывеска «Ломбард» и объявление с условиями" width="960" height="849" loading="lazy">
        </div>
      </div>
      <div class="about__badge"><b>0 ₽</b><span>оценка изделия</span></div>
    </div>

    <div>
      <p class="eyebrow" data-reveal>${o.eyebrow || "04 — О ломбарде"}</p>
      <h2 data-reveal style="--d:.06s">${o.title || "Оценка, которой можно верить"}</h2>
      <p class="lead" data-reveal style="--d:.1s">${
        o.lead ||
        "«Ракета» — ломбард с собственной ювелирной экспертизой. Мы работаем с пробами, а не с догадками, и говорим о ставке вслух."
      }</p>

      <div class="about__points">
        ${[
          ["01", "Собственная экспертиза", "Оценщики с опытом в ювелирной отрасли, поверенные весы."],
          ["02", "Прозрачная ставка", "Фиксируется в договоре. Никаких комиссий за оформление, оценку и хранение."],
          ["03", "Страхование залога", "Каждое изделие застраховано на полную залоговую стоимость и хранится в сейфе."],
          ["04", "Свобода выкупа", "Продлевайте срок или выкупайте изделие в любой день — пересчёт по фактическим дням."]
        ]
          .map(function (p, i) {
            return `<div class="point" data-reveal${
              i ? ` style="--d:${(i * 0.06).toFixed(2)}s"` : ""
            }>
              <span class="point__n">${p[0]}</span>
              <div><h4>${p[1]}</h4><p>${p[2]}</p></div>
            </div>`;
          })
          .join("")}
      </div>
    </div>
  </div>`;
}

/* ------------------------------------------------------------------ */
/* HOME                                                               */
/* ------------------------------------------------------------------ */

const home = `
<section class="hero">
  <div class="container hero__grid">
    <div class="hero__copy">
      <p class="eyebrow" data-reveal>Ломбард · оценка · залог</p>
      <h1 data-reveal style="--d:.06s">Деньги под залог <em>ценностей</em></h1>
      <p class="lead hero__lead" data-reveal style="--d:.12s">Золото, серебро. Оцениваем при вас, оформляем по паспорту и выдаём деньги за один визит — без справок, поручителей и мелкого шрифта.</p>
      <div class="hero__actions" data-reveal style="--d:.18s">
        <a class="btn btn--primary" href="tarify.html#calc">Оценить залог ${ARROW}</a>
        <a class="btn btn--ghost" href="tarify.html">Тарифы и условия</a>
      </div>
      <ul class="hero__props" data-reveal style="--d:.24s">
        <li>Бесплатная оценка</li>
        <li>Договор по паспорту</li>
        <li>Хранение в сейфе</li>
      </ul>
    </div>

    <div class="hero__media" data-reveal style="--d:.14s">
      <div class="frame">
        <span class="tick tick--tl"></span><span class="tick tick--tr"></span>
        <span class="tick tick--bl"></span><span class="tick tick--br"></span>
        <div class="frame__inner">
          <img src="assets/img/hero-gold.jpg" alt="Золотые слитки, цепочка и кольцо с бриллиантом на светлом шёлке" width="1124" height="1400" fetchpriority="high">
        </div>
      </div>

      <div class="cert" aria-label="Пример оценочного листа">
        <div class="cert__head"><span>Оценочный лист</span><b>№ 0148</b></div>
        <dl>
          <div class="cert__row"><dt>Изделие</dt><dd>Золото, цепь</dd></div>
          <div class="cert__row"><dt>Проба / масса</dt><dd>585 · 12,4 г</dd></div>
          <div class="cert__row"><dt>Ставка</dt><dd>0,6 % в день</dd></div>
          <div class="cert__row cert__row--sum"><dt>Залоговая оценка</dt><dd>38 900 ₽</dd></div>
        </dl>
        <span class="stamp" aria-hidden="true">Оценено · Raketa</span>
      </div>
    </div>
  </div>

  <div class="hero__foot">
    <div class="container">
      <span>Принимаем: <strong>золото · серебро</strong></span>
      <span class="probes">Пробы <span>375</span> <span>500</span> <span>585</span> <span>750</span> <span>916</span> <span>999</span></span>
    </div>
  </div>
</section>

<section class="section" id="services">
  <div class="container">
    ${sectionHead({
      eyebrow: "01 — Что принимаем",
      title: "Список того, что имеет цену",
      lead: "Оцениваем по рыночной стоимости металла и реальному спросу на вещь. Оценка бесплатна и ни к чему не обязывает."
    })}
    ${servicesRows("uslugi.html#")}
    <div class="section-foot">
      <a class="link-arrow" href="uslugi.html">Все услуги и условия приёма ${ARROW}</a>
    </div>
  </div>
</section>

${calculator({
  eyebrow: "02 — Расчёт",
  title: "Сколько вы получите на руки",
  lead: "Передвиньте ползунки — покажем предварительную сумму займа и стоимость возврата через выбранный срок."
})}

<section class="section" id="how">
  <div class="container">
    ${sectionHead({
      eyebrow: "03 — Порядок",
      title: "Четыре шага до денег",
      lead: "Весь визит занимает 15–20 минут. Записываться заранее не нужно — приходите в удобное время."
    })}
    ${stepsBlock()}
    <div class="section-foot">
      <a class="link-arrow" href="kak-eto-rabotaet.html">Подробнее о процессе ${ARROW}</a>
    </div>
  </div>
</section>

<section class="section section--paper" id="about">
  ${aboutBlock()}
  <div class="container">
    <div class="section-foot">
      <a class="link-arrow" href="o-lombarde.html">О ломбарде и экспертизе ${ARROW}</a>
    </div>
  </div>
</section>

<section class="section" id="tariffs">
  <div class="container">
    ${sectionHead({
      eyebrow: "05 — Тарифы",
      title: "Ставка, которую видно сразу",
      lead: "Процент зависит от суммы займа. Оценка, хранение и оформление — всегда бесплатно."
    })}
    ${plans("tarify.html#calc")}
    <div class="section-foot">
      <a class="link-arrow" href="tarify.html">Все условия и калькулятор ${ARROW}</a>
    </div>
  </div>
</section>

<section class="section section--white" id="faq">
  <div class="container faq">
    <div>
      <p class="eyebrow" data-reveal>06 — Вопросы</p>
      <h2 data-reveal style="--d:.06s">Спрашивают чаще всего</h2>
      <p class="lead" data-reveal style="--d:.1s;margin-top:1.2rem">Не нашли ответ? Позвоните — расскажем по телефону, без скриптов.</p>
      <a class="link-arrow" href="${PHONE_HREF}" style="margin-top:1.6rem" data-reveal>${PHONE} ${ARROW}</a>
    </div>
    ${faqList(
      [
        {
          q: "Какие документы нужны для займа?",
          a: "Только паспорт гражданина РФ. Дополнительные документы, справки о доходах и поручители не требуются — заём обеспечивается залогом вещи."
        },
        {
          q: "Как оценивается золото?",
          a: "По массе, пробе и рыночной цене грамма на день оценки. Пробу проверяем реактивами и на поверенных весах в вашем присутствии. Камни и работа ювелира оцениваются отдельно."
        },
        {
          q: "Можно ли продлить срок займа?",
          a: "Да. Продление оформляется до окончания срока договора: проценты за пользование займом сохраняются, изделие остаётся в сейфе. Количество продлений не ограничено."
        }
      ],
      0
    )}
    <div class="section-foot" style="grid-column:2">
      <a class="link-arrow" href="voprosy.html">Все вопросы и ответы ${ARROW}</a>
    </div>
  </div>
</section>

${cta()}
`;

/* ------------------------------------------------------------------ */
/* SERVICES                                                           */
/* ------------------------------------------------------------------ */

function serviceBlock(s, body, reverse) {
  return `<article class="service-block${reverse ? " service-block--rev" : ""}" id="${s.id}">
    <div class="service-block__media" data-reveal>
      <div class="frame">
        <span class="tick tick--tl"></span><span class="tick tick--tr"></span>
        <span class="tick tick--bl"></span><span class="tick tick--br"></span>
        <div class="frame__inner"><img src="assets/img/${s.img}" alt="${s.alt}" width="1000" height="1000"></div>
      </div>
    </div>
    <div class="service-block__body" data-reveal style="--d:.06s">
      <p class="eyebrow">${s.n} — ${s.title}</p>
      <h2>${body.title}</h2>
      <p class="lead">${body.lead}</p>
      <dl class="spec">
        ${body.spec
          .map(function (row) {
            return `<div><dt>${row[0]}</dt><dd>${row[1]}</dd></div>`;
          })
          .join("")}
      </dl>
      <a class="link-arrow" href="tarify.html#calc">Рассчитать сумму ${ARROW}</a>
    </div>
  </article>`;
}

const servicesPage = `
${pageHero({
  crumb: "Что принимаем",
  eyebrow: "01 — Приём",
  title: "Что принимаем в залог",
  lead: "Золото и серебро. Каждую вещь оценивает эксперт — при вас, на поверенных весах, без отправки на комиссию.",
  meta: [
    ["Оценка", "бесплатно"],
    ["Документ", "паспорт РФ"],
    ["Выдача", "в день обращения"]
  ]
})}

<section class="section section--tight">
  <div class="container">
    <div class="section-head">
      <div>
        <p class="eyebrow" data-reveal>Как считаем цену</p>
        <h2 data-reveal style="--d:.06s">Металл — по весу, вещь — по спросу</h2>
      </div>
      <div data-reveal style="--d:.1s">
        <p class="lead" style="margin-bottom:1rem">Оценка бесплатна и ни к чему не обязывает. Итоговую сумму и ставку озвучиваем до подписания договора.</p>
        <ul class="check-list">
          <li>Металл — по массе и пробе на день оценки.</li>
          <li>Камни и работу ювелира считаем отдельно, если они влияют на цену.</li>
        </ul>
      </div>
    </div>

    ${serviceBlock(
      SERVICES[0],
      {
        title: "Золото любой пробы",
        lead: "Принимаем украшения, лом, слитки и монеты. Пробу проверяем реактивами, вес — на поверенных весах, всё при вас.",
        spec: [
          ["Принимаем", "Украшения, лом, слитки, монеты"],
          ["Пробы", "375 · 500 · 585 · 750 · 916 · 999"],
          ["Ставка", "от 0,5 % в день"],
          ["Оценка", "10 минут"]
        ]
      },
      false
    )}

    ${serviceBlock(
      SERVICES[1],
      {
        title: "Серебро и столовые наборы",
        lead: "Столовое серебро, украшения, слитки и монеты. Принимаем гарнитуры целиком или по предметам — оцениваем каждый.",
        spec: [
          ["Принимаем", "Столовое серебро, украшения, слитки"],
          ["Пробы", "875 · 916 · 925 · 960"],
          ["Ставка", "от 0,7 % в день"],
          ["Оценка", "10 минут"]
        ]
      },
      true
    )}
  </div>
</section>

<section class="section section--paper">
  <div class="container">
    ${sectionHead({
      eyebrow: "05 — Важно знать",
      title: "Три вещи перед визитом",
      lead: "Никаких справок и поручителей. Приходите с изделием и паспортом — остальное сделаем в офисе."
    })}
    <div class="notes">
      <div class="note" data-reveal>
        <span class="note__n">01</span>
        <h3>Паспорт РФ</h3>
        <p>Единственный обязательный документ. Второй документ, справки о доходах и поручители не нужны.</p>
      </div>
      <div class="note" data-reveal style="--d:.06s">
        <span class="note__n">02</span>
        <h3>Оценка при вас</h3>
        <p>Поверенные весы и реактивы. Результат и ставку озвучиваем до подписания договора.</p>
      </div>
      <div class="note" data-reveal style="--d:.12s">
        <span class="note__n">03</span>
        <h3>Хранение в сейфе</h3>
        <p>Изделие страхуется на залоговую стоимость и хранится в сейфе офиса, а не в витрине.</p>
      </div>
    </div>
  </div>
</section>

${cta({ secondaryHref: "tarify.html", secondaryLabel: "Тарифы" })}
`;

/* ------------------------------------------------------------------ */
/* TARIFFS                                                            */
/* ------------------------------------------------------------------ */

const tariffsPage = `
${pageHero({
  crumb: "Тарифы",
  eyebrow: "05 — Тарифы",
  title: "Тарифы и условия",
  lead: "Процент зависит от суммы займа. Оценка, хранение и оформление — бесплатно. Все условия на одной странице, без мелкого шрифта.",
  meta: [
    ["Ставка", "от 0,45 % в день"],
    ["Срок", "до 90 дней"],
    ["Комиссии", "0 ₽"]
  ]
})}

<section class="section">
  <div class="container">
    ${sectionHead({
      eyebrow: "01 — Планы",
      title: "Четыре тарифа на выбор",
      lead: "Ставка зависит от суммы и залога. Тариф фиксируется в залоговом билете и не меняется до конца срока. Первый день — без процентов."
    })}
    ${plans("#calc")}
  </div>
</section>

${calculator({
  eyebrow: "02 — Калькулятор",
  title: "Посчитайте возврат",
  lead: "Передвиньте ползунки — покажем предварительную сумму займа и стоимость возврата через выбранный срок."
})}

<section class="section">
  <div class="container">
    ${sectionHead({
      eyebrow: "03 — Что входит",
      title: "Без скрытых платежей",
      lead: "В договоре только сумма займа, срок и ставка. Всё остальное — наша работа, и она уже включена."
    })}
    <div class="calc-wrap" style="align-items:start">
      <div>
        <dl class="info-table" data-reveal>
          <div><dt>Оценка изделия</dt><dd>0 ₽</dd></div>
          <div><dt>Хранение в сейфе</dt><dd>0 ₽</dd></div>
          <div><dt>Оформление договора</dt><dd>0 ₽</dd></div>
          <div><dt>Продление срока</dt><dd>по договору</dd></div>
          <div><dt>Досрочный выкуп</dt><dd>без комиссии</dd></div>
        </dl>
      </div>
      <div class="example" data-reveal style="--d:.08s">
        <div>
          <div class="example__label">Пример расчёта</div>
          <p>Займ 50 000 ₽ на 30 дней по ставке 0,6 % в день. Проценты — 8 700 ₽, к возврату 58 700 ₽. Первый день залога не считается.</p>
        </div>
        <div class="example__sum">58 700 <small>₽</small></div>
      </div>
    </div>
  </div>
</section>

<section class="section section--white">
  <div class="container faq">
    <div>
      <p class="eyebrow" data-reveal>04 — Вопросы по ставке</p>
      <h2 data-reveal style="--d:.06s">Коротко о деньгах</h2>
    </div>
    ${faqList(
      [
        {
          q: "От чего зависит ставка?",
          a: "От суммы займа и срока. Чем крупнее сумма, тем ниже процент. Итоговая ставка фиксируется в залоговом билете."
        },
        {
          q: "Можно ли выкупить изделие раньше срока?",
          a: "Да, в любой день. Проценты считаются за фактические дни пользования займом, комиссия за досрочный выкуп не берётся."
        },
        {
          q: "Есть ли комиссия за оценку?",
          a: "Нет. Оценка, оформление и хранение — 0 ₽. Если условия не подойдут, вы просто заберёте вещь."
        },
        {
          q: "Что будет при просрочке?",
          a: "После окончания срока действует льготный месяц по закону «О ломбардах». Мы напоминаем о дате и предлагаем продление или выкуп."
        }
      ],
      0
    )}
  </div>
</section>

${cta({ secondaryHref: "uslugi.html", secondaryLabel: "Что принимаем" })}
`;

/* ------------------------------------------------------------------ */
/* HOW IT WORKS                                                       */
/* ------------------------------------------------------------------ */

const howPage = `
${pageHero({
  crumb: "Как это работает",
  eyebrow: "03 — Порядок",
  title: "Как это работает",
  lead: "Один визит, четыре шага и 15–20 минут. Записываться заранее не нужно — приходите в удобное время.",
  meta: [
    ["Визит", "15–20 минут"],
    ["Документ", "паспорт"],
    ["Выдача", "сразу"]
  ]
})}

<section class="section">
  <div class="container">
    ${sectionHead({
      eyebrow: "01 — Шаги",
      title: "От двери до денег",
      lead: "Все действия происходят в одном месте. Никуда ехать и ничего досылать не нужно."
    })}
    <div class="timeline">
      ${[
        ["01", "Визит", "Приходите в офис с изделием и паспортом. Товаровед принимает изделие, оформляет заявку.", "5 минут"],
        ["02", "Оценка", "Проверяем пробу, массу и состояние при вас.", "10 минут"],
        ["03", "Договор", "Согласуем сумму, срок и ставку. Подписываем залоговый билет — один экземпляр остаётся у вас.", "5 минут"],
        ["04", "Выдача", "Деньги наличными или переводом на карту. Изделие уезжает в сейф и страхуется.", "сразу"]
      ]
        .map(function (s, i) {
          return `<div class="tl-item" data-reveal${i ? ` style="--d:${(i * 0.06).toFixed(2)}s"` : ""}>
            <span class="tl-item__n">${s[0]}</span>
            <div><h3>${s[1]}</h3><p>${s[2]}</p></div>
            <span class="tl-item__time">${s[3]}</span>
          </div>`;
        })
        .join("")}
    </div>
  </div>
</section>

<section class="section section--paper">
  <div class="container">
    ${sectionHead({
      eyebrow: "02 — Документы",
      title: "Что взять с собой",
      lead: "Список короткий: паспорт и сама вещь. Всё остальное — по желанию, но может повысить оценку."
    })}
    <div class="doc-grid">
      <div class="doc-col" data-reveal>
        <h3>Нужно</h3>
        <ul class="check-list">
          <li>Паспорт</li>
          <li>Изделие, которое закладываете</li>
        </ul>
      </div>
      <div class="doc-col" data-reveal style="--d:.06s">
        <h3>Не нужно</h3>
        <ul class="check-list">
          <li>Справка о доходах</li>
          <li>Поручители</li>
          <li>Второй документ</li>
          <li>Оценка из другого ломбарда</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="section" id="storage">
  <div class="container">
    ${sectionHead({
      eyebrow: "03 — Хранение",
      title: "Что происходит с изделием",
      lead: "Вещь не лежит в витрине и не уходит третьим лицам. До выкупа она остаётся в сейфе и под страховкой."
    })}
    <div class="notes">
      <div class="note" data-reveal>
        <span class="note__n">01</span>
        <h3>Сейф</h3>
        <p>Изделие хранится в сейфе. Доступ к ячейке есть только у сотрудников, отвечающих за хранение.</p>
      </div>
      <div class="note" data-reveal style="--d:.06s">
        <span class="note__n">02</span>
        <h3>Страхование</h3>
        <p>Залоговая стоимость застрахована на весь срок договора. При утрате ломбард отвечает по закону.</p>
      </div>
      <div class="note" data-reveal style="--d:.12s">
        <span class="note__n">03</span>
        <h3>Выкуп</h3>
        <p>Возвращаем изделие в день выкупа после оплаты суммы займа и процентов. Без очередей и «подготовки».</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--white">
  <div class="container faq">
    <div>
      <p class="eyebrow" data-reveal>04 — Вопросы</p>
      <h2 data-reveal style="--d:.06s">Что уточняют в офисе</h2>
    </div>
    ${faqList(
      [
        {
          q: "Можно ли продлить срок займа?",
          a: "Да. Продление оформляется до окончания срока договора: проценты сохраняются, изделие остаётся в сейфе. Количество продлений согласуйте с менеджером."
        },
        {
          q: "Можно ли выкупить изделие раньше?",
          a: "Да, в любой день. Проценты считаются за фактические дни, комиссия за досрочный выкуп не берётся."
        },
        {
          q: "Что будет, если я не выкуплю вещь вовремя?",
          a: "После срока и льготного месяца ломбард вправе реализовать невыкупленную вещь. Мы напоминаем о дате заранее и предлагаем продление."
        }
      ],
      -1
    )}
  </div>
</section>

${cta({ secondaryHref: "tarify.html", secondaryLabel: "Тарифы" })}
`;

/* ------------------------------------------------------------------ */
/* ABOUT                                                              */
/* ------------------------------------------------------------------ */

const aboutPage = `
${pageHero({
  crumb: "О ломбарде",
  eyebrow: "04 — О ломбарде",
  title: "Ломбард с ювелирной экспертизой",
  lead: "Работаем с пробами, а не с догадками, и говорим о ставке вслух. Оценка при вас, договор по паспорту, хранение в сейфе.",
  meta: [
    ["Оценка", "при вас"],
    ["Оформление", "по паспорту"],
    ["Залог", "застрахован"]
  ]
})}

<section class="section">
  ${aboutBlock({
    eyebrow: "01 — Принцип",
    title: "Оценка, которой можно верить",
    lead: "Мы не отправляем вещи «на комиссию» и не меняем ставку после подписания."
  })}
</section>

<section class="section section--paper">
  <div class="container">
    ${sectionHead({
      eyebrow: "02 — Экспертиза",
      title: "Как мы оцениваем",
      lead: "Три инструмента, которые отделяют оценку от предположения. Все — в офисе, все — при вас."
    })}
    <div class="notes">
      <div class="note" data-reveal>
        <span class="note__n">01</span>
        <h3>Поверенные весы</h3>
        <p>Масса с точностью до 0,01 г. Поверка зафиксирована — вес не зависит от того, кто стоит за прилавком.</p>
      </div>
      <div class="note" data-reveal style="--d:.06s">
        <span class="note__n">02</span>
        <h3>Проверка пробы</h3>
        <p>Реактивы для стандартных случаев и спектрометр для спорных. Пробу не определяем «на глаз».</p>
      </div>
      <div class="note" data-reveal style="--d:.12s">
        <span class="note__n">03</span>
        <h3>Рыночная цена</h3>
        <p>Цена грамма на день оценки, без «скидок на срочность». Ставка фиксируется в договоре.</p>
      </div>
    </div>
  </div>
</section>

<section class="section" id="documents">
  <div class="container">
    ${sectionHead({
      eyebrow: "03 — Документы",
      title: "Правовая основа",
      lead: "Ломбард работает по Федеральному закону № 196-ФЗ «О ломбардах». Договор оформляется залоговым билетом."
    })}
    <dl class="info-table" data-reveal>
      <div><dt>Федеральный закон № 196-ФЗ «О ломбардах»</dt><dd>основа деятельности</dd></div>
      <div><dt>Залоговый билет — два экземпляра</dt><dd>один у вас</dd></div>
      <div><dt>Сумма, срок и ставка — на одной странице</dt><dd>без приложений</dd></div>
      <div><dt>Льготный месяц после окончания срока</dt><dd>по закону</dd></div>
    </dl>
    <p class="small muted" style="margin-top:1.2rem;max-width:70ch" data-reveal>Полные реквизиты, номер в реестре ломбардов и типовые формы договора предоставляем в офисе по запросу.</p>
  </div>
</section>

<section class="section section--white" id="privacy">
  <div class="container">
    ${sectionHead({
      eyebrow: "04 — Данные",
      title: "Конфиденциальность",
      lead: "Мы не передаём данные заёмщиков третьим лицам, кроме случаев, прямо предусмотренных законом."
    })}
    <div class="doc-grid">
      <div class="doc-col" data-reveal>
        <h3>Что мы храним</h3>
        <ul class="check-list">
          <li>Данные паспорта — для договора и залогового билета</li>
          <li>Контакты — для напоминаний о сроке</li>
          <li>Описание изделия и оценку — по договору</li>
        </ul>
      </div>
      <div class="doc-col" data-reveal style="--d:.06s">
        <h3>Что не делаем</h3>
        <ul class="check-list">
          <li>Не передаём базу третьим лицам</li>
          <li>Не звоним с рекламой</li>
          <li>Не публикуем данные о залогах</li>
        </ul>
      </div>
    </div>
  </div>
</section>

${cta({ secondaryHref: "kontakty.html", secondaryLabel: "Контакты" })}
`;

/* ------------------------------------------------------------------ */
/* FAQ PAGE                                                           */
/* ------------------------------------------------------------------ */

const faqPage = `
${pageHero({
  crumb: "Вопросы",
  eyebrow: "06 — Вопросы",
  title: "Вопросы и ответы",
  lead: "Собрали то, что спрашивают в офисе и по телефону. Если ответа нет — позвоните, расскажем без скриптов.",
  meta: [
    ["Ответ", "по телефону"],
    ["Оценка", "бесплатно"],
    ["Документ", "паспорт РФ"]
  ]
})}

<section class="section">
  <div class="container faq">
    <div>
      <p class="eyebrow" data-reveal>Коротко</p>
      <h2 data-reveal style="--d:.06s">О займе, оценке и сроках</h2>
      <p class="lead" data-reveal style="--d:.1s;margin-top:1.2rem">Не нашли свой вопрос? Позвоните — ответим без скриптов и «уточните у менеджера».</p>
      <a class="link-arrow" href="${PHONE_HREF}" style="margin-top:1.6rem" data-reveal>${PHONE} ${ARROW}</a>
    </div>

    <div>
      <div class="faq-group">
        <p class="faq-group__title">Заём и документы</p>
        ${faqList(
          [
            {
              q: "С какого возраста можно взять заём?",
              a: "С 18 лет. Паспорт должен быть действующим, без отметок, ограничивающих дееспособность."
            }
          ],
          -1
        )}
      </div>

      <div class="faq-group">
        <p class="faq-group__title">Оценка и ставка</p>
        ${faqList(
          [
            {
              q: "От чего зависит ставка?",
              a: "По массе, пробе и рыночной цене грамма на день оценки."
            },
            {
              q: "Есть ли скрытые комиссии?",
              a: "Нет. Оценка, оформление и хранение — 0 ₽. В договоре только сумма займа, срок и ставка."
            }
          ],
          -1
        )}
      </div>

      <div class="faq-group">
        <p class="faq-group__title">Сроки, продление и выкуп</p>
        ${faqList(
          [
            {
              q: "Можно ли продлить срок?",
              a: "Да, до окончания срока договора. Проценты сохраняются, изделие остаётся в сейфе."
            },
            {
              q: "Можно ли выкупить раньше?",
              a: "Да, в любой день. Проценты считаются за фактические дни, комиссия за досрочный выкуп не берётся."
            },
            {
              q: "Что если я не успею выкупить вещь?",
              a: "После срока действует льготный месяц. Затем ломбард вправе реализовать невыкупленную вещь. Мы напоминаем о дате заранее."
            }
          ],
          -1
        )}
      </div>

      <div class="faq-group">
        <p class="faq-group__title">Хранение и безопасность</p>
        ${faqList(
          [
            {
              q: "Где хранится изделие?",
              a: "В сейфе офиса. Доступ к ячейке есть только у сотрудников, отвечающих за хранение."
            },
            {
              q: "Застрахован ли залог?",
              a: "Да, на полную залоговую стоимость и на весь срок договора."
            },
            {
              q: "Как забрать вещь?",
              a: "Оплатить сумму займа и проценты, затем получить изделие в офисе в день выкупа."
            }
          ],
          -1
        )}
      </div>
    </div>
  </div>
</section>

${cta({ secondaryHref: "kontakty.html", secondaryLabel: "Контакты" })}
`;

/* ------------------------------------------------------------------ */
/* CONTACTS                                                           */
/* ------------------------------------------------------------------ */

const contactsPage = `
${pageHero({
  crumb: "Контакты",
  eyebrow: "07 — Контакты",
  title: "Контакты",
  lead: "Офис на Краснобогатырской, ежедневно с 09:00 до 21:00. Приходите с изделием и паспортом — оценка бесплатна.",
  meta: [
    ["Адрес", "Краснобогатырская, 27"],
    ["Метро", "Преображенская площадь"],
    ["Часы", "09:00—21:00"]
  ]
})}

<section class="section">
  <div class="container contact-grid">
    <div data-reveal>
      <dl class="contact-list">
        <div class="contact-item">
          <dt>Адрес</dt>
          <dd>${ADDRESS}<span>район Богородское</span></dd>
        </div>
        <div class="contact-item">
          <dt>Телефон</dt>
          <dd><a href="${PHONE_HREF}">${PHONE}</a><span>звонки и WhatsApp</span></dd>
        </div>
        <div class="contact-item">
          <dt>Почта</dt>
          <dd><a href="mailto:${EMAIL}">${EMAIL}</a><span>ответим в рабочие часы</span></dd>
        </div>
        <div class="contact-item">
          <dt>Часы</dt>
          <dd>${HOURS}<span>без выходных</span></dd>
        </div>
        <div class="contact-item">
          <dt>Метро</dt>
          <dd>Преображенская площадь<span>1,95 км · Бульвар Рокоссовского — 2,36 км</span></dd>
        </div>
      </dl>
    </div>

    <div class="map-frame" data-reveal style="--d:.06s">
      <div class="map-frame__inner">
        <iframe src="${MAP_EMBED}" title="Ломбард «Ракета» на карте — Москва, Краснобогатырская, 27" width="640" height="420" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
      <div class="map-caption">
        <span>Москва · Краснобогатырская, 27</span>
        <a href="${MAP_LINK}" target="_blank" rel="noopener">Открыть в Яндекс.Картах ${ARROW}</a>
      </div>
    </div>
  </div>
</section>

<section class="section section--paper">
  <div class="container calc-wrap">
    <div>
      <p class="eyebrow" data-reveal>02 — Связь</p>
      <h2 data-reveal style="--d:.06s">Заказать звонок</h2>
      <p class="lead" data-reveal style="--d:.1s">Оставьте номер — перезвоним в течение 15 минут в рабочие часы и ответим на вопросы по оценке и ставке.</p>
      <div class="calc-aside" data-reveal style="--d:.14s">
        <div class="calc-aside__row"><span>Оценка</span><b>бесплатно</b></div>
        <div class="calc-aside__row"><span>Визит</span><b>15–20 минут</b></div>
        <div class="calc-aside__row"><span>Документ</span><b>паспорт РФ</b></div>
      </div>
    </div>

    <form class="form" novalidate>
      <div class="form__row">
        <div class="form__field">
          <label for="cf-name">Имя</label>
          <input id="cf-name" name="name" type="text" required autocomplete="name" placeholder="Как к вам обращаться">
        </div>
        <div class="form__field">
          <label for="cf-phone">Телефон</label>
          <input id="cf-phone" name="phone" type="tel" required autocomplete="tel" placeholder="+7 (___) ___-__-__">
        </div>
      </div>
      <div class="form__field">
        <label for="cf-msg">Комментарий</label>
        <textarea id="cf-msg" name="message" placeholder="Что хотите заложить и на какую сумму"></textarea>
      </div>
      <label class="form__consent"><input type="checkbox" required> <span>Согласен на <a href="politika.html" target="_blank" rel="noopener">обработку персональных данных</a></span></label>
      <button class="btn btn--primary" type="submit">Ждать звонка ${ARROW}</button>
      <div class="form__ok" role="status">Спасибо! Перезвоним в течение 15 минут в рабочие часы. Если вопрос срочный — <a href="${PHONE_HREF}">${PHONE}</a>.</div>
    </form>
  </div>
</section>

<section class="section section--tight">
  <div class="container">
    <div class="doc-grid">
      <div class="doc-col" data-reveal>
        <h3>Как добраться</h3>
        <ul class="check-list">
          <li>Метро Преображенская площадь — 1,95 км, Бульвар Рокоссовского — 2,36 км</li>
          <li>Парковка — городская, вдоль Краснобогатырской</li>
        </ul>
      </div>
      <div class="doc-col" data-reveal style="--d:.06s">
        <h3>Реквизиты</h3>
        <ul class="check-list">
          <li>Полные реквизиты и номер в реестре ломбардов — в офисе</li>
          <li>Договор оформляется залоговым билетом</li>
          <li>Деятельность — по 196-ФЗ «О ломбардах»</li>
        </ul>
      </div>
    </div>
  </div>
</section>
`;

const privacyPage = `
${pageHero({
  crumb: "Политика конфиденциальности",
  eyebrow: "Документы",
  title: "Политика конфиденциальности",
  lead: "Как ломбард «Ракета» обрабатывает, хранит и защищает персональные данные посетителей сайта и клиентов.",
  meta: [
    ["Редакция", "05.12.2026"],
    ["Закон", "152-ФЗ"],
    ["Вопросы", EMAIL]
  ]
})}

<section class="section">
  <div class="container legal">
    <h2>1. Общие положения</h2>
    <p>Настоящая Политика определяет порядок обработки персональных данных в ${LEGAL_NAME} (далее — Оператор), адрес: ${ADDRESS}. Политика разработана в соответствии с Федеральным законом от 27.07.2006 № 152-ФЗ «О персональных данных» и применяется ко всей информации, которую Оператор получает о посетителях сайта и клиентах.</p>

    <h2>2. Какие данные обрабатываются</h2>
    <ul>
      <li>фамилия, имя, отчество;</li>
      <li>данные документа, удостоверяющего личность;</li>
      <li>номер телефона и адрес электронной почты;</li>
      <li>сведения об изделии, переданном в залог, и его оценке;</li>
      <li>сведения о договоре займа и его исполнении;</li>
      <li>технические данные: IP-адрес, cookie, сведения о браузере и устройстве, посещённые страницы.</li>
    </ul>

    <h2>3. Цели обработки</h2>
    <ul>
      <li>заключение и исполнение договора займа, оформление залогового билета;</li>
      <li>оценка изделия и принятие решения о выдаче займа;</li>
      <li>связь с клиентом: уведомления о сроках, ответы на обращения;</li>
      <li>исполнение требований законодательства РФ, в том числе № 196-ФЗ «О ломбардах»;</li>
      <li>улучшение работы сайта и качества обслуживания.</li>
    </ul>

    <h2>4. Правовые основания</h2>
    <p>Обработка осуществляется на основании согласия субъекта персональных данных, необходимости исполнения договора, стороной которого он является, а также требований законодательства Российской Федерации.</p>

    <h2>5. Порядок и условия обработки</h2>
    <p>Обработка ведётся с использованием средств автоматизации и без них. Данные хранятся не дольше, чем этого требуют цели обработки и сроки, установленные законом, в том числе сроки хранения документов по договору займа. Оператор принимает необходимые правовые, организационные и технические меры для защиты данных от неправомерного доступа, уничтожения, изменения, блокирования и распространения.</p>

    <h2>6. Передача третьим лицам</h2>
    <p>Оператор не продаёт и не передаёт персональные данные третьим лицам, за исключением случаев, когда это необходимо для исполнения договора, требуется по закону (государственные органы, Банк России, суд) либо когда субъект дал на это отдельное согласие.</p>

    <h2>7. Файлы cookie</h2>
    <p>Сайт использует cookie для корректной работы и анализа посещаемости. Вы можете отключить cookie в настройках браузера — часть функций сайта при этом может работать некорректно.</p>

    <h2>8. Права субъекта персональных данных</h2>
    <p>Вы вправе получить информацию об обработке своих данных, потребовать их уточнения, блокирования или уничтожения, отозвать согласие на обработку, а также обратиться в Роскомнадзор или в суд. Запрос можно направить на <a href="mailto:${EMAIL}">${EMAIL}</a> или подать в офисе по адресу: ${ADDRESS}.</p>

    <h2>9. Заключительные положения</h2>
    <p>Политика может обновляться. Действующая редакция всегда размещена на этой странице. Дата последнего обновления — 5 декабря 2026 года.</p>

    <p class="legal__note">Реквизиты Оператора: ${LEGAL_NAME}, ИНН 0000000000, ОГРН 0000000000000, ${ADDRESS}.</p>
  </div>
</section>

${cta({ secondaryHref: "kontakty.html", secondaryLabel: "Контакты" })}
`;

const newsPage = `
${pageHero({
  crumb: "Новости",
  eyebrow: "08 — Новости",
  title: "Новости ломбарда",
  lead: "Открытие офиса, режим работы и события ломбарда «Ракета».",
  meta: [
    ["Записей", "2"],
    ["Обновлено", "15.12.2026"],
    ["Телефон", PHONE]
  ]
})}

<section class="section">
  <div class="container">
    <div class="news-grid">
      <article class="news-card" id="my-otkrylis" data-reveal>
        <figure class="news-card__media">
          <img src="assets/img/news-open.jpg" alt="Вход в ломбард «Ракета» на Краснобогатырской, 27" width="960" height="849" loading="lazy">
        </figure>
        <div class="news-card__body">
          <h2 class="news-card__title">Мы открылись!</h2>
          <p class="news-card__meta"><span>LombardRaketa</span><span>Без рубрики</span></p>
          <p>Приглашаем вас посетить наш ломбард по адресу: <a href="kontakty.html">Москва, Краснобогатырская, 27</a>.</p>
        </div>
      </article>

      <article class="news-card" id="novyy-god" data-reveal style="--d:.08s">
        <figure class="news-card__media">
          <img src="assets/img/news-newyear.jpg" alt="Нарядная ёлка с тёплыми огнями и подарками" width="1280" height="1594" loading="lazy">
        </figure>
        <div class="news-card__body">
          <h2 class="news-card__title">С наступающим Новым годом!</h2>
          <p class="news-card__meta"><span>LombardRaketa</span><span>Режим работы</span></p>
          <p>Уважаемые клиенты!</p>
          <p>Поздравляем вас с наступающим Новым годом! 🎄</p>
          <p>Пусть 2027 год принесёт достаток, уверенность и спокойствие, а все дела идут в гору. Спасибо, что выбираете нас.</p>
          <p><strong>Обращаем внимание на режим работы в праздничные дни:</strong></p>
          <ul class="news-card__list">
            <li>С 31 декабря 2026 года по 10 января 2027 года — выходные дни.</li>
            <li>В эти дни возможен приезд менеджера по предварительной записи — 6 и 8 января.</li>
          </ul>
          <p>Для справок и записи звоните по телефону: <a href="tel:+79039606647">+7 903 960-66-47</a></p>
          <p>С наилучшими пожеланиями,<br>коллектив ломбарда «Ракета».</p>
        </div>
      </article>
    </div>
  </div>
</section>

${cta({ secondaryHref: "kontakty.html", secondaryLabel: "Контакты" })}
`;

const PAGES = {
  "index.html": {
    title: "Ломбард «Ракета» — деньги под залог ценных вещей",
    description:
      "Ломбард «Ракета»: займы под залог золота и серебра. Бесплатная оценка при вас, договор по паспорту, прозрачная ставка, хранение в сейфе.",
    active: "home",
    content: home
  },
  "uslugi.html": {
    title: "Что принимаем в залог — Ломбард «Ракета»",
    description:
      "Принимаем золото и серебро. Оценка бесплатно и при вас, ставка от 0,45 % в день, хранение в сейфе.",
    active: "uslugi",
    content: servicesPage
  },
  "tarify.html": {
    title: "Тарифы и условия — Ломбард «Ракета»",
    description:
      "Тарифы ломбарда «Ракета»: ставка от 0,45 % в день, срок до 90 дней. Калькулятор возврата, пример расчёта, без комиссий за оценку и хранение.",
    active: "tarify",
    content: tariffsPage
  },
  "kak-eto-rabotaet.html": {
    title: "Как это работает — Ломбард «Ракета»",
    description:
      "Четыре шага до денег: визит, оценка, договор, выдача. Какие документы нужны и что происходит с изделием до выкупа.",
    active: "how",
    content: howPage
  },
  "o-lombarde.html": {
    title: "О ломбарде — Ломбард «Ракета»",
    description:
      "Ломбард «Ракета»: собственная ювелирная экспертиза, поверенные весы, прозрачная ставка, страхование залога. Работаем по 196-ФЗ.",
    active: "about",
    content: aboutPage
  },
  "voprosy.html": {
    title: "Вопросы и ответы — Ломбард «Ракета»",
    description:
      "Ответы на частые вопросы: документы, оценка золота, ставка, продление и досрочный выкуп, хранение и страхование залога.",
    active: "faq",
    content: faqPage
  },
  "kontakty.html": {
    title: "Контакты — Ломбард «Ракета»",
    description:
      "Офис ломбарда «Ракета» в Москве: Краснобогатырская, 27. Ежедневно 09:00—21:00. Телефон, почта, схема проезда и обратный звонок.",
    active: "contacts",
    content: contactsPage
  },
  "politika.html": {
    title: "Политика конфиденциальности — Ломбард «Ракета»",
    description:
      "Как ломбард «Ракета» обрабатывает и защищает персональные данные: цели, правовые основания, сроки хранения, права субъекта по 152-ФЗ.",
    active: "privacy",
    content: privacyPage
  },
  "novosti.html": {
    title: "Новости — Ломбард «Ракета»",
    description:
      "Новости ломбарда «Ракета»: открытие офиса на Краснобогатырской, 27 и режим работы в новогодние праздники.",
    active: "news",
    content: newsPage
  }
};

Object.keys(PAGES).forEach(function (file) {
  var p = PAGES[file];
  var html = page({
    title: p.title,
    description: p.description,
    active: p.active,
    content: p.content
  });
  fs.writeFileSync(path.join(OUT, file), html, "utf8");
  console.log("built", file);
});
