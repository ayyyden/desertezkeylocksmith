// Static site generator for desertezkeylocksmith.com. No dependencies: `node build.mjs` writes ./dist.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { site, brands, carMakes, generalFaqs } from './src/data/site.mjs';
import { services, kinds } from './src/data/services.mjs';
import { cities } from './src/data/cities.mjs';
import { posts as allPosts } from './src/data/posts.mjs';
import west from './src/data/local-west.mjs';
import mid from './src/data/local-mid.mjs';
import east from './src/data/local-east.mjs';
import { ROOT, esc, img, md, fmtDate, hasPhone, wordCount } from './src/lib/util.mjs';
import { page as layout } from './src/lib/layout.mjs';
import { icon, callButtons, statusLine, crumbs, picker, route, steps, promises, faqBlock, faqLd, textForm, ctaBand } from './src/lib/components.mjs';

const DIST = path.join(ROOT, 'dist');
const local = { ...west, ...mid, ...east };
const today = process.env.BUILD_DATE || new Date().toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });
const posts = allPosts.filter((p) => p.date <= today).sort((a, b) => b.date.localeCompare(a.date));

fs.rmSync(DIST, { recursive: true, force: true });
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const version = crypto.createHash('md5').update(read('src/assets/css/site.css') + read('src/assets/js/site.js')).digest('hex').slice(0, 8);

const sitemap = [];
const report = [];
function emit(route, html, { priority = 0.6, words = true } = {}) {
  const file = route.endsWith('.html') ? path.join(DIST, route) : path.join(DIST, route, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  if (!route.endsWith('.html')) {
    sitemap.push({ loc: site.url + route, priority });
    if (words) report.push({ route, words: wordCount(html.split('<main id="main">')[1].split('</main>')[0]) });
  }
}
const page = (o) => layout({ ...o, version });
const svc = (slug) => services.find((s) => s.slug === slug);
const city = (slug) => cities.find((c) => c.slug === slug);
const crumbLd = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: site.url + it.href })) });
const listJoin = (arr) => arr.length < 2 ? arr.join('') : `${arr.slice(0, -1).join(', ')} and ${arr.at(-1)}`;
const clip = (s, n = 155) => s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)).replace(/[,.;:]$/, '') + '…';
const localFor = (c, s) => c[s.kind === 'safe' ? 'home' : s.kind];
const cityImage = { cabazon: 'hot-car', 'desert-hot-springs': 'house-lockout', 'palm-springs': 'hero-van', 'cathedral-city': 'key-cutting', 'rancho-mirage': 'handover', 'thousand-palms': 'commercial', 'palm-desert': 'smart-lock', 'bermuda-dunes': 'rekey', 'la-quinta': 'lock-install', indio: 'key-programming', coachella: 'ignition-repair' };

const pageHead = ({ h1, lead, image, alt, crumbItems, extra = '' }) => `${crumbs(crumbItems)}
<section class="phead">
  <div class="wrap phead-grid">
    <div class="phead-copy">
      <h1 class="display">${esc(h1)}</h1>
      ${lead.map((p) => `<p class="lede">${esc(p)}</p>`).join('')}
      ${callButtons()}
      ${statusLine()}
      ${extra}
    </div>
    <figure class="phead-photo">${img(image, alt, { eager: true, sizes: '(min-width: 1000px) 44vw, 100vw' })}</figure>
  </div>
</section>`;

