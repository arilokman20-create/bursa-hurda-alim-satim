/* ===================================================================
   Özari Hurda Metal - Statik Site Oluşturucu
   Çalıştırma:  node build.js
   Ortak header/footer'ı tek yerden yönetip tüm sayfaları üretir.
=================================================================== */
const fs = require('fs');
const path = require('path');
const OUT = __dirname;
const SITE = 'https://bursahurdaalimsatim.com.tr';

/* ---------- WhatsApp ikonu (tekrar kullanılan) ---------- */
const WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15l-1.3 4.9 5-1.3A10 10 0 1012 2zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.8-.6-3-1.3-5-4.4-5.1-4.6-.2-.2-1.3-1.7-1.3-3.2s.8-2.3 1-2.6c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .7.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.2.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.9-.1 1.6z"/></svg>';
const TEL_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012 4.2 2 2 0 014 2h3a2 2 0 012 1.7c.1 1 .4 2 .7 2.9a2 2 0 01-.4 2.1L8 10a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c1 .3 1.9.6 2.9.7A2 2 0 0122 16.9z"/></svg>';
const PIN_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>';
const MAIL_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 6l10 7 10-7"/></svg>';
const TICK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>';
const SCALE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v18M5 7h14M5 7L2 15a4 4 0 008 0L5 7zM19 7l-3 8a4 4 0 008 0l-3-8z"/></svg>';
const FRIDGE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="1.5"/><path d="M5 9h14"/><path d="M8 5v2M8 12v3"/></svg>';
const TRUCK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 3h13v13H1zM14 8h4l4 4v4h-8zM6 21a2 2 0 100-4 2 2 0 000 4zM18 21a2 2 0 100-4 2 2 0 000 4z"/></svg>';
const BATTERY_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="18" height="10" rx="1.5"/><path d="M22 10v4"/><path d="M6 10v4M10 10v4"/></svg>';
const BOOK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>';
const BOX_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/></svg>';
const DROP_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2s7 8.5 7 13a7 7 0 01-14 0c0-4.5 7-13 7-13z"/></svg>';
const LAYER_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l9 5-9 5-9-5 9-5z"/><path d="M3 12l9 5 9-5"/><path d="M3 17l9 5 9-5"/></svg>';

/* ---------- Firma sabitleri ---------- */
const FIRMA = 'Özari Hurda Metal';
const TEL_DISPLAY = '0535 573 95 30';
const TEL_HREF = '+905355739530';
const WA_NUM = '905355739530';
const EMAIL = 'info@bursahurdaalimsatim.com.tr';
const ADRES = 'Bursa Geneli (Adrese Servis)';
const GEO_LAT = 40.1885;
const GEO_LNG = 29.0610;

/* ---------- Google Tag (gtag.js) iskeleti — Consent Mode v2 uyumlu -----------
   Google Ads / Analytics hesabınızdan bir Etiket Kimliği (ör. AW-XXXXXXXXX veya
   G-XXXXXXX) aldığınızda:
   1) Aşağıdaki GOOGLE_TAG_ID sabitini kendi kimliğinizle değiştirin.
   2) GOOGLE_TAG_ENABLED değerini true yapın.
   Etiket, çerez onay banner'ı (js/main.js) ile bağlantılı çalışır: kullanıcı
   "Kabul Et" demeden reklam/analiz çerezleri "denied" durumda kalır. ---------- */
const GOOGLE_TAG_ENABLED = true;
const GOOGLE_TAG_ID = 'AW-18612848799'; // + GA4 G-G6KQ7E766J; Ads: Telefon (yalnız cep) + WhatsApp (2026-12-04)
const GOOGLE_TAG_BLOK = "<script async src=\"https://www.googletagmanager.com/gtag/js?id=G-G6KQ7E766J\"></script>\n<script>\n  window.dataLayer = window.dataLayer || [];\n  function gtag(){dataLayer.push(arguments);}\n  gtag('consent', 'default', { ad_storage: 'denied', analytics_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', wait_for_update: 500 });\n  gtag('js', new Date());\n  gtag('config', 'G-G6KQ7E766J');\n  gtag('config', 'AW-18612848799', { allow_enhanced_conversions: true });\n  (function () {\n    function cep() {\n      try { if (navigator.userAgentData && typeof navigator.userAgentData.mobile === 'boolean') return navigator.userAgentData.mobile; } catch (e) {}\n      var ua = navigator.userAgent || '';\n      return /iPhone|iPod/.test(ua) || (/Android/.test(ua) && /Mobile/.test(ua)) || /Windows Phone|IEMobile|Opera Mini/.test(ua);\n    }\n    function telE164(v) { var d = String(v || '').replace(/\\D/g, ''); if (d.indexOf('0090') === 0) d = d.slice(4); else if (d.indexOf('90') === 0 && d.length === 12) d = d.slice(2); if (d.charAt(0) === '0') d = d.slice(1); return d.length === 10 ? '+90' + d : ''; }\n    function gonder(etiket, olay, ek) {\n      var p = { transport_type: 'beacon' }; for (var k in ek || {}) p[k] = ek[k];\n      gtag('event', olay, p);\n      gtag('event', 'conversion', { send_to: etiket, value: 1.0, currency: 'TRY', transport_type: 'beacon' });\n    }\n    document.addEventListener('click', function (e) {\n      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null; if (!a) return;\n      var h = a.getAttribute('href') || '';\n      if (h.indexOf('tel:') === 0) {\n        if (!cep()) { gtag('event', 'arama_tiklama_masaustu', { link_url: h, transport_type: 'beacon' }); return; }\n        gonder('AW-18612848799/0CCECIKtpMUdEJ-RpqtF', 'arama_tiklama', { link_url: h });\n      } else if (/(^|\\/\\/)(wa\\.me|api\\.whatsapp\\.com|web\\.whatsapp\\.com)/.test(h) || h.indexOf('whatsapp://') === 0) {\n        gonder('AW-18612848799/sUjgCIWtpMUdEJ-RpqtF', 'whatsapp_tiklama', { link_url: h });\n      }\n    }, true);\n    document.addEventListener('submit', function (e) {\n      var f = e.target; if (!f || !f.matches || !f.matches('form[data-wa]')) return;\n      var tel = f.querySelector('[name=\"tel\"]'), ad = f.querySelector('[name=\"ad\"]');\n      var ud = {}, p = telE164(tel && tel.value); if (p) ud.phone_number = p;\n      var n = ad ? ad.value.trim().split(/\\s+/).filter(Boolean) : [];\n      if (n.length) { ud.address = { first_name: n[0].toLocaleLowerCase('tr'), country: 'TR' }; if (n.length > 1) ud.address.last_name = n[n.length - 1].toLocaleLowerCase('tr'); }\n      if (p) gtag('set', 'user_data', ud);\n      gonder('AW-18612848799/sUjgCIWtpMUdEJ-RpqtF', 'generate_lead', { form_name: 'teklif_whatsapp' });\n    }, true);\n  })();\n  window.ihApplyConsent = function (granted) {\n    gtag('consent', 'update', { ad_storage: granted ? 'granted' : 'denied', analytics_storage: granted ? 'granted' : 'denied', ad_user_data: granted ? 'granted' : 'denied', ad_personalization: granted ? 'granted' : 'denied' });\n  };\n</script>";
function googleTag() {
  if (!GOOGLE_TAG_ENABLED) return '';
  return GOOGLE_TAG_BLOK;
}

/* ---------- Sosyal medya bağlantıları -----------------------------------
   NOT: Gerçek Instagram/Facebook hesapları açıldığında aşağıdaki SOCIAL
   nesnesine ekleyin; footer ve JSON-LD "sameAs" alanı otomatik güncellenir.
   Şu an için gerçek/doğrulanmış hesap bilgisi olmadığından uydurma bir
   bağlantı eklenmemiştir. ------------------------------------------------ */
const SOCIAL = {
  // instagram: 'https://instagram.com/kullanici-adi',
  // facebook: 'https://facebook.com/sayfa-adi',
};
const SOCIAL_LINKS = Object.entries(SOCIAL);

/* ---------- Anticlick (tıklama sahtekarlığı koruması) ------------------- */
const ANTICLICK_KEY = 'cf_live_39a532e43b3b23dd668a39bc4420ee3cbf41';
const ANTICLICK_CAMPAIGN = 'ozmetal';
function anticlickHead() {
  return `<script src="https://anticlick.com.tr/anticlick.js" data-key="${ANTICLICK_KEY}" data-campaign="${ANTICLICK_CAMPAIGN}" data-protect-forms="true" data-honeypot="false" data-ga4-event="true" data-phone-only="true" async></script>`;
}

/* ---------- Cloudflare Turnstile (görünmez bot doğrulama) ---------------
   Site key herkese açıktır (HTML'e gömülür). Secret key Worker'da
   TURNSTILE_SECRET olarak saklanır, koda asla yazılmaz. -------------------- */
const TURNSTILE_SITE_KEY = '0x4AAAAAADywaikVYfyY3rsu';
const TS_VERIFY_URL = 'https://bursahurdaalimsatim-ts-verify.ozarihurdametal.workers.dev/ts-verify';
function turnstileWidget() {
  return ''; // eski sahibin Turnstile + ozarihurdametal.workers.dev bildirimi 2026-12-04 kaldırıldı
  /* eslint-disable no-unreachable */
  return `<script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>
<div class="cf-turnstile" data-sitekey="${TURNSTILE_SITE_KEY}" data-size="invisible" data-callback="tsOnVerify" data-error-callback="tsOnError"></div>
<script>
function tsOnVerify(token) {
  fetch('${TS_VERIFY_URL}', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
      token: token,
      gclid: new URLSearchParams(location.search).get('gclid'),
      page: location.pathname,
      ua: navigator.userAgent
    })
  });
}
function tsOnError() {
  fetch('${TS_VERIFY_URL}', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ token: null, gclid: new URLSearchParams(location.search).get('gclid'), page: location.pathname, ua: navigator.userAgent })
  });
}
</script>`;
}

/* ---------- Google Tag Manager -----------------------------------------
   Özari Hurda Metal GTM kimliği. ------------------------------------------ */
const GTM_ENABLED = false; // eski sahibin GTM-W7G5NZM3 kapsayıcısı 2026-12-04 kaldırıldı
const GTM_ID = 'GTM-W7G5NZM3';
function gtmHead() {
  if (!GTM_ENABLED) return '';
  return `<!-- Google Tag Manager (kullanıcı etkileşiminde veya en geç 3.5sn sonra yüklenir - performans optimizasyonu) -->
<script>(function(w,d,s,l,i){
  var loaded=false;
  function boot(){
    if(loaded)return;loaded=true;
    w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
    var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
    j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
  }
  ['scroll','mousemove','touchstart','keydown','click'].forEach(function(ev){window.addEventListener(ev,boot,{passive:true,once:true});});
  setTimeout(boot,3500);
})(window,document,'script','dataLayer','${GTM_ID}');</script>
<!-- End Google Tag Manager -->`;
}
function gtmBody() {
  if (!GTM_ENABLED) return '';
  return `<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->`;
}

