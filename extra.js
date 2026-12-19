/* EA extension layer: new home, tools, learn, books, tips, terminal pages + grouped nav. */
(function () {
  'use strict';
  var C = window.EA_CONTENT, T = window.EA_TOOLS;
  if (!C || !T) { window.EA_EXT = { pages: {} }; return; }

  var L = function (H, ar, en) { return H.S.lang === 'ar' ? ar : en; };
  var ln = function (H, o) { return o[H.S.lang] || o.ar || o.en || ''; };
  var wrap = function (title, body, sub, H) {
    return '<section class="wrap pg"><h1 class="h1">' + H.esc(title) + '</h1>' + (sub ? '<p class="lead">' + H.esc(sub) + '</p>' : '') + body + '</section>';
  };
  var ext = function (H, u, label) {
    var s = H.safeUrl(u);
    return s ? '<a class="btn ghost sm" href="' + H.esc(s) + '" target="_blank" rel="noopener noreferrer">' + H.esc(label) + ' ↗</a>' : '';
  };
  var LEVELS = { beginner: ['مبتدئ', 'Beginner'], intermediate: ['متوسط', 'Intermediate'], advanced: ['متقدم', 'Advanced'] };
  var lvl = function (H, k) { return LEVELS[k] ? LEVELS[k][H.S.lang === 'ar' ? 0 : 1] : ''; };
  var legal = function (H) { return '<div class="warnbar">⚠️ ' + H.esc(L(H, 'للاستخدام القانوني فقط: اختبر الأنظمة التي تملكها أو لديك إذن كتابي بفحصها.', 'Legal use only: test systems you own or have written permission to assess.')) + '</div>'; };

  var pages = {};

  /* ---------- HOME ---------- */
  pages.home = async function (arg, H) {
    var esc = H.esc, t = H.t, sb = H.sb();
    var stats = null, arts = [], projs = [];
    if (sb) {
      try {
        var r = await Promise.all([
          sb.rpc('get_public_stats'),
          sb.from('articles').select('*').eq('status', 'published').order('published_at', { ascending: false }).limit(3),
          sb.from('projects').select('*').eq('is_public', true).order('created_at', { ascending: false }).limit(3)
        ]);
        stats = r[0].data; arts = r[1].data || []; projs = r[2].data || [];
      } catch (e) { console.error(e); }
    }
    var quick = [
      ['🧰', 'tools', L(H, 'الأدوات', 'Tools'), L(H, 'أدوات تعمل داخل متصفحك + دليل أدوات عالمية', 'In-browser utilities + a directory of world-class tools')],
      ['🎓', 'learn', L(H, 'تعلّم', 'Learn'), L(H, 'خرائط طريق ومنصات تدريب مجانية', 'Roadmaps and free training platforms')],
      ['📚', 'books', L(H, 'الكتب', 'Books'), L(H, 'كتب مختارة بكل المستويات', 'Hand-picked books for every level')],
      ['💡', 'tips', L(H, 'نصائح', 'Tips'), L(H, 'نصائح أمان وبرمجة وجداول مرجعية', 'Security and dev tips plus cheat sheets')],
      ['📖', 'glossary', L(H, 'القاموس', 'Glossary'), L(H, '30 مصطلحاً مشروحاً ببساطة', '30 terms explained simply')],
      ['✅', 'checklist', L(H, 'قوائم الفحص', 'Checklists'), L(H, 'تأكد أن حساباتك وهاتفك وموقعك آمنة', 'Check your accounts, phone and site are safe')],
      ['⌨️', 'terminal', L(H, 'الطرفية', 'Terminal'), L(H, 'جرّب طرفية EA التفاعلية', 'Try the interactive EA shell')],
      ['🛡️', 'disclosure', L(H, 'أبلغ عن ثغرة', 'Report a vuln'), L(H, 'إفصاح مسؤول وآمن', 'Responsible disclosure')]
    ];
    var tips = C.tips.security;
    var day = Math.floor(Date.now() / 86400000) % tips.length;
    var tip = tips[day];
    var secs = [['cyber', '🛡️'], ['dev', '⚙️'], ['research', '🔬'], ['academy', '🎓'], ['community', '🌐']];
    return '<div class="wrap">' +
      '<div class="hero2"><div>' +
      '<div class="badge"><i></i>SYSTEM ONLINE</div>' +
      '<h1 class="glitch" data-text="ECLIPSE AUTHORITY">ECLIPSE AUTHORITY</h1>' +
      '<div class="tag">BEYOND THE SYSTEM</div>' +
      '<p>' + esc(t('hero_intro')) + '</p>' +
      '<div class="cta"><a class="btn" href="#/tools">' + esc(L(H, 'ابدأ الاستكشاف', 'Start exploring')) + '</a><a class="btn ghost" href="#/signup">' + esc(t('join_now')) + '</a></div>' +
      '</div>' +
      '<div class="term"><div class="term-bar"><i></i><i></i><i></i><span>ea@authority:~$</span></div><pre class="term-body" id="typed"></pre></div>' +
      '</div>' +
      '<h2 class="h2">' + esc(L(H, 'وصول سريع', 'Quick access')) + '</h2><div class="grid">' +
      quick.map(function (q) { return '<a class="card cx" href="#/' + q[1] + '"><div class="ico">' + q[0] + '</div><h3>' + esc(q[2]) + '</h3><p>' + esc(q[3]) + '</p></a>'; }).join('') + '</div>' +
      '<h2 class="h2">' + esc(L(H, 'نصيحة اليوم', 'Tip of the day')) + '</h2>' +
      '<div class="card tip"><b>TIP_' + String(day + 1).padStart(2, '0') + '</b><h3>' + esc(tip[0] + ' ' + (H.S.lang === 'ar' ? tip[1] : tip[2])) + '</h3><p>' + esc(H.S.lang === 'ar' ? tip[3] : tip[4]) + '</p><p style="margin-top:8px"><a class="btn ghost sm" href="#/tips">' + esc(L(H, 'كل النصائح', 'All tips')) + '</a></p></div>' +
      '<h2 class="h2">' + esc(t('sections_title')) + '</h2><div class="grid">' + secs.map(function (s) { return '<a class="card cx" href="#/sections"><div class="ico">' + s[1] + '</div><h3>' + esc(t('sec_' + s[0])) + '</h3><p>' + esc(t('sec_' + s[0] + '_d')) + '</p></a>'; }).join('') + '</div>' +
      (arts.length ? '<h2 class="h2">' + esc(t('latest_research')) + '</h2><div class="grid">' + arts.map(H.artCard).join('') + '</div>' : '') +
      (projs.length ? '<h2 class="h2">' + esc(t('nav_projects')) + '</h2><div class="grid">' + projs.map(H.pjCard).join('') + '</div>' : '') +
      (stats ? '<h2 class="h2">' + esc(t('stats_title')) + '</h2><div class="stats"><div class="stat"><b>' + Number(stats.members) + '</b><span>' + esc(t('stat_members')) + '</span></div><div class="stat"><b>' + Number(stats.articles) + '</b><span>' + esc(t('stat_articles')) + '</span></div><div class="stat"><b>' + Number(stats.projects) + '</b><span>' + esc(t('stat_projects')) + '</span></div></div>' : '') +
      legal(H) +
      '<div class="join"><h2 class="h2" style="margin-top:0">' + esc(t('join_title')) + '</h2><p class="lead" style="margin-inline:auto">' + esc(t('join_d')) + '</p><a class="btn" href="#/signup">' + esc(t('signup')) + '</a></div></div>';
  };

  /* ---------- TOOLS ---------- */
  pages.tools = async function (arg, H) {
    var esc = H.esc, lang = H.S.lang;
    if (arg && T.has(arg)) {
      return wrap(T.title(arg, lang), '<p><a class="btn ghost sm" href="#/tools">← ' + esc(L(H, 'كل الأدوات', 'All tools')) + '</a></p><div class="card" id="tl-root">' + T.render(arg, lang) + '</div>', '', H);
    }
    var utils = '<div class="grid">' + T.list.map(function (x) {
      return '<a class="card cx" href="#/tools/' + esc(x.id) + '"><div class="ico">' + x.icon + '</div><h3>' + esc(x[lang][0]) + '</h3><p>' + esc(x[lang][1]) + '</p></a>';
    }).join('') + '</div>' +
      '<p class="muted" style="margin-top:8px">🔒 ' + esc(L(H, 'تعمل كلها داخل متصفحك ولا يُرسل أي شيء لأي خادم.', 'All run inside your browser. Nothing is sent to any server.')) + '</p>';
    var dir = Object.keys(C.cats).map(function (k) {
      var items = C.tools.filter(function (x) { return x[1] === k; });
      if (!items.length) return '';
      return '<h3 class="cat-h">// ' + esc(ln(H, C.cats[k])) + ' <span>(' + items.length + ')</span></h3><div class="grid">' + items.map(function (x) {
        return '<div class="card cx"><h3>' + esc(x[2]) + '</h3><p>' + esc(lang === 'ar' ? x[4] : x[5]) + '</p><p style="margin-top:10px">' + ext(H, x[3], L(H, 'الموقع الرسمي', 'Official site')) + '</p></div>';
      }).join('') + '</div>';
    }).join('');
    return wrap(L(H, 'الأدوات', 'Tools'),
      '<h2 class="h2">' + esc(L(H, 'أدوات داخل الموقع', 'Built-in utilities')) + '</h2>' + utils +
      '<h2 class="h2">' + esc(L(H, 'دليل الأدوات العالمية', 'Tool directory')) + '</h2>' + legal(H) + dir,
      L(H, 'أدوات جاهزة للاستخدام ودليل لأفضل الأدوات المجانية للأمن والبرمجة.', 'Ready-to-use utilities and a directory of the best free security and dev tools.'), H);
  };

  /* ---------- LEARN ---------- */
  pages.learn = async function (arg, H) {
    var esc = H.esc, lang = H.S.lang;
    var roads = C.roadmaps.map(function (r, i) {
      return '<details class="road"' + (i === 0 ? ' open' : '') + '><summary><span>' + esc(r.icon) + '</span> ' + esc(lang === 'ar' ? r.ta : r.te) + '</summary><ol class="steps">' +
        r.steps.map(function (s) { return '<li><b>' + esc(lang === 'ar' ? s[0] : s[1]) + '</b><span>' + esc(lang === 'ar' ? s[2] : s[3]) + '</span></li>'; }).join('') + '</ol></details>';
    }).join('');
    var groups = [['practice', L(H, 'تدريب عملي', 'Hands-on practice')], ['reference', L(H, 'مراجع وقواعد بيانات', 'References & databases')], ['courses', L(H, 'دورات وتعلم البرمجة', 'Courses & coding')]];
    var plats = groups.map(function (g) {
      var items = C.platforms.filter(function (p) { return p[0] === g[0]; });
      if (!items.length) return '';
      return '<h3 class="cat-h">// ' + esc(g[1]) + '</h3><div class="grid">' + items.map(function (p) {
        return '<div class="card cx"><h3>' + esc(p[1]) + '</h3><p>' + esc(lang === 'ar' ? p[3] : p[4]) + '</p><p style="margin-top:10px">' + ext(H, p[2], L(H, 'افتح', 'Open')) + '</p></div>';
      }).join('') + '</div>';
    }).join('');
    return wrap(L(H, 'تعلّم', 'Learn'),
      '<h2 class="h2">' + esc(L(H, 'خرائط الطريق', 'Roadmaps')) + '</h2>' + roads +
      '<h2 class="h2">' + esc(L(H, 'منصات التعلم', 'Learning platforms')) + '</h2>' + legal(H) + plats,
      L(H, 'ابدأ من الصفر خطوة بخطوة، ثم تدرّب على منصات مصممة للتعلم القانوني.', 'Start from zero step by step, then practice on platforms built for legal learning.'), H);
  };

  /* ---------- BOOKS ---------- */
  pages.books = async function (arg, H) {
    var esc = H.esc, lang = H.S.lang;
    var cats = ['all'].concat(C.books.map(function (b) { return b[0]; }).filter(function (v, i, a) { return a.indexOf(v) === i; }));
    var names = { all: L(H, 'الكل', 'All'), security: L(H, 'أمن', 'Security'), programming: L(H, 'برمجة', 'Programming'), networking: L(H, 'شبكات', 'Networking'), linux: 'Linux', career: L(H, 'مسار مهني', 'Career'), general: L(H, 'عام', 'General') };
    var cur = cats.indexOf(arg) >= 0 ? arg : 'all';
    var chips = cats.map(function (c) { return '<a class="btn ' + (c === cur ? '' : 'ghost ') + 'sm" href="#/books/' + esc(c) + '">' + esc(names[c] || c) + '</a>'; }).join(' ');
    var items = C.books.filter(function (b) { return cur === 'all' || b[0] === cur; });
    return wrap(L(H, 'الكتب', 'Books'),
      '<p class="row-actions" style="flex-wrap:wrap;display:flex;gap:8px;margin-bottom:14px">' + chips + '</p><div class="grid">' + items.map(function (b) {
        var u = b[6] ? ext(H, b[6], L(H, 'رابط', 'Link')) : '';
        return '<div class="card cx"><span class="lvl">' + esc(lvl(H, b[3])) + '</span><h3 style="margin-top:8px">' + esc(b[1]) + '</h3><p class="ltr" style="direction:ltr;text-align:start">' + esc(b[2]) + '</p><p>' + esc(lang === 'ar' ? b[4] : b[5]) + '</p>' + (u ? '<p style="margin-top:10px">' + u + '</p>' : '') + '</div>';
      }).join('') + '</div><p class="muted" style="margin-top:14px">' + esc(L(H, 'ابحث عن الكتاب في مكتبتك أو عند الناشر الرسمي، ودعم المؤلفين مهم.', 'Find the book at your library or the official publisher — support the authors.')) + '</p>',
      L(H, 'كتب حقيقية مختارة، من المبتدئ إلى المحترف.', 'Real, hand-picked books from beginner to pro.'), H);
  };

  /* ---------- TIPS ---------- */
  var table = function (H, head, rows) {
    return '<div class="tbl"><table><tr>' + head.map(function (h) { return '<th>' + H.esc(h) + '</th>'; }).join('') + '</tr>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td' + (i === 0 ? ' style="font-family:var(--mono);color:#fff;direction:ltr;text-align:start"' : '') + '>' + H.esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>';
  };
  pages.tips = async function (arg, H) {
    var esc = H.esc, ar = H.S.lang === 'ar';
    var tipGrid = function (arr) {
      return '<div class="grid">' + arr.map(function (x) { return '<div class="card tip"><div class="ico">' + esc(x[0]) + '</div><h3>' + esc(ar ? x[1] : x[2]) + '</h3><p>' + esc(ar ? x[3] : x[4]) + '</p></div>'; }).join('') + '</div>';
    };
    var ch = C.cheats;
    return wrap(L(H, 'النصائح والمراجع', 'Tips & cheat sheets'),
      '<h2 class="h2">' + esc(L(H, 'نصائح الأمان', 'Security tips')) + '</h2>' + tipGrid(C.tips.security) +
      '<h2 class="h2">' + esc(L(H, 'نصائح للمبرمجين', 'Developer tips')) + '</h2>' + tipGrid(C.tips.dev) +
      '<h2 class="h2">' + esc(L(H, 'نصائح للتعلم', 'Learning tips')) + '</h2>' + tipGrid(C.tips.learn) +
      '<h2 class="h2">' + esc(L(H, 'جداول مرجعية', 'Cheat sheets')) + '</h2>' +
      '<h3 class="cat-h">// ' + esc(L(H, 'المنافذ الشائعة', 'Common ports')) + '</h3>' + table(H, [L(H, 'المنفذ', 'Port'), L(H, 'الخدمة', 'Service')], ch.ports) +
      '<h3 class="cat-h">// HTTP</h3>' + table(H, [L(H, 'الرمز', 'Code'), 'Name', L(H, 'المعنى', 'Meaning')], ch.http) +
      '<h3 class="cat-h">// Linux</h3>' + table(H, [L(H, 'الأمر', 'Command'), L(H, 'الوظيفة', 'What it does')], ch.linux.map(function (r) { return [r[0], ar ? r[1] : r[2]]; })) +
      '<h3 class="cat-h">// OWASP Top 10 (2021)</h3>' + table(H, ['ID', 'Name', L(H, 'بالعربي', 'Arabic')], ch.owasp),
      L(H, 'نصائح عملية تحميك وتطوّر مستواك.', 'Practical tips that protect you and level you up.'), H);
  };

  /* ---------- TERMINAL ---------- */
  pages.terminal = async function (arg, H) {
    return wrap(L(H, 'طرفية EA', 'EA Terminal'),
      '<div class="term"><div class="term-bar"><i></i><i></i><i></i><span>ea-shell</span></div><div class="term-out" id="term-out"></div>' +
      '<div class="term-in"><b>guest@ea:~$</b><input id="term-in" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="command"></div></div>' +
      '<p class="muted" style="margin-top:10px">' + H.esc(L(H, 'طرفية تعليمية آمنة: لا تنفّذ شيئاً على أجهزة حقيقية. اكتب help.', 'A safe educational shell: it runs nothing on real machines. Type help.')) + '</p>', '', H);
  };


  /* ---------- GLOSSARY ---------- */
  var GLOSS = [
    ['Phishing','التصيّد','رسائل مزيفة تنتحل جهة موثوقة لسرقة بياناتك.','Fake messages impersonating a trusted party to steal your data.'],
    ['2FA / MFA','التحقق بخطوتين','طبقة حماية إضافية بعد كلمة المرور (رمز أو تطبيق أو مفتاح).','An extra layer after the password (code, app or key).'],
    ['Encryption','التشفير','تحويل البيانات لشكل غير مقروء إلا بمفتاح.','Turning data into unreadable form without the key.'],
    ['Hash','البصمة (Hash)','ناتج ثابت الطول من دالة أحادية الاتجاه، يستعمل للتحقق وتخزين كلمات المرور.','Fixed-length one-way output used for integrity checks and password storage.'],
    ['Salt','الملح','قيمة عشوائية تضاف لكلمة المرور قبل التجزئة لمنع الجداول الجاهزة.','Random value added before hashing to defeat precomputed tables.'],
    ['Firewall','جدار الحماية','يسمح أو يمنع حركة الشبكة حسب قواعد.','Allows or blocks network traffic by rules.'],
    ['VPN','الشبكة الخاصة الافتراضية','نفق مشفّر بين جهازك وخادم وسيط.','An encrypted tunnel between your device and a server.'],
    ['Malware','البرمجيات الخبيثة','أي برنامج مصمم للإضرار أو التجسس.','Software built to harm or spy.'],
    ['Ransomware','برمجيات الفدية','تشفّر ملفاتك وتطلب مالاً لفكها. أفضل دفاع: نسخ احتياطية.','Encrypts your files and demands payment. Best defence: backups.'],
    ['Zero-day','ثغرة اليوم الصفري','ثغرة غير معروفة للمطوّر ولا يوجد لها تصحيح بعد.','A flaw unknown to the vendor with no patch yet.'],
    ['CVE','معرّف الثغرة','رقم قياسي عام لتعريف ثغرة معروفة.','A public standard ID for a known vulnerability.'],
    ['XSS','البرمجة عبر المواقع','حقن سكربت في صفحة يراها مستخدمون آخرون. الدفاع: ترميز المخرجات وCSP.','Injecting script into pages other users see. Defence: output encoding and CSP.'],
    ['SQL Injection','حقن SQL','إدخال أوامر قاعدة بيانات عبر حقل. الدفاع: استعلامات مهيّأة.','Smuggling DB commands via input. Defence: parameterized queries.'],
    ['CSRF','تزوير الطلب','خداع متصفح المستخدم لتنفيذ طلب دون علمه. الدفاع: رموز CSRF وSameSite.','Tricking a browser into an unwanted request. Defence: CSRF tokens, SameSite.'],
    ['RLS','أمان مستوى الصف','قواعد في قاعدة البيانات تحدد أي صفوف يراها كل مستخدم (نستعملها في EA).','DB rules deciding which rows each user can see (used in EA).'],
    ['Pentest','اختبار الاختراق','فحص أمني مصرّح به لنظام تملكه أو لديك إذن مكتوب به.','An authorized security assessment of a system you own or have written permission for.'],
    ['Red / Blue team','الفريق الأحمر / الأزرق','الأحمر يحاكي المهاجم بتفويض، والأزرق يدافع ويكتشف.','Red simulates attackers (authorized); blue defends and detects.'],
    ['CTF','التقاط العلم','مسابقات تعليمية قانونية لحل تحديات أمنية.','Legal learning competitions solving security challenges.'],
    ['SOC','مركز العمليات الأمنية','فريق يراقب ويحلل الحوادث على مدار الساعة.','A team monitoring and analyzing incidents around the clock.'],
    ['OSINT','الاستخبارات مفتوحة المصدر','جمع معلومات من مصادر عامة بشكل قانوني.','Legally gathering information from public sources.'],
    ['Social engineering','الهندسة الاجتماعية','استغلال الإنسان لا الجهاز: الخداع والتلاعب النفسي.','Exploiting people rather than machines through deception.'],
    ['Backdoor','باب خلفي','وصول خفي يتجاوز المصادقة العادية.','Hidden access that bypasses normal authentication.'],
    ['Patch','تصحيح أمني','تحديث يسدّ ثغرة. حدّث أنظمتك دائماً.','An update that closes a flaw. Keep systems updated.'],
    ['TLS / HTTPS','التشفير أثناء النقل','يشفّر الاتصال بين المتصفح والموقع (القفل بجانب الرابط).','Encrypts browser-to-site traffic (the lock icon).'],
    ['DNS','نظام أسماء النطاقات','يحوّل اسم الموقع إلى عنوان IP.','Translates a site name into an IP address.'],
    ['DDoS','حجب الخدمة الموزّع','إغراق خدمة بطلبات حتى تتوقف.','Flooding a service with requests until it fails.'],
    ['API','واجهة البرمجة','طريقة تتواصل بها البرامج مع بعضها.','How programs talk to each other.'],
    ['Git','جِت','نظام لتتبع تغييرات الكود والعمل الجماعي.','A system to track code changes and collaborate.'],
    ['Sandbox','صندوق الرمل','بيئة معزولة لتشغيل الأكواد بأمان.','An isolated environment to run code safely.'],
    ['Least privilege','أقل صلاحية','امنح كل مستخدم أو برنامج أقل ما يحتاجه فقط.','Give every user/program only the access it needs.']
  ];
  pages.glossary = async function (arg, H) {
    var ar = H.S.lang === 'ar', esc = H.esc;
    var q = (arg || '').toLowerCase();
    var items = GLOSS.filter(function (g) { return !q || (g.join(' ')).toLowerCase().indexOf(q) >= 0; });
    return wrap(L(H, 'قاموس المصطلحات', 'Glossary'),
      '<p class="muted">' + esc(L(H, 'ابحث بالتعديل على الرابط: #/glossary/كلمة. عدد المصطلحات: ', 'Filter via the URL: #/glossary/word. Terms: ')) + items.length + '</p><div class="grid">' +
      items.map(function (g) { return '<div class="card cx"><h3 style="direction:ltr;text-align:start;font-family:var(--mono)">' + esc(g[0]) + '</h3>' + (ar ? '<span class="chip mut">' + esc(g[1]) + '</span>' : '') + '<p>' + esc(ar ? g[2] : g[3]) + '</p></div>'; }).join('') + '</div>' + (items.length ? '' : H.empty()),
      L(H, 'مصطلحات الأمن والبرمجة بشرح مبسّط.', 'Security and dev terms, explained simply.'), H);
  };

  /* ---------- CHECKLISTS (progress saved only in this browser) ---------- */
  var LISTS = [
    ['acc', 'حماية حساباتك', 'Secure your accounts', [
      ['فعّل التحقق بخطوتين على الإيميل والتواصل', 'Enable 2FA on email and social'],
      ['استعمل مدير كلمات مرور', 'Use a password manager'],
      ['كلمة مرور مختلفة وطويلة لكل حساب', 'A unique, long password per account'],
      ['افحص إيميلك في Have I Been Pwned', 'Check your email on Have I Been Pwned'],
      ['احفظ رموز الاسترجاع بمكان آمن', 'Store recovery codes safely'],
      ['راجع الأجهزة المسجلة دخولها', 'Review signed-in devices']]],
    ['phone', 'حماية هاتفك', 'Secure your phone', [
      ['حدّث النظام والتطبيقات', 'Update OS and apps'],
      ['قفل شاشة قوي', 'Strong screen lock'],
      ['ثبّت التطبيقات من المتاجر الرسمية فقط', 'Install apps from official stores only'],
      ['راجع صلاحيات التطبيقات', 'Review app permissions'],
      ['فعّل تحديد مكان الجهاز عن بعد', 'Enable find-my-device'],
      ['نسخ احتياطي منتظم', 'Regular backups']]],
    ['site', 'قبل إطلاق موقعك', 'Before launching your site', [
      ['HTTPS مفعّل', 'HTTPS enabled'],
      ['لا مفاتيح سرية في كود الواجهة', 'No secret keys in frontend code'],
      ['تحقق من المدخلات وهرّب المخرجات', 'Validate input, encode output'],
      ['فعّل قواعد الصلاحيات (RLS) على كل جدول', 'Enable RLS on every table'],
      ['أضف CSP وترويسات أمان', 'Add CSP and security headers'],
      ['حدّث المكتبات وافحص التبعيات', 'Update libraries, audit dependencies'],
      ['نسخ احتياطي واختبر الاسترجاع', 'Back up and test restore'],
      ['صفحة تواصل للإبلاغ عن الثغرات', 'A vulnerability-report contact page']]]
  ];
  pages.checklist = async function (arg, H) {
    var ar = H.S.lang === 'ar', esc = H.esc;
    var body = LISTS.map(function (l) {
      return '<div class="card" style="margin-bottom:14px"><h3>' + esc(ar ? l[1] : l[2]) + ' <small data-prog="' + l[0] + '"></small></h3>' +
        l[3].map(function (it, i) { return '<label style="display:flex;gap:10px;align-items:flex-start;padding:6px 0;cursor:pointer"><input type="checkbox" style="width:auto;margin-top:6px" data-ck="' + l[0] + '-' + i + '"><span>' + esc(ar ? it[0] : it[1]) + '</span></label>'; }).join('') + '</div>';
    }).join('');
    return wrap(L(H, 'قوائم الفحص', 'Checklists'), body + '<p class="muted">' + esc(L(H, 'تقدمك يُحفظ في متصفحك فقط.', 'Progress is saved only in your browser.')) + '</p>', L(H, 'علّم ما أنجزته.', 'Tick what you have done.'), H);
  };
  function bindChecks() {
    var boxes = document.querySelectorAll('[data-ck]');
    var get = function (k) { try { return localStorage.getItem('ea_ck_' + k) === '1'; } catch (e) { return false; } };
    var upd = function () {
      LISTS.forEach(function (l) {
        var n = 0; l[3].forEach(function (x, i) { if (get(l[0] + '-' + i)) n++; });
        var el = document.querySelector('[data-prog="' + l[0] + '"]'); if (el) el.textContent = '(' + n + '/' + l[3].length + ')';
      });
    };
    boxes.forEach(function (b) {
      b.checked = get(b.dataset.ck);
      b.addEventListener('change', function () { try { localStorage.setItem('ea_ck_' + b.dataset.ck, b.checked ? '1' : '0'); } catch (e) { /* ignore */ } upd(); });
    });
    upd();
  }

  /* ---------- NAV ---------- */
  var nav = [
    { r: 'tools', label: { ar: 'الأدوات', en: 'Tools' } },
    { label: { ar: 'المعرفة', en: 'Knowledge' }, items: ['learn', 'books', 'tips', 'glossary', 'checklist', 'research', 'academy', 'challenges', 'terminal'] },
    { label: { ar: 'EA', en: 'EA' }, items: ['about', 'services', 'projects', 'community'] },
    { r: 'disclosure' },
    { r: 'contact' }
  ];

  /* ---------- after-render hooks ---------- */
  function typed(H) {
    var el = document.getElementById('typed');
    if (!el) return;
    var lines = [
      '$ whoami', 'eclipse-authority',
      '$ cat mission.txt', H.S.lang === 'ar' ? 'نبني، نحمي، ونعلّم — بشكل قانوني وأخلاقي.' : 'Build. Protect. Teach — legally and ethically.',
      '$ ls ./platform', 'tools/  learn/  books/  tips/  terminal/',
      '$ echo $MOTTO', 'BEYOND THE SYSTEM'
    ];
    var full = lines.join('\n');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { el.textContent = full; return; }
    var i = 0;
    (function step() {
      if (!document.getElementById('typed')) return;
      el.textContent = full.slice(0, ++i);
      if (i < full.length) setTimeout(step, 28);
    })();
  }

  window.EA_EXT = {
    pages: pages,
    nav: nav,
    after: function (name, arg, H) {
      var lang = H.S.lang;
      if (name === 'tools' && arg && T.has(arg)) T.bind(arg, document.getElementById('tl-root') || document.getElementById('main'), lang);
      else if (name === 'terminal') T.terminal(document.getElementById('main'), lang, C.tips.security);
      else if (name === 'home') typed(H);
      else if (name === 'checklist') bindChecks();
    }
  };
})();
