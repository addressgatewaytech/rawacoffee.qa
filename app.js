{
const $ = id => document.getElementById(id);
const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const T = (en, ar) => lang() === 'ar' ? ar : en;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- data ---------- */
const HRS = { 1: ['1 hour', 'ساعة واحدة'], 2: ['2 hours', 'ساعتان'], 4: ['4 hours', '4 ساعات'], 8: ['8 hours', '8 ساعات'] };
const PKGS = [
  { id: 'mini', en: 'Mini Gathering', ar: 'التجمع الصغير', cups: 25, hours: 1 },
  { id: 'private', en: 'Private Gathering', ar: 'التجمع الخاص', cups: 50, hours: 2 },
  { id: 'special', en: 'Special Celebration', ar: 'الاحتفال المميز', cups: 100, hours: 4, pop: 1 },
  { id: 'grand', en: 'Grand Event', ar: 'الفعالية الكبرى', cups: 200, hours: 8 }
];
const PLANS = [
  { id: 'daily', en: 'Daily plan', ar: 'الخطة اليومية', when: ['Sun – Thu', 'الأحد – الخميس'],
    d: ['Fresh coffee every working morning at your office or site — the same time, the same place, every day.', 'قهوة طازجة كل صباح عمل في مكتبك أو موقعك — في نفس الوقت والمكان كل يوم.'],
    icon: '<rect x="10" y="18" width="100" height="90" rx="12"/><path d="M10 44H110M36 8V28M84 8V28"/><circle cx="60" cy="76" r="14"/>' },
  { id: 'weekly', en: 'Weekly plan', ar: 'الخطة الأسبوعية', when: ['Same day every week', 'نفس اليوم كل أسبوع'],
    d: ['A fixed day each week: team meetings, the Thursday majlis or weekend family gatherings.', 'يوم ثابت كل أسبوع: اجتماعات الفريق أو مجلس الخميس أو تجمعات العائلة في نهاية الأسبوع.'],
    icon: '<rect x="10" y="18" width="100" height="90" rx="12"/><path d="M10 44H110M36 8V28M84 8V28M30 66H90M30 86H90"/>' },
  { id: 'monthly', en: 'Monthly plan', ar: 'الخطة الشهرية', when: ['Your chosen dates', 'في التواريخ التي تختارها'],
    d: ['Scheduled visits on your chosen dates each month: board meetings, monthly events and community gatherings.', 'زيارات مجدولة في التواريخ التي تختارها كل شهر: اجتماعات مجلس الإدارة والفعاليات الشهرية والتجمعات المجتمعية.'],
    icon: '<rect x="10" y="18" width="100" height="90" rx="12"/><path d="M10 44H110M36 8V28M84 8V28"/><g fill="currentColor"><circle cx="34" cy="64" r="5"/><circle cx="60" cy="64" r="5"/><circle cx="86" cy="64" r="5"/><circle cx="34" cy="88" r="5"/><circle cx="60" cy="88" r="5"/></g>' }
];
const ADDONS = [
  ['kiosk', 'Additional kiosk counter', 'كشك إضافي', 'Tea and mojito counter with an additional server', 'كشك للشاي والموهيتو مع موظف خدمة إضافي'],
  ['sticker', 'Personalised car sticker', 'ملصق مخصّص للسيارة', 'Your names, logo or message on the coffee car', 'أسماؤكم أو شعاركم أو رسالتكم على سيارة القهوة'],
  ['posters', 'Personalised posters', 'ملصقات ولوحات مخصّصة', 'Welcome boards and event posters', 'لوحات ترحيب وملصقات للمناسبة'],
  ['drinks', 'Custom drinks', 'مشروبات خاصة', 'A signature drink created for your event', 'مشروب مميز يُبتكر لمناسبتكم'],
  ['surprise', 'Surprise deliveries', 'توصيل المفاجآت', 'A coffee surprise delivered to someone special', 'مفاجأة قهوة تصل لشخص مميز']
];
const PERSO = [
  ['Customised coffee car themes', 'ثيمات مخصّصة لسيارة القهوة', 'Dress the car to match your wedding, brand or celebration.', 'زيّن السيارة لتناسب زفافك أو علامتك التجارية أو احتفالك.'],
  ['Stickers, banners & event branding', 'ملصقات ولافتات وهوية المناسبة', 'Personalised cup stickers, banners and logo placement.', 'ملصقات أكواب ولافتات مخصّصة ووضع شعاركم.'],
  ['Customised beverages & menus', 'مشروبات وقوائم مخصّصة', 'A signature drink or a menu card designed for your event.', 'مشروب خاص أو قائمة مصممة لمناسبتكم.'],
  ['Birthday & surprise deliveries', 'مفاجآت أعياد الميلاد', 'Special touches planned quietly with you in advance.', 'لمسات خاصة نخطط لها معكم بهدوء مسبقاً.'],
  ['Portable coffee kiosk setups', 'أكشاك قهوة متنقلة', 'A compact kiosk for indoor halls and tight venues.', 'كشك صغير للقاعات الداخلية والأماكن الضيقة.'],
  ['Male & female barista options', 'خيارات باريستا رجال ونساء', 'Choose the service team that suits your gathering.', 'اختاروا فريق الخدمة الذي يناسب مناسبتكم.']
];
const OCC = [
  ['Corporate events', 'فعاليات الشركات', 'Business gatherings & launches', 'اجتماعات الأعمال وحفلات الإطلاق'],
  ['Weddings & engagements', 'حفلات الزفاف والخطوبة', 'Elegant service for guests', 'خدمة أنيقة لضيوفكم'],
  ['Birthday celebrations', 'أعياد الميلاد', 'With optional surprises', 'مع مفاجآت اختيارية'],
  ['Private & family gatherings', 'التجمعات الخاصة والعائلية', 'Majlis and home events', 'المجالس والمناسبات المنزلية'],
  ['Graduation ceremonies', 'حفلات التخرج', 'Celebrate the milestone', 'احتفلوا بالإنجاز'],
  ['Ramadan & Suhoor', 'رمضان والسحور', 'Evening gatherings & iftar', 'الغبقات وتجمعات الإفطار'],
  ['Exhibitions & special events', 'المعارض والفعاليات الخاصة', 'High-volume service', 'خدمة للأعداد الكبيرة'],
  ['Offices & daily routines', 'المكاتب والروتين اليومي', 'With our coffee plans', 'مع خطط القهوة']
];
const VALUES = [
  ['Quality', 'الجودة', 'A commitment to excellence in every cup.', 'التزام بالتميز في كل كوب.'],
  ['Hospitality', 'الضيافة', 'Warmth and generosity inspired by Arabic heritage.', 'دفء وكرم مستوحيان من التراث العربي.'],
  ['Innovation', 'الابتكار', 'Reimagining the coffee experience with creative, modern solutions.', 'إعادة تصوّر تجربة القهوة بحلول إبداعية وعصرية.'],
  ['Personalisation', 'التخصيص', 'Experiences as unique as our customers.', 'تجارب فريدة بقدر تفرّد عملائنا.'],
  ['Integrity', 'النزاهة', 'Every commitment delivered with professionalism, consistency and care.', 'الوفاء بكل التزام باحترافية واتساق وعناية.']
];
const FAQ = [
  ['How far in advance should I book?', 'كم يجب أن أحجز مسبقاً؟', 'We recommend booking at least 7 days ahead, and earlier for weddings, weekends and Ramadan. Bookings are accepted 24/7 and short-notice requests are welcome when a team is available.', 'ننصح بالحجز قبل 7 أيام على الأقل، وقبل ذلك لحفلات الزفاف وعطلات نهاية الأسبوع ورمضان. نستقبل الحجوزات على مدار الساعة، ونرحب بالطلبات العاجلة متى توفر فريق.'],
  ['What does a "cup" include?', 'ماذا يشمل "الكوب"؟', 'Each cup is one freshly prepared beverage of the guest\'s choice from the event menu — coffee, iced coffee, matcha or a non-coffee option.', 'كل كوب هو مشروب واحد يُحضّر طازجاً حسب اختيار الضيف من قائمة المناسبة — قهوة أو قهوة مثلجة أو ماتشا أو مشروب بدون قهوة.'],
  ['What if my event runs longer or has more guests?', 'ماذا لو طالت المناسبة أو زاد عدد الضيوف؟', 'Add extra service hours or extra cups (minimum 5 cups) in your cart, or ask us on the day, subject to team availability.', 'أضف ساعات خدمة إضافية أو أكواباً إضافية (5 أكواب كحد أدنى) من السلة، أو اطلب ذلك يوم المناسبة حسب توفر الفريق.'],
  ['What do you need at the venue?', 'ماذا تحتاجون في موقع المناسبة؟', 'A level parking or setup area for the coffee car (or indoor space for a kiosk) close to where guests gather. We need direct power access for our machines to operate. If the venue has no power supply, please let us know in advance so we can arrange a power generator, charged separately based on your event\'s operating hours.', 'مساحة مستوية لوقوف سيارة القهوة أو للتجهيز (أو مساحة داخلية للكشك) قريبة من مكان تجمع الضيوف. نحتاج إلى مصدر كهرباء مباشر لتشغيل آلاتنا. إذا لم يتوفر مصدر كهرباء في الموقع، يرجى إبلاغنا مسبقاً لنوفّر مولداً كهربائياً يُحتسب بشكل منفصل حسب ساعات تشغيل المناسبة.'],
  ['How do I pay?', 'كيف أدفع؟', 'After your enquiry we send a personalised quote, invoice and a comfortable payment method for you. Your booking is reserved once payment is received, as set out in our Terms.', 'بعد استفسارك نرسل لك عرض سعر مخصصاً وفاتورة وطريقة دفع مريحة لك. يُحجز موعدك بمجرد استلام الدفع، وفقاً لشروطنا.'],
  ['How do coffee plans work?', 'كيف تعمل خطط القهوة؟', 'Choose daily, weekly or monthly, fix your location, time and cups per visit, and we arrive on schedule with fresh coffee. You can adjust, skip or pause with 48 hours\' notice.', 'اختر خطة يومية أو أسبوعية أو شهرية، وحدد الموقع والوقت وعدد الأكواب لكل زيارة، وسنصل في الموعد بقهوة طازجة. يمكنك التعديل أو التخطي أو الإيقاف المؤقت بإشعار قبل 48 ساعة.'],
  ['Can I cancel or change my date?', 'هل يمكنني الإلغاء أو تغيير الموعد؟', 'Yes — see our Cancellation & Refund Policy for timelines and refund amounts.', 'نعم — راجع سياسة الإلغاء والاسترداد لمعرفة المواعيد ومبالغ الاسترداد.']
];

/* ---------- static lists ---------- */
$('pkgs').innerHTML = PKGS.map(p => `<article class="prow rv${p.pop ? ' pop' : ''}">
  <div class="cups"><b>${p.cups}</b><span>${L('cups', 'كوب')}</span></div>
  <div class="pinfo"><span class="tag">${p.pop ? L('Most popular', 'الأكثر طلباً') : L('Up to ' + p.cups + ' guests', 'حتى ' + p.cups + ' ضيف')}</span><h3>${L(p.en, p.ar)}</h3>
  <p>${L(HRS[p.hours][0] + ' of barista service included', 'تشمل ' + HRS[p.hours][1] + ' من خدمة الباريستا')}</p></div>
  <div class="pdel"><span class="chip">${L('Freshly prepared drinks', 'مشروبات طازجة')}</span><span class="chip">${L('Skilled barista', 'باريستا محترف')}</span><span class="chip">${L('Setup included', 'التجهيز مشمول')}</span><span class="chip">${L('Inside &amp; outside Doha', 'داخل وخارج الدوحة')}</span></div>
  <button class="btn" type="button" data-add="${p.id}">${L('Add to cart', 'أضف إلى السلة')}</button></article>`).join('');
$('plansGrid').innerHTML = PLANS.map(p => `<article class="plan rv"><svg viewBox="0 0 120 120" aria-hidden="true">${p.icon}</svg>
  <span class="when">${L(...p.when)}</span><h3>${L(p.en, p.ar)}</h3><p>${L(...p.d)}</p>
  <button class="btn" type="button" data-add="${p.id}">${L('Request this plan', 'اطلب هذه الخطة')}</button></article>`).join('');
$('perso').innerHTML = PERSO.map(([a, b, c, d]) => `<div class="item rv"><h3>${L(a, b)}</h3><p>${L(c, d)}</p></div>`).join('');
$('occ').innerHTML = OCC.map(([a, b, c, d]) => `<div class="rv"><b>${L(a, b)}</b><span>${L(c, d)}</span></div>`).join('');
$('values').innerHTML = VALUES.map(([a, b, c, d]) => `<div><b>${L(a, b)}</b><span>${L(c, d)}</span></div>`).join('');
$('faqs').innerHTML = FAQ.map(([a, b, c, d]) => `<details><summary>${L(a, b)}</summary><p>${L(c, d)}</p></details>`).join('');
$('waContact').href = `https://wa.me/${RAWA.whatsapp}?text=${encodeURIComponent('Hello RAWA, I have a question about coffee catering.')}`;

/* reveal for the items just rendered */
if (!still && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1 });
  document.querySelectorAll('.rv:not(.rvx)').forEach(el => { el.classList.add('rvx'); io.observe(el); });
}