/* ---------------- Home ---------------- */
function home() {
  const body = `
<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <h1 class="display">Locked out? We’ll come to you.</h1>
      <p class="lede">Desert EZ Key is a mobile locksmith for cars, homes and businesses across the Coachella Valley, from Desert Hot Springs to Coachella. Lockouts, lost car keys, spares, fobs, rekeys and new locks, done where you are.</p>
      ${callButtons(true)}
      ${statusLine()}
    </div>
    <figure class="hero-photo">${img('hero-van', 'Desert EZ Key technician next to an open work van with a key cutting machine on a Palm Springs street', { eager: true, sizes: '(min-width: 1000px) 50vw, 100vw' })}</figure>
  </div>
</section>
${picker()}
<section class="section how" aria-labelledby="how-h">
  <div class="wrap">
    <h2 id="how-h" class="h2">How a call with us goes</h2>
    ${steps([
      ['Call or text', 'Tell us what’s locked and where. For a car, the year, make and model.'],
      ['Get the price first', 'You hear the full price before we drive out. No surprises at the door.'],
      ['We come to you', 'A van stocked with keys, locks, a key machine and programmers. We check ID, then get to work.'],
      ['Done and tested', 'Every lock and key is tested in front of you before we leave.'],
    ])}
  </div>
</section>
<section class="section why" aria-labelledby="why-h">
  <div class="wrap why-grid">
    <figure class="why-photo">${img('handover', 'Locksmith handing new house keys to a smiling couple at their desert home', { sizes: '(min-width: 1000px) 42vw, 100vw' })}</figure>
    <div>
      <h2 id="why-h" class="h2">Straight answers, careful work</h2>
      <p>Most locksmith calls happen on a bad day. We keep it simple: a real price on the phone, a careful opening that doesn’t wreck your door or car, and honest advice, like when a $3 battery or a rekey will do instead of a new lock.</p>
      ${promises()}
    </div>
  </div>
</section>
<section class="section area" aria-labelledby="area-h">
  <div class="wrap">
    <div class="split-head">
      <h2 id="area-h" class="h2">From Desert Hot Springs to Coachella</h2>
      <p class="muted">Ten towns along the I-10 and Highway 111, plus Cabazon in the pass. Pick yours for local service details.</p>
    </div>
    ${route()}
  </div>
</section>
<section class="section brands" aria-labelledby="brands-h">
  <div class="wrap brands-grid">
    <div>
      <h2 id="brands-h" class="h3">Locks we work on</h2>
      <p class="chips">${brands.map((b) => `<span>${esc(b)}</span>`).join('')}</p>
    </div>
    <div>
      <h2 class="h3">Car keys we cut and program</h2>
      <p class="chips">${carMakes.map((b) => `<span>${esc(b)}</span>`).join('')}<span>and more</span></p>
      <p class="small muted">Not sure about your car? Tell us the year, make and model and we’ll say on the phone.</p>
    </div>
  </div>
</section>
${posts.length ? `<section class="section latest" aria-labelledby="latest-h">
  <div class="wrap">
    <div class="split-head"><h2 id="latest-h" class="h2">From the blog</h2><a class="more" href="/blog/">All articles ${icon.arrow}</a></div>
    <ul class="posts">${posts.slice(0, 3).map(postCard).join('')}</ul>
  </div>
</section>` : ''}
${faqBlock(generalFaqs)}
${ctaBand()}`;
  emit('/', page({
    path: '/', bodyClass: 'is-home',
    title: 'Desert EZ Key Locksmith | Mobile Locksmith in the Coachella Valley',
    description: 'Mobile locksmith from Desert Hot Springs to Coachella. Car and house lockouts, lost car keys, spare keys and fobs, rekeys and new locks. Price before we drive out.',
    body, ld: [faqLd(generalFaqs)],
  }), { priority: 1 });
}

