// Small photo viewer for travel.html. Without JS, each thumbnail link opens the full image.
(function () {
  var dialog = document.querySelector('.lightbox');
  var links = Array.prototype.slice.call(document.querySelectorAll('a.photo'));
  if (!dialog || !links.length || typeof dialog.showModal !== 'function') return;

  var img = dialog.querySelector('img');
  var caption = dialog.querySelector('figcaption');
  var current = 0;
  var opener = null;

  function show(i) {
    current = (i + links.length) % links.length;
    var link = links[current];
    var thumb = link.querySelector('img');
    img.src = link.getAttribute('href');
    img.alt = thumb.alt;
    caption.textContent = link.dataset.caption + (link.dataset.date ? ' · ' + link.dataset.date : '') + ' · ' + (current + 1) + ' / ' + links.length;
  }

  links.forEach(function (link, i) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      opener = link;
      show(i);
      dialog.showModal();
    });
  });

  dialog.querySelector('.lb-prev').addEventListener('click', function () { show(current - 1); });
  dialog.querySelector('.lb-next').addEventListener('click', function () { show(current + 1); });
  dialog.querySelector('.lb-close').addEventListener('click', function () { dialog.close(); });

  dialog.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
  });

  // Click on the dark backdrop closes the viewer
  dialog.addEventListener('click', function (e) {
    if (e.target === dialog) dialog.close();
  });

  dialog.addEventListener('close', function () {
    img.removeAttribute('src');
    if (opener) opener.focus();
  });
})();