/* ---------- <head> ---------- */
function head(p) {
  return `<!DOCTYPE html>
<html lang="tr">
<head>
${anticlickHead()}
${gtmHead()}
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title}</title>
<meta name="description" content="${p.desc}">
<meta name="keywords" content="${p.keywords || 'bursa hurda alımı, özari hurda metal, bursa hurdacı, nilüfer hurda alımı'}">
<meta name="author" content="${FIRMA}">
<meta name="robots" content="${p.noindex ? 'noindex, follow' : 'index, follow'}">
<meta name="theme-color" content="#0c2a4d">
<meta name="geo.region" content="TR-16">
<meta name="geo.placename" content="Bursa">
<meta name="geo.position" content="${GEO_LAT};${GEO_LNG}">
<meta name="ICBM" content="${GEO_LAT}, ${GEO_LNG}">
${googleTag()}
<link rel="canonical" href="${SITE}/${p.slug}">
<meta property="og:type" content="website">
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${p.desc}">
<meta property="og:url" content="${SITE}/${p.slug}">
<meta property="og:image" content="${SITE}/img/${p.og || 'izmir-hurda-alimi-tesis.avif'}">
<meta property="og:locale" content="tr_TR">
<meta property="og:site_name" content="${FIRMA}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="img/favicon.png">
<link rel="apple-touch-icon" href="img/favicon.png">
<link rel="manifest" href="site.webmanifest">
<link rel="preload" href="fonts/poppins-latin-ext-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/poppins-latin-ext-700.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/style.min.css">
${p.lcp ? '<link rel="preload" as="image" href="img/' + p.og + '" fetchpriority="high">' : ''}
${p.jsonld ? '<script type="application/ld+json">' + JSON.stringify(p.jsonld) + '</script>' : ''}
</head>
<body>
${gtmBody()}
${turnstileWidget()}`;
}

/* ---------- Header (tüm sayfalarda ortak) ---------- */
const HEADER = `
<div class="topbar">
  <div class="container">
    <div class="tb-left">
      <span class="hide-sm">${PIN_ICON} Bursa'nın Her Yerinde Hizmetinizdeyiz</span>
      <span class="hide-sm"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg> Her Gün 08:00 - 20:00</span>
    </div>
    <div class="tb-right">
      <a href="tel:${TEL_HREF}">${TEL_ICON} ${TEL_DISPLAY}</a>
      <span class="tb-soc hide-xs"><a href="https://wa.me/${WA_NUM}" aria-label="WhatsApp" target="_blank" rel="noopener">${WA_ICON}</a></span>
    </div>
  </div>
</div>
<header class="header">
  <div class="container nav">
    <a href="index.html" class="logo" aria-label="${FIRMA} ana sayfa">
      <img src="img/logo.avif" alt="${FIRMA} - Bursa Hurda Alımı" width="887" height="135">
    </a>
    <ul class="menu">
      <li><a href="index.html">Anasayfa</a></li>
      <li><a href="hakkimizda.html">Kurumsal</a></li>
      <li class="has-sub">
        <a href="hizmetlerimiz.html">Hizmetlerimiz</a>
        <div class="dropdown">
          <a href="demir-celik-hurda.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="9" width="18" height="7" rx="1"/><path d="M3 9l3-5h12l3 5"/></svg> Demir-Çelik Hurda</a>
          <a href="bakir-hurda.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9 9h6v6H9z"/></svg> Bakır Hurda</a>
          <a href="aluminyum-hurda.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 12h16"/></svg> Alüminyum Hurda</a>
          <a href="krom-hurda.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/></svg> Krom Hurda</a>
          <a href="cinko-hurda.html">${LAYER_ICON} Çinko Hurda</a>
          <a href="sari-pirinc-hurda.html">${DROP_ICON} Sarı Pirinç Hurda</a>
          <a href="kablo-hurda.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4v6a4 4 0 004 4h8a4 4 0 014 4v6"/><circle cx="4" cy="4" r="2"/><circle cx="20" cy="20" r="2"/></svg> Kablo Hurda</a>
          <a href="aku-hurda.html">${BATTERY_ICON} Akü Hurda</a>
          <a href="beyaz-esya-hurdasi.html">${FRIDGE_ICON} Beyaz Eşya Hurdası</a>
          <a href="kagit-kitap-hurda.html">${BOOK_ICON} Kağıt & Kitap Hurdası</a>
          <a href="karton-hurda.html">${BOX_ICON} Karton Hurda</a>
          <a href="sanayi-hurdasi.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21V10l6 4v-4l6 4v-4l6 4v7z"/></svg> Sanayi & Fabrika Hurdası</a>
        </div>
      </li>
      <li><a href="hizmet-bolgelerimiz.html">Hizmet Bölgeleri</a></li>
      <li><a href="galeri.html">Galeri</a></li>
      <li><a href="sss.html">S.S.S.</a></li>
      <li><a href="iletisim.html">İletişim</a></li>
    </ul>
    <div class="nav-cta">
      <button class="burger" aria-label="Menüyü aç/kapat"><span></span><span></span><span></span></button>
    </div>
  </div>
</header>
<div class="nav-overlay"></div>`;

/* ---------- Footer (tüm sayfalarda ortak) ---------- */
/* ---------- Çerez onay banner'ı (KVKK / Google Ads uyumu) ---------- */
const COOKIE_BANNER = `<div class="cookie-banner" role="dialog" aria-label="Çerez onayı">
  <p>Bu sitede, deneyiminizi iyileştirmek ve (etkinleştirildiğinde) reklam performansını ölçmek için çerezler kullanılır. Detaylar için <a href="cerez-politikasi.html">Çerez Politikası</a>'nı inceleyebilirsiniz.</p>
  <div class="cb-acts">
    <button type="button" class="cb-accept">Kabul Et</button>
    <button type="button" class="cb-reject">Reddet</button>
  </div>
</div>`;

const SOCIAL_ICONS = {
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>'
};
const SOCIAL_FOOTER = SOCIAL_LINKS.map(([k, v]) => `<a href="${v}" aria-label="${k}" target="_blank" rel="noopener">${SOCIAL_ICONS[k] || ''}</a>`).join('');

const FOOTER = `
<footer class="footer">
  <div class="container">
    <div class="f-grid">
      <div>
        <div class="f-logo"><span class="f-logo-badge"><img src="img/logo.avif" alt="${FIRMA}" width="887" height="135"></span></div>
        <p>Bursa'nın merkez ve çevre ilçelerinde metal hurdanızı yerinde tartıp anında nakit değerlendiren yerel bir ekibiz.</p>
        <div class="f-soc">
          <a href="https://wa.me/${WA_NUM}" aria-label="WhatsApp" target="_blank" rel="noopener">${WA_ICON}</a>
          <a href="tel:${TEL_HREF}" aria-label="Telefon">${TEL_ICON}</a>
          ${SOCIAL_FOOTER}
        </div>
      </div>
      <div>
        <h3>Hızlı Erişim</h3>
        <ul class="f-links">
          <li><a href="index.html">Anasayfa</a></li>
          <li><a href="hakkimizda.html">Hakkımızda</a></li>
          <li><a href="hizmetlerimiz.html">Hizmetlerimiz</a></li>
          <li><a href="galeri.html">Galeri</a></li>
          <li><a href="sss.html">Sıkça Sorulan Sorular</a></li>
          <li><a href="iletisim.html">İletişim</a></li>
        </ul>
      </div>
      <div>
        <h3>Hizmetlerimiz</h3>
        <ul class="f-links">
          <li><a href="demir-celik-hurda.html">Demir-Çelik Hurda</a></li>
          <li><a href="bakir-hurda.html">Bakır Hurda</a></li>
          <li><a href="aluminyum-hurda.html">Alüminyum Hurda</a></li>
          <li><a href="krom-hurda.html">Krom Hurda</a></li>
          <li><a href="cinko-hurda.html">Çinko Hurda</a></li>
          <li><a href="sari-pirinc-hurda.html">Sarı Pirinç Hurda</a></li>
          <li><a href="kablo-hurda.html">Kablo Hurda</a></li>
          <li><a href="aku-hurda.html">Akü Hurda</a></li>
          <li><a href="beyaz-esya-hurdasi.html">Beyaz Eşya Hurdası</a></li>
          <li><a href="kagit-kitap-hurda.html">Kağıt & Kitap Hurdası</a></li>
          <li><a href="karton-hurda.html">Karton Hurda</a></li>
          <li><a href="sanayi-hurdasi.html">Sanayi & Fabrika Hurdası</a></li>
          <li><a href="hizmet-bolgelerimiz.html">Hizmet Bölgeleri</a></li>
        </ul>
      </div>
      <div>
        <h3>İletişim</h3>
        <ul class="f-contact">
          <li>${PIN_ICON}<span>${ADRES}</span></li>
          <li>${TEL_ICON}<a href="tel:${TEL_HREF}">${TEL_DISPLAY}</a></li>
          <li>${MAIL_ICON}<a href="mailto:${EMAIL}">${EMAIL}</a></li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span>Her gün 08:00 - 20:00</span></li>
        </ul>
        <a href="iletisim.html" class="btn btn-primary" style="margin-top:8px">Ücretsiz Fiyat Al</a>
      </div>
    </div>
    <div class="f-bottom">
      <span>© <span id="yil">2026</span> ${FIRMA} — Tüm hakları saklıdır.</span>
      <span class="f-legal">
        <a href="gizlilik-politikasi.html">Gizlilik Politikası</a>
        <a href="cerez-politikasi.html">Çerez Politikası</a>
        <a href="kullanim-sartlari.html">Kullanım Şartları</a>
      </span>
    </div>
  </div>
</footer>
<div class="fab">
  <a class="f-wa" href="https://wa.me/${WA_NUM}?text=Merhaba,%20hurda%20fiyatları%20hakkında%20bilgi%20almak%20istiyorum." target="_blank" rel="noopener" aria-label="WhatsApp">${WA_ICON}</a>
  <a class="f-tel" href="tel:${TEL_HREF}" aria-label="Telefon">${TEL_ICON}</a>
</div>
<div class="mbar">
  <a class="m-tel" href="tel:${TEL_HREF}">${TEL_ICON} Hemen Ara</a>
  <a class="m-wa" href="https://wa.me/${WA_NUM}" target="_blank" rel="noopener">${WA_ICON} WhatsApp</a>
</div>
${COOKIE_BANNER}
<script src="js/main.min.js" defer></script>
</body>
</html>`;

/* ---------- Sayfa içi hero ---------- */
function phero(crumb, h1, sub) {
  return `<section class="phero"><div class="container">
  <div class="crumb"><a href="index.html">Anasayfa</a> <span>›</span> ${crumb}</div>
  <h1>${h1}</h1><p>${sub}</p>
</div></section>`;
}

/* ---------- Hizmet sayfası yan menüsü ---------- */
function sidebar(active) {
  const items = [
    ['demir-celik-hurda.html', 'Demir-Çelik Hurda'],
    ['bakir-hurda.html', 'Bakır Hurda'],
    ['aluminyum-hurda.html', 'Alüminyum Hurda'],
    ['krom-hurda.html', 'Krom Hurda'],
    ['cinko-hurda.html', 'Çinko Hurda'],
    ['sari-pirinc-hurda.html', 'Sarı Pirinç Hurda'],
    ['kablo-hurda.html', 'Kablo Hurda'],
    ['aku-hurda.html', 'Akü Hurda'],
    ['beyaz-esya-hurdasi.html', 'Beyaz Eşya Hurdası'],
    ['kagit-kitap-hurda.html', 'Kağıt & Kitap Hurdası'],
    ['karton-hurda.html', 'Karton Hurda'],
    ['sanayi-hurdasi.html', 'Sanayi & Fabrika Hurdası'],
  ];
  const links = items.map(i =>
    `<li><a href="${i[0]}"${i[0] === active ? ' style="color:var(--orange-dark);font-weight:700"' : ''}>${i[1]} <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg></a></li>`
  ).join('');
  return `<aside class="sidebar">
    <div class="side-card"><h3>Tüm Hizmetlerimiz</h3><ul class="side-links">${links}</ul></div>
    <div class="side-card side-cta">
      <h3>Ücretsiz Fiyat Alın</h3>
      <p>Elinizdeki hurdayı kısaca tarif edin, güncel kilo fiyatını hemen paylaşalım.</p>
      <span class="ph">${TEL_DISPLAY}</span>
      <a href="tel:${TEL_HREF}" class="btn btn-primary btn-block">Hemen Ara</a>
      <a href="https://wa.me/${WA_NUM}" target="_blank" rel="noopener" class="btn btn-wa btn-block" style="margin-top:10px">${WA_ICON} WhatsApp</a>
    </div>
    <div class="side-card">
      <h3>Hizmet Bölgeleri</h3>
      <p class="muted" style="font-size:.92rem;margin:0">Yıldırım, Osmangazi, Nilüfer, Kestel, Gürsu, Mudanya, İnegöl ve Gemlik'te sahadayız.</p>
    </div>
  </aside>`;
}

