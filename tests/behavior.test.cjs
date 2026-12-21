const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

class Element {
  constructor() {
    this.dataset = {};
    this.attributes = {};
    this.listeners = {};
    this.children = [];
    this.style = {};
    this.paused = true;
    this.classList = {
      values: new Set(),
      add(value) { this.values.add(value); },
      remove(value) { this.values.delete(value); },
      toggle(value, enabled) { if (enabled) this.values.add(value); else this.values.delete(value); },
      contains(value) { return this.values.has(value); }
    };
  }
  setAttribute(name, value) { this.attributes[name] = value; }
  addEventListener(name, callback) { this.listeners[name] = callback; }
  append(child) { this.children.push(child); }
  contains(target) { return target === this; }
  scrollIntoView(options) { this.scrollOptions = options; }
  showModal() { this.open = true; }
  close() { this.open = false; }
  click() { this.clicked = true; }
  play() { this.paused = false; this.listeners.play?.(); return Promise.resolve(); }
  pause() { this.paused = true; this.listeners.pause?.(); }
  remove() { this.removed = true; }
}
const root = path.resolve(__dirname, '..');
const elements = new Map();
const select = (selector) => {
  if (!elements.has(selector)) elements.set(selector, new Element());
  return elements.get(selector);
};
const windowListeners = {};
const documentListeners = {};
const timeouts = [];
const document = {
  querySelector: select,
  querySelectorAll: () => [],
  getElementById: (identifier) => select(`#${identifier}`),
  createElement: () => new Element(),
  body: new Element(),
  documentElement: { scrollHeight: 5000 },
  addEventListener: (name, callback) => { documentListeners[name] = callback; }
};
const context = vm.createContext({
  document, Date, TextEncoder, Blob, URL, URLSearchParams, performance: { now: () => 100 },
  window: {
    navigator: { userAgent: 'Desktop browser', maxTouchPoints: 0 },
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    setInterval() {}, setTimeout(callback, delay) { timeouts.push({ callback, delay }); }, cancelAnimationFrame() {}, requestAnimationFrame() { return 1; },
    addEventListener: (name, callback) => { windowListeners[name] = callback; },
    scrollX: 0, scrollY: 0, innerHeight: 800, scrollBy() {},
    scrollTo(options) { this.scrollOptions = options; this.scrollX = options.left; this.scrollY = options.top; }
  }
});
vm.runInContext(fs.readFileSync(path.join(root, 'config.js'), 'utf8'), context);
vm.runInContext(fs.readFileSync(path.join(root, 'app.js'), 'utf8'), context);
const evaluate = (source) => vm.runInContext(source, context);

const before = JSON.parse(JSON.stringify(evaluate("countdownParts(new Date('2027-01-02T01:27:56Z').getTime())")));
assert.deepEqual(before, { days: 1, hours: 2, minutes: 2, seconds: 4 });
const after = JSON.parse(JSON.stringify(evaluate("countdownParts(new Date('2027-01-04T00:00:00Z').getTime())")));
assert.deepEqual(after, { days: 0, hours: 0, minutes: 0, seconds: 0 });

const cells = select('#calendarDays').children;
assert.equal(cells.length, 35);
assert.equal(cells[4].textContent, 1);
assert.equal(cells[6].textContent, 3);
assert.equal(cells[6].className, 'selected');
assert.equal(cells[34].textContent, 31);

const music = select('#weddingMusic');
const soundToggle = select('#soundToggle');
assert.equal(music.src, 'music/le-duong-music.m4a');
assert.equal(music.loop, true);
assert.equal(soundToggle.attributes['aria-pressed'], 'false');
assert.ok(soundToggle.innerHTML.includes('data-lucide="music-2"'));
context.window.scrollY = 800;
select('.hero__photo').style.opacity = '0';
select('#startInvitation').listeners.click();
assert.equal(context.window.scrollY, 0);
assert.equal(context.window.scrollOptions.behavior, 'instant');
assert.equal(select('.hero__photo').style.opacity, '1');
assert.equal(select('#opening').classList.contains('is-opening'), true);
assert.equal(music.paused, false);
timeouts.find((timer) => timer.delay === 1900).callback();
assert.equal(select('#opening').classList.contains('is-open'), true);
assert.equal(select('#home').scrollOptions, undefined);
assert.equal(select('#countdown').scrollOptions, undefined);
assert.equal(select('#scrollToggle').attributes['aria-pressed'], 'true');
assert.equal(music.paused, false);
assert.equal(soundToggle.attributes['aria-pressed'], 'true');
assert.ok(soundToggle.innerHTML.includes('data-lucide="music-2"'));
soundToggle.listeners.click();
assert.equal(music.paused, true);
assert.equal(soundToggle.attributes['aria-pressed'], 'false');
soundToggle.listeners.click();
assert.equal(music.paused, false);
assert.equal(soundToggle.attributes['aria-pressed'], 'true');

