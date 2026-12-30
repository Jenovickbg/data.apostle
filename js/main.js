/* Modèle A : souligne dans le menu la section en cours de lecture. */
{
  const liens = [...document.querySelectorAll('#nav a[href^="#"]')];
  const sections = liens.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const suivi = new IntersectionObserver(entrees => {
      for (const e of entrees) {
        if (!e.isIntersecting) continue;
        for (const a of liens) a.classList.toggle('actif', a.getAttribute('href') === '#' + e.target.id);
      }
    }, { rootMargin: '-45% 0px -50% 0px' });
    for (const s of sections) suivi.observe(s);
  }
}