/* ---------- Genel CTA bandı ---------- */
const CTABAND = `<div class="container" style="padding-bottom:80px"><div class="cta-band reveal">
  <div><h2>Hurdanız Kaç Para Eder, Hemen Öğrenin</h2><p>Bir telefonla güncel kilo fiyatını öğrenin, adrese gelip yerinde tartalım.</p></div>
  <div class="acts">
    <a href="tel:${TEL_HREF}" class="btn btn-primary btn-lg">${TEL_DISPLAY}</a>
    <a href="https://wa.me/${WA_NUM}" target="_blank" rel="noopener" class="btn btn-ghost btn-lg">WhatsApp'tan Yaz</a>
  </div>
</div></div>`;

/* =====================================================================
   SAYFA İÇERİKLERİ
===================================================================== */
function servicePage(o) {
  return phero(`<a href="hizmetlerimiz.html">Hizmetlerimiz</a> <span>›</span> ` + o.crumb, o.h1, o.sub) +
    `<section class="content"><div class="container content-grid">
      <div class="prose reveal">
        <img src="img/${o.img}" alt="${o.imgAlt}" width="960" height="640" fetchpriority="high" decoding="async">
        ${o.body}
        <div class="note-box"><b>Fiyat Sorun, Süre Kaybetmeyin:</b> Hurdanızı adresinizde tartıp o gün elden nakit ödüyoruz. Hemen arayın: <a href="tel:${TEL_HREF}" style="color:var(--orange-dark);font-weight:700">${TEL_DISPLAY}</a></div>
      </div>
      ${sidebar(o.slug)}
    </div></section>` + CTABAND;
}

const pages = [];

/* ---- 1. Demir-Çelik Hurda ---- */
pages.push({
  slug: 'demir-celik-hurda.html',
  title: 'Bursa Demir-Çelik Hurda Alımı | Özari Hurda Metal',
  desc: 'Bursa demir-çelik hurda fiyatları güncel. İnşaat demiri, sac, profil ve döküm hurdasını yerinde tartıp nakit ödüyoruz. ☎ 0535 573 95 30',
  keywords: 'bursa demir hurda fiyatları, bursa çelik hurda alımı, özari hurda metal, inşaat demiri hurda bursa',
  og: 'izmir-demir-celik-hurdasi.avif', lcp: true,
  jsonld: { "@context": "https://schema.org", "@type": "Service", "serviceType": "Demir-Çelik Hurda Alımı", "provider": { "@type": "RecyclingCenter", "name": FIRMA, "telephone": TEL_HREF }, "areaServed": "Bursa", "url": SITE + "/demir-celik-hurda.html" },
  html: servicePage({
    slug: 'demir-celik-hurda.html', crumb: 'Demir-Çelik Hurda',
    h1: 'Bursa Demir-Çelik Hurda Alımı',
    sub: 'Şantiye artığından ev tadilatına, fabrika sökümünden hurda araca kadar her türlü demir-çelik parçayı günün fiyatından değerlendiriyoruz.',
    img: 'izmir-demir-celik-hurdasi.avif', imgAlt: 'Bursa demir-çelik hurda yığını - Özari Hurda Metal',
    body: `
      <p class="lead">Demir-çelik, hacimce en fazla biriken hurda türüdür ve doğru değerlendirildiğinde ciddi bir gelire dönüşür. Özari Hurda Metal ekibi olarak Bursa'nın her köşesinde demir hurdanızı günlük borsa rakamlarına göre, taviz vermeden alıyoruz.</p>
      <p>Ev, bahçe veya şantiyeden çıkan küçük hacimli bir hurda da olsa, fabrika kapasitesinde büyük bir söküm de olsa; ekibimiz adresinize gelir, kalibreli terazide tartar ve bedeli elden öder.</p>
      <h2>Sahada Karşılaştığımız Demir-Çelik Türleri</h2>
      <ul class="ticks">
        <li>${TICK}<span><b>İnşaat ve filiz demiri:</b> Kolon-kiriş artığı, kalıp iskelesi, çelik hasır.</span></li>
        <li>${TICK}<span><b>Sac ve levha:</b> Galvaniz, siyah sac ve paslanmaz sac parçaları.</span></li>
        <li>${TICK}<span><b>Makine gövdesi ve dişli:</b> Amortismanını doldurmuş sanayi ekipmanı.</span></li>
        <li>${TICK}<span><b>Ev ve bahçe hurdası:</b> Radyatör, eski beyaz eşya gövdesi, demir mobilya.</span></li>
        <li>${TICK}<span><b>Talaş ve döküm artığı:</b> Torna talaşı, presleme kalıntısı, döküm parçaları.</span></li>
      </ul>
      <h2>Kilogram Fiyatı Nereden Geliyor?</h2>
      <p>Fiyatı; günlük hurda borsası, malzemenin temizliği (karışık mı, tek cins mi) ve teslim edeceğiniz miktar belirler. Telefonda kabaca bir aralık, adresinize gelip tarttıktan sonra da net rakamı söyleriz — sürpriz indirim yapmayız.</p>
      <h3>Şantiye ve Fabrikalara Sabit Randevu</h3>
      <p>Düzenli demir hurdası çıkan işletmeler için haftalık ya da aylık sabit alım günü ayarlayabiliyoruz; birim fiyat düzenli teslimatta genelde sizin lehinize iyileşir.</p>`
  })
});

/* ---- 2. Bakır Hurda ---- */
pages.push({
  slug: 'bakir-hurda.html',
  title: 'Bursa Bakır Hurda Alımı | Özari Hurda Metal',
  desc: 'Bursa bakır hurda fiyatları: temiz bakır, kablo bakırı, radyatör bakırı. Yerinde tartım, günün en yüksek fiyatı. ☎ 0535 573 95 30',
  keywords: 'bursa bakır hurda fiyatı, özari hurda metal, kablo bakırı bursa, temiz bakır alımı',
  og: 'izmir-bakir-hurdasi.avif', lcp: true,
  jsonld: { "@context": "https://schema.org", "@type": "Service", "serviceType": "Bakır Hurda Alımı", "provider": { "@type": "RecyclingCenter", "name": FIRMA, "telephone": TEL_HREF }, "areaServed": "Bursa", "url": SITE + "/bakir-hurda.html" },
  html: servicePage({
    slug: 'bakir-hurda.html', crumb: 'Bakır Hurda',
    h1: 'Bursa Bakır Hurda Alımı',
    sub: 'Kilogram fiyatı en yüksek hurda metallerden biri bakırdır — türünü doğru ayırt ettiğimiz için elinizdekinin gerçek değerini öderiz.',
    img: 'bursa-bakir-hurdasi.avif', imgAlt: 'Bursa bakır hurda yığını - Özari Hurda Metal',
    body: `
      <p class="lead">Bakır hurdasında fiyat farkı büyük ölçüde saflık oranından kaynaklanır; bu yüzden telefonda "bakırım var" demek yerine türünü tarif etmeniz bize doğru fiyat vermemizi kolaylaştırır. Ekibimiz yerinde inceleyip sınıfına göre en iyi teklifi sunar.</p>
      <h2>Değerlendirdiğimiz Bakır Türleri</h2>
      <ul class="ticks">
        <li>${TICK}<span><b>1. hamur temiz bakır:</b> Boru, levha, tel artıkları.</span></li>
        <li>${TICK}<span><b>Kablo bakırı:</b> İzoleli veya soyulmuş elektrik tesisatı bakırı.</span></li>
        <li>${TICK}<span><b>Radyatör bakırı:</b> Bakır-pirinç karışık petek grupları.</span></li>
        <li>${TICK}<span><b>Motor ve trafo sargısı:</b> Elektrik motorlarından çıkan bakır tel.</span></li>
        <li>${TICK}<span><b>Karışık/hurda bakır:</b> Küçük parça ve karma bakır atıkları.</span></li>
      </ul>
      <h2>Fiyat Neden Türe Göre Değişir?</h2>
      <p>Temiz 1. hamur bakır en üst bantta işlem görürken, izoleli kablo bakırı veya karışık parçalar farklı bir kilogram fiyatından değerlendirilir. Rakamı netleştirmek için elinizdeki hurdayı telefonda kısaca anlatmanız yeterli.</p>
      <h3>Tartı Sırasında Yanınızdayız</h3>
      <p>Terazi işlemi tamamen gözünüzün önünde yapılır, sonucu birlikte teyit ederiz; ödeme aynı anda ve nakit olarak elinize geçer.</p>`
  })
});

/* ---- 3. Alüminyum Hurda ---- */
pages.push({
  slug: 'aluminyum-hurda.html',
  title: 'Bursa Alüminyum Hurda Alımı | Özari Hurda Metal',
  desc: 'Bursa alüminyum hurda alımı: profil, jant, döküm, levha. Güncel kilogram fiyatından yerinde ödeme. ☎ 0535 573 95 30',
  keywords: 'bursa alüminyum hurda fiyatı, özari hurda metal, jant hurdası bursa, alüminyum profil hurda',
  og: 'izmir-aluminyum-hurdasi.avif', lcp: true,
  jsonld: { "@context": "https://schema.org", "@type": "Service", "serviceType": "Alüminyum Hurda Alımı", "provider": { "@type": "RecyclingCenter", "name": FIRMA, "telephone": TEL_HREF }, "areaServed": "Bursa", "url": SITE + "/aluminyum-hurda.html" },
  html: servicePage({
    slug: 'aluminyum-hurda.html', crumb: 'Alüminyum Hurda',
    h1: 'Bursa Alüminyum Hurda Alımı',
    sub: 'Hafif ama değerli: doğrama profilinden otomobil jantına kadar her formdaki alüminyum hurdayı Bursa\'nın her yerinde toplarız.',
    img: 'izmir-aluminyum-hurdasi.avif', imgAlt: 'Bursa alüminyum profil hurdası yığını - Özari Hurda Metal',
    body: `
      <p class="lead">Alüminyum düşük ağırlığına rağmen yüksek geri dönüşüm bedeliyle öne çıkar; bu yüzden atölye ve inşaat artıklarında en çok sorduğumuz kalemlerden biridir. Türüne göre tarttığımız için ödeme her zaman şeffaftır.</p>
      <h2>Aldığımız Alüminyum Çeşitleri</h2>
      <ul class="ticks">
        <li>${TICK}<span><b>Doğrama profili:</b> PVC/alüminyum pencere-kapı sistemi artıkları.</span></li>
        <li>${TICK}<span><b>Jant:</b> Otomobil ve iş makinesi alüminyum jantları.</span></li>
        <li>${TICK}<span><b>Döküm parça:</b> Motor bloğu, tencere, döküm gövdeler.</span></li>
        <li>${TICK}<span><b>Levha, sac, oluk:</b> Çatı kaplama ve yapı elemanı artıkları.</span></li>
        <li>${TICK}<span><b>İnce ambalaj alüminyumu:</b> İçecek kutusu ve benzeri hafif atıklar.</span></li>
      </ul>
      <h2>Atölye Çıkışlı Düzenli Hurda</h2>
      <p>Doğrama, mobilya ve metal işleme atölyelerinde biriken alüminyum talaşı için düzenli toplu alım anlaşması yapabiliyoruz; miktar arttıkça kilogram fiyatı da sizin lehinize gelişir.</p>
      <h3>Adresinizde Tartı, Elden Ödeme</h3>
      <p>Hurdanızı bulunduğu yerde hassas terazide tartar, güncel piyasa rakamı üzerinden hesaplayıp aynı anda nakit öderiz.</p>`
  })
});