const googleCalendar = new URL(evaluate('googleCalendarUrl()'));
assert.equal(googleCalendar.origin, 'https://calendar.google.com');
assert.equal(googleCalendar.searchParams.get('text'), 'Wedding Reception · Minh Tuấn & Minh Tâm');
assert.equal(googleCalendar.searchParams.get('dates'), '20270103T030000Z/20270103T063000Z');
assert.equal(googleCalendar.searchParams.get('location'), 'Pho Moi Restaurant, Tinh Yeu Street · Tu Ky Commune · Hai Phong City');
assert.ok(googleCalendar.searchParams.get('details').includes('Guest arrival and photos at 10:00'));
assert.ok(googleCalendar.searchParams.get('details').includes('reception begins at 10:30'));

select('#openInvitation').listeners.click();
assert.equal(select('#countdown').scrollOptions, undefined);
assert.equal(select('#rsvpForm').scrollOptions.behavior, 'smooth');
assert.equal(select('#scrollToggle').attributes['aria-pressed'], 'false');
select('#openGroomGiftHero').listeners.click();
assert.equal(select('#giftTitle').scrollOptions.behavior, 'smooth');
assert.equal(select('#groomGiftDialog').open, undefined);
select('#groomGiftDialog').close();
assert.equal(music.paused, false);
assert.equal(select('#hearts').children.length, 0);
select('#scrollToggle').listeners.click();
assert.equal(select('#scrollToggle').attributes['aria-pressed'], 'true');
select('#scrollToggle').listeners.click();
assert.equal(select('#scrollToggle').attributes['aria-pressed'], 'false');
windowListeners.wheel();
assert.equal(select('#scrollToggle').attributes['aria-pressed'], 'false');
select('#saveDate').listeners.click();
assert.ok(document.body.children.at(-1).clicked);
assert.ok(document.body.children.at(-1).href.startsWith('https://calendar.google.com/calendar/render?'));
assert.equal(document.body.children.at(-1).target, '_blank');
context.window.navigator.userAgent = 'iPhone';
select('#saveDate').listeners.click();
assert.ok(document.body.children.at(-1).clicked);
assert.equal(document.body.children.at(-1).href, googleCalendar.href);
context.window.navigator.userAgent = 'Android';
select('#saveDate').listeners.click();
assert.equal(document.body.children.at(-1).href, googleCalendar.href);
context.window.navigator.userAgent = 'Macintosh';
context.window.navigator.maxTouchPoints = 5;
select('#saveDate').listeners.click();
assert.equal(document.body.children.at(-1).href, googleCalendar.href);

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
select('#scrollToggle').listeners.click();
assert.equal(select('#scrollToggle').attributes['aria-pressed'], 'true');
select('#openGroomGift').listeners.click();
assert.equal(select('#groomGiftDialog').open, true);
assert.equal(select('#scrollToggle').attributes['aria-pressed'], 'false');
assert.ok(html.includes('images/QR/groom-solana-qr.jpg'));
assert.ok(html.includes('5kvb1eU3LSC1SSsoet2cQc3txPje43ML3LQGpMcCZ3ZN'));
assert.ok(html.includes('id="copyGroomSolanaAddress"'));
select('#groomGiftDialog').close();
select('#openBrideGift').listeners.click();
assert.equal(select('#brideGiftDialog').open, true);
assert.ok(html.includes('images/QR/bride-qr.jpg'));
assert.ok(html.includes('<h2 id="giftTitle">A little wedding gift</h2>'));
assert.ok(html.includes('images/wedding-ring-icon.png'));
assert.ok(fs.existsSync(path.join(root, 'images/wedding-ring-icon.png')));
assert.ok(html.includes('images/wedding-gift-icon.png'));
assert.ok(fs.existsSync(path.join(root, 'images/wedding-gift-icon.png')));
assert.ok(html.indexOf('id="galleryCarousel"') < html.indexOf('id="giftTitle"'));
assert.ok(fs.existsSync(path.join(root, 'images/QR/groom-solana-qr.jpg')));
assert.ok(fs.existsSync(path.join(root, 'images/QR/bride-qr.jpg')));
assert.equal((html.match(/>WEDDING INVITATION</g) || []).length, 3);
assert.ok(html.includes('id="countdown"'));
assert.equal((html.match(/class="countdown__separator"/g) || []).length, 3);
assert.ok(html.indexOf('id="countdownLabel"') < html.indexOf('id="familyPortraitsTitle"'));
assert.ok(html.indexOf('id="home"') < html.indexOf('id="countdownLabel"'));
assert.ok(html.includes('WEDDING INVITATION'));
assert.ok(html.includes('Ms. Chaerin Kim and Fiancé'));
assert.ok(html.includes('Minh Tuấn &amp; Minh Tâm | Wedding Invitation'));
assert.ok(html.includes('A love written in our hearts'));
assert.ok(html.includes('Lunar date: 26th day of the 11th lunar month, Year of the Fire Horse'));
assert.ok(html.includes('aria-label="Next photo"'));
assert.ok(!html.includes('id="openGroomSolanaGift"'));
assert.ok(html.includes('GROOM GIFT · SOLANA'));
assert.ok(html.includes('src="images/QR/groom-solana-qr.jpg"'));
assert.equal((html.match(/id="openGroomGift"/g) || []).length, 1);
assert.ok(html.includes('id="copyGroomSolanaAddress"'));
assert.ok(html.includes('<p class="eyebrow">GROOM</p><h3><span data-field="groomFamilyName">Phạm</span> <span data-field="groomShort">Minh Tuấn</span></h3>'));
assert.ok(html.includes('<p class="eyebrow">BRIDE</p><h3><span data-field="brideFamilyName">Dương Thị</span> <span data-field="brideShort">Minh Tâm</span></h3>'));
assert.ok(html.includes('class="event-card event-card--invitation reveal"'));
assert.ok(html.indexOf('id="invitation"') < html.indexOf('id="event"'));
assert.ok(html.indexOf('id="event"') < html.indexOf('aria-labelledby="galleryTitle"'));
assert.ok(html.includes('data-field="venue">Pho Moi Restaurant'));
assert.ok(html.includes('data-field="address">Tinh Yeu Street · Tu Ky Commune · Hai Phong City'));
assert.ok(html.includes('GUEST ARRIVAL &amp; PHOTOS'));
assert.ok(html.includes('RECEPTION'));
assert.ok(html.includes('WEDDING INVITATION'));
assert.ok(html.includes('Chaerin Kim and Fiancé'));
assert.ok(html.includes('images/QR/groom-solana-qr.jpg'));
assert.ok(html.includes('5kvb1eU3LSC1SSsoet2cQc3txPje43ML3LQGpMcCZ3ZN'));
assert.ok(html.includes('JANUARY / 2027'));
assert.ok(fs.existsSync(path.join(root, 'images/optimized/family-background.jpeg')));
assert.ok(html.indexOf('family-portrait--groom') < html.indexOf('family-portrait--bride'));
assert.ok(html.indexOf('family-portrait--bride') < html.indexOf('family-portraits__families'));
assert.ok(html.includes('data-field="groomFather">Phạm Văn Linh'));
assert.ok(html.includes('data-field="brideFather">Dương Trung Dũng'));
assert.ok(!/20\.12\.2026|Crown Palace|MUk89jSk6gXEgYFA7|tamtuan-love\.github\.io\/bride/.test(html));
assert.ok(html.includes('<p class="footer__thank-you">Thank you</p>'));
const galleryImages = [...html.matchAll(/<figure class="gallery__item[^\"]*"><img src="([^\"]+)"/g)].map((match) => match[1]);
assert.equal(galleryImages.length, 16);
assert.equal(new Set(galleryImages).size, galleryImages.length);
for (const image of ['TLG_7485.jpeg', 'TLG_7648.jpeg', 'TLG_7724.jpeg', 'TLG_7825.jpeg', 'TLG_8083.jpeg']) {
  assert.ok(galleryImages.includes(`images/optimized/${image}`));
}
assert.ok(html.includes('id="galleryCarousel"'));
assert.ok(html.includes('id="galleryPrevious"'));
assert.ok(html.includes('id="galleryNext"'));
for (const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
  const resource = match[1];
  if (!resource.startsWith('https:')) assert.ok(fs.existsSync(path.join(root, resource)), `Missing asset: ${resource}`);
}
for (const filename of ['index.html', 'config.js', 'app.js', 'content/reference-content.md']) {
  const content = fs.readFileSync(path.join(root, filename), 'utf8');
  assert.ok(!/Thanh Bình|Hải Dương|2026-09-27|bank_mimi|wedding-rsvps|cinelove\.me/.test(content), `Stale sample content in ${filename}`);
}
console.log('PASS: đếm ngược trước/sau tiệc, lịch tháng, mở thiệp, tự cuộn, modal, Google Calendar và asset cục bộ.');