/* ---------- play-once animations when visible ---------- */
const whenSeen = (el, fn, th = .35) => {
  if (!el) return;
  if (still || !('IntersectionObserver' in window)) return fn(true);
  const o = new IntersectionObserver(es => { if (es[0].isIntersecting) { o.disconnect(); fn(false); } }, { threshold: th });
  o.observe(el);
};
const car = $('carArt');
whenSeen(car, instant => {
  const open = () => { const a = $('hatchAnim'); if (a && a.beginElement) a.beginElement(); else $('hatch').setAttribute('transform', 'rotate(-68)'); setTimeout(() => car.classList.add('open'), instant ? 0 : 700); };
  if (instant) { car.querySelector('.drive').style.transform = 'none'; $('hatch').setAttribute('transform', 'rotate(-68)'); car.classList.add('open'); return; }
  car.classList.add('go'); setTimeout(open, 1800);
});
whenSeen($('qmap'), () => $('qmap').classList.add('go'), .3);

/* ---------- shake to pour ---------- */
const art = $('pourArt'), msg = $('pourMsg');
let pouring = false;
function pour() {
  if (pouring) return; pouring = true;
  art.classList.remove('done', 'filled', 'streaming', 'pouring');
  msg.innerHTML = L('Pouring…', 'جارٍ السكب…');
  $('pourBook').hidden = true;
  requestAnimationFrame(() => art.classList.add('pouring'));
  setTimeout(() => {
    const tip = $('tip'), m = art.getScreenCTM().inverse(), r = tip.getBoundingClientRect();
    const p = new DOMPoint(r.x + r.width / 2, r.y + r.height / 2).matrixTransform(m);
    $('stream').setAttribute('d', `M${p.x.toFixed(1)} ${p.y.toFixed(1)}Q${(p.x - 10).toFixed(1)} ${((p.y + 220) / 2).toFixed(1)} 200 198`);
    art.classList.add('streaming');
    setTimeout(() => art.classList.add('filled'), 350);
    setTimeout(() => { art.classList.remove('streaming', 'pouring'); }, 2100);
    setTimeout(() => {
      art.classList.add('done');
      msg.innerHTML = L('Fresh and ready. Imagine this at your next event.', 'طازجة وجاهزة. تخيّلوها في مناسبتكم القادمة.');
      $('pourBook').hidden = false; pouring = false;
      $('pourBtn').innerHTML = L('Pour again', 'اسكب مرة أخرى');
    }, 2900);
  }, still ? 0 : 950);
}
$('pourBtn').addEventListener('click', pour);
art.addEventListener('click', pour);