/* ---------------- Services ---------------- */
function servicesIndex() {
  const items = [{ name: 'Home', href: '/' }, { name: 'Services', href: '/services/' }];
  const body = `${crumbs(items)}
<section class="phead phead--plain"><div class="wrap narrow">
  <h1 class="display">Locksmith services</h1>
  <p class="lede">Everything we do, from a two-minute car lockout to rekeying an office. All of it mobile: we bring the tools and the parts to you, anywhere from Desert Hot Springs to Coachella.</p>
</div></section>
${kinds.map((k) => `<section class="section" aria-labelledby="k-${k.id}">
  <div class="wrap">
    <h2 id="k-${k.id}" class="h2">${icon[k.id]} ${esc(k.label)}</h2>
    <p class="muted">${esc(k.blurb)}</p>
    <ul class="svc-list">${k.list.map(svc).map((s) => `<li><a class="svc" href="/services/${s.slug}/">${img(s.image, '', { sizes: '(min-width: 1000px) 22vw, 100vw' })}<span class="svc-body"><strong>${esc(s.name)}</strong><span>${esc(s.short)}</span></span></a></li>`).join('')}</ul>
  </div>
</section>`).join('')}
${ctaBand()}`;
  emit('/services/', page({ path: '/services/', title: 'Locksmith Services in the Coachella Valley | Desert EZ Key', description: 'Car lockouts, lost car keys, spare keys and fobs, ignition repair, house lockouts, rekeying, lock changes, smart locks, commercial locks and safes. Mobile, valley-wide.', body, ld: [crumbLd(items)] }), { priority: 0.8 });
}

function serviceHub(s) {
  const items = [{ name: 'Home', href: '/' }, { name: 'Services', href: '/services/' }, { name: s.name, href: `/services/${s.slug}/` }];
  const faqs = [...s.faqs, generalFaqs[1], generalFaqs[2]];
  const body = `${pageHead({ h1: `${s.title} in the Coachella Valley`, lead: [s.intro[0]], image: s.image, alt: s.alt, crumbItems: items })}
<section class="section"><div class="wrap two-col">
  <div class="prose">
    <p>${esc(s.intro[1])}</p>
    <h2 class="h2">How it works</h2>
    ${steps(s.steps)}
  </div>
  <aside class="side">
    <div class="note"><h2 class="h3">${esc(s.adviceTitle)}</h2><p>${esc(s.advice)}</p></div>
    <div class="ready"><h2 class="h3">Have this ready</h2><ul>${s.ready.map((r) => `<li>${icon.check}<span>${esc(r)}</span></li>`).join('')}</ul></div>
  </aside>
</div></section>
<section class="section area" aria-labelledby="where-h"><div class="wrap">
  <h2 id="where-h" class="h2">${esc(s.name)} in your city</h2>
  <p class="muted">Local details, landmarks and questions for each town we cover.</p>
  ${route(null, (c) => `/${c.slug}/${s.slug}/`)}
</div></section>
<section class="section"><div class="wrap narrow">
  <h2 class="h2">Tell us what’s going on</h2>
  ${textForm({ service: s.slug })}
</div></section>
${faqBlock(faqs)}
${relatedBlock(s, null)}
${ctaBand()}`;
  const ld = [crumbLd(items), faqLd(faqs), {
    '@context': 'https://schema.org', '@type': 'Service', name: s.title, serviceType: s.name,
    provider: { '@id': `${site.url}/#business` }, areaServed: cities.map((c) => ({ '@type': 'City', name: `${c.name}, CA` })),
    description: s.intro[0], url: `${site.url}/services/${s.slug}/`,
  }];
  emit(`/services/${s.slug}/`, page({ path: `/services/${s.slug}/`, title: `${s.title} | Coachella Valley | Desert EZ Key`, description: clip(`${s.short} Mobile ${s.name.toLowerCase()} from Desert Hot Springs to Coachella. Price on the phone before we drive out.`), body, ld, image: s.image }), { priority: 0.8 });
}

function relatedBlock(s, c) {
  const base = c ? `/${c.slug}/` : '/services/';
  return `<section class="section related" aria-labelledby="rel-h"><div class="wrap">
  <h2 id="rel-h" class="h3">Related services${c ? ` in ${esc(c.name)}` : ''}</h2>
  <ul class="links">${s.related.map(svc).map((r) => `<li><a href="${base}${r.slug}/">${esc(r.name)}${c ? ` in ${esc(c.name)}` : ''}</a></li>`).join('')}</ul>
</div></section>`;
}

