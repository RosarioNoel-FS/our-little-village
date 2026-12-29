(function(){
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var STARS = [[50,3],[93,30],[80,86],[18,83],[6,36]];
  [].forEach.call(document.querySelectorAll('.stage'), function(stage){
    stage.insertAdjacentHTML('afterbegin', '<svg class="orbit" viewBox="0 0 100 100" aria-hidden="true">' +
      '<circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" stroke-width=".35"/><circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" stroke-width=".2" stroke-dasharray="1 2.4"/>' +
      STARS.map(function(s){ return '<path transform="translate(' + s[0] + ' ' + s[1] + ')" d="M0-2.6.7-.7 2.6 0 .7.7 0 2.6-.7.7-2.6 0-.7-.7Z" fill="currentColor"/>'; }).join('') + '</svg>');
  });

  var film = document.querySelector('.arch video');
  if (film && !reduced) {
    film.src = film.dataset.src;
    var started = film.play();
    if (started && started.catch) started.catch(function(){});
  }

  [].forEach.call(document.querySelectorAll('.card'), function(card){
    [].forEach.call(card.children, function(c, j){ c.style.setProperty('--j', j); });
    // soft light that follows the pointer
    card.addEventListener('pointermove', function(ev){
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (ev.clientX - r.left) + 'px');
      card.style.setProperty('--my', (ev.clientY - r.top) + 'px');
    });
  });

  var items = [].slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && !reduced) {
    var seen = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } });
    }, { threshold: .14 });
    items.forEach(function(el){ seen.observe(el); });
  } else {
    items.forEach(function(el){ el.classList.add('in'); });
  }

  if (reduced) return;
  var movers = [].slice.call(document.querySelectorAll('header.panel,.stage,.statement,.gallery-wrap,.ways-wrap,.visit'));
  var queued = false;
  function update(){
    queued = false;
    var vh = window.innerHeight;
    movers.forEach(function(m){
      var r = m.getBoundingClientRect();
      if (r.bottom < -vh * .3 || r.top > vh * 1.3) return;
      var p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh));
      m.style.setProperty('--p', p.toFixed(3));
    });
  }
  function ask(){ if (!queued) { queued = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', ask);
  update();
})();
