/* Real project categories; all projects and links remain available without JS. */
(() => {
  'use strict';
  const directions = [...document.querySelectorAll('[data-direction]')];
  const projects = [...document.querySelectorAll('[data-domain]')];
  const directory = document.querySelector('.footer-directory');
  const mobile = matchMedia('(max-width:760px)');
  const setDirectory = () => { if (directory) directory.open = !mobile.matches; };
  setDirectory(); mobile.addEventListener('change', setDirectory);
  const reset = document.querySelector('#portfolio-show-all');
  const status = document.querySelector('#portfolio-filter-status');
  const apply = category => {
    let count = 0;
    projects.forEach(project => { project.hidden = !!category && project.dataset.domain !== category; if (!project.hidden) count++; });
    directions.forEach(link => { if (link.dataset.direction === category) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current'); });
    reset.hidden = !category;
    status.textContent = category ? `${count} ${count === 1 ? 'project' : 'projects'}` : '';
  };
  directions.forEach(link => link.addEventListener('click', () => apply(link.dataset.direction)));
  reset?.addEventListener('click', () => { apply(null); document.querySelector('.exhibit:not([hidden]) a')?.focus({preventScroll:true}); });
  // Retained company anchors inside disclosures must work on direct entry too.
  const revealAnchor = () => {
    let target;
    try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { return; }
    if (!target) return;
    let ancestor = target.parentElement;
    let opened = false;
    while (ancestor) { if (ancestor.tagName === 'DETAILS') { ancestor.open = true; opened = true; } ancestor = ancestor.parentElement; }
    if (opened) target.scrollIntoView();
    if (target.closest('[data-project]')?.hidden) apply(null);
  };
  addEventListener('hashchange', revealAnchor);
  revealAnchor();
})();