/* ---------------- Areas ---------------- */
function areasIndex() {
  const items = [{ name: 'Home', href: '/' }, { name: 'Service areas', href: '/areas/' }];
  const body = `${crumbs(items)}
<section class="phead phead--plain"><div class="wrap narrow">
  <h1 class="display">Where we work</h1>
  <p class="lede">We cover the Coachella Valley from Desert Hot Springs to Coachella, and Cabazon in the pass. That’s it: keeping the area tight is how we get to you quickly.</p>
</div></section>
<section class="section"><div class="wrap">
  ${route()}
  <ul class="area-cards">${cities.map((c) => `<li><a class="area-card" href="/${c.slug}/"><strong>${esc(c.name)}</strong><span>${esc(c.zips.join(', '))}</span><span class="muted">${esc(c.places.slice(0, 3).join(', '))}</span></a></li>`).join('')}</ul>
</div></section>
<section class="section"><div class="wrap narrow prose">
  <h2 class="h2">Outside these towns?</h2>
  <p>Our area runs from Cabazon in the west to Coachella in the east. If you’re not sure whether your address is in, text us the cross streets and we’ll tell you straight away.</p>
</div></section>
${ctaBand()}`;
  emit('/areas/', page({ path: '/areas/', title: 'Service Areas | Coachella Valley Mobile Locksmith | Desert EZ Key', description: 'Mobile locksmith service in Desert Hot Springs, Palm Springs, Cathedral City, Rancho Mirage, Thousand Palms, Palm Desert, Bermuda Dunes, La Quinta, Indio, Coachella and Cabazon.', body, ld: [crumbLd(items)] }), { priority: 0.8 });
}

function cityHub(c) {
  const items = [{ name: 'Home', href: '/' }, { name: 'Service areas', href: '/areas/' }, { name: c.name, href: `/${c.slug}/` }];
  const faqs = [...c.faqs, generalFaqs[0], generalFaqs[1], generalFaqs[2]];
  const group = (kind, title) => {
    const k = kinds.find((x) => x.id === kind);
    return `<div class="kind-block"><h3 class="h3">${icon[kind]} ${esc(title)}</h3><p>${esc(c[kind])}</p>
    <ul class="links">${k.list.map(svc).map((s) => `<li><a href="/${c.slug}/${s.slug}/">${esc(s.name)}</a></li>`).join('')}</ul></div>`;
  };
  const body = `${pageHead({ h1: `Locksmith in ${c.name}, CA`, lead: [c.intro], image: cityImage[c.slug], alt: `Desert EZ Key locksmith at work in ${c.name}`, crumbItems: items })}
${picker(c.slug)}
<section class="section"><div class="wrap">
  <h2 class="h2">Locksmith work in ${esc(c.name)}</h2>
  <div class="kinds">${group('car', 'Cars and trucks')}${group('home', 'Homes and rentals')}${group('business', 'Businesses and safes')}</div>
</div></section>
<section class="section area" aria-labelledby="cover-h"><div class="wrap two-col">
  <div>
    <h2 id="cover-h" class="h2">Where we go in ${esc(c.name)}</h2>
    <p>${esc(listJoin(c.places))}, and every street in between. ZIP ${c.zips.length > 1 ? 'codes' : 'code'} ${esc(listJoin(c.zips))}${c.unincorporated ? `, in unincorporated ${esc(c.county)}` : ''}.</p>
    <p class="muted">Close by, we also cover ${c.near.map(city).map((n) => `<a href="/${n.slug}/">${esc(n.name)}</a>`).join(', ')}.</p>
  </div>
  <div>${route(c.slug)}</div>
</div></section>
${promisesSection()}
${faqBlock(faqs, `Questions from ${c.name}`)}
${ctaBand(`Need a locksmith in ${c.name}?`)}`;
  const ld = [crumbLd(items), faqLd(faqs)];
  emit(`/${c.slug}/`, page({ path: `/${c.slug}/`, title: `Locksmith in ${c.name}, CA | Car, Home & Business | Desert EZ Key`.length > 66 ? `Locksmith in ${c.name}, CA | Desert EZ Key Locksmith` : `Locksmith in ${c.name}, CA | Car, Home & Business | Desert EZ Key`, description: clip(`Mobile locksmith in ${c.name}, CA: car and house lockouts, lost car keys, spare keys and fobs, rekeys and new locks. ${site.hoursText}.`), body, ld, image: cityImage[c.slug] }), { priority: 0.9 });
}

