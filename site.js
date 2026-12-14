/* ===== RAWA business details — edit here, used on every page ===== */
const RAWA = {
  legalName: 'RAWA Speciality Coffee and Beverages Trading WLL',          // as on the Commercial Registration
  cr: '259964',                            // Commercial Registration No.
  phone: '+974 7034 3033',                      // shown on site
  whatsapp: '97470343033',                      // digits only, with country code
  email: 'Mdanpn@gmail.com',
  address: 'Doha, State of Qatar',
  hours: 'Bookings: Saturday – Thursday, 9 AM – 9 PM',
  instagram: 'https://instagram.com/',
  updated: '14 December 2026'
};

{
  const page = location.pathname.split('/').pop() || 'index.html';
  const home = page === 'index.html' ? '' : 'index.html';
  const head = document.querySelector('header.top');
  if (head) head.innerHTML = `<div class="wrap">
    <a class="brand" href="${home || '#top'}" aria-label="RAWA home"><span class="logo" aria-hidden="true"></span>RAWA</a>
    <nav aria-label="Main">
      <a href="${home}#story">Our story</a><a href="${home}#car">Coffee car</a><a href="${home}#shop">Packages</a>
      <a href="${home}#occasions">Occasions</a><a href="${home}#faq">FAQ</a><a href="${home}#contact">Contact</a>
    </nav>
    ${home ? `<a class="btn cartbtn" href="index.html#shop">Book now</a>` : `<button class="btn cartbtn" id="openCart" type="button">Cart <b id="cartCount">0</b></button>`}
  </div>`;

  const foot = document.querySelector('footer');
  if (foot) foot.innerHTML = `<div class="wrap">
    <div class="cols">
      <div><span class="logo" aria-hidden="true"></span><p style="margin-top:12px">Premium mobile coffee catering across Qatar.<br><span class="ar">لكل رشفة حكاية</span></p></div>
      <div><h4>Shop</h4><ul><li><a href="${home}#shop">Coffee packages</a></li><li><a href="${home}#personal">Personalisation</a></li><li><a href="${home}#how">How to order</a></li><li><a href="${home}#faq">FAQ</a></li></ul></div>
      <div><h4>Policies</h4><ul><li><a href="terms.html">Terms &amp; Conditions</a></li><li><a href="privacy.html">Privacy Policy</a></li><li><a href="refund.html">Cancellation &amp; Refund</a></li><li><a href="delivery.html">Delivery &amp; Service Policy</a></li></ul></div>
      <div><h4>Contact</h4><ul><li><span data-k="phone"></span></li><li><a data-k="email"></a></li><li><span data-k="address"></span></li><li><span data-k="hours"></span></li></ul></div>
    </div>
    <div class="legal"><span>© ${new Date().getFullYear()} <span data-k="legalName"></span>. All rights reserved.</span><span>CR No. <span data-k="cr"></span> · Prices in Qatari Riyal (QAR)</span></div>
  </div>`;

  const wa = document.createElement('a');
  wa.className = 'wa-float'; wa.setAttribute('aria-label', 'Chat with RAWA on WhatsApp');
  wa.href = `https://wa.me/${RAWA.whatsapp}?text=${encodeURIComponent('Hello RAWA, I would like to book coffee catering.')}`;
  wa.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.7c-2 0-3.9-.5-5.6-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7zm5.9-8c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5 1-1.8.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.1 1.1-1.1 2.7 1.2 3.1 1.3 3.3 2.3 3.5 5.6 4.9c2.1.9 2.9 1 4 .8.6-.1 1.9-.8 2.2-1.5s.3-1.3.2-1.5-.3-.2-.6-.4z"/></svg>';
  document.body.appendChild(wa);

  for (const el of document.querySelectorAll('[data-k]')) {
    const v = RAWA[el.dataset.k]; if (v == null) continue;
    el.textContent = v;
    if (el.dataset.k === 'email' && el.tagName === 'A') el.href = 'mailto:' + v;
  }
}
