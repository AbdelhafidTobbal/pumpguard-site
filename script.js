// PumpGuard AI landing interactions (no dependencies)
const burger = document.getElementById('burger');
const mnav = document.getElementById('mnav');

burger?.addEventListener('click', () => {
  const open = mnav.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  mnav.setAttribute('aria-hidden', open ? 'false' : 'true');
});

mnav?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    mnav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    mnav.setAttribute('aria-hidden', 'true');
  });
});

// Image modal
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');
const modalCap = document.getElementById('modalCap');

function openModal(src, caption){
  if(!modal || !modalImg) return;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden','false');
  modalImg.src = src;
  modalImg.alt = caption || 'Aperçu image';
  if(modalCap) modalCap.textContent = caption || '';
}
function closeModal(){
  if(!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden','true');
  if(modalImg) modalImg.src = '';
}

document.querySelectorAll('[data-modal]').forEach(el => {
  el.addEventListener('click', () => {
    const src = el.getAttribute('data-modal');
    const cap = el.getAttribute('data-caption') || '';
    if(src) openModal(src, cap);
  });
});

modal?.addEventListener('click', (e) => {
  if(e.target?.getAttribute?.('data-close') === '1') closeModal();
});
document.addEventListener('keydown', (e) => {
  if(e.key === 'Escape') closeModal();
});

// Fake send
document.getElementById('fakeSend')?.addEventListener('click', () => {
  alert("Merci ! Ce formulaire est statique (GitHub Pages). Connectez Formspree/Netlify pour recevoir les messages.");
});