const promisesSection = () => `<section class="section why"><div class="wrap narrow"><h2 class="h2">How we work</h2>${promises()}</div></section>`;

/* ---------------- City × service ---------------- */
function combo(c, s) {
  const loc = local[c.slug]?.[s.slug];
  if (!loc) throw new Error(`Missing local text for ${c.slug}/${s.slug}`);
  const [lead, lq, la] = loc;
  const items = [{ name: 'Home', href: '/' }, { name: c.name, href: `/${c.slug}/` }, { name: s.name, href: `/${c.slug}/${s.slug}/` }];
  // Each city shows two of the service's three questions, rotating, plus its own local question.
  const ci = cities.indexOf(c);
  const faqs = [{ q: lq, a: la }, ...[0, 1, 2].filter((i) => i !== ci % 3).map((i) => s.faqs[i]), c.faqs[services.indexOf(s) % c.faqs.length]];
  const others = services.filter((x) => x.slug !== s.slug && !s.related.includes(x.slug));
  const body = `${pageHead({ h1: `${s.title} in ${c.name}, CA`, lead: [lead], image: s.image, alt: s.alt, crumbItems: items })}
<section class="section"><div class="wrap two-col">
  <div class="prose">
    <h2 class="h2">${esc(s.name)} around ${esc(c.name)}</h2>
    <p>${esc(localFor(c, s))}</p>
    <h2 class="h2">How it works in ${esc(c.name)}</h2>
    ${steps(s.steps)}
  </div>
  <aside class="side">
    <div class="note"><h2 class="h3">${esc(s.adviceTitle)}</h2><p>${esc(s.advice)}</p></div>
    <div class="ready"><h2 class="h3">Have this ready</h2><ul>${s.ready.map((r) => `<li>${icon.check}<span>${esc(r)}</span></li>`).join('')}</ul></div>
    <div class="where"><h2 class="h3">${icon.pin} Where we go</h2><p>${esc(listJoin(c.places.slice(0, 5)))}, and all of ${esc(c.name)} (${esc(c.zips.join(', '))}).</p></div>
  </aside>
</div></section>
<section class="section"><div class="wrap narrow">
  <h2 class="h2">Text us the details</h2>
  ${textForm({ service: s.slug, city: c.slug })}
</div></section>
${faqBlock(faqs)}
<section class="section related"><div class="wrap two-col">
  <div>
    <h2 class="h3">${esc(s.name)} nearby</h2>
    <ul class="links">${c.near.map(city).map((n) => `<li><a href="/${n.slug}/${s.slug}/">${esc(s.name)} in ${esc(n.name)}</a></li>`).join('')}</ul>
  </div>
  <div>
    <h2 class="h3">More in ${esc(c.name)}</h2>
    <ul class="links">${[...s.related.map(svc), ...others.slice(0, 3)].map((r) => `<li><a href="/${c.slug}/${r.slug}/">${esc(r.name)}</a></li>`).join('')}<li><a href="/${c.slug}/">All locksmith services in ${esc(c.name)}</a></li></ul>
  </div>
</div></section>
${ctaBand(`${s.name} in ${c.name}? Call or text.`)}`;
  const ld = [crumbLd(items), faqLd(faqs), {
    '@context': 'https://schema.org', '@type': 'Service', name: `${s.title} in ${c.name}, CA`, serviceType: s.name,
    provider: { '@id': `${site.url}/#business` }, areaServed: { '@type': 'City', name: `${c.name}, CA` },
    description: lead, url: `${site.url}/${c.slug}/${s.slug}/`,
  }];
  emit(`/${c.slug}/${s.slug}/`, page({ path: `/${c.slug}/${s.slug}/`, title: `${s.name} in ${c.name}, CA | Desert EZ Key${(s.name + c.name).length < 28 ? ' Locksmith' : ''}`, description: clip(lead), body, ld, image: s.image }), { priority: 0.7 });
}

