'use strict';

const byId = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const requested = params.get('category');
const category = Object.hasOwn(catalog, requested) ? requested : 'monitors';
const group = catalog[category];
const tier = group.tiers.find((entry) => entry.id === params.get('budget')) ?? group.tiers[0];

function node(tag, text, parent) {
  const element = document.createElement(tag);
  element.textContent = text;
  parent.append(element);
  return element;
}

function filterLink(parent, label, href, selected) {
  const link = node('a', label, parent);
  link.href = href;
  if (selected) link.setAttribute('aria-current', 'page');
  return link;
}

function affiliateUrl(name) {
  const value = affiliateLinks[name];
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && ['flipkart.com', 'www.flipkart.com'].includes(url.hostname)
      && url.searchParams.get('affid') ? url.href : null;
  } catch {
    return null;
  }
}

for (const [key, option] of Object.entries(catalog)) {
  const link = filterLink(byId('categories'), option.label, `?category=${key}#browse`, key === category);
  const icon = document.createElement('span');
  icon.className = 'icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = option.icon;
  link.prepend(icon);
}
for (const option of group.tiers) {
  filterLink(byId('budgets'), option.label, `?category=${category}&budget=${option.id}#browse`, option === tier);
}
byId('category-title').textContent = group.label;
byId('category-help').textContent = group.description;
document.title = `${group.label} ${tier.label} in India · DeskCompare`;
byId('count').textContent = `${tier.products.length} models · ${tier.label}`;

const hasRetailer = tier.products.some(([name]) => affiliateUrl(name));
const header = node('tr', '', byId('head'));
for (const heading of ['Model', ...group.columns, ...(hasRetailer ? ['Where to buy'] : [])]) {
  node('th', heading, header).scope = 'col';
}

function renderProducts() {
  const products = [...tier.products];
  if (byId('sort').value === 'name') products.sort(([left], [right]) => left.localeCompare(right));
  const table = byId('rows');
  table.replaceChildren();
  for (const [name, ...specs] of products) {
    const row = node('tr', '', table);
    node('th', name, row).scope = 'row';
    for (const spec of specs) node('td', spec, row);
    if (hasRetailer) {
      const purchase = node('td', '', row);
      const url = affiliateUrl(name);
      if (url) {
        const link = node('a', 'Check Flipkart', purchase);
        link.href = url;
        link.rel = 'sponsored';
      }
    }
  }
}
byId('sort').addEventListener('change', renderProducts);
renderProducts();
if (hasRetailer) document.querySelector('.note').textContent =
  'Budget tiers are editorial shortlists. Prices and stock can change. We may earn a commission on eligible Flipkart purchases.';
