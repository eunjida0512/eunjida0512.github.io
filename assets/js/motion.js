// Respect "reduce motion": autoplaying videos stay paused on the poster frame. Controls still let people play them.
(function () {
  var mq = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!mq) return;
  function apply() {
    document.querySelectorAll('video.autoplay-video').forEach(function (v) {
      if (mq.matches) { v.removeAttribute('autoplay'); v.pause(); }
    });
  }
  apply();
  if (mq.addEventListener) mq.addEventListener('change', apply);
})();
