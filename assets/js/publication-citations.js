(() => {
  const data = document.getElementById('publication-citations');
  if (!data || !window.HTMLDialogElement) return;
  const citations = JSON.parse(data.textContent);
  const dialog = document.createElement('dialog');
  dialog.className = 'citation-dialog';
  dialog.setAttribute('aria-labelledby', 'citation-heading');
  dialog.innerHTML = `<div class="citation-toolbar"><h2 id="citation-heading">BibTeX citation</h2><button type="button" class="citation-close" aria-label="Close citation">Close ×</button></div><p class="citation-title"></p><textarea aria-label="BibTeX citation text" readonly spellcheck="false"></textarea><div class="citation-actions"><button type="button" class="citation-copy">Copy BibTeX</button><span role="status" aria-live="polite"></span></div>`;
  document.body.append(dialog);
  const field = dialog.querySelector('textarea');
  const status = dialog.querySelector('[role=status]');
  let opener, previousOverflow;
  Object.entries(citations).forEach(([id, citation]) => {
    const links = document.querySelector(`#${id} .publication-detail__links`);
    if (!links) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'publication-cite';
    button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9.5 4.5C5 5.1 2.5 8.3 2.5 13v6h8v-8H6.2c.3-2.2 1.5-3.7 3.9-4.5l-.6-2Zm12 0c-4.5.6-7 3.8-7 8.5v6h8v-8h-4.3c.3-2.2 1.5-3.7 3.9-4.5l-.6-2Z" fill="currentColor"/></svg><span>Cite</span>`;
    button.setAttribute('aria-label', `Cite ${citation.title}`);
    button.setAttribute('aria-haspopup', 'dialog');
    links.append(button);
    button.addEventListener('click', () => {
      opener = button;
      field.value = citation.bibtex;
      dialog.querySelector('.citation-title').textContent = citation.title;
      status.textContent = '';
      previousOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      dialog.showModal();
    });
  });
  dialog.querySelector('.citation-copy').addEventListener('click', async () => {
    const text = field.value;
    try {
      await navigator.clipboard.writeText(text);
      if (dialog.open && field.value === text) status.textContent = 'Copied!';
    } catch {
      if (dialog.open && field.value === text) {
        field.focus(); field.select();
        status.textContent = 'Select and copy the highlighted text.';
      }
    }
  });
  dialog.querySelector('.citation-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    document.documentElement.style.overflow = previousOverflow;
    opener?.focus({preventScroll: true});
  });
})();
