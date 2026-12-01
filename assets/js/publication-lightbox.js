(() => {
  const links = document.querySelectorAll('.publication-card__visual, .publication-detail__visual');
  if (!links.length) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'paper-lightbox';
  dialog.setAttribute('aria-label', 'Publication figure');
  dialog.innerHTML = `<div class="paper-lightbox__toolbar"><span>Publication figure</span><button type="button" class="paper-lightbox__zoom">Zoom in</button><button type="button" class="paper-lightbox__close" aria-label="Close figure">Close ×</button></div><div class="paper-lightbox__viewport"><img alt=""></div><p class="paper-lightbox__caption"></p>`;
  document.body.append(dialog);
  const img = dialog.querySelector('img');
  const zoom = dialog.querySelector('.paper-lightbox__zoom');
  let opener;
  let previousOverflow;
  links.forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const source = link.querySelector('img');
      if (!source || !dialog.showModal) return;
      event.preventDefault();
      opener = link;
      img.src = link.href;
      img.alt = source.alt;
      dialog.querySelector('.paper-lightbox__caption').textContent = source.alt;
      previousOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      dialog.showModal();
    });
  });
  zoom.addEventListener('click', () => {
    const expanded = dialog.classList.toggle('is-zoomed');
    zoom.textContent = expanded ? 'Fit to screen' : 'Zoom in';
    zoom.setAttribute('aria-pressed', String(expanded));
  });
  dialog.querySelector('.paper-lightbox__close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.documentElement.style.overflow = previousOverflow;
    dialog.classList.remove('is-zoomed');
    zoom.textContent = 'Zoom in';
    zoom.setAttribute('aria-pressed', 'false');
    opener?.focus({preventScroll: true});
  });
})();