/* ---------------- Blog ---------------- */
function postCard(p) {
  return `<li><a class="post-card" href="/blog/${p.slug}/">${img(p.image, '', { sizes: '(min-width: 1000px) 30vw, 100vw' })}<span class="post-body"><time datetime="${p.date}">${fmtDate(p.date)}</time><strong>${esc(p.title)}</strong><span>${esc(p.description)}</span></span></a></li>`;
}
function blogIndex() {
  const items = [{ name: 'Home', href: '/' }, { name: 'Blog', href: '/blog/' }];
  const body = `${crumbs(items)}
<section class="phead phead--plain"><div class="wrap narrow">
  <h1 class="display">Locks, keys and the desert</h1>
  <p class="lede">Practical advice from a Coachella Valley locksmith: what to do when you’re locked out, how car keys work, and how to keep locks working in the heat and wind. A new article every week.</p>
</div></section>
<section class="section"><div class="wrap"><ul class="posts">${posts.map(postCard).join('')}</ul></div></section>
${ctaBand()}`;
  emit('/blog/', page({ path: '/blog/', title: 'Locksmith Blog | Tips for the Coachella Valley | Desert EZ Key', description: 'Weekly advice from a Coachella Valley locksmith on lockouts, car keys and fobs, rekeying, smart locks and keeping locks working in desert heat and wind.', body, ld: [crumbLd(items)] }), { priority: 0.7 });
}
function post(p) {
  const items = [{ name: 'Home', href: '/' }, { name: 'Blog', href: '/blog/' }, { name: p.title, href: `/blog/${p.slug}/` }];
  const more = posts.filter((x) => x.slug !== p.slug).slice(0, 3);
  const body = `${crumbs(items)}
<article class="article">
  <header class="wrap narrow">
    <h1 class="display">${esc(p.title)}</h1>
    <p class="meta"><time datetime="${p.date}">${fmtDate(p.date)}</time> by ${esc(site.name)}</p>
  </header>
  <figure class="wrap narrow article-photo">${img(p.image, '', { eager: true, sizes: '(min-width: 800px) 760px, 100vw' })}</figure>
  <div class="wrap narrow prose">${md(p.body)}</div>
  <aside class="wrap narrow">
    <div class="note"><h2 class="h3">Services in this article</h2><ul class="links">${p.tags.map(svc).map((s) => `<li><a href="/services/${s.slug}/">${esc(s.name)}</a></li>`).join('')}</ul></div>
  </aside>
</article>
${more.length ? `<section class="section latest"><div class="wrap"><h2 class="h2">More articles</h2><ul class="posts">${more.map(postCard).join('')}</ul></div></section>` : ''}
${ctaBand()}`;
  const ld = [crumbLd(items), {
    '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.description,
    datePublished: p.date, dateModified: p.date, image: `${site.url}/assets/img/${p.image}.jpg`,
    author: { '@type': 'Organization', name: site.name, url: site.url }, publisher: { '@id': `${site.url}/#business` },
    mainEntityOfPage: `${site.url}/blog/${p.slug}/`,
  }];
  emit(`/blog/${p.slug}/`, page({ path: `/blog/${p.slug}/`, title: p.title.length > 52 ? p.title : `${p.title} | Desert EZ Key`, description: p.description, body, ld, image: p.image, type: 'article' }), { priority: 0.6 });
}

