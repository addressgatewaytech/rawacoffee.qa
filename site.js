/* ===== RAWA business details — edit here, used on every page ===== */
const RAWA = {
  legalName: 'RAWA Speciality Coffee and Beverages Trading WLL',   // as on the Commercial Registration
  cr: '259964',                                                    // Commercial Registration No.
  phone: '+974 518 51 518',                                        // shown on site (groups split by spaces)
  whatsapp: '97451851518',                                         // digits only, with country code
  email: 'Rawacoffee.qa@gmail.com',
  address: 'Doha, State of Qatar',
  address_ar: 'الدوحة، دولة قطر',
  hours: 'Bookings accepted 24/7 · Fast response via WhatsApp',
  hours_ar: 'نستقبل الحجوزات 24/7 · رد سريع عبر واتساب',
  updated: '17 December 2026',
  updated_ar: '17 ديسمبر 2026'
};

/* bilingual helper: both languages are in the page, CSS shows the active one */
const L = (en, ar) => `<span data-l="en">${en}</span><span data-l="ar">${ar}</span>`;
const lang = () => document.documentElement.lang === 'ar' ? 'ar' : 'en';

{
  const root = document.documentElement;
  const page = location.pathname.split('/').pop() || 'index.html';
  const home = page === 'index.html' || page === '' ? '' : 'index.html';
  const CATS = [
    ['story', 'Our story', 'قصتنا'], ['car', 'Coffee car', 'سيارة القهوة'], ['shop', 'Packages', 'الباقات'],
    ['plans', 'Coffee plans', 'خطط القهوة'], ['personal', 'Personalise', 'التخصيص'], ['pour', 'Shake & pour', 'هزّ واسكب'],
    ['map', 'Across Qatar', 'في كل قطر'], ['occasions', 'Occasions', 'المناسبات'], ['faq', 'FAQ', 'الأسئلة'], ['contact', 'Contact', 'تواصل']
  ];

  const head = document.querySelector('header.top');
  if (head) head.innerHTML = `<div class="wrap">
    <div class="lead"><button class="iconbtn" id="menuBtn" type="button" aria-label="Menu / القائمة" aria-controls="side" aria-expanded="false"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h10"/></svg></button>
    <a class="brand" href="${home || '#top'}" aria-label="RAWA home"><span class="logo" aria-hidden="true"></span></a></div>
    <nav class="dnav" aria-label="Sections">${CATS.map(([id, en, ar]) => `<a href="${home}#${id}" data-cat="${id}">${L(en, ar)}</a>`).join('')}</nav>
    <div class="tools">
      <button class="iconbtn langbtn" id="langBtn" type="button" aria-label="Switch language / تغيير اللغة"></button>
      <button class="iconbtn" id="themeBtn" type="button" aria-label="Switch light or dark mode"></button>
      ${home ? `<a class="btn cartbtn" href="index.html#shop">${L('Book now', 'احجز الآن')}</a>` : `<button class="btn cartbtn" id="openCart" type="button">${L('Cart', 'السلة')} <b id="cartCount">0</b></button>`}
    </div>
  </div>`;

  /* side menu */
  const side = document.createElement('aside');
  side.id = 'side'; side.className = 'side'; side.setAttribute('aria-label', 'Menu'); side.setAttribute('aria-hidden', 'true');
  side.innerHTML = `<div class="sidehead"><span class="logo" aria-hidden="true"></span><button class="iconbtn" id="sideClose" type="button" aria-label="Close">×</button></div>
    <nav class="cats">${CATS.map(([id, en, ar], i) => `<a href="${home}#${id}" data-cat="${id}"><i>${String(i + 1).padStart(2, '0')}</i>${L(en, ar)}</a>`).join('')}</nav>
    <div class="sidefoot"><a class="btn" href="${home}#shop" data-side-close>${L('View packages &amp; book', 'تصفّح الباقات واحجز')}</a>
    <p><a href="terms.html">${L('Terms', 'الشروط')}</a> · <a href="privacy.html">${L('Privacy', 'الخصوصية')}</a> · <a href="refund.html">${L('Refunds', 'الاسترداد')}</a> · <a href="delivery.html">${L('Delivery', 'التوصيل')}</a></p>
    <p class="hint">${L('Tip: swipe from the screen edge to open this menu.', 'تلميح: اسحب من حافة الشاشة لفتح هذه القائمة.')}</p></div>`;
  const sscrim = document.createElement('div'); sscrim.className = 'sidescrim';
  document.body.append(sscrim, side);
  const mb = document.getElementById('menuBtn');
  const openSide = () => { side.classList.add('on'); sscrim.classList.add('on'); side.setAttribute('aria-hidden', 'false'); if (mb) mb.setAttribute('aria-expanded', 'true'); };
  const closeSide = () => { side.classList.remove('on'); sscrim.classList.remove('on'); side.setAttribute('aria-hidden', 'true'); side.style.transform = ''; if (mb) mb.setAttribute('aria-expanded', 'false'); };
  if (mb) mb.addEventListener('click', openSide);
  sscrim.addEventListener('click', closeSide);
  side.addEventListener('click', e => { if (e.target.closest('a,#sideClose,[data-side-close]')) closeSide(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSide(); });
  /* swipe: from the screen edge to open, towards the edge to close */
  let sx = null, sy = null, mode = null;
  const rtl = () => root.dir === 'rtl';
  document.addEventListener('touchstart', e => {
    const t = e.touches[0]; sx = t.clientX; sy = t.clientY; mode = null;
    if (side.classList.contains('on')) mode = 'close';
    else if ((!rtl() && sx < 28) || (rtl() && sx > innerWidth - 28)) mode = 'open';
  }, { passive: true });
  document.addEventListener('touchmove', e => {
    if (!mode) return;
    const t = e.touches[0], dx = (t.clientX - sx) * (rtl() ? -1 : 1);
    if (Math.abs(t.clientY - sy) > Math.abs(t.clientX - sx) + 10) { mode = null; side.style.transform = ''; return; }
    if (mode === 'close' && dx < 0) side.style.transform = `translateX(${rtl() ? -dx : dx}px)`;
    if (mode === 'open' && dx > 40) { openSide(); mode = 'close'; sx = t.clientX; }
  }, { passive: true });
  document.addEventListener('touchend', e => {
    if (mode === 'close') {
      const dx = (e.changedTouches[0].clientX - sx) * (rtl() ? -1 : 1);
      side.style.transform = '';
      if (dx < -70) closeSide();
    }
    mode = null;
  });

  /* theme */
  const tb = document.getElementById('themeBtn');
  const sun = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>';
  const moon = '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  const paint = () => { if (tb) tb.innerHTML = isDark() ? sun : moon; };
  if (tb) tb.addEventListener('click', () => { const t = isDark() ? 'light' : 'dark'; root.dataset.theme = t; try { localStorage.setItem('rawaTheme', t) } catch (e) {} paint(); });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', paint);
  paint();

  /* language */
  const lb = document.getElementById('langBtn');
  const setLang = (l, save) => {
    root.lang = l; root.dir = l === 'ar' ? 'rtl' : 'ltr';
    if (lb) lb.textContent = l === 'ar' ? 'EN' : 'ع';
    if (save) try { localStorage.setItem('rawaLang', l) } catch (e) {}
    document.dispatchEvent(new CustomEvent('langchange'));
  };
  setLang(lang(), false);
  if (lb) lb.addEventListener('click', () => setLang(lang() === 'ar' ? 'en' : 'ar', true));

  /* footer */
  const foot = document.querySelector('footer');
  if (foot) foot.innerHTML = `<div class="wrap">
    <div class="cols">
      <div><span class="logo" aria-hidden="true"></span><p class="tagline">Speciality coffee across Qatar<br><span class="ar" lang="ar">قهوة مختصة في جميع أنحاء قطر</span></p></div>
      <div><h4>${L('Explore', 'استكشف')}</h4><ul>
        <li><a href="${home}#shop">${L('Coffee packages', 'باقات القهوة')}</a></li><li><a href="${home}#plans">${L('Coffee plans', 'خطط القهوة')}</a></li>
        <li><a href="${home}#personal">${L('Personalisation', 'التخصيص')}</a></li><li><a href="${home}#how">${L('How to order', 'كيف تطلب')}</a></li><li><a href="${home}#faq">${L('FAQ', 'الأسئلة الشائعة')}</a></li></ul></div>
      <div><h4>${L('Policies', 'السياسات')}</h4><ul>
        <li><a href="terms.html">${L('Terms &amp; Conditions', 'الشروط والأحكام')}</a></li><li><a href="privacy.html">${L('Privacy Policy', 'سياسة الخصوصية')}</a></li>
        <li><a href="refund.html">${L('Cancellation &amp; Refund', 'الإلغاء والاسترداد')}</a></li><li><a href="delivery.html">${L('Delivery &amp; Service Policy', 'سياسة التوصيل والخدمة')}</a></li></ul></div>
      <div><h4>${L('Contact', 'تواصل')}</h4><ul><li><span data-k="phone"></span></li><li><a data-k="email"></a></li><li><span data-k="address"></span></li><li><span data-k="hours"></span></li></ul></div>
    </div>
    <div class="legal"><span>© ${new Date().getFullYear()} <span data-k="legalName"></span>. ${L('All rights reserved.', 'جميع الحقوق محفوظة.')}</span><span>${L('CR No.', 'سجل تجاري رقم')} <span data-k="cr"></span></span></div>
  </div>`;

  /* WhatsApp button */
  const wa = document.createElement('a');
  wa.className = 'wa-float'; wa.setAttribute('aria-label', 'WhatsApp RAWA');
  wa.href = `https://wa.me/${RAWA.whatsapp}?text=${encodeURIComponent('Hello RAWA, I would like to book coffee catering.')}`;
  wa.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.7c-2 0-3.9-.5-5.6-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7zm5.9-8c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5 1-1.8.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.1 1.1-1.1 2.7 1.2 3.1 1.3 3.3 2.3 3.5 5.6 4.9c2.1.9 2.9 1 4 .8.6-.1 1.9-.8 2.2-1.5s.3-1.3.2-1.5-.3-.2-.6-.4z"/></svg>';
  document.body.appendChild(wa);

  /* fill business details */
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  for (const el of document.querySelectorAll('[data-k]')) {
    const k = el.dataset.k, v = RAWA[k]; if (v == null) continue;
    if (k === 'phone') {
      const [cc, ...g] = v.split(' ');
      el.innerHTML = `<a class="fphone" dir="ltr" href="tel:${esc(v.replace(/\s/g, ''))}"><span class="cc">${esc(cc)}</span>${g.map(x => `<b>${esc(x)}</b>`).join('<i></i>')}</a>`;
    } else if (RAWA[k + '_ar']) el.innerHTML = L(esc(v), esc(RAWA[k + '_ar']));
    else el.textContent = v;
    if (k === 'email' && el.tagName === 'A') el.href = 'mailto:' + v;
  }

  /* reveal on scroll */
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rv = document.querySelectorAll('main h2, section h2, .lede, .rv');
  if (!still && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    rv.forEach((el, i) => { el.classList.add('rvx'); io.observe(el); });
  }

  /* highlight the current category */
  const links = document.querySelectorAll('a[data-cat]');
  if (links.length && !home && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(x => x.classList.toggle('on', x.dataset.cat === e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    CATS.forEach(([id]) => { const s = document.getElementById(id); if (s) spy.observe(s); });
  }
}
