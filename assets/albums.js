(() => {
  const archive = document.getElementById('album-browser');
  const fallback = document.getElementById('project-gallery');
  const controls = archive.querySelector('.album-controls');
  const grid = document.getElementById('album-grid');
  const status = document.getElementById('album-status');
  const more = document.getElementById('album-more');
  const pageSize = 12;
  const highlights = [66, 19, 116, 1, 77, 124, 89, 135, 137, 132, 64, 92];
  const team = [66, 116, 68, 72, 77, 78, 84, 118, 119, 123, 124, 125, 126, 87, 89, 91, 137, 52, 132, 64, 92];
  let origin;
  let observer;

  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-photo]');
    if (!link || !window._gallery || event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    const viewer = document.getElementById('lightbox');
    if (!viewer) return;

    event.preventDefault();
    origin = link;
    window._gallery.open(Number(link.dataset.photo) - 1);
    if (!observer) {
      observer = new MutationObserver(() => {
        if (viewer.hidden && origin) {
          origin.focus({ preventScroll: true });
          origin = undefined;
        }
      });
      observer.observe(viewer, { attributes: true, attributeFilter: ['hidden'] });
    }
  });

  function card(item) {
    const link = document.createElement('a');
    link.className = item.id >= 4 && item.id <= 18 ? 'album-card diagram' : 'album-card';
    link.href = item.file;
    link.dataset.photo = item.id;

    const frame = document.createElement('span');
    frame.className = 'album-image';
    const image = document.createElement('img');
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.src = item.file.replace(/^assets\//, 'assets/thumbs/');
    image.addEventListener('error', () => { image.src = item.file; }, { once: true });
    frame.append(image);

    const caption = document.createElement('span');
    caption.className = 'album-caption';
    caption.textContent = item.caption;
    link.append(frame, caption);
    return link;
  }

  async function init() {
    const response = await fetch('metadata.json', { cache: 'no-cache' });
    if (!response.ok) return;
    const { gallery } = await response.json();
    const all = gallery.items;
    const photoById = new Map(all.map(photo => [photo.id, photo]));
    const between = (photo, start, end) => start <= photo.id && photo.id <= end;
    const albums = [
      ['Highlights', highlights.map(id => photoById.get(id)).filter(Boolean)],
      ['The team', team.map(id => photoById.get(id)).filter(Boolean)],
      ['Vehicles', all.filter(photo => photo.id <= 2 || between(photo, 19, 31) || between(photo, 94, 111))],
      ['Design & testing', all.filter(photo => between(photo, 4, 18))],
      ['Competition', all.filter(photo => between(photo, 32, 86) || between(photo, 112, 124))],
      ['Launch day', all.filter(photo => photo.id === 3 || between(photo, 38, 40) ||
        between(photo, 48, 64) || between(photo, 87, 93) || photo.id >= 125)],
      ['Castor recovery', all.filter(photo => between(photo, 134, 137))],
      ['All photos', all],
    ];
    let displayed = 0;
    let active = albums[0][1];
    let activeButton;

    function showNextPage() {
      const next = active.slice(displayed, displayed + pageSize).map(card);
      grid.append(...next);
      displayed += next.length;
      status.textContent = `${displayed} of ${active.length} photos`;
      more.hidden = displayed === active.length;
      if (more.hidden && document.activeElement === more) next[0]?.focus();
    }

    for (const [label, photos] of albums) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.setAttribute('aria-controls', 'album-grid');
      button.setAttribute('aria-pressed', String(!activeButton));
      if (!activeButton) activeButton = button;
      button.addEventListener('click', () => {
        if (button === activeButton) return;
        activeButton.setAttribute('aria-pressed', 'false');
        activeButton = button;
        button.setAttribute('aria-pressed', 'true');
        active = photos;
        displayed = 0;
        grid.replaceChildren();
        showNextPage();
      });
      controls.append(button);
    }
    more.addEventListener('click', showNextPage);
    showNextPage();
    archive.hidden = false;
    fallback.hidden = true;
  }

  init().catch(() => {
    // The shared project gallery remains available if the album view cannot load.
  });
})();
