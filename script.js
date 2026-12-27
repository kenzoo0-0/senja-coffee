document.documentElement.classList.add('js');
const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');
const links = [...document.querySelectorAll('.nav-link')];

function closeNavigation() {
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Buka navigasi');
  navigation.classList.remove('open');
}

toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Tutup navigasi' : 'Buka navigasi');
  navigation.classList.toggle('open', open);
});
links.forEach(link => link.addEventListener('click', closeNavigation));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    closeNavigation();
    toggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!navigation.contains(event.target) && !toggle.contains(event.target)) closeNavigation();
});
window.matchMedia('(min-width: 821px)').addEventListener('change', closeNavigation);

const sections = links.map(link => document.querySelector(link.getAttribute('href')));
function updateActiveLink() {
  const marker = window.scrollY + 130;
  let current = sections[0];
  sections.forEach(section => {
    if (section.offsetTop <= marker) current = section;
  });
  const pageHeight = document.documentElement.scrollHeight;
  if (pageHeight > window.innerHeight && window.scrollY + window.innerHeight >= pageHeight - 2) {
    current = sections[sections.length - 1];
  }
  links.forEach((link, index) => {
    const active = sections[index] === current;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateActiveLink, { passive: true });
window.addEventListener('resize', updateActiveLink);
updateActiveLink();

const lightbox = document.querySelector('.lightbox');
const preview = lightbox.querySelector('img');
const imageStatus = lightbox.querySelector('.image-status');
let galleryTrigger = null;
document.querySelectorAll('.gallery-item').forEach(link => {
  link.addEventListener('click', event => {
    // Preserve normal link behavior for modified clicks.
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (typeof lightbox.showModal !== 'function') return;
    event.preventDefault();
    galleryTrigger = link;
    const image = link.querySelector('img');
    preview.hidden = true;
    imageStatus.hidden = true;
    preview.alt = image.alt;
    preview.onload = () => { preview.hidden = false; imageStatus.hidden = true; };
    preview.onerror = () => { preview.hidden = true; imageStatus.hidden = false; };
    lightbox.querySelector('p').textContent = link.dataset.caption;
    preview.src = link.href;
    lightbox.showModal();
    document.body.classList.add('dialog-open');
  });
});
lightbox.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  preview.onload = null;
  preview.onerror = null;
  preview.removeAttribute('src');
  if (galleryTrigger) galleryTrigger.focus();
  galleryTrigger = null;
});
lightbox.querySelector('.close-lightbox').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) {
    const rect = lightbox.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) lightbox.close();
  }
});
document.querySelector('#year').textContent = new Date().getFullYear();
