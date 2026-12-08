// WhatsApp da profissional: DDI + DDD + número, somente dígitos.
const WHATSAPP_NUMBER = '5584988273977';
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', open);
  menuButton.textContent = open ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = '☰';
  if (document.querySelector('#procedure-view').hidden === false) {
    window.showHomeView(a.getAttribute('href'));
  }
}));

document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelector('#whatsapp').addEventListener('click', () => {
  const topic = document.querySelector('#topic').value;
  const message = document.querySelector('#message').value.trim() || 'Olá! Gostaria de mais informações e horários disponíveis.';
  const fullMessage = `Olá, Wanessa! Tenho interesse em: ${topic}. ${message}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fullMessage)}`, '_blank', 'noopener,noreferrer');
});

const homeSections = [...document.querySelector('main').children]
  .filter(element => element.id !== 'procedure-view');
const procedureView = document.querySelector('#procedure-view');

function showHomeView(targetHash, updateHistory = true) {
  procedureView.hidden = true;
  homeSections.forEach(element => { element.hidden = false; });
  if (updateHistory) history.pushState({ page: 'home' }, '', location.pathname + location.search);
  const target = typeof targetHash === 'string' && targetHash.startsWith('#')
    ? document.querySelector(targetHash)
    : document.querySelector('#precos');
  if (target) target.scrollIntoView({ behavior: 'smooth' });
}

function showProcedureView(key, updateHistory = true) {
  // Cada botão usa sua própria chave; não há associação genérica entre procedimentos.
  if (typeof key !== 'string' || !Object.prototype.hasOwnProperty.call(procedureDetails, key)) {
    console.warn('Procedimento não encontrado:', key);
    return;
  }
  homeSections.forEach(element => { element.hidden = true; });
  procedureView.hidden = false;
  window.renderProcedureDetail(key);
  if (updateHistory) history.pushState({ page: 'procedure', key }, '', `#procedimento-${encodeURIComponent(key)}`);
  procedureView.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

window.showHomeView = showHomeView;
window.showProcedureView = showProcedureView;

// Delegação de eventos: lê a chave do botão efetivamente acionado, evitando
// reaproveitar por engano a rota de outro card.
document.addEventListener('click', event => {
  const detailsButton = event.target.closest('.details-button[data-procedure]');
  if (detailsButton) {
    event.preventDefault();
    event.stopPropagation();
    showProcedureView(detailsButton.dataset.procedure);
    return;
  }

  const babyCard = event.target.closest('.service-card[data-procedure="bebe"]');
  if (babyCard && !event.target.closest('a')) {
    showProcedureView('bebe');
  }
});

// Permite abrir links compartilhados e navegar corretamente com voltar/avançar.
function restoreRouteFromUrl() {
  const match = location.hash.match(/^#procedimento-(.+)$/);
  if (match) {
    const key = decodeURIComponent(match[1]);
    if (Object.prototype.hasOwnProperty.call(procedureDetails, key)) {
      showProcedureView(key, false);
      return;
    }
  }
  procedureView.hidden = true;
  homeSections.forEach(element => { element.hidden = false; });
}
window.addEventListener('popstate', restoreRouteFromUrl);
window.addEventListener('hashchange', restoreRouteFromUrl);
restoreRouteFromUrl();


/* Abertura e fechamento acessíveis do popup Piercing Day */
const piercingDayModal = document.querySelector('#piercing-day-modal');
if (piercingDayModal) {
  const closePiercingDay = () => {
    piercingDayModal.hidden = true;
    document.body.classList.remove('piercing-day-open');
  };
  const openPiercingDay = () => {
    piercingDayModal.hidden = false;
    document.body.classList.add('piercing-day-open');
    piercingDayModal.querySelector('.piercing-day-close').focus();
  };
  piercingDayModal.querySelectorAll('[data-close-piercing-day]').forEach(button =>
    button.addEventListener('click', closePiercingDay)
  );
  piercingDayModal.querySelector('.piercing-day-dismiss').addEventListener('click', closePiercingDay);
  piercingDayModal.querySelector('#piercing-day-see-prices').addEventListener('click', closePiercingDay);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !piercingDayModal.hidden) closePiercingDay();
  });
  // Exibe na entrada do site; não grava preferência para reaparecer em novas visitas.
  window.requestAnimationFrame(openPiercingDay);
}
