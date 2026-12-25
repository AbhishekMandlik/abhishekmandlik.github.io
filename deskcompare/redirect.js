'use strict';

// Preserve category and budget URLs shared before the category pages existed.
const routes = {monitors: 'monitor', hubs: 'hub', webcams: 'webcam', headphones: 'headphones'};
const query = new URLSearchParams(location.search);
const category = query.get('category');
if (Object.hasOwn(routes, category)) {
  const budget = query.get('budget');
  location.replace(`./${routes[category]}/${budget ? '?' + new URLSearchParams({budget}) : ''}`);
}