/* ---- 4. Krom Hurda ---- */
pages.push({
  slug: 'krom-hurda.html',
  title: 'Bursa Krom Hurda Alımı | Özari Hurda Metal',
  desc: 'Bursa krom ve paslanmaz hurda alımı: mutfak ekipmanı, tencere, korkuluk. Yerinde tartım, günün fiyatı. ☎ 0535 573 95 30',
  keywords: 'bursa krom hurda fiyatı, paslanmaz hurda bursa, özari hurda metal',
  og: 'izmir-hurdaci-paslanmaz-hurda.avif', lcp: true,
  jsonld: { "@context": "https://schema.org", "@type": "Service", "serviceType": "Krom Hurda Alımı", "provider": { "@type": "RecyclingCenter", "name": FIRMA, "telephone": TEL_HREF }, "areaServed": "Bursa", "url": SITE + "/krom-hurda.html" },
  html: servicePage({
    slug: 'krom-hurda.html', crumb: 'Krom Hurda',
    h1: 'Bursa Krom Hurda Alımı',
    sub: 'Otel/restoran mutfağından ev tencerelerine, korkuluktan sanayi ekipmanına — paslanmaz ve krom içerikli her parçayı değerlendiriyoruz.',
    img: 'izmir-hurdaci-paslanmaz-hurda.avif', imgAlt: 'Bursa krom ve paslanmaz hurda parçaları - Özari Hurda Metal',
    body: `
      <p class="lead">Krom-nikel alaşımlı paslanmaz malzemeler, doğru ayrıştırıldığında oldukça değerli bir hurda kalemidir. Özari Hurda Metal olarak alaşım oranına göre fiyatlandırma yaparız, göz kararı teklif vermeyiz.</p>
      <h2>Sahada Sık Karşılaştığımız Krom Parçalar</h2>
      <ul class="ticks">
        <li>${TICK}<span><b>Mutfak takımları:</b> Tencere, tava, kaşık-çatal grupları.</span></li>
        <li>${TICK}<span><b>Evye ve benmari:</b> Ticari mutfak tezgah ekipmanları.</span></li>
        <li>${TICK}<span><b>Paslanmaz depolama tankları:</b> Süt, su ve gıda tankları.</span></li>
        <li>${TICK}<span><b>Korkuluk ve doğrama:</b> Balkon, merdiven korkuluğu parçaları.</span></li>
        <li>${TICK}<span><b>Ticari mutfak ekipmanı:</b> Restoran, otel, fabrika mutfağından çıkan ürünler.</span></li>
      </ul>
      <h2>Fiyat Alaşıma Göre Belirlenir</h2>
      <p>Krom-nikel oranı ve malzemenin temizliği fiyatı doğrudan etkiler. Telefonda parçayı tarif ettiğinizde yaklaşık bir bant, yerinde tartımdan sonra da kesin rakamı paylaşırız.</p>
      <h3>Elden Teslim, Elden Ödeme</h3>
      <p>Hurdayı adresinizde tartar, anlaşılan tutarı aynı anda nakit olarak öderiz — bekleme veya ek işlem yok.</p>`
  })
});

/* ---- 5. Çinko Hurda ---- */
pages.push({
  slug: 'cinko-hurda.html',
  title: 'Bursa Çinko Hurda Alımı | Özari Hurda Metal',
  desc: 'Bursa çinko hurda alımı: çatı oluğu, levha, külçe çinko. Güncel fiyat, yerinde nakit ödeme. ☎ 0535 573 95 30',
  keywords: 'bursa çinko hurda fiyatı, özari hurda metal, hurda çinko bursa',
  og: 'bursa-cinko-hurdasi.avif', lcp: true,
  jsonld: { "@context": "https://schema.org", "@type": "Service", "serviceType": "Çinko Hurda Alımı", "provider": { "@type": "RecyclingCenter", "name": FIRMA, "telephone": TEL_HREF }, "areaServed": "Bursa", "url": SITE + "/cinko-hurda.html" },
  html: servicePage({
    slug: 'cinko-hurda.html', crumb: 'Çinko Hurda',
    h1: 'Bursa Çinko Hurda Alımı',
    sub: 'Çatı sisteminden külçe artığına kadar çinko içerikli hurdaların tamamını Bursa genelinde nakit karşılığında topluyoruz.',
    img: 'bursa-cinko-hurdasi.avif', imgAlt: 'Bursa çinko hurda parçaları - Özari Hurda Metal',
    body: `
      <p class="lead">Çinko; oluk sistemleri, çatı kaplamaları ve galvaniz kaplı yapı elemanlarında sık rastlanan, korozyona dayanıklı bir metaldir. Özari Hurda Metal ekibi bu tür hurdaları da ayrı bir kalem olarak değerlendirip adil fiyattan alır.</p>
      <h2>Kabul Ettiğimiz Çinko Hurda Türleri</h2>
      <ul class="ticks">
        <li>${TICK}<span><b>Çinko levha/sac:</b> Kesim fireleri ve üretim artıkları.</span></li>
        <li>${TICK}<span><b>Yağmur oluğu sistemleri:</b> Çatı oluk ve iniş boruları.</span></li>
        <li>${TICK}<span><b>Çatı kaplama parçaları:</b> Dere ve kaplama elemanları.</span></li>
        <li>${TICK}<span><b>İnce yaprak çinko:</b> Zanaatkâr ve üretim artığı ince levhalar.</span></li>
        <li>${TICK}<span><b>Külçe çinko:</b> Döküm sürecinden kalan külçeler.</span></li>
      </ul>
      <h2>Fiyat Nasıl Belirlenir?</h2>
      <p>Malzemenin kalınlığı, temizliği ve o günkü çinko piyasası fiyatı belirleyicidir. Telefonda kabaca bir fikir, yerinde tartımdan sonra kesin rakamı veririz.</p>
      <h3>Yerinde Tartı, Anında Nakit</h3>
      <p>Adresinize gelir, hassas terazide tartar, anlaşılan bedeli o an elden öderiz.</p>`
  })
});

/* ---- 6. Sarı Pirinç Hurda ---- */
pages.push({
  slug: 'sari-pirinc-hurda.html',
  title: 'Bursa Sarı Pirinç Hurda Alımı | Özari Hurda Metal',
  desc: 'Bursa sarı pirinç hurda alımı: musluk, vana, radyatör, döküm pirinç. Güncel fiyat teklifi. ☎ 0535 573 95 30',
  keywords: 'bursa sarı pirinç hurda fiyatı, özari hurda metal, sarı hurda bursa',
  og: 'izmir-hurdaci-pirinc-parca.avif', lcp: true,
  jsonld: { "@context": "https://schema.org", "@type": "Service", "serviceType": "Sarı Pirinç Hurda Alımı", "provider": { "@type": "RecyclingCenter", "name": FIRMA, "telephone": TEL_HREF }, "areaServed": "Bursa", "url": SITE + "/sari-pirinc-hurda.html" },
  html: servicePage({
    slug: 'sari-pirinc-hurda.html', crumb: 'Sarı Pirinç Hurda',
    h1: 'Bursa Sarı Pirinç Hurda Alımı',
    sub: 'Musluk ve vanadan döküm pervaneye, mermi kovanından küçük bağlantı parçalarına kadar sarı pirinç hurdanızı değerinde alıyoruz.',
    img: 'izmir-hurdaci-pirinc-parca.avif', imgAlt: 'Bursa sarı pirinç hurda parçaları - Özari Hurda Metal',
    body: `
      <p class="lead">Bakır-çinko alaşımı olan sarı pirinç, doğru sınıflandırıldığında yüksek getiri sağlayan bir hurda türüdür. Ekibimiz parçanın alaşım kalitesine bakarak fiyat teklif eder.</p>
      <h2>Aldığımız Sarı Pirinç Parçalar</h2>
      <ul class="ticks">
        <li>${TICK}<span><b>Sıhhi tesisat parçaları:</b> Musluk, vana, batarya grupları.</span></li>
        <li>${TICK}<span><b>Radyatör bağlantı elemanları:</b> Pirinç nipel ve rakorlar.</span></li>
        <li>${TICK}<span><b>Döküm pervane ve pompa parçaları:</b> Makine sanayi artıkları.</span></li>
        <li>${TICK}<span><b>İşleme talaşı:</b> Torna/freze kaynaklı pirinç talaşı.</span></li>
        <li>${TICK}<span><b>Küçük bağlantı elemanları:</b> Cıvata, somun, perçin, mermi kovanı.</span></li>
      </ul>
      <h2>Fiyat Nasıl Hesaplanır?</h2>
      <p>Alaşım oranı, parçanın temizliği ve günün piyasa rakamı fiyatı belirler. Telefonda kısa bir açıklama yeterli, yaklaşık aralığı hemen söyleriz.</p>
      <h3>Adresinizde Tartı, Anında Nakit</h3>
      <p>Hurdayı bulunduğu yerde tartar, üzerinde anlaştığımız tutarı hemen elden öderiz.</p>`
  })
});

/* ---- 7. Kablo Hurda ---- */
pages.push({
  slug: 'kablo-hurda.html',
  title: 'Bursa Kablo Hurda Alımı | Özari Hurda Metal',
  desc: 'Bursa kablo hurda alımı: elektrik, enerji, data kablosu. Bakır/alüminyum oranına göre güncel fiyat. ☎ 0535 573 95 30',
  keywords: 'bursa kablo hurda fiyatı, özari hurda metal, elektrik kablosu hurda bursa',
  og: 'izmir-kablo-hurdasi.avif', lcp: true,
  jsonld: { "@context": "https://schema.org", "@type": "Service", "serviceType": "Kablo Hurda Alımı", "provider": { "@type": "RecyclingCenter", "name": FIRMA, "telephone": TEL_HREF }, "areaServed": "Bursa", "url": SITE + "/kablo-hurda.html" },
  html: servicePage({
    slug: 'kablo-hurda.html', crumb: 'Kablo Hurda',
    h1: 'Bursa Kablo Hurda Alımı',
    sub: 'Tesisat yenilemeden bina yıkımına kadar ortaya çıkan her tür elektrik kablosunu, içerdiği bakır/alüminyum oranına göre değerlendiriyoruz.',
    img: 'izmir-kablo-hurdasi.avif', imgAlt: 'Bursa bakır kablo hurdası - Özari Hurda Metal',
    body: `
      <p class="lead">Kablo hurdası, dışarıdan basit görünse de içindeki iletken oranına göre oldukça değişken fiyatlanan bir kalemdir. Özari Hurda Metal olarak tipini ve içeriğini doğru tespit ederek adil bir rakam sunarız.</p>
      <h2>Aldığımız Kablo Türleri</h2>
      <ul class="ticks">
        <li>${TICK}<span><b>NYA / NYM tesisat kablosu:</b> Bina içi elektrik kabloları.</span></li>
        <li>${TICK}<span><b>Orta/yüksek gerilim kablosu:</b> Yer altı enerji hatları.</span></li>
        <li>${TICK}<span><b>Haberleşme kablosu:</b> Telefon ve data hatları.</span></li>
        <li>${TICK}<span><b>Alüminyum enerji kablosu:</b> Havai hat ve dağıtım kabloları.</span></li>
        <li>${TICK}<span><b>Sanayi sargı kablosu:</b> Motor ve trafo çıkışlı kablolar.</span></li>
      </ul>
      <h2>Fiyatı Ne Belirler?</h2>
      <p>İçindeki iletken (bakır/alüminyum) oranı ve izolasyon kalınlığı fiyatı doğrudan etkiler. Kabaca bir tarif verdiğinizde telefonda yaklaşık bandı, yerinde incelemeden sonra kesin rakamı paylaşırız.</p>
      <h3>Büyük Hacimli Kablo İçin Özel Fiyat</h3>
      <p>Şantiye veya fabrika sökümünden çıkan büyük partiler için ayrıca adrese servis ve özel fiyatlandırma sunuyoruz.</p>`
  })
});

