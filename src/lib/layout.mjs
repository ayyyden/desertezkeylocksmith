import { site } from '../data/site.mjs';
import { cities } from '../data/cities.mjs';
import { services } from '../data/services.mjs';
import { esc, phoneText, tel, sms, hasPhone, ogImage } from './util.mjs';
import { icon } from './components.mjs';

const fontHref = 'https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600&family=Barlow+Semi+Condensed:ital,wght@0,600;0,700;1,700;1,800&display=swap';

export const businessLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Locksmith',
  '@id': `${site.url}/#business`,
  name: site.name,
  url: site.url + '/',
  logo: `${site.url}/assets/img/logo-480.png`,
  image: ogImage('hero-van'),
  ...(hasPhone ? { telephone: site.phone } : {}),
  ...(site.email ? { email: site.email } : {}),
  description: 'Mobile locksmith for cars, homes and businesses in the Coachella Valley, from Desert Hot Springs to Coachella.',
  address: { '@type': 'PostalAddress', addressRegion: 'CA', addressCountry: 'US' },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  areaServed: cities.map((c) => ({ '@type': 'City', name: `${c.name}, CA` })),
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
    opens: site.hours.open, closes: site.hours.close,
  }],
  hasOfferCatalog: {
    '@type': 'OfferCatalog', name: 'Locksmith services',
    itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: `${site.url}/services/${s.slug}/` } })),
  },
  sameAs: [site.googleProfile, site.facebook, site.instagram].filter(Boolean),
});

const nav = [
  ['/services/', 'Services'],
  ['/areas/', 'Service areas'],
  ['/blog/', 'Blog'],
  ['/about/', 'About'],
  ['/contact/', 'Contact'],
];

const header = (path) => `<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <div class="wrap top-row">
    <a class="brand" href="/" aria-label="${esc(site.name)} home">
      <picture><source srcset="/assets/img/logo-240.webp 1x, /assets/img/logo-480.webp 2x" type="image/webp"><img src="/assets/img/logo-240.png" width="240" height="117" alt="${esc(site.name)}"></picture>
    </a>
    <nav class="nav" aria-label="Main">
      <ul>${nav.map(([h, t]) => `<li><a href="${h}"${path.startsWith(h) ? ' aria-current="page"' : ''}>${t}</a></li>`).join('')}</ul>
    </nav>
    <div class="top-call">
      <span class="status" data-status><span class="dot" aria-hidden="true"></span><span data-status-text>${esc(site.hoursText)}</span></span>
      <a class="btn btn--primary" href="${tel}">${icon.phone}<span>${esc(phoneText)}</span></a>
    </div>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mnav" data-menu>${icon.menu}<span>Menu</span></button>
  </div>
  <nav id="mnav" class="mnav" aria-label="Main" hidden>
    <ul>${nav.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul>
  </nav>
</header>`;

const footer = () => `<footer class="foot">
  <div class="wrap foot-grid">
    <div class="foot-brand">
      <img src="/assets/img/logo-240.png" width="200" height="98" alt="" loading="lazy">
      <p>Mobile locksmith for cars, homes and businesses, from Desert Hot Springs to Coachella.</p>
      <p class="foot-contact"><a href="${tel}">${icon.phone}<span>${esc(phoneText)}</span></a>${site.email ? `<a href="mailto:${esc(site.email)}">${icon.mail}<span>${esc(site.email)}</span></a>` : ''}</p>
      <p>${esc(site.hoursText)}<br>${esc(site.closedText)}</p>
      ${site.license ? `<p>California locksmith license ${esc(site.license)}</p>` : ''}
    </div>
    <div>
      <h2 class="foot-h">Services</h2>
      <ul>${services.map((s) => `<li><a href="/services/${s.slug}/">${esc(s.name)}</a></li>`).join('')}</ul>
    </div>
    <div>
      <h2 class="foot-h">Cities we serve</h2>
      <ul>${cities.map((c) => `<li><a href="/${c.slug}/">${esc(c.name)}</a></li>`).join('')}</ul>
    </div>
    <div>
      <h2 class="foot-h">Company</h2>
      <ul>
        <li><a href="/about/">About us</a></li>
        <li><a href="/blog/">Blog</a></li>
        <li><a href="/contact/">Contact</a></li>
        ${site.googleProfile ? `<li><a href="${esc(site.googleProfile)}" rel="noopener">Google reviews</a></li>` : ''}
        <li><a href="/privacy/">Privacy</a></li>
      </ul>
    </div>
  </div>
  <div class="wrap foot-base"><p>© ${new Date().getFullYear()} ${esc(site.name)}. We check ID before every opening.</p></div>
</footer>
<div class="callbar" role="region" aria-label="Contact us">
  <a class="btn btn--primary" href="${tel}">${icon.phone}<span>Call</span></a>
  <a class="btn btn--ghost" href="${sms}">${icon.text}<span>Text us</span></a>
</div>`;

/**
 * @param {{path:string,title:string,description:string,body:string,ld?:object[],image?:string,bodyClass?:string,type?:string,noindex?:boolean}} o
 */
export function page(o) {
  const canonical = site.url + o.path;
  const ld = [businessLd(), ...(o.ld || [])];
  const image = ogImage(o.image || 'hero-van');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.description)}">
<link rel="canonical" href="${canonical}">
${o.noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<meta property="og:type" content="${o.type || 'website'}">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(o.title)}">
<meta property="og:description" content="${esc(o.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${image}">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0E2454">
<meta name="geo.region" content="US-CA">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${fontHref}">
<link rel="stylesheet" href="/assets/css/site.css?v=${o.version}">
${ld.map((x) => `<script type="application/ld+json">${JSON.stringify(x)}</script>`).join('\n')}
</head>
<body class="${o.bodyClass || ''}">
${header(o.path)}
<main id="main">
${o.body}
</main>
${footer()}
<script src="/assets/js/site.js?v=${o.version}" defer></script>
</body>
</html>
`;
}
