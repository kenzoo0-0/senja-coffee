/* Render client content as text and DOM elements. Edit config.js for customization. */
(() => {
  const config = window.CAFE_CONFIG;
  const words = config.name.trim().split(/\s+/);
  const tokens = {
    name: config.name,
    shortName: words[0],
    shortNameLower: words[0].toLocaleLowerCase(),
    city: config.location.city,
    cityUpper: config.location.city.toLocaleUpperCase(),
    country: config.location.country
  };
  const resolve = value => String(value ?? '').replace(/\{(\w+)\}/g, (match, key) => tokens[key] ?? match);
  const view = {
    ...config,
    sealText: `${config.name.toUpperCase()} · ${tokens.cityUpper} · `,
    location: { ...config.location, short: `${tokens.city}, ${tokens.country}` },
    footer: { ...config.footer, location: `${tokens.city}, ${tokens.country}` }
  };
  const get = path => path.split('.').reduce((value, key) => value?.[key], view);
  const byId = id => document.getElementById(id);
  // Resolve project assets against the page directory on Live Server and
  // GitHub Pages (e.g. /senja-coffee/). A leading / in a local asset path
  // should not send the request to the domain root.
  const assetUrl = path => new URL(path.replace(/^\/(?!\/)/, ''), document.baseURI).href;
  const element = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = resolve(text);
    if (className) node.className = className;
    return node;
  };
  const image = (data, lazy = true) => {
    const node = element('img');
    setImage(node, data);
    if (lazy) node.loading = 'lazy';
    return node;
  };
  function setImage(node, data) {
    node.src = assetUrl(data.src);
    node.alt = resolve(data.alt);
    if (data.width) node.width = data.width;
    if (data.height) node.height = data.height;
  }
  document.title = `${config.name} — ${resolve(config.tagline)}`;
  document.querySelector('meta[name="description"]').content = resolve(config.hero.description);
  byId('favicon').href = assetUrl(config.logo);
  document.querySelectorAll('[data-field]').forEach(node => {
    node.textContent = resolve(get(node.dataset.field));
  });
  document.querySelectorAll('[data-logo]').forEach(node => { node.src = assetUrl(config.logo); });
  document.querySelectorAll('[data-brand]').forEach(node => {
    node.setAttribute('aria-label', `${config.name}, beranda`);
    node.querySelector('[data-brand-primary]').textContent = words[0];
    const secondary = node.querySelector('[data-brand-secondary]');
    secondary.textContent = words.slice(1).join(' ');
    secondary.hidden = !secondary.textContent;
  });
  document.querySelectorAll('[data-image]').forEach(node => setImage(node, get(node.dataset.image)));
  config.about.paragraphs.forEach(text => byId('about-paragraphs').append(element('p', text)));
  config.menu.forEach(item => {
    const card = element('article', undefined, 'menu-card');
    const title = element('div', undefined, 'card-title');
    title.append(element('h3', item.name), element('span', item.price));
    card.append(image(item.image), title, element('p', item.description));
    byId('menu-items').append(card);
  });
  config.gallery.forEach(item => {
    const link = element('a', undefined, 'gallery-item');
    link.href = assetUrl(item.src);
    link.dataset.caption = resolve(item.caption);
    link.setAttribute('aria-label', `Perbesar foto ${resolve(item.caption)}`);
    link.append(image(item));
    byId('gallery-items').append(link);
  });
  function lines(id, values) {
    const target = byId(id);
    values.forEach((value, index) => {
      if (index) target.append(element('br'));
      target.append(document.createTextNode(resolve(value)));
    });
  }
  lines('address', config.location.address);
  lines('hours', config.hours.map(row => `${row.days} · ${row.time}`));

  // Blank or invalid URLs never produce a misleading live button.
  function httpsUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' ? url.href : '';
    } catch { return ''; }
  }
  const maps = httpsUrl(config.location.mapsUrl);
  if (maps) {
    const link = element('a', 'Open Maps ↗', 'button button-light');
    link.href = maps;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(element('span', ' (tab baru)', 'visually-hidden'));
    byId('maps-link').append(link);
  } else {
    byId('maps-link').append(element('span', 'Maps belum tersedia', 'unavailable'));
  }
  const contacts = [];
  const { email, whatsapp, instagramUrl } = config.contact;
  if (email) contacts.push([email, `mailto:${email}`]);
  if (/^\d{8,15}$/.test(whatsapp)) contacts.push(['WhatsApp', `https://wa.me/${whatsapp}`]);
  const instagram = httpsUrl(instagramUrl);
  if (instagram) contacts.push(['Instagram', instagram]);
  contacts.forEach(([label, href]) => {
    const link = element('a', label);
    link.href = href;
    if (href.startsWith('https:')) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.append(element('span', ' (tab baru)', 'visually-hidden'));
    }
    byId('contact-links').append(link);
  });
  if (!contacts.length) byId('contact-links').append(element('span', 'Kontak belum tersedia'));
})();