/* ---- 8. Akü Hurda ---- */
pages.push({
  slug: 'aku-hurda.html',
  title: 'Bursa Akü Hurda Alımı | Özari Hurda Metal',
  desc: 'Bursa akü hurda alımı: sulu, kuru, jel, araç ve santral aküleri. Güvenli ve çevreye duyarlı geri dönüşüm. ☎ 0535 573 95 30',
  keywords: 'bursa akü hurda fiyatı, özari hurda metal, araç aküsü hurda bursa',
  og: 'izmir-hurda-alimi-aku-hurdasi.avif', lcp: true,
  jsonld: { "@context": "https://schema.org", "@type": "Service", "serviceType": "Akü Hurda Alımı", "provider": { "@type": "RecyclingCenter", "name": FIRMA, "telephone": TEL_HREF }, "areaServed": "Bursa", "url": SITE + "/aku-hurda.html" },
  html: servicePage({
    slug: 'aku-hurda.html', crumb: 'Akü Hurda',
    h1: 'Bursa Akü Hurda Alımı',
    sub: 'Ömrünü tamamlamış her tür aküyü — bakımlı, bakımsız fark etmeksizin — adresinizden alıp güvenli şekilde geri dönüşüme kazandırıyoruz.',
    img: 'izmir-hurda-alimi-aku-hurdasi.avif', imgAlt: 'Bursa akü hurdası paleti - Özari Hurda Metal',
    body: `
      <p class="lead">Akü içindeki kurşun ve asit, yanlış bertaraf edildiğinde çevreye zarar verebilir. Özari Hurda Metal olarak akülerinizi mevzuata uygun şekilde topluyor, hem sizi hem çevreyi bu riskten kurtarıyoruz.</p>
      <h2>Kabul Ettiğimiz Akü Türleri</h2>
      <ul class="ticks">
        <li>${TICK}<span><b>Sulu, kuru, jel aküler:</b> Her yapıdaki kullanılmış akü.</span></li>
        <li>${TICK}<span><b>Otomobil ve hafif araç aküsü:</b> Bakımlı/bakımsız ayrımı yapılmadan.</span></li>
        <li>${TICK}<span><b>Ağır vasıta aküsü:</b> Kamyon ve iş makinesi aküleri.</span></li>
        <li>${TICK}<span><b>Kesintisiz güç kaynağı (UPS) aküsü:</b> Santral ve ofis kaynaklı.</span></li>
        <li>${TICK}<span><b>Motosiklet ve küçük ekipman aküsü:</b> Küçük hacimli akü türleri.</span></li>
      </ul>
      <h2>Fiyat Neye Göre Belirlenir?</h2>
      <p>Akünün tipi, ağırlığı ve o günkü kurşun piyasası fiyatı belirleyicidir. Telefonda yaklaşık bir aralık, yerinde tartımdan sonra net rakamı söyleriz.</p>
      <h3>Çevreye Zarar Vermeden Bertaraf</h3>
      <p>Atık akülerinizi adresinizden teslim alıp uygun tesislerde güvenli şekilde geri dönüşüme yönlendiriyoruz.</p>`
  })
});

/* ---- 9. Beyaz Eşya Hurdası ---- */
pages.push({
  slug: 'beyaz-esya-hurdasi.html',
  title: 'Bursa Beyaz Eşya Hurdası Alımı | Özari Hurda Metal',
  desc: 'Bursa beyaz eşya hurdası alımı: buzdolabı, çamaşır makinesi, klima. Adresinizden ücretsiz alıyor, kapıda ödüyoruz. ☎ 0535 573 95 30',
  keywords: 'bursa beyaz eşya hurdası, buzdolabı hurda alımı bursa, özari hurda metal',
  og: 'izmir-hurdaci-beyaz-esya.avif', lcp: true,
  jsonld: { "@context": "https://schema.org", "@type": "Service", "serviceType": "Beyaz Eşya Hurdası Alımı", "provider": { "@type": "RecyclingCenter", "name": FIRMA, "telephone": TEL_HREF }, "areaServed": "Bursa", "url": SITE + "/beyaz-esya-hurdasi.html" },
  html: servicePage({
    slug: 'beyaz-esya-hurdasi.html', crumb: 'Beyaz Eşya Hurdası',
    h1: 'Bursa Beyaz Eşya Hurdası Alımı',
    sub: 'Arızalanan veya kullanım ömrünü dolduran beyaz eşyanızı taşımanıza gerek yok — adresinize gelir, biz taşır, yerinde ödemesini yaparız.',
    img: 'izmir-hurdaci-beyaz-esya.avif', imgAlt: 'Bursa beyaz eşya hurdası - buzdolabı hurdaları - Özari Hurda Metal',
    body: `
      <p class="lead">Kullanılmayan beyaz eşya evde veya işyerinde sadece yer kaplamaz; gövde sacı, kompresör bakırı ve motor aksamı sayesinde aslında nakde çevrilebilir bir değerdir. Özari Hurda Metal olarak bu süreci sizin için kolaylaştırıyoruz.</p>
      <h2>Aldığımız Beyaz Eşya Türleri</h2>
      <ul class="ticks">
        <li>${TICK}<span><b>Buzdolabı & derin dondurucu:</b> Her boyutta, çalışmayan cihazlar dahil.</span></li>
        <li>${TICK}<span><b>Çamaşır & bulaşık makinesi:</b> Arızalı veya ömrünü tamamlamış modeller.</span></li>
        <li>${TICK}<span><b>Klima üniteleri:</b> Split, salon tipi, ticari klimalar.</span></li>
        <li>${TICK}<span><b>Fırın & ocak:</b> Ankastre ve standart mutfak cihazları.</span></li>
        <li>${TICK}<span><b>Şofben & kombi:</b> Bakır/sac aksamı yoğun ısıtma cihazları.</span></li>
      </ul>
      <h2>Taşıma Bizde, Ödeme Kapıda</h2>
      <p>Randevu saatinde adresinize geliyoruz, eşyayı biz indiriyor/taşıyoruz, tartımdan sonra bedelini kapıda nakit ödüyoruz — sizin hiçbir yük taşımanıza gerek kalmıyor.</p>
      <h3>Bayi ve Servislere Toplu Alım</h3>
      <p>Beyaz eşya bayileri, teknik servisler ve site yönetimleri için birikmiş stoklarda toplu alım ve sabit randevu imkanı sunuyoruz.</p>`
  })
});

/* ---- 10. Kağıt & Kitap Hurdası ---- */
pages.push({
  slug: 'kagit-kitap-hurda.html',
  title: 'Bursa Kağıt ve Kitap Hurdası Alımı | Özari Hurda Metal',
  desc: 'Bursa kağıt ve kitap hurdası alımı: eski kitaplar, defterler, arşiv kağıtları. Yerinden nakit ödeme. ☎ 0535 573 95 30',
  keywords: 'bursa kağıt hurda alımı, kitap hurda bursa, özari hurda metal, atık kağıt bursa',
  og: 'bursa-kagit-kitap-hurdasi.avif', lcp: true,
  jsonld: { "@context": "https://schema.org", "@type": "Service", "serviceType": "Kağıt ve Kitap Hurdası Alımı", "provider": { "@type": "RecyclingCenter", "name": FIRMA, "telephone": TEL_HREF }, "areaServed": "Bursa", "url": SITE + "/kagit-kitap-hurda.html" },
  html: servicePage({
    slug: 'kagit-kitap-hurda.html', crumb: 'Kağıt & Kitap Hurdası',
    h1: 'Bursa Kağıt ve Kitap Hurdası Alımı',
    sub: 'Yıllar içinde birikmiş kitap, defter ve kağıt yığınlarını evinizden veya işyerinizden alıp geri dönüşüme kazandırıyoruz.',
    img: 'bursa-kagit-kitap-hurdasi.avif', imgAlt: 'Bursa kağıt ve kitap hurdası - Özari Hurda Metal',
    body: `
      <p class="lead">Okunmayan kitaplar, eski defterler ve arşivlik evraklar çoğu zaman raflarda yer işgal eder. Oysa bu malzemeler doğru geri dönüşümle yeniden hammaddeye dönüşür ve sizin için de küçük bir gelire çevrilir.</p>
      <h2>Aldığımız Kağıt/Kitap Türleri</h2>
      <ul class="ticks">
        <li>${TICK}<span><b>Ders ve test kitapları:</b> Kullanım dışı kalan okul materyalleri.</span></li>
        <li>${TICK}<span><b>Ansiklopedi ve kaynak setleri:</b> Tekil veya set halinde kitaplar.</span></li>
        <li>${TICK}<span><b>Gazete ve dergi yığınları:</b> Birikmiş baskı kağıdı.</span></li>
        <li>${TICK}<span><b>Kurumsal arşiv evrakları:</b> Süresi dolmuş dosya ve belgeler.</span></li>
        <li>${TICK}<span><b>Defter ve kırtasiye atıkları:</b> Okul/ofis kaynaklı kağıt atıkları.</span></li>
      </ul>
      <h2>Fiyat Nasıl Belirlenir?</h2>
      <p>Kağıdın cinsi, temizliği ve toplam miktar fiyatı belirler. Küçük miktarlar için de arayabilirsiniz; büyük hacimlerde birim fiyat sizin lehinize iyileşir.</p>
      <h3>Kurum ve Okullara Toplu Hizmet</h3>
      <p>Okullar, kütüphaneler ve ofisler için arşiv temizliği sonrası oluşan büyük hacimli kağıt/kitap yığınlarında adrese servisli toplu alım sağlıyoruz.</p>`
  })
});

/* ---- 11. Karton Hurda ---- */
pages.push({
  slug: 'karton-hurda.html',
  title: 'Bursa Karton Hurda Alımı | Özari Hurda Metal',
  desc: 'Bursa karton hurda alımı: koli, mukavva, ambalaj atığı. Preslenmiş veya karışık kartonlar dahil yerinden alım. ☎ 0535 573 95 30',
  keywords: 'bursa karton hurda alımı, koli hurdası bursa, özari hurda metal',
  og: 'bursa-karton-hurdasi.avif', lcp: true,
  jsonld: { "@context": "https://schema.org", "@type": "Service", "serviceType": "Karton Hurda Alımı", "provider": { "@type": "RecyclingCenter", "name": FIRMA, "telephone": TEL_HREF }, "areaServed": "Bursa", "url": SITE + "/karton-hurda.html" },
  html: servicePage({
    slug: 'karton-hurda.html', crumb: 'Karton Hurda',
    h1: 'Bursa Karton Hurda Alımı',
    sub: 'Mağaza, depo ve e-ticaret işletmelerinde biriken koli ve ambalaj atıklarını düzenli olarak toplayıp değerlendiriyoruz.',
    img: 'bursa-karton-hurdasi.avif', imgAlt: 'Bursa karton hurda yığını - Özari Hurda Metal',
    body: `
      <p class="lead">E-ticaret ve perakende işletmelerinde en hızlı biriken atıklardan biri kartondur. Özari Hurda Metal olarak küçük dükkândan büyük depoya kadar her ölçekte karton hurdayı yerinden alıyoruz.</p>
      <h2>Aldığımız Karton Türleri</h2>
      <ul class="ticks">
        <li>${TICK}<span><b>Nakliye kolisi:</b> Kullanılmış sevkiyat ve taşıma kutuları.</span></li>
        <li>${TICK}<span><b>Mukavva ve ambalaj atığı:</b> Üretim/satış kaynaklı paketleme malzemesi.</span></li>
        <li>${TICK}<span><b>Preslenmiş veya karışık kartonlar:</b> Hacmi azaltılmış ya da karışık gelen partiler.</span></li>
        <li>${TICK}<span><b>Koruma/dolgu malzemeleri:</b> Karton kaynaklı ambalaj dolgusu.</span></li>
        <li>${TICK}<span><b>İşletme kaynaklı toplu atık:</b> Mağaza ve depolardan düzenli çıkan karton.</span></li>
      </ul>
      <h2>Fiyat Neye Göre Belirlenir?</h2>
      <p>Kartonun temizliği, preslenmiş olup olmadığı ve teslim miktarı fiyatı belirler. Düzenli teslimatlarda daha avantajlı bir birim fiyat sunuyoruz.</p>
      <h3>Mağaza ve Depolara Sabit Randevu</h3>
      <p>Haftalık/aylık düzenli karton çıkışı olan işletmeler için sabit gün ve saatte adrese servis sağlıyoruz.</p>`
  })
});

