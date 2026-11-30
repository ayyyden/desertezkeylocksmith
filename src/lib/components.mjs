import { site, generalFaqs } from '../data/site.mjs';
import { services, kinds } from '../data/services.mjs';
import { cities } from '../data/cities.mjs';
import { esc, img, tel, sms, phoneText, hasPhone } from './util.mjs';

const svg = (d, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const icon = {
  phone: svg('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>'),
  text: svg('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),
  mail: svg('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>'),
  menu: svg('<path d="M4 6h16M4 12h16M4 18h16"/>'),
  check: svg('<path d="M20 6 9 17l-5-5"/>'),
  shield: svg('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>'),
  id: svg('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M15 8h2M15 12h2M7 16h10"/>'),
  tag: svg('<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7" cy="7" r="1.5"/>'),
  tool: svg('<path d="M14.7 6.3a4 4 0 0 0 5 5L22 13.6 13.6 22l-2.3-2.3a4 4 0 0 0-5-5L4 12.4 12.4 4z"/>'),
  van: svg('<path d="M3 17h1m16 0h1M3 17V7a2 2 0 0 1 2-2h9v12M14 9h4l3 4v4h-2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>'),
  pin: svg('<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>'),
  clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  car: svg('<path d="M5 17H3v-5l2-5h14l2 5v5h-2"/><path d="M3 12h18"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>'),
  home: svg('<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>'),
  business: svg('<path d="M3 21h18M5 21V7l7-4 7 4v14"/><path d="M9 21v-5h6v5M9 10h.01M15 10h.01"/>'),
  safe: svg('<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="12" cy="12" r="4"/><path d="M12 8v1M12 15v1M8 12h1M15 12h1M3 8h1M3 16h1"/>'),
  arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
};

export const callButtons = (big = false) => `<div class="actions">
  <a class="btn btn--primary${big ? ' btn--lg' : ''}" href="${tel}">${icon.phone}<span>Call ${esc(phoneText)}</span></a>
  <a class="btn btn--ghost${big ? ' btn--lg' : ''}" href="${sms}">${icon.text}<span>Text us</span></a>
</div>`;

export const statusLine = () => `<p class="status status--hero" data-status><span class="dot" aria-hidden="true"></span><span data-status-text>${esc(site.hoursText)}</span></p>`;

export const crumbs = (items) => `<nav class="crumbs wrap" aria-label="Breadcrumb"><ol>${items.map((it, i) => i === items.length - 1
  ? `<li aria-current="page">${esc(it.name)}</li>`
  : `<li><a href="${it.href}">${esc(it.name)}</a></li>`).join('')}</ol></nav>`;

// "What's locked?" tabbed picker. Without JS every panel shows, stacked.
export function picker(citySlug = null) {
  const href = (s) => citySlug ? `/${citySlug}/${s.slug}/` : `/services/${s.slug}/`;
  return `<section class="section picker" aria-labelledby="picker-h">
  <div class="wrap">
    <h2 id="picker-h" class="h2">What’s locked?</h2>
    <div class="tabs" role="tablist" aria-label="Choose what you need help with" data-tabs hidden>
      ${kinds.map((k, i) => `<button type="button" role="tab" id="tab-${k.id}" aria-controls="panel-${k.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${icon[k.id]}<span>${k.label}</span></button>`).join('')}
    </div>
    ${kinds.map((k) => {
      const list = k.list.map((slug) => services.find((s) => s.slug === slug));
      return `<div class="panel" role="tabpanel" id="panel-${k.id}" aria-labelledby="tab-${k.id}">
        <p class="panel-sub">${esc(k.blurb)}</p>
        <ul class="svc-list">${list.map((s) => `<li><a class="svc" href="${href(s)}">
          ${img(s.image, '', { sizes: '(min-width: 1000px) 22vw, (min-width: 600px) 45vw, 100vw' })}
          <span class="svc-body"><strong>${esc(s.name)}</strong><span>${esc(s.short)}</span></span>
        </a></li>`).join('')}</ul>
      </div>`;
    }).join('')}
  </div>
</section>`;
}

// The valley west to east, as a route with stops.
export function route(current = null, linkTo = (c) => `/${c.slug}/`) {
  return `<ol class="route" aria-label="Cities we serve, west to east">
  ${cities.map((c) => `<li${c.slug === current ? ' aria-current="true"' : ''}><a href="${linkTo(c)}"><span class="stop" aria-hidden="true"></span><span class="route-name">${esc(c.name)}</span></a></li>`).join('')}
</ol>`;
}

export const steps = (list) => `<ol class="steps">${list.map(([t, d]) => `<li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol>`;

export const promises = () => `<ul class="promises">
  <li>${icon.tag}<div><strong>Free estimate on site</strong><span>We look at the job first and start only once you say yes. Nothing is added without your OK.</span></div></li>
  <li>${icon.tool}<div><strong>Least damage first</strong><span>We pick and bypass before we ever drill, and tell you first if we must.</span></div></li>
  <li>${icon.id}<div><strong>ID check, every time</strong><span>We only open what’s yours. It protects you as much as anyone.</span></div></li>
  <li>${icon.shield}<div><strong>${site.warrantyDays}-day workmanship warranty</strong><span>If something we did isn’t right, we come back and fix it.</span></div></li>
  ${site.license ? `<li>${icon.check}<div><strong>Licensed${site.insured ? ' and insured' : ''}</strong><span>California locksmith license ${esc(site.license)}.</span></div></li>` : ''}
</ul>`;

export function faqBlock(faqs, heading = 'Questions people ask') {
  return `<section class="section faq" aria-labelledby="faq-h">
  <div class="wrap narrow">
    <h2 id="faq-h" class="h2">${esc(heading)}</h2>
    <div class="faq-list">${faqs.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div>
  </div>
</section>`;
}
export const faqLd = (faqs) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });

// Text-us form: builds a text message on the visitor's phone. No server, nothing stored.
export function textForm(defaults = {}) {
  return `<form class="tform" data-textform data-phone="${hasPhone ? esc(site.phone.replace(/\D/g, '').slice(-10)) : ''}" data-email="${esc(site.email)}">
  <div class="field"><label for="tf-name">Your name</label><input id="tf-name" name="name" autocomplete="name" required></div>
  <div class="field"><label for="tf-need">What do you need?</label>
    <select id="tf-need" name="need">${services.map((s) => `<option${s.slug === defaults.service ? ' selected' : ''}>${esc(s.name)}</option>`).join('')}<option>Something else</option></select></div>
  <div class="field"><label for="tf-city">City</label>
    <select id="tf-city" name="city">${cities.map((c) => `<option${c.slug === defaults.city ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div>
  <div class="field field--wide"><label for="tf-msg">Details <span class="opt">(for a car: year, make and model)</span></label><textarea id="tf-msg" name="msg" rows="3"></textarea></div>
  <div class="field--wide tform-foot">
    <button class="btn btn--primary" type="submit">${icon.text}<span>Write my text</span></button>
    <p class="hint">This opens a text to us with your details filled in. You press send. Nothing is stored on this site.</p>
  </div>
</form>`;
}

export const ctaBand = (line = 'Locked out, lost a key, or need a lock changed?') => `<section class="cta" aria-labelledby="cta-h">
  <div class="wrap cta-grid">
    <div>
      <h2 id="cta-h" class="h2">${esc(line)}</h2>
      <p>Call or text and tell us what’s going on. You get a free estimate on site before any work starts.</p>
      ${statusLine()}
    </div>
    ${callButtons(true)}
  </div>
</section>`;

export const generalFaqList = generalFaqs;