/* ---------------- Company ---------------- */
function about() {
  const items = [{ name: 'Home', href: '/' }, { name: 'About', href: '/about/' }];
  const body = `${pageHead({ h1: 'About Desert EZ Key Locksmith', lead: ['We’re a local, mobile locksmith based in the Coachella Valley. One van, stocked with the keys, locks, key machines and programmers to finish most jobs on the first visit, wherever you are between Desert Hot Springs and Coachella.'], image: 'hero-van', alt: 'Desert EZ Key work van with key cutting machine and key blanks', crumbItems: items })}
<section class="section"><div class="wrap narrow prose">
  <h2 class="h2">Why “EZ”</h2>
  <p>Because getting help with a lock should be easy. You call or text, you get a real price before we drive out, and we show up with what’s needed. When a cheaper fix will do, like a fob battery, a rekey instead of new locks, or a strike plate adjustment instead of a new deadbolt, we tell you.</p>
  <h2 class="h2">What we won’t do</h2>
  <ul>
    <li>Quote a low price on the phone and add fees at the door</li>
    <li>Drill a lock that can be picked</li>
    <li>Open anything without checking it belongs to you</li>
    <li>Sell you hardware you don’t need</li>
  </ul>
  <h2 class="h2">Hours</h2>
  <p>${esc(site.hoursText)}. ${esc(site.closedText)}. Text us any time, and outside our hours we reply first thing the next working morning.</p>
</div></section>
${promisesSection()}
<section class="section area"><div class="wrap"><h2 class="h2">Where we work</h2>${route()}</div></section>
${ctaBand()}`;
  emit('/about/', page({ path: '/about/', title: 'About Us | Desert EZ Key Locksmith, Coachella Valley', description: 'A local mobile locksmith serving the Coachella Valley from Desert Hot Springs to Coachella. Real prices before we drive out, careful work, and ID checks every time.', body, ld: [crumbLd(items)] }), { priority: 0.5 });
}

function contact() {
  const items = [{ name: 'Home', href: '/' }, { name: 'Contact', href: '/contact/' }];
  const body = `${crumbs(items)}
<section class="phead phead--plain"><div class="wrap narrow">
  <h1 class="display">Call or text us</h1>
  <p class="lede">The fastest way to get help is a call. Texting works too, and a photo of the lock or key helps us give you an exact price.</p>
  ${callButtons(true)}
  ${statusLine()}
</div></section>
<section class="section"><div class="wrap two-col">
  <div>
    <h2 class="h2">Send us the details</h2>
    ${textForm()}
  </div>
  <aside class="side">
    <div class="note"><h2 class="h3">${icon.clock} Hours</h2><p>${esc(site.hoursText)}<br>${esc(site.closedText)}</p></div>
    <div class="note"><h2 class="h3">${icon.van} Service area</h2><p>${esc(listJoin(cities.map((c) => c.name)))}. We come to you; there’s no shop to visit.</p></div>
    ${site.email ? `<div class="note"><h2 class="h3">${icon.mail} Email</h2><p><a href="mailto:${esc(site.email)}">${esc(site.email)}</a></p></div>` : ''}
  </aside>
</div></section>`;
  emit('/contact/', page({ path: '/contact/', title: 'Contact Desert EZ Key Locksmith | Call or Text', description: 'Call or text Desert EZ Key Locksmith for car and house lockouts, car keys, rekeys and new locks anywhere from Desert Hot Springs to Coachella.', body, ld: [crumbLd(items)] }), { priority: 0.6 });
}