/* ---- 12. Sanayi & Fabrika Hurdası ---- */
pages.push({
  slug: 'sanayi-hurdasi.html',
  title: 'Bursa Sanayi ve Fabrika Hurdası Alımı | Özari Hurda Metal',
  desc: 'Bursa fabrika ve sanayi tesisi hurda alımı. Makine, hat sökümü, stok fazlası metal için adrese servis. ☎ 0535 573 95 30',
  keywords: 'bursa sanayi hurdası, fabrika hurda alımı bursa, özari hurda metal, toplu hurda alımı',
  og: 'izmir-sanayi-hurdasi.avif', lcp: true,
  jsonld: { "@context": "https://schema.org", "@type": "Service", "serviceType": "Sanayi ve Fabrika Hurdası Alımı", "provider": { "@type": "RecyclingCenter", "name": FIRMA, "telephone": TEL_HREF }, "areaServed": "Bursa", "url": SITE + "/sanayi-hurdasi.html" },
  html: servicePage({
    slug: 'sanayi-hurdasi.html', crumb: 'Sanayi & Fabrika Hurdası',
    h1: 'Bursa Sanayi ve Fabrika Hurdası Alımı',
    sub: 'Üretim artığından hat sökümüne, stok fazlası hammaddeden kullanım dışı ekipmana kadar işletmenizin hurdasını operasyonunuzu aksatmadan değerlendiriyoruz.',
    img: 'izmir-sanayi-hurdasi.avif', imgAlt: 'Bursa sanayi hurdası - vinç kepçesiyle hurda ayrıştırma - Özari Hurda Metal',
    body: `
      <p class="lead">Üretim yapan her işletmede zamanla metal hurda birikir. Özari Hurda Metal olarak bunu tek seferlik bir söküm olarak da, düzenli tekrar eden bir hizmet olarak da organize edebiliyoruz — işletmenizin temposunu bozmadan.</p>
      <h2>Sanayi Hurdası Kapsamımız</h2>
      <ul class="ticks">
        <li>${TICK}<span><b>Üretim artığı ve talaş:</b> Torna, freze, presleme atıkları.</span></li>
        <li>${TICK}<span><b>Amortismanını dolduran ekipman:</b> Kullanım dışı makine ve tesisat.</span></li>
        <li>${TICK}<span><b>Stok fazlası hammadde:</b> Kullanılmayan profil, sac, boru stokları.</span></li>
        <li>${TICK}<span><b>Hat sökümü:</b> Üretim hattı yenilemesinden çıkan metal aksam.</span></li>
        <li>${TICK}<span><b>Karışık sanayi hurdası:</b> Demir, bakır, alüminyum karışık çıkan tüm parçalar.</span></li>
      </ul>
      <h2>İşletmenize Uygun Program</h2>
      <p>Fabrika, atölye veya depo sahibiyseniz, hurdanızın oluşma sıklığına göre haftalık/aylık sabit bir randevu planı kurabiliriz; tartım tesisinizde yapılır, talep halinde tutanakla teslim alınır.</p>
      <h3>Ağır ve Hacimli Yükler İçin Ekipman</h3>
      <p>Büyük hacimli veya ağır sanayi hurdaları için uygun araç ve kaldırma ekipmanıyla geliyoruz; operasyonunuza müdahale etmeden çalışırız.</p>`
  })
});

/* ---- 13. Hakkımızda ---- */
pages.push({
  slug: 'hakkimizda.html',
  title: 'Hakkımızda | Özari Hurda Metal',
  desc: 'Bursa genelinde hizmet veren Özari Hurda Metal. Şeffaf tartım, adil fiyat ve yerinde nakit ödeme ile metal hurda alımı.',
  keywords: 'özari hurda metal hakkında, bursa hurdacı firması, güvenilir hurda alımı bursa',
  og: 'izmir-hurda-alimi-is-makinesi.avif', lcp: true,
  html: phero('Kurumsal', 'Hakkımızda', 'Bursa\'da hurdanızın gerçek değerini bulduğunuz adres.') + `
  <section class="sec why">
    <div class="container why-wrap">
      <div class="why-media reveal">
        <img src="img/izmir-hurda-alimi-is-makinesi.avif" alt="Özari Hurda Metal iş makinesiyle hurda ayrıştırma - Bursa" width="1200" height="720" fetchpriority="high" decoding="async">
        <div class="why-badge"><b>8</b><small>İlçede Sahadayız</small></div>
      </div>
      <div class="reveal">
        <span class="sec-tag">Kimiz?</span>
        <h2 class="sec-title">Özari Hurda Metal</h2>
        <p class="muted">Özari Hurda Metal, Bursa genelinde demir-çelik, bakır, alüminyum, krom, çinko, sarı pirinç, kablo, akü, kağıt/kitap, karton ve sanayi hurdası toplayan yerel bir ekiptir. İşimiz sadece metal taşımak değil; hurda sahibine dürüst bir fiyat vermek ve o malzemeyi tekrar ekonomiye kazandırmaktır.</p>
        <p class="muted">Her işi aynı titizlikle ele alırız: doğru tartı, açık fiyatlandırma ve elden ödeme. Küçük bir ev hurdası da olsa fabrika sökümü de olsa, aynı standardı uygularız.</p>
        <div class="why-list">
          <div class="why-item"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg></span><div><h3>Misyonumuz</h3><p>Bursa'da hurda değerlendirmeyi hızlı, dürüst ve öngörülebilir bir hizmete dönüştürmek.</p></div></div>
          <div class="why-item"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg></span><div><h3>Vizyonumuz</h3><p>Bölgede ilk akla gelen, tartısına ve fiyatına güvenilen hurda alım ekibi olmak.</p></div></div>
        </div>
      </div>
    </div>
  </section>
  <section class="sec">
    <div class="container">
      <div class="sec-head center reveal">
        <span class="sec-tag">Çalışma İlkelerimiz</span>
        <h2 class="sec-title">Bizi Tercih Etme Nedenleriniz</h2>
        <p class="sec-sub">Her işte aynı prensiplerle çalışırız; bu da uzun vadeli güveni beraberinde getirir.</p>
      </div>
      <div class="feat-grid">
        <div class="feat reveal"><div class="fi">${SCALE_ICON}</div><h3>Şeffaf Tartı</h3><p>Terazi işlemi tamamen gözünüzün önünde yapılır, sonucu birlikte teyit ederiz.</p></div>
        <div class="feat reveal"><div class="fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1v6m0 6v10M5 8l-3 3 3 3M19 8l3 3-3 3"/></svg></div><h3>Günün Fiyatı</h3><p>Piyasa hareketlerini takip eder, hurdanızın o günkü gerçek karşılığını öderiz.</p></div>
        <div class="feat reveal"><div class="fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></div><h3>Yerinde Nakit Ödeme</h3><p>Tartım biter bitmez bedeli elden ve nakit olarak alırsınız.</p></div>
        <div class="feat reveal"><div class="fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/></svg></div><h3>Size Göre Planlama</h3><p>Randevu saatini ve adresi sizin uygunluğunuza göre ayarlarız.</p></div>
        <div class="feat reveal"><div class="fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12c0 5-3.5 7.5-8.6 8.9a2 2 0 01-.8 0C6.5 19.5 3 17 3 12V6a2 2 0 012-1.5l7-2.5 7 2.5A2 2 0 0121 6z"/><path d="M9 12l2 2 4-4"/></svg></div><h3>Sözünde Durma</h3><p>Telefonda konuştuğumuz fiyatı tartım sonrası aşağı çekmeyiz.</p></div>
        <div class="feat reveal"><div class="fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg></div><h3>Geri Dönüşüme Katkı</h3><p>Topladığımız her hurda, yeniden hammadde olarak ekonomiye döner.</p></div>
      </div>
    </div>
  </section>` + CTABAND
});

/* ---- 14. Hizmet Bölgelerimiz ---- */
const ilceler = [
  ['Yıldırım', 'Yıldırım\'ın tüm mahallelerine adresinize kadar gelerek hizmet veriyoruz.'],
  ['Osmangazi', 'Bursa\'nın kalbi Osmangazi\'de aynı gün randevu imkanıyla hurda alımı yapıyoruz.'],
  ['Nilüfer', 'Nilüfer\'de ev, işyeri ve sanayi kaynaklı hurdaları değerlendiriyoruz.'],
  ['Kestel', 'Kestel\'in her mahallesinde güvenilir ve şeffaf tartımla hizmet veriyoruz.'],
  ['Gürsu', 'Gürsu\'da hızlı randevu ve adil fiyatla hurda alımı sağlıyoruz.'],
  ['Mudanya', 'Mudanya sahil şeridi ve iç kesimlerinde adrese servisli hizmet sunuyoruz.'],
  ['İnegöl', 'İnegöl sanayi bölgesi dahil fabrika ve atölye hurdalarını topluyoruz.'],
  ['Gemlik', 'Gemlik\'te ev ve işyeri kaynaklı hurdalar için adresinize geliyoruz.'],
];
pages.push({
  slug: 'hizmet-bolgelerimiz.html',
  title: 'Hizmet Bölgelerimiz | Bursa İlçeleri - Özari Hurda Metal',
  desc: 'Özari Hurda Metal; Yıldırım, Osmangazi, Nilüfer, Kestel, Gürsu, Mudanya, İnegöl ve Gemlik\'te hizmet veriyor. ☎ 0535 573 95 30',
  keywords: 'bursa ilçeleri hurda alımı, yıldırım hurda, osmangazi hurda, nilüfer hurda, gemlik hurda',
  og: 'izmir-hurda-alimi-tesis.avif',
  html: phero('Hizmet Bölgeleri', 'Hizmet Bölgelerimiz', 'Aşağıdaki bölgelerin tamamında adresinize kadar gelerek hurda alım hizmeti veriyoruz.') + `
  <section class="sec">
    <div class="container">
      <div class="sec-head center reveal">
        <span class="sec-tag">Bursa Geneli</span>
        <h2 class="sec-title">Bulunduğunuz İlçe Neresi Olursa Olsun Geliyoruz</h2>
        <p class="sec-sub">Aşağıdaki sekiz bölgede düzenli olarak sahadayız.</p>
      </div>
      <div class="feat-grid">
        ${ilceler.map(i => `<div class="feat reveal"><div class="fi">${PIN_ICON}</div><h3>${i[0]}</h3><p>${i[1]}</p><a href="iletisim.html" class="serv-link" style="margin-top:14px">Fiyat Al <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a></div>`).join('')}
      </div>
      <div class="note-box reveal" style="margin-top:40px">
        <b>Bölgenizi listede göremediniz mi?</b> Şu an için yukarıdaki bölgelere hizmet veriyoruz; yine de konumunuzu belirtin, size en kısa sürede dönüş yapalım. <a href="tel:${TEL_HREF}" style="color:var(--orange-dark);font-weight:700">${TEL_DISPLAY}</a>
      </div>
    </div>
  </section>` + CTABAND
});

