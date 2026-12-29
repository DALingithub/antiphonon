(() => {
  const cover = document.querySelector('.film-cover');
  const player = document.getElementById('brade-player');
  // The first request to Vimeo happens only when a visitor selects Play.
  cover.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const frame = player.content.querySelector('iframe').cloneNode(true);
    event.preventDefault();
    cover.replaceWith(frame);
    frame.focus({preventScroll: true});
  });
})();
