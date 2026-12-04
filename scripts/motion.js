/* Optional, finite reveals. All source content is visible before enhancement.
   Only opacity changes: stable composition, no forced layout and no hidden class. */
(() => {
  'use strict';
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const selectors = '.selected-work__intro,.direction,.exhibit,.craft-principle,.lab-next__copy,.product-gallery,.product-features,.product-status';
  const played = new WeakSet();
  const active = new Set();
  let observer;
  const stop = () => {
    observer?.disconnect();
    active.forEach(animation => animation.cancel());
    active.clear();
  };
  const start = () => {
    stop();
    if (preference.matches) return;
    observer = new IntersectionObserver(entries => {
      let stagger = 0;
      entries.forEach(entry => {
        if (!entry.isIntersecting || played.has(entry.target)) return;
        played.add(entry.target);
        observer.unobserve(entry.target);
        // Do not dim an element the user is already operating by keyboard.
        if (entry.target.contains(document.activeElement)) return;
        const animation = entry.target.animate([{ opacity: .55 }, { opacity: 1 }], {
          duration: 360, delay: Math.min(stagger++ * 35, 70), easing: 'cubic-bezier(.22,1,.36,1)',
        });
        active.add(animation);
        animation.finished.catch(() => {}).finally(() => active.delete(animation));
      });
    }, { threshold: .08 });
    document.querySelectorAll(selectors).forEach(element => {
      if (!played.has(element)) observer.observe(element);
    });
  };
  preference.addEventListener('change', start);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else start(); });
  addEventListener('pagehide', stop);
  addEventListener('pageshow', start);
  // Defer decorative work until a rendered frame; it never gates page content.
  requestAnimationFrame(start);
})();
