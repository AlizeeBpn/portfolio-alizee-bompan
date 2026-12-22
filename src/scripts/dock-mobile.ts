/**
 * Dock sur téléphone : réduit en pilule en permanence, il s'ouvre d'un toucher (classe .m-open)
 * et se referme quand on fait défiler, qu'on touche ailleurs ou qu'on appuie sur Échap.
 * Le style est dans src/styles/dock-mobile.css. Chargé par SceneLayout et BaseLayout.
 */
const dock = document.getElementById('dock');
const bar = dock?.querySelector<HTMLElement>('.dock__bar');
const phone = matchMedia('(max-width: 640px)');

if (dock && bar) {
  let openedAt = 0;
  const setA11y = () => {
    if (phone.matches) {
      bar.setAttribute('role', 'button');
      bar.setAttribute('tabindex', dock.classList.contains('m-open') ? '-1' : '0');
      bar.setAttribute('aria-label', 'Ouvrir la navigation');
      bar.setAttribute('aria-expanded', String(dock.classList.contains('m-open')));
    } else {
      ['role', 'tabindex', 'aria-label', 'aria-expanded'].forEach((a) => bar.removeAttribute(a));
      dock.classList.remove('m-open');
    }
  };
  const open = () => { dock.classList.add('m-open'); openedAt = scrollY; setA11y(); };
  const close = () => { if (!dock.classList.contains('m-open')) return; dock.classList.remove('m-open'); setA11y(); };

  // Toucher la pilule l'ouvre ; une fois ouvert, les dossiers et l'avatar fonctionnent normalement
  bar.addEventListener('click', (e) => {
    if (!phone.matches || dock.classList.contains('m-open')) return;
    e.preventDefault(); e.stopPropagation(); open();
  }, true);
  bar.addEventListener('keydown', (e) => {
    if (phone.matches && !dock.classList.contains('m-open') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(); }
  });
  document.addEventListener('click', (e) => { if (!dock.contains(e.target as Node)) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  addEventListener('scroll', () => { if (Math.abs(scrollY - openedAt) > 60) close(); }, { passive: true });
  phone.addEventListener('change', setA11y);
  setA11y();
}