/* ---- 15. S.S.S. ---- */
const faqs = [
  ['Hurdamın fiyatını nasıl öğrenebilirim?', 'Bizi arayın veya WhatsApp\'tan yazın; hurdanızın türünü ve yaklaşık miktarını söylemeniz güncel bir fiyat aralığı vermemiz için yeterli. Kesin rakamı, adresinizde yaptığımız tartımdan sonra netleştiririz.'],
  ['Ödemeyi ne zaman ve nasıl alıyorum?', 'Tartım tamamlanır tamamlanmaz, üzerinde anlaştığımız tutarı adresinizde elden ve nakit olarak ödüyoruz. Sonradan ödeme veya havale beklemeniz gerekmiyor.'],
  ['Tartımı nerede yapıyorsunuz?', 'Hurdanız neredeyse orada tartıyoruz — hassas terazimizi adresinize getiriyor, sonucu sizinle birlikte teyit ediyoruz.'],
  ['Hangi hurda türlerini değerlendiriyorsunuz?', 'Demir-çelik, bakır, alüminyum, krom, çinko, sarı pirinç, kablo, akü, kağıt/kitap, karton, sanayi/fabrika hurdası ve beyaz eşya dahil geniş bir yelpazede alım yapıyoruz.'],
  ['Az miktarda hurdam var, yine de gelir misiniz?', 'Evet. Küçük bir ev hurdasından tonlarca sanayi hurdasına kadar her ölçekte hizmet veriyoruz; miktar arttıkça birim fiyat da genelde sizin lehinize gelişir.'],
  ['Alım için belge/tutanak alabilir miyim?', 'Talep ederseniz alım işlemine dair bir tutanak düzenliyoruz. Kurumsal teslimlerde bu belge zaten standart olarak veriliyor.'],
  ['Randevu almam şart mı?', 'Adresinize planlı gelebilmemiz için önceden telefon veya WhatsApp ile ulaşmanızı öneririz; yoğunluğa göre çoğu zaman aynı gün içinde de gelebiliyoruz.'],
  ['Hafta sonları da çalışıyor musunuz?', 'Evet, her gün 08:00 - 20:00 saatleri arasında hizmet veriyoruz.'],
  ['Fabrika/atölye için düzenli anlaşma yapıyor musunuz?', 'Evet. Düzenli hurda çıkaran işletmeler için haftalık veya aylık sabit randevu planı kurup adrese servis sağlıyoruz.'],
  ['Bursa\'nın hangi bölgelerine hizmet veriyorsunuz?', 'Şu an için Yıldırım, Osmangazi, Nilüfer, Kestel, Gürsu, Mudanya, İnegöl ve Gemlik bölgelerinde düzenli olarak sahadayız.'],
];
pages.push({
  slug: 'sss.html',
  title: 'Sıkça Sorulan Sorular | Özari Hurda Metal',
  desc: 'Bursa hurda alımı hakkında sıkça sorulan sorular: fiyatlar, ödeme, tartım, hurda türleri ve hizmet bölgeleri. ☎ 0535 573 95 30',
  keywords: 'bursa hurda sıkça sorulan sorular, hurda alımı soruları, özari hurda metal sss',
  og: 'izmir-hurda-alimi-tesis.avif',
  jsonld: {
    "@context": "https://schema.org", "@type": "FAQPage",
    "mainEntity": faqs.map(f => ({
      "@type": "Question", "name": f[0],
      "acceptedAnswer": { "@type": "Answer", "text": f[1] }
    }))
  },
  html: phero('S.S.S.', 'Sıkça Sorulan Sorular', 'En sık gelen soruları burada topladık; cevabını bulamadığınız bir konu varsa bizi arayın.') + `
  <section class="sec">
    <div class="container">
      <div class="faq">
        ${faqs.map(f => `<div class="faq-item">
          <button class="faq-q">${f[0]} <span class="pm">+</span></button>
          <div class="faq-a"><p>${f[1]}</p></div>
        </div>`).join('')}
      </div>
      <div class="center" style="margin-top:46px">
        <h2 style="margin-bottom:12px">Aradığınız Cevabı Bulamadınız mı?</h2>
        <p class="muted" style="margin-bottom:22px">Bir telefon kadar yakınız, sorularınızı hemen yanıtlayalım.</p>
        <a href="tel:${TEL_HREF}" class="btn btn-primary btn-lg">${TEL_ICON} ${TEL_DISPLAY}</a>
      </div>
    </div>
  </section>` + CTABAND
});

/* ---- 16. Galeri ---- */
const galImgs = [
  ['izmir-hurda-alimi-tesis.avif', 'Hurda alım tesisi genel görünüm', 1280, 960],
  ['izmir-hurda-alimi-is-makinesi.avif', 'İş makinesiyle hurda ayrıştırma', 1200, 720],
  ['izmir-demir-celik-hurdasi.avif', 'Demir-çelik hurda yığını', 1200, 791],
  ['bursa-bakir-hurdasi.avif', 'Bakır hurda parçaları', 640, 640],
  ['izmir-aluminyum-hurdasi.avif', 'Alüminyum profil hurdası', 800, 600],
  ['izmir-kablo-hurdasi.avif', 'Renkli izoleli bakır kablo hurdası', 1472, 832],
  ['izmir-sanayi-hurdasi.avif', 'Vinç kepçesiyle sanayi hurdası ayrıştırma', 1110, 800],
  ['izmir-hurda-alimi-aku-hurdasi.avif', 'Akü hurdası paleti', 1200, 800],
  ['izmir-hurdaci-beyaz-esya.avif', 'Beyaz eşya (buzdolabı) hurdası', 1280, 720],
  ['izmir-hurdaci-pirinc-parca.avif', 'Sarı pirinç ve bronz vana/rakor parçaları', 1024, 768],
  ['izmir-hurdaci-paslanmaz-hurda.avif', 'Krom / paslanmaz sac hurda parçaları', 850, 500],
  ['izmir-hurdaci-metal-klips.avif', 'Küçük metal klips ve bağlantı parçaları', 1024, 768],
  ['izmir-hurdaci-aluminyum-profil.avif', 'Alüminyum boru ve profil hurdası', 1100, 800],
  ['izmir-hurdaci-dokum-parca.avif', 'Döküm rakor ve somun parçaları', 1097, 810],
  ['izmir-hurdaci-bakir-tel.avif', 'Sıyrılmış temiz bakır tel', 480, 270],
];
pages.push({
  slug: 'galeri.html',
  title: 'Galeri | Özari Hurda Metal - Bursa Hurda Alım Fotoğrafları',
  desc: 'Özari Hurda Metal çalışma fotoğrafları. Bursa\'da gerçekleştirdiğimiz hurda alım işlerinden kareler.',
  keywords: 'bursa hurda alımı fotoğrafları, hurdacı galeri, özari hurda metal',
  og: 'izmir-hurda-alimi-tesis.avif',
  html: phero('Galeri', 'Galeri', 'Sahadan kareler: ekibimizin Bursa genelinde gerçekleştirdiği hurda alım çalışmaları.') + `
  <section class="sec">
    <div class="container">
      <div class="sec-head center reveal"><span class="sec-tag">Fotoğraflar</span><h2 class="sec-title">Çalışmalarımızdan Kareler</h2></div>
      <div class="gal-grid reveal">
        ${galImgs.map(g => `<div class="gal-item" data-lb="img/${g[0]}">
          <img src="img/${g[0]}" alt="${g[1]} - Bursa - Özari Hurda Metal" width="${g[2]}" height="${g[3]}" loading="lazy" decoding="async">
          <span class="zoom"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/></svg></span></span>
        </div>`).join('')}
      </div>
    </div>
  </section>
  <div class="lightbox"><button class="lb-close" aria-label="Kapat">×</button><img src="" alt="Özari Hurda Metal galeri görseli"></div>` + CTABAND
});

/* ---- 17. İletişim ---- */
pages.push({
  slug: 'iletisim.html',
  title: 'İletişim & Ücretsiz Fiyat Teklifi | Özari Hurda Metal',
  desc: 'Özari Hurda Metal iletişim: Bursa geneli, adrese servis. Telefon 0535 573 95 30. Hurdanız için ücretsiz fiyat teklifi alın, WhatsApp\'tan yazın.',
  keywords: 'bursa hurda alımı iletişim, özari hurda metal telefon, bursa hurda fiyat teklifi',
  og: 'izmir-hurda-alimi-aku-hurdasi.avif',
  jsonld: { "@context": "https://schema.org", "@type": "RecyclingCenter", "name": FIRMA, "telephone": TEL_HREF, "email": EMAIL, "url": SITE + "/", "address": { "@type": "PostalAddress", "addressLocality": "Bursa", "addressRegion": "Bursa", "addressCountry": "TR" }, "geo": { "@type": "GeoCoordinates", "latitude": GEO_LAT, "longitude": GEO_LNG }, "hasMap": "https://www.google.com/maps?q=Bursa,+T%C3%BCrkiye", "openingHours": "Mo-Su 08:00-20:00" },
  html: phero('İletişim', 'İletişim', 'Ücretsiz fiyat teklifi bir telefon kadar yakın. Size en kısa sürede dönüş yapalım.') + `
  <section class="sec">
    <div class="container cnt-grid">
      <div class="cnt-cards reveal">
        <div class="cnt-card"><span class="ci">${TEL_ICON}</span><div><h3>Telefon</h3><a href="tel:${TEL_HREF}">${TEL_DISPLAY}</a><p style="margin-top:4px">Hemen arayın, ücretsiz fiyat bilgisi alın.</p></div></div>
        <div class="cnt-card"><span class="ci">${WA_ICON}</span><div><h3>WhatsApp</h3><a href="https://wa.me/${WA_NUM}" target="_blank" rel="noopener">${TEL_DISPLAY}</a><p style="margin-top:4px">7/24 yazabilirsiniz, en kısa sürede dönüş yaparız.</p></div></div>
        <div class="cnt-card"><span class="ci">${MAIL_ICON}</span><div><h3>E-posta</h3><a href="mailto:${EMAIL}">${EMAIL}</a><p style="margin-top:4px">Detaylı talepleriniz için e-posta gönderebilirsiniz.</p></div></div>
        <div class="cnt-card"><span class="ci">${PIN_ICON}</span><div><h3>Adres</h3><p>${ADRES}<br>Bursa geneline hizmet</p></div></div>
      </div>
      <div class="form-box reveal">
        <h3>Ücretsiz Fiyat Teklifi Formu</h3>
        <p class="fsub">Formu doldurun, talebiniz WhatsApp üzerinden bize ulaşsın; hemen dönüş yapalım.</p>
        <form data-wa>
          <div class="fgrid">
            <div class="field"><label for="c-ad">Ad Soyad *</label><input id="c-ad" type="text" name="ad" placeholder="Adınız Soyadınız" required></div>
            <div class="field"><label for="c-tel">Telefon *</label><input id="c-tel" type="tel" name="tel" placeholder="05__ ___ __ __" required></div>
          </div>
          <div class="fgrid">
            <div class="field"><label for="c-hizmet">Hurda Türü</label>
              <select id="c-hizmet" name="hizmet"><option value="">Seçiniz</option><option>Demir-Çelik Hurda</option><option>Bakır Hurda</option><option>Alüminyum Hurda</option><option>Krom Hurda</option><option>Çinko Hurda</option><option>Sarı Pirinç Hurda</option><option>Kablo Hurda</option><option>Akü Hurda</option><option>Beyaz Eşya Hurdası</option><option>Kağıt & Kitap Hurdası</option><option>Karton Hurda</option><option>Sanayi & Fabrika Hurdası</option><option>Karışık Hurda</option></select>
            </div>
            <div class="field"><label for="c-miktar">Tahmini Miktar</label><input id="c-miktar" type="text" name="miktar" placeholder="Örn: 50 kg, 2 ton"></div>
          </div>
          <div class="field"><label for="c-adres">Adres / İlçe</label><input id="c-adres" type="text" name="adres" placeholder="Örn: Nilüfer, Osmangazi"></div>
          <div class="field"><label for="c-mesaj">Mesajınız</label><textarea id="c-mesaj" name="mesaj" placeholder="Hurda hakkında eklemek istedikleriniz"></textarea></div>
          <button type="submit" class="btn btn-wa btn-block btn-lg">${WA_ICON} WhatsApp ile Gönder</button>
          <p class="form-note">Bilgileriniz yalnızca size dönüş yapmak için kullanılır.</p>
        </form>
      </div>
    </div>
    <div class="container" style="padding-top:10px">
      <div class="map-wrap reveal">
        <iframe title="Bursa Harita" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Bursa%2C%20T%C3%BCrkiye&output=embed"></iframe>
      </div>
    </div>
  </section>`
});

