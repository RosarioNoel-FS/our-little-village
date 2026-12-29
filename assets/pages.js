(function(){
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var LOOK = {
    parties: {word:'Celebrate', colors:['#ffb3cd','#ffffff','#ff5c97','#ffd27a']},
    'private': {word:'Together', colors:['#e8417f','#ffffff','#f58fb4','#d9b24c']},
    toddler: {word:'Play', colors:['#ff5a5f','#2f7bff','#17b897','#ffffff']},
    art: {word:'Create', colors:['#ffd24d','#ff6fb5','#46e8e2','#ffffff']},
    special: {word:'Gather', colors:['#c68cff','#46e8e2','#d9b24c','#78b2ff']},
    balloons: {word:'Balloons', colors:['#ffffff','#f2e6c9','#02403c','#d9b24c']},
    contact: {word:'Hello', colors:['#ff5c97','#46e8e2','#ffd24d','#c68cff']},
    privacy: {word:'Privacy', colors:['#c68cff','#46e8e2','#78b2ff','#ff5c97']}
  };
  var look = LOOK[document.body.getAttribute('data-theme')] || LOOK.parties;

  var hero = document.querySelector('header.panel');
  if (hero) hero.insertAdjacentHTML('afterbegin', '<div class="ghost" aria-hidden="true">' + look.word + '</div>');

  var visit = document.querySelector('.visit');
  if (visit) visit.insertAdjacentHTML('afterbegin', '<div class="ghost" aria-hidden="true">Visit</div>');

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

  // Wrap each word of the big headings so they can write on one by one; <em> accents stay intact.
  if (!reduced) [].forEach.call(document.querySelectorAll('.statement h2,.group-head'), function(h){
    var n = 0;
    (function wrap(node){
      [].slice.call(node.childNodes).forEach(function(c){
        if (c.nodeType === 1) return wrap(c);
        if (c.nodeType !== 3) return;
        var frag = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(function(part){
          if (!part) return;
          if (/^\s+$/.test(part)) return frag.appendChild(document.createTextNode(part));
          var w = document.createElement('span'), inner = document.createElement('span');
          w.className = 'w'; inner.textContent = part; inner.style.setProperty('--w', n++);
          w.appendChild(inner); frag.appendChild(w);
        });
        c.parentNode.replaceChild(frag, c);
      });
    })(h);
    h.classList.add('split');
  });

  // Page title slams in letter by letter, its accent word catches the light, and a burst goes off behind it.
  var title = document.querySelector('.phero h1');
  if (title && !reduced) {
    var li = 0;
    title.setAttribute('aria-label', title.textContent.replace(/\s+/g, ' ').trim());
    (function split(node){
      [].slice.call(node.childNodes).forEach(function(c){
        if (c.nodeType === 1) return split(c);
        if (c.nodeType !== 3) return;
        var frag = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(function(part){
          if (!part) return;
          if (/^\s+$/.test(part)) return frag.appendChild(document.createTextNode(' '));
          var w = document.createElement('span');
          w.className = 'lw'; w.setAttribute('aria-hidden', 'true');
          part.split('').forEach(function(ch){
            var s = document.createElement('span');
            s.className = 'lp'; s.textContent = ch; s.style.setProperty('--i', li++);
            w.appendChild(s);
          });
          frag.appendChild(w);
        });
        c.parentNode.replaceChild(frag, c);
      });
    })(title);
    var bits = '';
    for (var q = 0; q < 22; q++) {
      var ang = q / 22 * Math.PI * 2 + (q % 3) * .35, dist = 130 + q * 47 % 150;
      bits += '<i class="' + (q % 3 === 0 ? 'star' : (q % 2 ? 'bit' : '')) + '" style="--k:' + look.colors[q % look.colors.length] + ';--s:' + (q % 3 === 0 ? 14 + q * 5 % 12 : 8 + q * 5 % 8) + 'px;--x:' + Math.round(Math.cos(ang) * dist * 1.5) + 'px;--y:' + Math.round(Math.sin(ang) * dist * .8) + 'px;--rot:' + (q * 67 % 360) + 'deg;--w:' + (q * 9 % 80) + 'ms"></i>';
    }
    title.insertAdjacentHTML('beforeend', '<span class="pfx" aria-hidden="true">' + bits + '</span>');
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