function privacy() {
  const body = `<section class="phead phead--plain"><div class="wrap narrow prose">
  <h1 class="display">Privacy</h1>
  <p>This website doesn’t use cookies, ad trackers or analytics, and it doesn’t store anything you type. The “Write my text” form only opens a text message on your own phone with your details filled in. You decide whether to send it.</p>
  <p>When you call or text us, we use your name, number and address only to do the job you asked for and to send you a receipt. We don’t sell or share it. Card payments are handled by our payment processor; we never see or store full card numbers.</p>
  <p>The page loads fonts from Google Fonts, which receives your IP address the way any web request does.</p>
  <p>Questions? <a href="/contact/">Contact us</a>.</p>
</div></section>`;
  emit('/privacy/', page({ path: '/privacy/', title: 'Privacy | Desert EZ Key Locksmith', description: 'How Desert EZ Key Locksmith handles your information. No tracking on this site.', body }), { priority: 0.2, words: false });
}

function notFound() {
  const body = `<section class="phead phead--plain"><div class="wrap narrow">
  <h1 class="display">That page is locked. Or missing.</h1>
  <p class="lede">The page you’re after isn’t here. Try one of these, or call us.</p>
  <ul class="links"><li><a href="/">Home</a></li><li><a href="/services/">Services</a></li><li><a href="/areas/">Service areas</a></li><li><a href="/contact/">Contact</a></li></ul>
  ${callButtons()}
</div></section>`;
  emit('/404.html', page({ path: '/404.html', title: 'Page not found | Desert EZ Key Locksmith', description: 'Page not found.', body, noindex: true }));
}

/* ---------------- Run ---------------- */
home();
servicesIndex();
services.forEach(serviceHub);
areasIndex();
cities.forEach(cityHub);
for (const c of cities) for (const s of services) combo(c, s);
blogIndex();
posts.forEach(post);
about();
contact();
privacy();
notFound();

// Static files
fs.cpSync(path.join(ROOT, 'src/assets'), path.join(DIST, 'assets'), { recursive: true, filter: (f) => !f.endsWith('manifest.json') });
fs.cpSync(path.join(ROOT, 'src/static'), DIST, { recursive: true });
fs.writeFileSync(path.join(DIST, 'CNAME'), new URL(site.url).hostname + '\n');
fs.writeFileSync(path.join(DIST, '.nojekyll'), '');
fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
fs.writeFileSync(path.join(DIST, 'site.webmanifest'), JSON.stringify({ name: site.name, short_name: site.short, start_url: '/', display: 'browser', theme_color: '#0E2454', background_color: '#ffffff', icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }] }));
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${today}</lastmod><priority>${u.priority}</priority></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(DIST, 'llms.txt'), `# ${site.name}

> Mobile locksmith for cars, homes and businesses in the Coachella Valley, California, from Desert Hot Springs to Coachella, plus Cabazon. ${site.hoursText}; ${site.closedText.toLowerCase()}.${hasPhone ? ` Phone: ${site.phone}.` : ''}

## Services
${services.map((s) => `- [${s.name}](${site.url}/services/${s.slug}/): ${s.short}`).join('\n')}

## Cities
${cities.map((c) => `- [${c.name}](${site.url}/${c.slug}/) (${c.zips.join(', ')})`).join('\n')}

## Articles
${posts.map((p) => `- [${p.title}](${site.url}/blog/${p.slug}/)`).join('\n')}
`);

// Report
const words = report.map((r) => r.words);
const thin = report.filter((r) => r.words < 450);
console.log(`Built ${sitemap.length} pages into dist/ (${posts.length}/${allPosts.length} posts live as of ${today}).`);
console.log(`Words per page: min ${Math.min(...words)}, median ${words.sort((a, b) => a - b)[Math.floor(words.length / 2)]}, max ${Math.max(...words)}.`);
if (thin.length) console.log(`Under 450 words: ${thin.map((t) => `${t.route} (${t.words})`).join(', ')}`);
if (!hasPhone) console.warn('\n!! No phone number set in src/data/site.mjs. Call buttons show a placeholder.\n');
if (!site.license) console.warn('!! No license number set in src/data/site.mjs. California requires it on locksmith advertising.\n');