/* ---- 18. Gizlilik Politikası (KVKK Aydınlatma Metni) ---- */
pages.push({
  slug: 'gizlilik-politikasi.html', noindex: false,
  title: 'Gizlilik Politikası | Özari Hurda Metal',
  desc: 'Özari Hurda Metal gizlilik politikası ve KVKK aydınlatma metni: hangi kişisel verileri, neden topluyoruz ve haklarınız nelerdir.',
  og: 'izmir-hurda-alimi-tesis.avif',
  html: phero('Gizlilik Politikası', 'Gizlilik Politikası', 'Kişisel verilerinizin nasıl işlendiğine dair aydınlatma metni.') + `
  <section class="legal-body"><div class="container">
    <p class="updated">Son güncelleme: 2026</p>

    <h2>1. Veri Sorumlusu</h2>
    <p>Bu internet sitesi (${SITE}), 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") kapsamında veri sorumlusu sıfatıyla <b>${FIRMA}</b> tarafından işletilmektedir. İletişim: ${ADRES}, ${TEL_DISPLAY}, ${EMAIL}.</p>

    <h2>2. Toplanan Kişisel Veriler</h2>
    <ul>
      <li>İletişim formu, telefon veya WhatsApp üzerinden paylaştığınız ad soyad, telefon numarası, adres/ilçe ve mesaj içeriği.</li>
      <li>İletişim sayfasındaki formda gönderdiğiniz e-posta adresi (paylaşmanız halinde).</li>
      <li>Siteyi ziyaretiniz sırasında tarayıcınız tarafından oluşturulan çerez verileri (bkz. <a href="cerez-politikasi.html">Çerez Politikası</a>).</li>
    </ul>

    <h2>3. Verilerin İşlenme Amacı</h2>
    <ul>
      <li>Hurda alım talebinizi değerlendirmek, size fiyat teklifi sunmak ve randevu planlamak.</li>
      <li>Talebiniz doğrultusunda sizinle telefon, WhatsApp veya e-posta üzerinden iletişime geçmek.</li>
      <li>Yasal yükümlülüklerin yerine getirilmesi.</li>
      <li>(Etkinleştirildiğinde) Google Ads/Analytics aracılığıyla site performansının ölçülmesi ve reklamların iyileştirilmesi.</li>
    </ul>

    <h2>4. Hukuki Sebep</h2>
    <p>Kişisel verileriniz, KVKK m.5/2 kapsamında "bir sözleşmenin kurulması veya ifasıyla doğrudan doğruya ilgili olması" ve "ilgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla veri sorumlusunun meşru menfaati için zorunlu olması" hukuki sebeplerine dayanılarak işlenmektedir.</p>

    <h2>5. Verilerin Aktarımı</h2>
    <p>Talebinizi iletmek amacıyla WhatsApp (Meta Platforms Inc.) altyapısı kullanılmaktadır. (Etkinleştirildiğinde) site trafiği ve reklam ölçümü için Google LLC hizmetlerinden yararlanılabilir. Bu hizmet sağlayıcılar verileri kendi gizlilik politikaları çerçevesinde işler.</p>

    <h2>6. Saklama Süresi</h2>
    <p>Kişisel verileriniz, işlenme amacının gerektirdiği süre boyunca ve ilgili mevzuatta öngörülen zamanaşımı süreleri saklı kalmak kaydıyla saklanır; süre sonunda silinir, yok edilir veya anonim hale getirilir.</p>

    <h2>7. Haklarınız (KVKK m.11)</h2>
    <p>KVKK'nın 11. maddesi uyarınca; kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse buna ilişkin bilgi talep etme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, yurt içinde/yurt dışında aktarıldığı üçüncü kişileri bilme, eksik/yanlış işlenmişse düzeltilmesini isteme, silinmesini/yok edilmesini isteme ve itiraz haklarına sahipsiniz.</p>
    <p>Bu haklarınızı kullanmak için <a href="mailto:${EMAIL}">${EMAIL}</a> adresinden bize ulaşabilirsiniz.</p>

    <h2>8. Reklam Tercihleri</h2>
    <p>Google tarafından size gösterilen kişiselleştirilmiş reklamları <a href="https://adssettings.google.com" target="_blank" rel="noopener">Google Reklam Ayarları</a> sayfasından yönetebilir veya kapatabilirsiniz.</p>

    <h2>9. Değişiklikler</h2>
    <p>Bu gizlilik politikası zaman zaman güncellenebilir; güncel sürüm bu sayfada yayımlanır.</p>
  </div></section>`
});

/* ---- 19. Çerez Politikası ---- */
pages.push({
  slug: 'cerez-politikasi.html', noindex: false,
  title: 'Çerez Politikası | Özari Hurda Metal',
  desc: 'Özari Hurda Metal çerez politikası: hangi çerezleri, neden kullanıyoruz ve tercihlerinizi nasıl yönetebilirsiniz.',
  og: 'izmir-hurda-alimi-tesis.avif',
  html: phero('Çerez Politikası', 'Çerez Politikası', 'Sitemizde kullanılan çerezler ve tercihlerinizi yönetme yöntemleri.') + `
  <section class="legal-body"><div class="container">
    <p class="updated">Son güncelleme: 2026</p>

    <h2>1. Çerez Nedir?</h2>
    <p>Çerezler, ziyaret ettiğiniz internet siteleri tarafından tarayıcınıza kaydedilen küçük metin dosyalarıdır. Sitenin doğru çalışmasını sağlamak, tercihlerinizi hatırlamak ve (izin verdiğinizde) reklam performansını ölçmek amacıyla kullanılır.</p>

    <h2>2. Kullandığımız Çerez Türleri</h2>
    <h3>Zorunlu Çerezler</h3>
    <p>Sitenin temel işlevleri (menü, form gönderimi, çerez tercihinizin hatırlanması) için gereklidir; devre dışı bırakılamaz.</p>
    <h3>Performans / Analiz Çerezleri</h3>
    <p>(Etkinleştirildiğinde) Google Analytics/Tag aracılığıyla ziyaretçi sayısı ve site kullanımı hakkında anonim istatistik toplamak için kullanılır.</p>
    <h3>Reklam / Hedefleme Çerezleri</h3>
    <p>(Etkinleştirildiğinde) Google Ads aracılığıyla reklam performansını ölçmek ve size daha uygun reklamlar gösterilmesini sağlamak için kullanılır. Bu çerezler yalnızca çerez onay banner'ında "Kabul Et" seçtiğinizde etkinleşir.</p>

    <h2>3. Üçüncü Taraf Çerezleri</h2>
    <p>Google LLC'ye ait Google Ads ve Google Analytics hizmetleri, kendi gizlilik ve çerez politikaları kapsamında çerez kullanabilir. Detaylar için <a href="https://policies.google.com/technologies/cookies" target="_blank" rel="noopener">Google Çerez Politikası</a>'nı inceleyebilirsiniz.</p>

    <h2>4. Çerez Tercihlerinizi Yönetme</h2>
    <ul>
      <li>Site ilk ziyaretinizde çıkan banner üzerinden "Kabul Et" veya "Reddet" seçimini yapabilirsiniz.</li>
      <li>Tarayıcınızın ayarlarından mevcut çerezleri silebilir veya yeni çerezlerin kaydedilmesini engelleyebilirsiniz. Çerezleri tamamen engellemeniz halinde sitenin bazı bölümleri beklendiği gibi çalışmayabilir.</li>
      <li>Google'ın kişiselleştirilmiş reklamlarını <a href="https://adssettings.google.com" target="_blank" rel="noopener">Google Reklam Ayarları</a> üzerinden ayrıca kapatabilirsiniz.</li>
    </ul>

    <h2>5. İletişim</h2>
    <p>Çerez politikamızla ilgili sorularınız için <a href="mailto:${EMAIL}">${EMAIL}</a> adresinden bize ulaşabilirsiniz.</p>
  </div></section>`
});

/* ---- 20. Kullanım Şartları ---- */
pages.push({
  slug: 'kullanim-sartlari.html', noindex: false,
  title: 'Kullanım Şartları | Özari Hurda Metal',
  desc: 'Özari Hurda Metal web sitesi kullanım şartları.',
  og: 'izmir-hurda-alimi-tesis.avif',
  html: phero('Kullanım Şartları', 'Kullanım Şartları', 'Bu web sitesini kullanarak aşağıdaki şartları kabul etmiş sayılırsınız.') + `
  <section class="legal-body"><div class="container">
    <p class="updated">Son güncelleme: 2026</p>

    <h2>1. Genel</h2>
    <p>${SITE} adresinde yer alan bu internet sitesi ${FIRMA} tarafından işletilmektedir. Siteyi kullanarak bu kullanım şartlarını kabul etmiş sayılırsınız.</p>

    <h2>2. Fiyat Teklifleri</h2>
    <p>Sitede, telefonda veya WhatsApp üzerinden verilen hurda fiyat aralıkları bilgilendirme amaçlıdır ve bağlayıcı değildir. Nihai fiyat, hurdanın adresinizde yerinde tartılıp incelenmesi sonrasında karşılıklı olarak netleştirilir.</p>

    <h2>3. Fikri Mülkiyet</h2>
    <p>Sitedeki metin, logo ve tasarım unsurları ${FIRMA}'a aittir; izinsiz kopyalanamaz veya çoğaltılamaz.</p>

    <h2>4. Sorumluluğun Sınırlandırılması</h2>
    <p>${FIRMA}, sitede yer alan bilgilerin güncelliği ve doğruluğu için makul özeni gösterir; ancak sitenin kesintisiz veya hatasız çalışacağını garanti etmez. Site üzerinden yönlendirilen üçüncü taraf hizmetlerinin (ör. WhatsApp, Google Haritalar) kendi kullanım şartları geçerlidir.</p>

    <h2>5. Değişiklikler</h2>
    <p>Bu kullanım şartları önceden bildirilmeksizin güncellenebilir; güncel sürüm bu sayfada yayımlanır.</p>

    <h2>6. Uygulanacak Hukuk</h2>
    <p>Bu kullanım şartlarından doğabilecek uyuşmazlıklarda Türk hukuku uygulanır; Bursa mahkemeleri ve icra daireleri yetkilidir.</p>

    <h2>7. İletişim</h2>
    <p>Sorularınız için <a href="mailto:${EMAIL}">${EMAIL}</a> veya <a href="tel:${TEL_HREF}">${TEL_DISPLAY}</a> üzerinden bize ulaşabilirsiniz.</p>
  </div></section>`
});

/* ---- 21. 404 ---- */
pages.push({
  slug: '404.html', noindex: true,
  title: 'Sayfa Bulunamadı | Özari Hurda Metal',
  desc: 'Aradığınız sayfa bulunamadı. Ana sayfaya dönerek hizmetlerimizi inceleyebilirsiniz.',
  html: `<section class="phero" style="padding:110px 0;text-align:center">
    <div class="container">
      <div style="font-size:6rem;font-weight:800;color:#f7901e;line-height:1">404</div>
      <h1>Sayfa Bulunamadı</h1>
      <p style="margin:0 auto 30px">Aradığınız sayfa taşınmış ya da hiç var olmamış olabilir. Aşağıdaki bağlantılardan devam edebilirsiniz.</p>
      <div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap">
        <a href="index.html" class="btn btn-primary btn-lg">Ana Sayfaya Dön</a>
        <a href="tel:${TEL_HREF}" class="btn btn-ghost btn-lg">${TEL_ICON} Bizi Arayın</a>
      </div>
    </div>
  </section>`
});

/* ---------- ÜRET ---------- */
let count = 0;
for (const p of pages) {
  const htmlOut = head(p) + HEADER + p.html + FOOTER;
  fs.writeFileSync(path.join(OUT, p.slug), htmlOut, 'utf8');
  count++;
  console.log('✓ ' + p.slug);
}
console.log('\\nToplam ' + count + ' sayfa oluşturuldu.');