let last = 0, lx = null, ly = null, lz = null;
function onMotion(e) {
  const a = e.accelerationIncludingGravity; if (!a || a.x == null) return;
  if (lx !== null) {
    const d = Math.abs(a.x - lx) + Math.abs(a.y - ly) + Math.abs(a.z - lz);
    const now = Date.now();
    if (d > 28 && now - last > 3500) { last = now; pour(); }
  }
  lx = a.x; ly = a.y; lz = a.z;
}
if (typeof DeviceMotionEvent !== 'undefined' && matchMedia('(pointer:coarse)').matches) {
  if (typeof DeviceMotionEvent.requestPermission === 'function') {
    $('shakeBtn').hidden = false;
    $('shakeBtn').addEventListener('click', () => DeviceMotionEvent.requestPermission().then(s => {
      if (s === 'granted') { window.addEventListener('devicemotion', onMotion); $('shakeBtn').hidden = true; msg.innerHTML = L('Now shake your phone.', 'الآن هزّ هاتفك.'); }
    }).catch(() => {}));
  } else window.addEventListener('devicemotion', onMotion);
}

/* ---------- cart / enquiry ---------- */
const ITEMS = [...PKGS.map(p => ({ ...p, kind: 'pkg' })), ...PLANS.map(p => ({ ...p, kind: 'plan' }))];
const blank = { items: {}, hours: 0, cups: 0, area: 'in', barista: 'Any', addons: [] };
let cart = { ...blank };
try { const s = JSON.parse(localStorage.getItem('rawaCart') || 'null'); if (s && s.items) cart = { ...blank, ...s, addons: Array.isArray(s.addons) ? s.addons : [] }; } catch (e) {}
const okIds = new Set(ITEMS.map(i => i.id)); for (const k in cart.items) if (!okIds.has(k)) delete cart.items[k];
if (cart.cups % 5) cart.cups = 0;
if (!['Any', 'Male', 'Female'].includes(cart.barista)) cart.barista = 'Any';
const save = () => { try { localStorage.setItem('rawaCart', JSON.stringify(cart)); } catch (e) {} };
const count = () => Object.values(cart.items).reduce((a, b) => a + b, 0);
const lines = () => ITEMS.filter(i => cart.items[i.id]);
let view = 'cart', lastMsg = null;

