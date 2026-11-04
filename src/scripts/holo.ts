/**
 * Effet holographique au survol ([data-holo]) : la position de la souris est lissée
 * (comme un ressort) et exposée en --mx / --my (0 → 1). La classe `is-holo` est posée
 * pendant le survol. Styles des calques `.holo-foil` / `.holo-glare` dans global.css.
 * Rien n'est branché sur mobile ni avec les animations réduites.
 */
const enabled =
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const attach = (el: HTMLElement) => {
  const target = { x: 0.5, y: 0.5 };
  const current = { x: 0.5, y: 0.5 };
  let raf = 0;
  const tick = () => {
    current.x += (target.x - current.x) * 0.14;
    current.y += (target.y - current.y) * 0.14;
    el.style.setProperty('--mx', current.x.toFixed(3));
    el.style.setProperty('--my', current.y.toFixed(3));
    const settled = Math.abs(target.x - current.x) < 0.002 && Math.abs(target.y - current.y) < 0.002;
    raf = settled ? 0 : requestAnimationFrame(tick);
  };
  const kick = () => {
    if (!raf) raf = requestAnimationFrame(tick);
  };
  el.addEventListener('pointerenter', () => el.classList.add('is-holo'));
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    target.x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    target.y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    kick();
  });
  el.addEventListener('pointerleave', () => {
    el.classList.remove('is-holo');
    target.x = 0.5;
    target.y = 0.5;
    kick();
  });
};

if (enabled) document.querySelectorAll<HTMLElement>('[data-holo]').forEach(attach);
