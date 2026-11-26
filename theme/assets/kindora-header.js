/* Enhance Dawn's keyboard-operable disclosures for fine pointers. */
(() => {
  if (window.kindoraHeaderHoverReady) return;
  window.kindoraHeaderHoverReady = true;
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 990px)');

  function disclosure(target) {
    return target instanceof Element ? target.closest('.header__inline-menu header-menu > details') : null;
  }

  function closeHoverMenu(details) {
    if (!details || details.dataset.kindoraHover !== 'true') return;
    if (details.matches(':hover') || details.contains(document.activeElement)) return;
    details.open = false;
    details.querySelector(':scope > summary')?.setAttribute('aria-expanded', 'false');
    delete details.dataset.kindoraHover;
  }

  document.addEventListener('pointerover', (event) => {
    if (!canHover.matches || event.pointerType === 'touch') return;
    const details = disclosure(event.target);
    if (!details || details.contains(event.relatedTarget) || details.open) return;
    details.dataset.kindoraHover = 'true';
    details.open = true;
    details.querySelector(':scope > summary')?.setAttribute('aria-expanded', 'true');
  });

  document.addEventListener('pointerout', (event) => {
    const details = disclosure(event.target);
    if (!details || details.contains(event.relatedTarget)) return;
    closeHoverMenu(details);
  });

  document.addEventListener('focusout', (event) => {
    const details = disclosure(event.target);
    if (!details || details.contains(event.relatedTarget)) return;
    requestAnimationFrame(() => closeHoverMenu(details));
  });
})();