const stepper = (en, ar, sen, sar, key, val, unit) => `<div class="line"><div><b>${L(en, ar)}</b><br><small>${L(sen, sar)}</small></div><div class="qty"><button type="button" data-step="${key}" data-d="-1" aria-label="−">−</button><span>${val}${unit}</span><button type="button" data-step="${key}" data-d="1" aria-label="+">+</button></div></div>`;
const radio = (name, val, en, ar) => `<label><input type="radio" name="${name}" value="${val}"${cart[name] === val ? ' checked' : ''}>${L(en, ar)}</label>`;

function render() {
  $('cartCount').textContent = count();
  const b = $('dBody');
  if (view === 'done') { $('dTitle').innerHTML = L('Almost done', 'خطوة أخيرة'); return; }
  if (!lines().length) {
    $('dTitle').innerHTML = L('Your cart', 'سلتك');
    b.innerHTML = `<p class="empty">${L('Your cart is empty.<br>Choose a package or a coffee plan to get started.', 'سلتك فارغة.<br>اختر باقة أو خطة قهوة للبدء.')}</p><a class="btn" style="width:100%" href="#shop" data-close>${L('Browse packages', 'تصفّح الباقات')}</a>`;
    return;
  }
  if (view === 'cart') {
    $('dTitle').innerHTML = L('Your cart', 'سلتك');
    b.innerHTML = lines().map(p => `<div class="line"><div><b>${L(p.en, p.ar)}</b><br><small>${p.kind === 'pkg' ? L(p.cups + ' cups · ' + HRS[p.hours][0] + ' service', p.cups + ' كوب · ' + HRS[p.hours][1] + ' خدمة') : L('Coffee plan · ' + p.when[0], 'خطة قهوة · ' + p.when[1])}</small></div><div class="qty"><button type="button" data-dec="${p.id}" aria-label="−">−</button><span>${cart.items[p.id]}</span><button type="button" data-inc="${p.id}" aria-label="+">+</button></div></div>`).join('') +
      `<p class="grp">${L('Extras', 'إضافات')}</p>` +
      stepper('Additional hours', 'ساعات إضافية', 'Extend the service window', 'تمديد وقت الخدمة', 'hours', cart.hours, T(' hr', ' س')) +
      stepper('Additional cups', 'أكواب إضافية', 'Minimum 5 cups, added in sets of 5', '5 أكواب كحد أدنى، تُضاف كل 5 أكواب', 'cups', cart.cups, '') +
      `<p class="grp">${L('Delivery', 'التوصيل')}</p><div class="seg" role="radiogroup">${radio('area', 'in', 'Inside Doha', 'داخل الدوحة')}${radio('area', 'out', 'Outside Doha', 'خارج الدوحة')}</div>
      <p class="grp">${L('Barista preference', 'تفضيل الباريستا')}</p><div class="seg" role="radiogroup" id="baristaSeg">${radio('barista', 'Any', 'Any available barista', 'أي باريستا متاح')}${radio('barista', 'Male', 'Male barista', 'باريستا رجل')}${radio('barista', 'Female', 'Female barista', 'باريستا امرأة')}</div>
      <p class="grp">${L('Add-ons &amp; personalisation', 'الإضافات والتخصيص')}</p><div class="adds">${ADDONS.map(([k, a, b2, c, d]) => `<label><input type="checkbox" name="addon" value="${k}"${cart.addons.includes(k) ? ' checked' : ''}><span>${L(a, b2)}<small>${L(c, d)}</small></span></label>`).join('')}</div>
      <button class="btn" type="button" style="width:100%;margin-top:20px" id="toCheckout">${L('Continue to event details', 'المتابعة إلى تفاصيل المناسبة')}</button>`;
  } else {
    const keep = {}; const old = $('co'); if (old) new FormData(old).forEach((v, k) => keep[k] = v);
    $('dTitle').innerHTML = L('Event details', 'تفاصيل المناسبة');
    b.innerHTML = `<form id="co" novalidate>
      <p class="opt" style="margin:0 0 4px">${L('Only your name and mobile are required. Add more details if you have them.', 'الاسم ورقم الجوال فقط مطلوبان. أضف تفاصيل أكثر إن توفرت.')}</p>
      <label for="f-name">${L('Full name', 'الاسم الكامل')} *</label><input id="f-name" name="name" required autocomplete="name">
      <div class="row2"><div><label for="f-phone">${L('Mobile (WhatsApp)', 'الجوال (واتساب)')} *</label><input id="f-phone" name="phone" type="tel" required autocomplete="tel" placeholder="+974" dir="ltr"></div>
      <div><label for="f-email">${L('Email', 'البريد الإلكتروني')} <small class="opt">${L('(optional)', '(اختياري)')}</small></label><input id="f-email" name="email" type="email" autocomplete="email" dir="ltr"></div></div>
      <div class="row2"><div><label for="f-date">${L('Event / start date', 'تاريخ المناسبة / البدء')}</label><input id="f-date" name="date" type="date"></div>
      <div><label for="f-time">${L('Start time', 'وقت البدء')}</label><input id="f-time" name="time" type="time"></div></div>
      <label for="f-occ">${L('Occasion', 'المناسبة')}</label><select id="f-occ" name="occasion">${OCC.map(o => `<option value="${esc(o[0])}">${esc(T(o[0], o[1]))}</option>`).join('')}<option value="Coffee plan">${T('Coffee plan', 'خطة قهوة')}</option><option value="Other">${T('Other', 'أخرى')}</option></select>
      <label for="f-venue">${L('Venue / area &amp; address', 'الموقع / المنطقة والعنوان')}</label><input id="f-venue" name="venue" placeholder="${T('e.g. The Pearl, Doha', 'مثال: اللؤلؤة، الدوحة')}">
      <label for="f-guests">${L('Guests (approx.)', 'عدد الضيوف (تقريباً)')}</label><input id="f-guests" name="guests" type="number" min="1" inputmode="numeric">
      <label for="f-notes">${L('Theme, custom drink ideas &amp; notes', 'الثيم وأفكار المشروبات والملاحظات')}</label><textarea id="f-notes" name="notes" rows="3" placeholder="${T('Colours, names for stickers, drink ideas, surprise details…', 'الألوان، الأسماء للملصقات، أفكار المشروبات، تفاصيل المفاجأة…')}"></textarea>
      <p class="opt" style="margin-top:16px">${L('By sending an enquiry you agree to our <a href="terms.html" target="_blank">Terms &amp; Conditions</a> and <a href="refund.html" target="_blank">Cancellation &amp; Refund Policy</a>.', 'بإرسال الاستفسار فإنك توافق على <a href="terms.html" target="_blank">الشروط والأحكام</a> و<a href="refund.html" target="_blank">سياسة الإلغاء والاسترداد</a>.')}</p>
      <p id="err" role="alert" style="color:#b3261e;font-size:14px;margin:8px 0 0"></p>
      <div class="row2" style="margin-top:14px"><button class="btn ghost" type="button" id="back">${L('Back', 'رجوع')}</button><button class="btn" type="submit">${L('Send enquiry', 'إرسال الاستفسار')}</button></div>
    </form>`;
    const f = $('co');
    for (const k in keep) { const el = f.elements[k]; if (!el) continue; if (el.type === 'checkbox') el.checked = true; else el.value = keep[k]; }
    const d = new Date(); d.setDate(d.getDate() + 1);
    $('f-date').min = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
}
function openCart() { $('drawer').classList.add('on'); $('scrim').classList.add('on'); $('drawer').setAttribute('aria-hidden', 'false'); render(); }
function closeCart() { $('drawer').classList.remove('on'); $('scrim').classList.remove('on'); $('drawer').setAttribute('aria-hidden', 'true'); if (view === 'done') { view = 'cart'; render(); } }

document.addEventListener('click', e => {
  const t = e.target;
  const a = t.closest('[data-add]');
  if (a) { cart.items[a.dataset.add] = (cart.items[a.dataset.add] || 0) + 1; save(); view = 'cart'; openCart(); return; }
  if (t.closest('#openCart')) { openCart(); return; }
  if (t.closest('#closeCart') || t.id === 'scrim' || t.closest('[data-close]')) { closeCart(); return; }
  const i = t.closest('[data-inc]'); if (i) { cart.items[i.dataset.inc]++; save(); render(); return; }
  const dd = t.closest('[data-dec]'); if (dd) { const k = dd.dataset.dec; if (--cart.items[k] <= 0) delete cart.items[k]; save(); render(); return; }
  const st = t.closest('[data-step]'); if (st) { const k = st.dataset.step, n = k === 'cups' ? 5 : 1; cart[k] = Math.max(0, cart[k] + n * (+st.dataset.d)); save(); render(); return; }
  if (t.closest('#toCheckout')) {
    view = 'form'; render(); return;
  }
  if (t.closest('#back')) { view = 'cart'; render(); return; }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.name === 'area') { cart.area = t.value; save(); }
  else if (t.name === 'barista') { cart.barista = t.value; save(); t.closest('.seg').classList.remove('need'); }
  else if (t.name === 'addon') { cart.addons = [...document.querySelectorAll('input[name=addon]:checked')].map(x => x.value); save(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });
document.addEventListener('langchange', () => { if (view !== 'done') render(); else if (lastMsg) showDone(lastMsg); });

function showDone(o) {
  $('dTitle').innerHTML = L('Almost done', 'خطوة أخيرة');
  $('dBody').innerHTML = `<div class="done"><h3>${L('Thank you, ', 'شكراً، ')}${esc(o.first)}</h3><p>${L('Your enquiry reference is', 'رقم استفسارك هو')} <b dir="ltr">${o.ref}</b>. ${L('Send it to us below and we\'ll reply with availability and a personalised quote.', 'أرسله إلينا أدناه وسنرد عليك بالتوفر وعرض سعر مخصص.')}</p>
    <pre class="ord" id="ordText"></pre>
    <a class="btn" id="sendWa" href="#">${L('Send enquiry on WhatsApp', 'أرسل الاستفسار عبر واتساب')}</a>
    <a class="btn ghost" id="sendMail" href="#">${L('Send by email instead', 'أو أرسل عبر البريد الإلكتروني')}</a>
    <p class="note">${L('Or call us on', 'أو اتصل بنا على')} <span dir="ltr">${esc(RAWA.phone)}</span></p></div>`;
  $('ordText').textContent = o.msg;
  $('sendWa').href = `https://wa.me/${RAWA.whatsapp}?text=${encodeURIComponent(o.msg)}`;
  $('sendMail').href = `mailto:${RAWA.email}?subject=${encodeURIComponent('Coffee catering enquiry ' + o.ref)}&body=${encodeURIComponent(o.msg)}`;
}
document.addEventListener('submit', e => {
  if (e.target.id !== 'co') return;
  e.preventDefault();
  const f = e.target;
  if (!f.elements.name.value.trim() || f.elements.phone.value.replace(/\D/g, '').length < 7) { $('err').innerHTML = L('Please enter your name and a valid mobile number.', 'يرجى إدخال اسمك ورقم جوال صحيح.'); (f.elements.name.value.trim() ? f.elements.phone : f.elements.name).focus(); return; }
  const v = Object.fromEntries(new FormData(f));
  const ref = 'RW-' + Date.now().toString(36).toUpperCase().slice(-6);
  const adds = ADDONS.filter(x => cart.addons.includes(x[0])).map(x => '  - ' + x[1] + ' (' + x[3] + ')');
  const pk = lines().filter(i => i.kind === 'pkg'), pl = lines().filter(i => i.kind === 'plan');
  const msg = [`New enquiry ${ref} — rawacoffee.qa (${lang() === 'ar' ? 'Arabic' : 'English'})`, '',
    pk.length ? 'Packages:' : '', ...pk.map(p => `  - ${p.en} (${p.cups} cups, ${HRS[p.hours][0]}) × ${cart.items[p.id]}`),
    pl.length ? 'Coffee plans:' : '', ...pl.map(p => `  - ${p.en} × ${cart.items[p.id]}`),
    cart.hours ? `Additional hours: ${cart.hours}` : '', cart.cups ? `Additional cups: ${cart.cups}` : '',
    `Delivery: ${cart.area === 'in' ? 'Inside' : 'Outside'} Doha`, `Barista: ${cart.barista === 'Any' ? 'Any available barista' : cart.barista}`,
    adds.length ? 'Add-ons:' : '', ...adds, ' ',
    `Name: ${v.name}`, `Mobile: ${v.phone}`, `Email: ${v.email || '-'}`, `Date: ${v.date || '-'}${v.time ? ' at ' + v.time : ''}`, `Occasion: ${v.occasion}`, `Venue: ${v.venue || '-'}`,
    `Guests: ${v.guests || '-'}`, `Notes: ${v.notes || '-'}`].filter(x => x !== '').join('\n');
  view = 'done';
  lastMsg = { ref, msg, first: v.name.trim().split(' ')[0] };
  showDone(lastMsg);
  cart = { ...blank, area: cart.area }; save(); $('cartCount').textContent = '0';
});
render();
}
