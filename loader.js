(function () {
  var urls = [
    'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2',
    'https://unpkg.com/@supabase/supabase-js@2',
    'https://cdnjs.cloudflare.com/ajax/libs/supabase-js/2.45.4/umd/supabase.min.js'
  ];
  function startApp() {
    var s = document.createElement('script');
    s.src = 'app.js?v=7';
    document.body.appendChild(s);
  }
  function next(i) {
    if (window.supabase || i >= urls.length) { startApp(); return; }
    var s = document.createElement('script');
    s.src = urls[i];
    s.onload = function () { if (window.supabase) startApp(); else next(i + 1); };
    s.onerror = function () { next(i + 1); };
    document.body.appendChild(s);
  }
  next(0);
})();
