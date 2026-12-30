/* Fonctions communes : liens des réseaux, année, menu mobile. Ne pas modifier. */
{
  const reglages = window.DATA_APOSTLE || { liens: {} };
  const liens = reglages.liens || {};

  for (const a of document.querySelectorAll('[data-lien]')) {
    const url = (liens[a.dataset.lien] || '').trim();
    if (url) {
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener';
    } else {
      a.href = '#plateformes';
      a.classList.add('sans-lien');
      a.title = 'Lien à venir';
    }
  }

  const email = (reglages.email || '').trim();
  for (const el of document.querySelectorAll('[data-email]')) {
    if (email) {
      el.href = 'mailto:' + email;
      el.textContent = email;
    } else {
      el.closest('[data-email-bloc]')?.remove();
    }
  }

  for (const el of document.querySelectorAll('[data-annee]')) {
    el.textContent = new Date().getFullYear();
  }

  const bouton = document.querySelector('.menu-btn');
  const nav = document.getElementById('nav');
  if (bouton && nav) {
    const fermer = () => {
      document.body.classList.remove('nav-ouverte');
      bouton.setAttribute('aria-expanded', 'false');
    };
    bouton.addEventListener('click', () => {
      const ouvert = document.body.classList.toggle('nav-ouverte');
      bouton.setAttribute('aria-expanded', String(ouvert));
    });
    nav.addEventListener('click', e => { if (e.target.closest('a')) fermer(); });
    addEventListener('keydown', e => { if (e.key === 'Escape') fermer(); });
  }
}
