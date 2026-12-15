// Interações do site; links de procedimentos são páginas HTML reais.
const WHATSAPP_NUMBER = '5584988273977';
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  }));
}
document.querySelectorAll('#year').forEach(el => {
  el.textContent = new Date().getFullYear();
});
const whatsapp = document.querySelector('#whatsapp');
if (whatsapp) {
  whatsapp.addEventListener('click', () => {
    const topic = document.querySelector('#topic').value;
    const message = document.querySelector('#message').value.trim() || 'Olá! Gostaria de mais informações e horários disponíveis.';
    const fullMessage = `Olá, Wanessa! Tenho interesse em: ${topic}. ${message}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fullMessage)}`, '_blank', 'noopener,noreferrer');
  });
}
document.querySelectorAll('.service-card.procedure-link').forEach(card => {
  card.addEventListener('click', event => {
    if (!event.target.closest('a, button') && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      const link = card.querySelector('a[href]');
      if (link) window.location.assign(link.href);
    }
  });
});
// Mantém os antigos links compartilhados no formato #procedimento-helix.
function restoreLegacyRoute() {
  const prefix = '#procedimento-';
  if (!location.hash.startsWith(prefix)) return;
  let key;
  try { key = decodeURIComponent(location.hash.slice(prefix.length)); }
  catch { return; }
  const link = Array.from(document.querySelectorAll('.details-button[data-procedure]'))
    .find(item => item.dataset.procedure === key);
  if (link) location.replace(link.href);
}
window.addEventListener('hashchange', restoreLegacyRoute);
restoreLegacyRoute();
