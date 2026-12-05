const filters = document.querySelector('.library-filters');
if (filters) {
  const type = filters.querySelector('#work-type');
  const brand = filters.querySelector('#work-brand');
  const status = document.querySelector('.library-status');
  const items = [...document.querySelectorAll('.library-item')];

  function updateLibrary() {
    let visible = 0;
    for (const item of items) {
      const matchesType = !type.value || item.dataset.work === type.value;
      const matchesBrand = !brand.value || item.dataset.brand === brand.value;
      item.hidden = !(matchesType && matchesBrand);
      if (!item.hidden) visible++;
    }
    status.textContent = visible
      ? `${visible} ${visible === 1 ? 'project' : 'projects'}`
      : 'No projects match. Try a different work type or brand.';
  }

  filters.hidden = false;
  status.hidden = false;
  filters.addEventListener('change', updateLibrary);
  updateLibrary();
}

const dialog = document.querySelector('.media-dialog');
if (typeof dialog?.showModal === 'function') {
  const frame = dialog.querySelector('.media-frame');
  let trigger;
  document.querySelectorAll('[data-play]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = link;
      dialog.showModal();
      const video = document.createElement('iframe');
      video.title = 'Panadol Cold & Flu office-worker commercial';
      video.allow = 'autoplay; encrypted-media; picture-in-picture';
      video.allowFullscreen = true;
      video.src = 'https://www.youtube-nocookie.com/embed/yqHkFs0WViU?autoplay=1';
      frame.replaceChildren(video);
    });
  });
  dialog.addEventListener('close', () => {
    frame.replaceChildren();
    trigger?.focus();
  });
}
