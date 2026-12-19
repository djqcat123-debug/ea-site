/* Decorative "digital rain" background. Pauses when the tab is hidden; off for reduced-motion users. */
(function () {
  'use strict';
  var KEY = 'ea_matrix';
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* ignore */ } }
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var enabled = get() !== 'off' && !reduce;

  var c = document.createElement('canvas');
  c.id = 'matrix';
  c.setAttribute('aria-hidden', 'true');
  document.body.insertBefore(c, document.body.firstChild);
  var ctx = c.getContext('2d');
  var size = 16, cols = 0, drops = [], last = 0, raf = 0;
  var chars = '01ABCDEF<>/{}[]#$%=+*';

  function resize() {
    c.width = window.innerWidth; c.height = window.innerHeight;
    cols = Math.ceil(c.width / size);
    drops = [];
    for (var i = 0; i < cols; i++) drops.push(Math.random() * -50);
    ctx.fillStyle = '#08090E'; ctx.fillRect(0, 0, c.width, c.height);
  }
  function frame(ts) {
    raf = requestAnimationFrame(frame);
    if (ts - last < 70) return;
    last = ts;
    ctx.fillStyle = 'rgba(8,9,14,0.12)';
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.font = size + 'px monospace';
    for (var i = 0; i < cols; i++) {
      var ch = chars.charAt(Math.floor(Math.random() * chars.length));
      ctx.fillStyle = Math.random() > 0.97 ? '#ffffff' : '#E52230';
      ctx.fillText(ch, i * size, drops[i] * size);
      if (drops[i] * size > c.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }
  function start() { if (!raf && enabled && !document.hidden) { c.style.display = 'block'; raf = requestAnimationFrame(frame); } }
  function stop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }

  window.addEventListener('resize', function () { if (enabled) resize(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
  window.addEventListener('ea-matrix-toggle', function () {
    enabled = !enabled; set(enabled ? 'on' : 'off');
    if (enabled) { resize(); start(); } else { stop(); c.style.display = 'none'; }
  });

  if (enabled) { resize(); start(); } else { c.style.display = 'none'; }
})();
