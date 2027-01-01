'use strict';
document.getElementById('year').textContent = new Date().getFullYear();
const navigation = document.getElementById('navigation');
const menu = document.querySelector('.menu-toggle');
const mobile = window.matchMedia('(max-width: 700px)');
function resetMenu() { menu.hidden = !mobile.matches; navigation.hidden = mobile.matches; menu.setAttribute('aria-expanded', 'false'); }
resetMenu();
mobile.addEventListener('change', resetMenu);
menu.addEventListener('click', () => { navigation.hidden = !navigation.hidden; menu.setAttribute('aria-expanded', String(!navigation.hidden)); });
navigation.addEventListener('click', event => { if (!event.defaultPrevented && event.target.closest('a') && mobile.matches) { navigation.hidden = true; menu.setAttribute('aria-expanded', 'false'); } });
const interest = document.getElementById('interest');
const pageType = document.body.dataset.page || 'home';
const grid = document.getElementById('product-grid');
const count = document.getElementById('product-count');
const railings = document.getElementById('railings');
function selectInterest(value) {
  if (!interest) { window.location.href = '/?product=' + encodeURIComponent(value) + '#contact'; return; }
  if (![...interest.options].some(option => option.value === value)) interest.add(new Option(value, value));
  setContactType('product');
  interest.value = value;
  document.getElementById('contact').scrollIntoView();
  interest.focus({ preventScroll: true });
}
document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-enquire], [data-interest]');
  if (trigger) { event.preventDefault(); selectInterest(trigger.dataset.enquire || trigger.dataset.interest); }
});
function textElement(tag, text, className) { const element = document.createElement(tag); element.textContent = text; if (className) element.className = className; return element; }
function productLabel(product) { return product.title + (product.manufacturer ? ' — ' + product.manufacturer : '') + (product.specifications.length ? ' (' + product.specifications.join(', ') + ')' : ''); }
function productCard(product) {
  const card = document.createElement('article'); card.className = 'product-card'; card.dataset.category = product.category;
  const media = document.createElement('div'); media.className = 'product-media ' + product.category;
  const placeholder = () => { media.replaceChildren(textElement('span', product.category === 'kitchen' ? 'Kitchen' : 'Bath'), textElement('small', 'Product photo pending')); card.querySelector('.brochure-fallback-note')?.remove(); };
  placeholder();
  if (product.image) {
    const image = document.createElement('img');
    let usingBrochure = false;
    image.src = '/' + product.image; image.alt = product.imageAlt || product.title; image.loading = 'lazy'; image.decoding = 'async';
    image.addEventListener('error', () => {
      if (!usingBrochure && product.brochureImage && product.brochureImage !== product.image) {
        usingBrochure = true; image.src = '/' + product.brochureImage; image.alt = product.brochureImageAlt || product.title;
        if (product.brochureImageScope === 'collection') { const note = textElement('p', 'Brochure range reference — several products shown.', 'brochure-fallback-note'); media.after(note); }
      } else placeholder();
    });
    media.replaceChildren(image);
  }
  const body = document.createElement('div'); body.className = 'product-body';
  body.append(textElement('p', product.category === 'kitchen' ? 'Kitchen Accessories' : 'Bathroom Accessories', 'eyebrow'), textElement('h3', product.title));
  if (product.manufacturer) body.append(textElement('p', product.manufacturer, 'product-manufacturer'));
  body.append(textElement('p', product.description));
  if (product.imageScope === 'collection') { const reference = textElement('a', 'View brochure range image', 'image-reference'); reference.href = '/' + product.imageFull; reference.target = '_blank'; reference.rel = 'noopener'; reference.setAttribute('aria-label', 'View ' + product.collection + ' range image in a new tab'); body.append(textElement('p', 'Collection reference image — several products shown.', 'image-note'), reference); }
  if (product.specifications.length) body.append(textElement('p', product.specifications.join(' · '), 'specs'));
  const button = textElement('button', 'Enquire About This Product', 'text-link'); button.type = 'button'; button.dataset.enquire = productLabel(product); button.setAttribute('aria-label', 'Enquire about ' + product.title); body.append(button); card.append(media, body); return card;
}
const more = document.getElementById('show-more');
const collectionSelect = document.getElementById('collection-filter');
const productsMenu = document.getElementById('products-menu');
const categoriesToggle = document.getElementById('categories-toggle');
const productsNav = document.querySelector('.products-nav');
function setCategories(open) { productsNav.classList.toggle('is-open', open); categoriesToggle.setAttribute('aria-expanded', String(open)); }
categoriesToggle.addEventListener('click', event => { if (mobile.matches && !productsNav.classList.contains('is-open')) { event.preventDefault(); setCategories(true); } });
productsNav.addEventListener('focusin', () => { if (!mobile.matches) setCategories(true); });
categoriesToggle.addEventListener('keydown', event => { if (event.key === 'ArrowDown') { event.preventDefault(); setCategories(true); productsMenu.querySelector('a')?.focus(); } });
productsNav.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse' && !mobile.matches) setCategories(true); });
productsNav.addEventListener('pointerleave', () => { if (!productsNav.contains(document.activeElement) && !mobile.matches) setCategories(false); });
productsNav.addEventListener('focusout', () => setTimeout(() => { if (!productsNav.contains(document.activeElement)) setCategories(false); }, 0));
document.addEventListener('keydown', event => { if (event.key === 'Escape') { if (productsNav.classList.contains('is-open')) categoriesToggle.focus(); setCategories(false); } });
document.addEventListener('click', event => { if (!productsNav.contains(event.target)) setCategories(false); });
Promise.all([fetch('/products.json?v=20270101-dazzle-photos').then(r => { if (!r.ok) throw Error(); return r.json(); }), fetch('/categories.json?v=20270101-dazzle-photos').then(r => { if (!r.ok) throw Error(); return r.json(); }), fetch('/navigation.json?v=20270101-dazzle-photos').then(r => { if (!r.ok) throw Error(); return r.json(); })]).then(([products, categories, navigationEntries]) => {
  navigationEntries.forEach(entry => {
    const link = textElement('a', entry.title); link.href = entry.href;
    if (entry.enquiryOnly) link.setAttribute('aria-label', 'Enquire about the ' + entry.title + ' collection');
    document.querySelector('[data-menu="' + entry.category + '"]').append(link);
  });
  const fixedCategory = pageType === 'kitchen' ? 'kitchen' : pageType === 'bath' ? 'bathroom' : null;
  let activeCategory = fixedCategory || 'all';
  let activeCollection = new URLSearchParams(location.search).get('collection') || 'all';
  const initialLimit = pageType === 'home' ? 6 : 12;
  let limit = initialLimit;
  let activeFinish = new URLSearchParams(location.search).get('finish') || '';
  const finishNames = { 'black-pvd': 'Black PVD finish', 'rose-gold-pvd': 'Rose gold PVD finish' };
  if (!finishNames[activeFinish] || !['bathroom-orlov','bathroom-fortune'].includes(activeCollection)) activeFinish = '';
  categories.filter(c => !fixedCategory || c.category === fixedCategory).forEach(c => collectionSelect.add(new Option(c.title, c.id)));
  const requestedCollection = categories.find(c => c.id === activeCollection || c.aliases?.includes(activeCollection));
  activeCollection = requestedCollection ? requestedCollection.id : 'all';
  collectionSelect.value = activeCollection;
  if (activeCollection !== 'all') activeCategory = categories.find(c => c.id === activeCollection).category;
  document.querySelector('.filters').hidden = Boolean(fixedCategory);
  if (interest) products.forEach(product => interest.add(new Option(productLabel(product))));
  function render() {
    const matching = products.filter(p => (activeCategory === 'all' || p.category === activeCategory) && (activeCollection === 'all' || p.collectionId === activeCollection) && (!activeFinish || p.specifications.some(spec => spec.toLowerCase() === finishNames[activeFinish].toLowerCase())));
    grid.replaceChildren(...matching.slice(0, limit).map(productCard));
    railings.hidden = !['all','railings'].includes(activeCategory) || fixedCategory !== null || activeCollection !== 'all';
    count.textContent = activeCategory === 'railings' ? 'Curved glass railings — available on request' : 'Showing ' + Math.min(limit,matching.length) + ' of ' + matching.length + ' products · brochure order' + (activeFinish ? ' · ' + finishNames[activeFinish] : '');
    more.hidden = matching.length <= limit;
    more.textContent = 'Show more (' + Math.max(0, matching.length - limit) + ' remaining)';
    document.querySelectorAll('[data-filter]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === activeCategory)));
    collectionSelect.disabled = activeCategory === 'railings';
  }
  more.addEventListener('click', () => { const previousCount = grid.children.length; limit += 24; render(); const next = grid.children[previousCount]; if (next) { next.tabIndex = -1; next.focus({preventScroll:true}); } });
  document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => { activeCategory = button.dataset.filter; activeCollection = 'all'; activeFinish = ''; collectionSelect.value = 'all'; limit = initialLimit; render(); }));
  collectionSelect.addEventListener('change', () => { activeCollection = collectionSelect.value; activeFinish = ''; if (activeCollection !== 'all') activeCategory = categories.find(c => c.id === activeCollection).category; else activeCategory = fixedCategory || 'all'; limit = initialLimit; render(); });
  render();
  if (interest) { const requested = new URLSearchParams(location.search).get('product'); if (requested) selectInterest(requested); }
}).catch(() => { count.textContent = 'The catalogue could not load. Please reload or email contact@storewellglobal.com for product details.'; });
const form = document.getElementById('enquiry-form');
const status = document.getElementById('form-status');
function prepareEnquiry() {
  if (!form.reportValidity()) return null;
  const data = new FormData(form);
  const fields = [['name','Name'],['company','Company'],['email','Email'],['phone','Phone'],['interest','Product / category'],['quantity','Estimated quantity'],['delivery','Delivery location'],['message','Requirements']];
  return 'StoreWell Global — Quote enquiry\n\n' + fields.map(([key,label]) => label + ': ' + (data.get(key).trim() || 'Not specified')).join('\n\n');
}
if (form) form.addEventListener('submit', event => {
  event.preventDefault(); const body = prepareEnquiry(); if (!body) return;
  window.location.href = 'mailto:contact@storewellglobal.com?subject=' + encodeURIComponent('StoreWell Global enquiry: ' + interest.value) + '&body=' + encodeURIComponent(body);
  status.textContent = 'Your email app has been requested. Review and send the email there. If it did not open, use Copy enquiry below. Nothing has been sent by this website.';
});
if (form) document.getElementById('copy-enquiry').addEventListener('click', async () => {
  const body = prepareEnquiry(); if (!body) return;
  try { await navigator.clipboard.writeText(body); status.textContent = 'Enquiry copied. Paste it into an email to contact@storewellglobal.com. Nothing has been sent.'; }
  catch { document.getElementById('copy-fallback').hidden = false; const field = document.getElementById('enquiry-text'); field.value = body; field.focus(); field.select(); status.textContent = 'Select and copy the prepared enquiry below, then email contact@storewellglobal.com.'; }
});

