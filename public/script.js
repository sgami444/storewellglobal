'use strict';
document.getElementById('year').textContent = new Date().getFullYear();
const navigation = document.getElementById('navigation');
const menu = document.querySelector('.menu-toggle');
const mobile = window.matchMedia('(max-width: 700px)');
function resetMenu() { menu.hidden = !mobile.matches; navigation.hidden = mobile.matches; menu.setAttribute('aria-expanded', 'false'); }
resetMenu();
mobile.addEventListener('change', resetMenu);
menu.addEventListener('click', () => { navigation.hidden = !navigation.hidden; menu.setAttribute('aria-expanded', String(!navigation.hidden)); });
navigation.addEventListener('click', event => { if (event.target.closest('a') && mobile.matches) { navigation.hidden = true; menu.setAttribute('aria-expanded', 'false'); } });
const interest = document.getElementById('interest');
const grid = document.getElementById('product-grid');
const count = document.getElementById('product-count');
const railings = document.getElementById('railings');
function selectInterest(value) {
  if (![...interest.options].some(option => option.value === value)) interest.add(new Option(value, value));
  interest.value = value;
  document.getElementById('contact').scrollIntoView();
  interest.focus({ preventScroll: true });
}
document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-enquire], [data-interest]');
  if (trigger) { event.preventDefault(); selectInterest(trigger.dataset.enquire || trigger.dataset.interest); }
});
function textElement(tag, text, className) { const element = document.createElement(tag); element.textContent = text; if (className) element.className = className; return element; }
function productCard(product) {
  const card = document.createElement('article'); card.className = 'product-card'; card.dataset.category = product.category;
  const media = document.createElement('div'); media.className = 'product-media ' + product.category;
  const placeholder = () => { media.replaceChildren(textElement('span', product.category === 'kitchen' ? 'Kitchen' : 'Bath'), textElement('small', 'Product photo pending')); };
  placeholder();
  if (product.image) { const image = document.createElement('img'); image.src = product.image; image.alt = product.imageAlt || product.title; image.loading = 'lazy'; image.decoding = 'async'; image.addEventListener('error', placeholder); media.replaceChildren(image); }
  const body = document.createElement('div'); body.className = 'product-body';
  body.append(textElement('p', product.manufacturer, 'eyebrow'), textElement('h3', product.title), textElement('p', product.description));
  if (product.specifications.length) body.append(textElement('p', product.specifications.join(' · '), 'specs'));
  const button = textElement('button', 'Enquire About This Product', 'text-link'); button.type = 'button'; button.dataset.enquire = product.title + ' — ' + product.manufacturer; button.setAttribute('aria-label', 'Enquire about ' + product.title); body.append(button); card.append(media, body); return card;
}
fetch('products.json').then(response => { if (!response.ok) throw new Error('Catalogue unavailable'); return response.json(); }).then(products => {
  grid.replaceChildren(...products.map(productCard));
  products.forEach(product => interest.add(new Option(product.title + ' — ' + product.manufacturer)));
  document.querySelector('.filters').hidden = false;
  function filter(category) {
    let visible = 0;
    [...grid.children].forEach(card => { card.hidden = category !== 'all' && card.dataset.category !== category; if (!card.hidden) visible++; });
    railings.hidden = !['all', 'railings'].includes(category);
    count.textContent = category === 'railings' ? 'Project-specific railings · available on request' : visible + ' selected products' + (category === 'all' ? ' · plus curved glass railings on request' : '');
    document.querySelectorAll('[data-filter]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
  }
  document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => filter(button.dataset.filter)));
  filter('all');
}).catch(() => { count.textContent = 'The catalogue could not load. Please reload the page or email us for product details.'; });
const form = document.getElementById('enquiry-form');
const status = document.getElementById('form-status');
function prepareEnquiry() {
  if (!form.reportValidity()) return null;
  const data = new FormData(form);
  const fields = [['name','Name'],['company','Company'],['email','Email'],['phone','Phone'],['interest','Product / category'],['quantity','Estimated quantity'],['delivery','Delivery location'],['message','Requirements']];
  return 'StoreWell Global — Quote enquiry\n\n' + fields.map(([key,label]) => label + ': ' + (data.get(key).trim() || 'Not specified')).join('\n\n');
}
form.addEventListener('submit', event => {
  event.preventDefault(); const body = prepareEnquiry(); if (!body) return;
  window.location.href = 'mailto:contact@storewellglobal.com?subject=' + encodeURIComponent('StoreWell Global enquiry: ' + interest.value) + '&body=' + encodeURIComponent(body);
  status.textContent = 'Your email app has been requested. Review and send the email there. If it did not open, use Copy enquiry below. Nothing has been sent by this website.';
});
document.getElementById('copy-enquiry').addEventListener('click', async () => {
  const body = prepareEnquiry(); if (!body) return;
  try { await navigator.clipboard.writeText(body); status.textContent = 'Enquiry copied. Paste it into an email to contact@storewellglobal.com. Nothing has been sent.'; }
  catch { document.getElementById('copy-fallback').hidden = false; const field = document.getElementById('enquiry-text'); field.value = body; field.focus(); field.select(); status.textContent = 'Select and copy the prepared enquiry below, then email contact@storewellglobal.com.'; }
});