// Manufacturer introductions prepare an email draft; no details are submitted to a server.
const partnershipForm = document.getElementById('partnership-form');
function preparePartnershipEnquiry() {
  if (!partnershipForm || !partnershipForm.reportValidity()) return null;
  const data = new FormData(partnershipForm);
  const fields = [['name', 'Name'], ['company', 'Company / manufacturer'], ['email', 'Email'], ['country', 'Country / region'], ['website', 'Website'], ['products', 'Products manufactured or supplied'], ['interest', 'Partnership interests']];
  const subject = 'Manufacturer partnership enquiry — ' + data.get('company').trim();
  const body = 'Hello StoreWell Global,\n\nWe would like to explore working together.\n\n' + fields.map(([key, label]) => label + ': ' + (data.get(key).trim() || 'Not provided')).join('\n\n') + '\n\nPlease let us know the next steps for discussing a potential partnership.';
  return { subject, body, url: 'mailto:contact@storewellglobal.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body) };
}
if (partnershipForm) {
  const partnershipStatus = document.getElementById('partnership-status');
  partnershipForm.addEventListener('submit', event => {
    event.preventDefault();
    const draft = preparePartnershipEnquiry();
    if (!draft) return;
    window.location.href = draft.url;
    partnershipStatus.textContent = 'Your email app has been requested. Review the introduction, attach any catalogue or photos, and send it there. If it did not open, use Copy introduction. Nothing has been sent by this website.';
  });
  document.getElementById('copy-partnership').addEventListener('click', async () => {
    const draft = preparePartnershipEnquiry();
    if (!draft) return;
    const introduction = 'To: contact@storewellglobal.com\nSubject: ' + draft.subject + '\n\n' + draft.body;
    try {
      await navigator.clipboard.writeText(introduction);
      partnershipStatus.textContent = 'Introduction copied. Paste it into an email to contact@storewellglobal.com, review and send it yourself. Nothing has been sent.';
    } catch {
      document.getElementById('partnership-fallback').hidden = false;
      const text = document.getElementById('partnership-text');
      text.value = introduction; text.focus(); text.select();
      partnershipStatus.textContent = 'Select and copy your introduction below, then email contact@storewellglobal.com. Nothing has been sent.';
    }
  });
}


function setContactType(type, focus = false) {
  const quoteForm = document.getElementById('enquiry-form');
  const manufacturerForm = document.getElementById('partnership-form');
  if (!quoteForm || !manufacturerForm) return;
  const isManufacturer = type === 'manufacturer';
  quoteForm.hidden = isManufacturer;
  manufacturerForm.hidden = !isManufacturer;
  document.querySelectorAll('input[name="contact-type"]').forEach(radio => { radio.checked = radio.value === (isManufacturer ? 'manufacturer' : 'product'); });
  if (focus) (isManufacturer ? manufacturerForm : quoteForm).elements.name.focus({preventScroll:true});
}
if (document.getElementById('partnership-form')) {
  document.querySelectorAll('input[name="contact-type"]').forEach(radio => radio.addEventListener('change', () => { if (radio.checked) setContactType(radio.value); }));
  document.querySelectorAll('[data-contact-type]').forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    setContactType(link.dataset.contactType);
    document.getElementById('contact').scrollIntoView();
    setContactType(link.dataset.contactType, true);
  }));
  setContactType('product');
}
