/* EA extension layer: new home, tools, learn, books, tips, terminal pages + grouped nav. */
(function () {
  'use strict';
  var C = window.EA_CONTENT, T = window.EA_TOOLS, U = window.EA_CURRICULUM || [];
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
      ['🧭', 'academy', L(H, 'الأكاديمية', 'Academy'), L(H, 'مسارات عملية وتقدم محفوظ', 'Practical paths with saved progress')],
      ['📚', 'curriculum', L(H, 'منهج EA', 'EA Curriculum'), L(H, 'وحدات منظمة مع تمارين ومعايير إتقان', 'Structured units with exercises and mastery checks')],
      ['🏁', 'challenges', L(H, 'التحديات', 'Challenges'), L(H, 'اختبر فهمك بسيناريوهات آمنة', 'Test yourself with safe scenarios')],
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

  var LEARNING_KEY = 'ea_learning_v1';
  var TRACKS = [
    { id: 'foundations', icon: '🧱', ar: 'أساسيات الحاسوب والشبكات', en: 'Computer & Network Foundations', lessons: [
      ['افهم كيف تنتقل البيانات بين جهازك والخادم.', 'Understand how data travels between your device and a server.'],
      ['تعرّف على IP وDNS والمنافذ وطبقات الشبكة.', 'Learn about IP, DNS, ports and network layers.'],
      ['تدرّب على أوامر Linux الأساسية داخل بيئة تملكها.', 'Practice basic Linux commands in an environment you own.'],
      ['استخدم Git لتوثيق مشروع تدريبي صغير.', 'Use Git to track a small learning project.']
    ] },
    { id: 'blue-team', icon: '🛡️', ar: 'الدفاع والاستجابة للحوادث', en: 'Defence & Incident Response', lessons: [
      ['تعرّف على السجلات ومؤشرات الوقت والمصدر والحدث.', 'Learn about logs and their time, source and event fields.'],
      ['ميّز بين التنبيه والواقعة المؤكدة، وتحقق من السياق.', 'Distinguish an alert from a confirmed incident and check context.'],
      ['اتبع خطوات الاستجابة: التحضير، التحقق، الاحتواء، التعافي.', 'Follow response steps: prepare, verify, contain and recover.'],
      ['اكتب ملخصاً للحادث دون تضمين أسرار أو بيانات شخصية.', 'Write an incident summary without secrets or personal data.']
    ] },
    { id: 'secure-web', icon: '🔐', ar: 'تطوير ويب آمن', en: 'Secure Web Development', lessons: [
      ['تحقق من مدخلات المستخدم على الخادم.', 'Validate user input on the server.'],
      ['اعرض بيانات المستخدم كنص وطبّق ترميز المخرجات.', 'Render user data as text and encode output.'],
      ['استخدم استعلامات مهيأة وصلاحيات بأقل امتياز.', 'Use parameterized queries and least-privilege permissions.'],
      ['اختبر الصلاحيات والجلسات في تطبيق تدريبي تملكه فقط.', 'Test permissions and sessions only in a training app you own.']
    ] },
    { id: 'ethical-testing', icon: '🧪', ar: 'اختبار أمني مسؤول', en: 'Responsible Security Testing', lessons: [
      ['حدّد النطاق والتفويض المكتوب قبل أي اختبار.', 'Define scope and written authorization before any testing.'],
      ['تعلّم منهجية OWASP من خلال مختبرات تعليمية مخصصة.', 'Study OWASP methodology in purpose-built training labs.'],
      ['وثّق الأثر بأقل قدر من البيانات وبلا وصول لحسابات الآخرين.', 'Document impact with minimal data and never access others’ accounts.'],
      ['اكتب تقريراً واضحاً يتضمن الأثر وخطوات المعالجة.', 'Write a clear report with impact and remediation steps.']
    ] }
  ];

  var CHALLENGES = [
    { id: 'phishing-mail', ar: 'رسالة مشبوهة', en: 'Suspicious message',
      questionAr: 'وصلتك رسالة مستعجلة تطلب تسجيل الدخول عبر رابط مختصر. ما التصرف الأكثر أماناً؟',
      questionEn: 'You receive an urgent message asking you to sign in through a shortened link. What is safest?',
      optionsAr: ['أفتح الرابط بسرعة حتى لا يتوقف الحساب', 'أتحقق من المرسل وأدخل للموقع من عنوانه المعروف دون استخدام الرابط', 'أعيد إرسال الرسالة لزملائي'],
      optionsEn: ['Open quickly so the account is not suspended', 'Verify the sender and visit the service using its known address, not the link', 'Forward the message to colleagues'],
      answer: 1, explainAr: 'الاستعجال والروابط المختصرة من علامات التصيّد. ادخل من التطبيق أو العنوان المعروف وأبلغ عن الرسالة.',
      explainEn: 'Urgency and shortened links are phishing warning signs. Use the known app or address and report the message.' },
    { id: 'least-privilege', ar: 'صلاحيات الخدمة', en: 'Service permissions',
      questionAr: 'خدمة ويب تحتاج قراءة جدول واحد فقط. ما الإعداد الأفضل؟',
      questionEn: 'A web service only needs to read one table. What is the best setup?',
      optionsAr: ['منحها صلاحية مالك قاعدة البيانات', 'استعمال حساب مشترك بصلاحيات كاملة', 'منحها أقل صلاحية لازمة على الجدول المطلوب فقط'],
      optionsEn: ['Give it database-owner access', 'Use a shared account with full permissions', 'Grant only the required permission on the needed table'],
      answer: 2, explainAr: 'مبدأ أقل امتياز يقلل أثر الخطأ أو اختراق الخدمة. افصل الحسابات والصلاحيات وراجعها دورياً.',
      explainEn: 'Least privilege reduces the impact of mistakes or compromise. Separate accounts and review permissions regularly.' },
    { id: 'incident-response', ar: 'تنبيه أمني', en: 'Security alert',
      questionAr: 'ظهر تسجيل دخول غير مألوف على حسابك. ما أول خطوة دفاعية مناسبة؟',
      questionEn: 'An unfamiliar sign-in appears on your account. What is an appropriate first defensive step?',
      optionsAr: ['تجاهل التنبيه إذا لم يظهر ضرر', 'استخدم جهازاً موثوقاً، أمّن الحساب وأنهِ الجلسات غير المعروفة واحتفظ بتفاصيل التنبيه', 'تنشر بيانات الحساب في مجموعة عامة'],
      optionsEn: ['Ignore it if there is no visible damage', 'Use a trusted device, secure the account, end unknown sessions and preserve alert details', 'Post account details in a public group'],
      answer: 1, explainAr: 'أمّن الحساب من جهاز موثوق، غيّر كلمة المرور عند الحاجة، فعّل MFA، واحتفظ بالأدلة دون نشر معلومات حساسة.',
      explainEn: 'Secure the account from a trusted device, change the password if needed, enable MFA and preserve evidence without sharing sensitive details.' },
    { id: 'secure-input', ar: 'مدخلات التطبيق', en: 'Application input',
      questionAr: 'يعرض تطبيقك تعليقاً كتبه مستخدم. ما النهج الآمن؟',
      questionEn: 'Your app displays a comment written by a user. What is the safe approach?',
      optionsAr: ['اعتبار النص موثوقاً لأنه من مستخدم مسجل', 'عرضه كنص مع ترميز المخرجات والتحقق المناسب على الخادم', 'تشغيل النص كـ HTML حتى يظهر التنسيق'],
      optionsEn: ['Trust it because the user is signed in', 'Render it as text, encode output and validate appropriately on the server', 'Execute it as HTML so formatting works'],
      answer: 1, explainAr: 'تسجيل الدخول لا يجعل المدخل آمناً. تحقق على الخادم واعرض النص بترميز مناسب، ولا تسمح بـ HTML غير موثوق.',
      explainEn: 'Authentication does not make input safe. Validate server-side, encode output and do not allow untrusted HTML.' },
    { id: 'authorized-scope', ar: 'حدود التفويض', en: 'Authorization scope',
      questionAr: 'لديك إذن لاختبار موقع تجريبي واحد. هل يشمل الإذن مواقع الجهة الأخرى؟',
      questionEn: 'You are authorized to test one staging site. Does that authorization cover the organization’s other sites?',
      optionsAr: ['نعم، إذا كانت للجهة نفسها', 'فقط الأنظمة والنطاقات المحددة صراحة في التفويض', 'نعم، ما دام الاختبار سريعاً'],
      optionsEn: ['Yes, if they belong to the same organization', 'Only systems and domains explicitly listed in the authorization', 'Yes, if testing is brief'],
      answer: 1, explainAr: 'التفويض محدد بالنطاق والوقت والأساليب المسموحة. توقف إذا خرج الاختبار عن النطاق واطلب توضيحاً مكتوباً.',
      explainEn: 'Authorization is limited by scope, time and allowed methods. Stop outside scope and obtain written clarification.' }
  ];

  function learningState() {
    var state = { lessons: {}, challenges: {} };
    try {
      var saved = JSON.parse(localStorage.getItem(LEARNING_KEY) || '{}');
      if (saved && typeof saved === 'object') {
        TRACKS.forEach(function (track) {
          var done = saved.lessons && saved.lessons[track.id];
          state.lessons[track.id] = Array.isArray(done) ? done.filter(function (i, index, list) {
            return Number.isInteger(i) && i >= 0 && i < track.lessons.length && list.indexOf(i) === index;
          }) : [];
        });
        CHALLENGES.forEach(function (challenge) {
          state.challenges[challenge.id] = !!(saved.challenges && saved.challenges[challenge.id]);
        });
      }
    } catch (e) { /* Ignore unavailable or malformed browser storage. */ }
    return state;
  }

  function saveLearning(state) {
    try { localStorage.setItem(LEARNING_KEY, JSON.stringify(state)); } catch (e) { /* Progress remains usable for this page view. */ }
  }

  function trackDone(state, track) {
    return state.lessons[track.id] || [];
  }

  pages.academy = async function (arg, H) {
    var esc = H.esc, state = learningState();
    var lessons = TRACKS.map(function (track) {
      var done = trackDone(state, track);
      var percent = Math.round(done.length * 100 / track.lessons.length);
      return '<article class="card learning-track"><div class="learning-track-head"><span class="ico">' + track.icon + '</span><div><span class="chip mut">' + done.length + '/' + track.lessons.length + ' ' + esc(L(H, 'دروس', 'lessons')) + '</span><h2>' + esc(L(H, track.ar, track.en)) + '</h2></div></div>' +
        '<div class="learning-progress" role="progressbar" aria-label="' + esc(L(H, track.ar, track.en)) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + percent + '"><span data-track-bar="' + track.id + '" style="width:' + percent + '%"></span></div>' +
        '<div class="learning-lessons">' + track.lessons.map(function (lesson, index) {
          var checked = done.indexOf(index) !== -1;
          return '<label class="learning-lesson"><input type="checkbox" data-learning-lesson="' + track.id + '" value="' + index + '"' + (checked ? ' checked' : '') + '><span>' + esc(L(H, lesson[0], lesson[1])) + '</span></label>';
        }).join('') + '</div></article>';
    }).join('');
    var total = TRACKS.reduce(function (sum, track) { return sum + track.lessons.length; }, 0);
    var completed = TRACKS.reduce(function (sum, track) { return sum + trackDone(state, track).length; }, 0);
    return wrap(L(H, 'أكاديمية EA', 'EA Academy'),
      '<div class="academy-intro card"><span class="badge"><i></i>' + esc(L(H, 'تعلّم قانوني وآمن', 'Safe, authorized learning')) + '</span><p>' + esc(L(H, 'اختر مساراً، نفّذ الدروس بالترتيب، وعلّم ما أنجزته. تقدمك محفوظ محلياً في هذا المتصفح فقط.', 'Choose a path, work through the lessons and check off what you complete. Progress is saved only in this browser.')) + '</p><div class="row-actions"><a class="btn sm" href="#/curriculum">' + esc(L(H, 'استكشف المنهج', 'Explore the curriculum')) + '</a><a class="btn ghost sm" href="#/challenges">' + esc(L(H, 'جرّب التحديات', 'Try the challenges')) + '</a><a class="btn ghost sm" href="#/progress">' + esc(L(H, 'عرض تقدمي', 'View my progress')) + '</a></div></div>' +
      '<div class="learning-summary"><strong>' + completed + '/' + total + '</strong><span>' + esc(L(H, 'درس مكتمل', 'lessons complete')) + '</span></div><div class="learning-tracks">' + lessons + '</div>' + legal(H),
      L(H, 'مسارات عملية في الأساسيات، الدفاع، تطوير الويب الآمن، والاختبار المسؤول.', 'Practical paths in foundations, defence, secure web development and responsible testing.'), H);
  };

  pages.challenges = async function (arg, H) {
    var esc = H.esc, state = learningState();
    var cards = CHALLENGES.map(function (challenge) {
      var solved = state.challenges[challenge.id];
      return '<article class="card challenge-card' + (solved ? ' challenge-solved' : '') + '"><span class="chip ' + (solved ? 'ok' : 'mut') + '" data-challenge-status="' + challenge.id + '">' + esc(solved ? L(H, 'مكتمل', 'Completed') : L(H, 'سيناريو تدريبي', 'Practice scenario')) + '</span><h2>' + esc(L(H, challenge.ar, challenge.en)) + '</h2><p>' + esc(L(H, challenge.questionAr, challenge.questionEn)) + '</p><fieldset><legend>' + esc(L(H, 'اختر أفضل إجابة', 'Choose the best answer')) + '</legend>' +
        (H.S.lang === 'ar' ? challenge.optionsAr : challenge.optionsEn).map(function (option, index) {
          return '<label class="challenge-option"><input type="radio" name="answer-' + challenge.id + '" value="' + index + '"><span>' + esc(option) + '</span></label>';
        }).join('') + '</fieldset><button type="button" class="btn sm" data-check-challenge="' + challenge.id + '">' + esc(L(H, 'تحقق من الإجابة', 'Check answer')) + '</button><p class="challenge-feedback" data-challenge-feedback="' + challenge.id + '" role="status" aria-live="polite"></p></article>';
    }).join('');
    var solvedCount = CHALLENGES.filter(function (challenge) { return state.challenges[challenge.id]; }).length;
    return wrap(L(H, 'تحديات آمنة', 'Safe challenges'),
      '<div class="academy-intro card"><span class="badge"><i></i>' + esc(L(H, 'تدريب دفاعي بلا استهداف لأنظمة حقيقية', 'Defensive practice, no real-world targeting')) + '</span><p>' + esc(L(H, 'كل التحديات سيناريوهات واختيارات تعليمية تعمل محلياً. لا تفحص مواقع أو أجهزة من هذه الصفحة.', 'These are offline educational scenarios and choices. This page does not scan websites or devices.')) + '</p><div class="learning-summary"><strong data-challenge-score>' + solvedCount + '/' + CHALLENGES.length + '</strong><span>' + esc(L(H, 'سيناريوهات محلولة', 'scenarios solved')) + '</span></div></div>' +
      '<div class="challenge-list">' + cards + '</div><p><a class="btn ghost sm" href="#/academy">← ' + esc(L(H, 'العودة للأكاديمية', 'Back to academy')) + '</a></p>',
      L(H, 'اختبر قراراتك في التصيّد، الصلاحيات، الاستجابة للحوادث، وأمان التطبيقات.', 'Practice decisions about phishing, permissions, incident response and application security.'), H);
  };

  pages.progress = async function (arg, H) {
    var esc = H.esc, state = learningState();
    var totalLessons = TRACKS.reduce(function (sum, track) { return sum + track.lessons.length; }, 0);
    var doneLessons = TRACKS.reduce(function (sum, track) { return sum + trackDone(state, track).length; }, 0);
    var doneChallenges = CHALLENGES.filter(function (challenge) { return state.challenges[challenge.id]; }).length;
    var curriculumDone = curriculumState().length;
    var rows = TRACKS.map(function (track) {
      var done = trackDone(state, track).length;
      var percent = Math.round(done * 100 / track.lessons.length);
      return '<div class="progress-row"><div><strong>' + esc(L(H, track.ar, track.en)) + '</strong><span>' + done + '/' + track.lessons.length + '</span></div><div class="learning-progress" role="progressbar" aria-label="' + esc(L(H, track.ar, track.en)) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + percent + '"><span style="width:' + percent + '%"></span></div></div>';
    }).join('');
    return wrap(L(H, 'تقدمي بالتعلّم', 'My learning progress'),
      '<div class="stats"><div class="stat"><b>' + doneLessons + '/' + totalLessons + '</b><span>' + esc(L(H, 'دروس المسارات مكتملة', 'Track lessons complete')) + '</span></div><div class="stat"><b>' + doneChallenges + '/' + CHALLENGES.length + '</b><span>' + esc(L(H, 'تحديات محلولة', 'Challenges solved')) + '</span></div><div class="stat"><b>' + curriculumDone + '/' + U.length + '</b><span>' + esc(L(H, 'وحدات المنهج مكتملة', 'Curriculum units complete')) + '</span></div></div><div class="card progress-panel">' + rows + '</div><div class="row-actions"><a class="btn" href="#/academy">' + esc(L(H, 'متابعة المسارات', 'Continue learning')) + '</a><a class="btn ghost" href="#/curriculum">' + esc(L(H, 'متابعة المنهج', 'Continue curriculum')) + '</a><a class="btn ghost" href="#/challenges">' + esc(L(H, 'متابعة التحديات', 'Continue challenges')) + '</a></div><p class="muted" style="margin-top:14px">' + esc(L(H, 'يُحفظ التقدم على هذا الجهاز فقط، ولا يُرسل إلى الخادم أو يرتبط بحسابك.', 'Progress stays on this device. It is not sent to a server or linked to your account.')) + '</p>',
      L(H, 'تابع تقدمك عبر جميع المسارات التعليمية.', 'Track your progress across all learning paths.'), H);
  };

  var CURRICULUM_KEY = 'ea_curriculum_progress_v1';
  var CURRICULUM_AREAS = {
    foundations: ['أساسيات الحاسوب', 'Computing foundations'],
    networking: ['الشبكات والويب', 'Networking & web'],
    linux: ['Linux', 'Linux'],
    programming: ['البرمجة والأدوات', 'Programming & tools'],
    databases: ['قواعد البيانات', 'Databases'],
    appsec: ['أمن التطبيقات', 'Application security'],
    'blue-team': ['الدفاع والاستجابة', 'Defence & response'],
    ethics: ['الممارسة الأخلاقية', 'Ethical practice'],
    'professional-practice': ['الممارسة المهنية', 'Professional practice']
  };

  function curriculumState() {
    try {
      var saved = JSON.parse(localStorage.getItem(CURRICULUM_KEY) || '[]');
      if (!Array.isArray(saved)) return [];
      return saved.filter(function (id, index) {
        return U.some(function (unit) { return unit.id === id; }) && saved.indexOf(id) === index;
      });
    } catch (e) { return []; }
  }

  function saveCurriculumState(state) {
    try { localStorage.setItem(CURRICULUM_KEY, JSON.stringify(state)); } catch (e) { /* Progress remains available for this page view. */ }
  }

  function curriculumUnit(unit, done, H) {
    var esc = H.esc, ar = H.S.lang === 'ar';
    var text = function (key) { return esc(unit[key][ar ? 0 : 1]); };
    var source = H.safeUrl(unit.source[1]);
    var area = CURRICULUM_AREAS[unit.area] || [unit.area, unit.area];
    return '<details class="curriculum-unit" data-curriculum-card="' + esc(unit.id) + '" data-curriculum-area="' + esc(unit.area) + '" data-curriculum-search="' +
      esc([unit.title, unit.goal, unit.lesson, unit.example, unit.practice, unit.mastery, unit.pitfalls].flat().join(' ').toLowerCase()) + '">' +
      '<summary><span class="curriculum-unit-title"><span class="chip mut">' + esc(ar ? area[0] : area[1]) + '</span><strong>' + text('title') + '</strong></span>' +
      '<span class="curriculum-unit-status' + (done ? ' done' : '') + '" data-unit-status="' + esc(unit.id) + '">' + esc(done ? L(H, 'مكتملة', 'Complete') : L(H, 'وحدة', 'Unit')) + '</span></summary>' +
      '<div class="curriculum-unit-body"><div class="curriculum-meta"><span class="lvl">' + esc(L(H, unit.level === 'beginner' ? 'مبتدئ' : 'متوسط', unit.level === 'beginner' ? 'Beginner' : 'Intermediate')) + '</span><span class="muted">' + esc(unit.id) + '</span></div>' +
      '<section><h3>' + esc(L(H, 'هدف التعلم', 'Learning goal')) + '</h3><p>' + text('goal') + '</p></section>' +
      '<section><h3>' + esc(L(H, 'الشرح', 'Lesson')) + '</h3><p>' + text('lesson') + '</p></section>' +
      '<section><h3>' + esc(L(H, 'مثال', 'Example')) + '</h3><p>' + text('example') + '</p></section>' +
      '<section><h3>' + esc(L(H, 'تمرين آمن', 'Safe exercise')) + '</h3><p>' + text('practice') + '</p></section>' +
      '<details class="unit-review"><summary>' + esc(L(H, 'اختبر إتقانك', 'Check your mastery')) + '</summary><p>' + text('mastery') + '</p><h3>' + esc(L(H, 'أخطاء شائعة', 'Common pitfalls')) + '</h3><p>' + text('pitfalls') + '</p></details>' +
      (source ? '<p><a class="btn ghost sm" href="' + esc(source) + '" target="_blank" rel="noopener noreferrer">' + esc(L(H, 'المصدر الرسمي', 'Reference source')) + ': ' + esc(unit.source[0]) + ' ↗</a></p>' : '') +
      '<label class="curriculum-complete"><input type="checkbox" data-curriculum-complete="' + esc(unit.id) + '"' + (done ? ' checked' : '') + '><span>' + esc(L(H, 'أنهيت الوحدة وراجعت معيار الإتقان', 'I completed the unit and checked the mastery criteria')) + '</span></label></div></details>';
  }

  pages.curriculum = async function (arg, H) {
    var esc = H.esc, done = curriculumState(), ar = H.S.lang === 'ar';
    var areas = Object.keys(CURRICULUM_AREAS);
    var options = '<option value="all">' + esc(L(H, 'كل المجالات', 'All areas')) + '</option>' + areas.map(function (area) {
      return '<option value="' + esc(area) + '">' + esc(ar ? CURRICULUM_AREAS[area][0] : CURRICULUM_AREAS[area][1]) + '</option>';
    }).join('');
    var units = U.map(function (unit) { return curriculumUnit(unit, done.indexOf(unit.id) !== -1, H); }).join('');
    return wrap(L(H, 'منهج EA', 'EA Curriculum'),
      '<div class="academy-intro card"><span class="badge"><i></i>' + esc(L(H, 'تعليم موثق وممارسة آمنة', 'Documented learning, safe practice')) + '</span><p>' +
      esc(L(H, 'هذه الدفعة تضم وحدات ثنائية اللغة مع هدف وشرح ومثال وتمرين ومعيار إتقان ومصدر مرجعي. التقدم محلي على هذا الجهاز، ولا يمثل عدّاداً لقاعدة بيانات أو جدول نشر خارجي.', 'This batch contains bilingual units with goals, explanations, examples, exercises, mastery criteria and references. Progress is local to this device; it is not a database or publishing-schedule counter.')) +
      '</p><div class="curriculum-overview"><strong><span data-curriculum-count>' + done.length + '</span>/' + U.length + '</strong><span>' + esc(L(H, 'وحدة مكتملة في هذه الدفعة', 'units complete in this batch')) + '</span></div></div>' +
      '<div class="curriculum-filters"><label><span>' + esc(L(H, 'ابحث في الوحدات', 'Search units')) + '</span><input type="search" id="curriculum-search" autocomplete="off"></label>' +
      '<label><span>' + esc(L(H, 'المجال', 'Area')) + '</span><select id="curriculum-area">' + options + '</select></label></div>' +
      '<p class="muted" id="curriculum-results" aria-live="polite">' + U.length + ' ' + esc(L(H, 'وحدة', 'units')) + '</p>' +
      '<div class="curriculum-list">' + units + '</div><p class="alert" id="curriculum-empty" hidden>' + esc(L(H, 'لا توجد وحدات تطابق البحث.', 'No units match your search.')) + '</p>' +
      '<div class="warnbar">' + esc(L(H, 'كل التمارين تعليمية. لا تختبر أنظمة حقيقية دون تفويض مكتوب ونطاق محدد.', 'All exercises are educational. Never test real systems without written authorization and a defined scope.')) + '</div>',
      L(H, 'دفعة من 25 وحدة تعليمية منظمة في الشبكات وLinux والبرمجة وقواعد البيانات والأمن والدفاع والممارسة المهنية.', 'A batch of 25 structured units across networking, Linux, programming, databases, security, defence and professional practice.'), H);
  };

  function bindCurriculum() {
    var search = document.getElementById('curriculum-search');
    var filter = document.getElementById('curriculum-area');
    var cards = Array.prototype.slice.call(document.querySelectorAll('[data-curriculum-card]'));
    var count = document.querySelector('[data-curriculum-count]');
    var results = document.getElementById('curriculum-results');
    var empty = document.getElementById('curriculum-empty');
    var isArabic = document.documentElement.lang === 'ar';
    var update = function () {
      var query = (search.value || '').trim().toLowerCase();
      var area = filter.value;
      var visible = 0;
      cards.forEach(function (card) {
        var matches = (!query || card.dataset.curriculumSearch.indexOf(query) !== -1) &&
          (area === 'all' || card.dataset.curriculumArea === area);
        card.hidden = !matches;
        if (matches) visible++;
      });
      if (results) results.textContent = visible + ' ' + (isArabic ? 'وحدة' : 'units');
      if (empty) empty.hidden = visible > 0;
    };
    search.addEventListener('input', update);
    filter.addEventListener('change', update);
    document.querySelectorAll('[data-curriculum-complete]').forEach(function (checkbox) {
      checkbox.addEventListener('change', function () {
        var state = curriculumState();
        var id = checkbox.dataset.curriculumComplete;
        state = state.filter(function (value) { return value !== id; });
        if (checkbox.checked && U.some(function (unit) { return unit.id === id; })) state.push(id);
        saveCurriculumState(state);
        var status = document.querySelector('[data-unit-status="' + id + '"]');
        if (status) {
          status.textContent = checkbox.checked ? (isArabic ? 'مكتملة' : 'Complete') : (isArabic ? 'وحدة' : 'Unit');
          status.classList.toggle('done', checkbox.checked);
        }
        if (count) count.textContent = state.length;
      });
    });
  }

  function bindLearning() {
    var isArabic = document.documentElement.lang === 'ar';
    document.querySelectorAll('[data-learning-lesson]').forEach(function (box) {
      box.addEventListener('change', function () {
        var state = learningState();
        var track = TRACKS.find(function (item) { return item.id === box.dataset.learningLesson; });
        if (!track) return;
        var index = Number(box.value);
        var done = trackDone(state, track).filter(function (value) { return value !== index; });
        if (box.checked) done.push(index);
        state.lessons[track.id] = done;
        saveLearning(state);
        var percent = Math.round(done.length * 100 / track.lessons.length);
        var bar = document.querySelector('[data-track-bar="' + track.id + '"]');
        if (bar) {
          bar.style.width = percent + '%';
          var progress = bar.closest('[role="progressbar"]');
          if (progress) progress.setAttribute('aria-valuenow', String(percent));
        }
        var count = box.closest('.learning-track').querySelector('.chip');
        if (count) count.textContent = done.length + '/' + track.lessons.length + ' ' + (isArabic ? 'دروس' : 'lessons');
        var summary = document.querySelector('.learning-summary strong');
        if (summary) {
          var totalDone = TRACKS.reduce(function (sum, item) { return sum + trackDone(state, item).length; }, 0);
          summary.textContent = totalDone + '/' + TRACKS.reduce(function (sum, item) { return sum + item.lessons.length; }, 0);
        }
      });
    });
  }

  function bindChallenges() {
    var isArabic = document.documentElement.lang === 'ar';
    document.querySelectorAll('[data-check-challenge]').forEach(function (button) {
      button.addEventListener('click', function () {
        var challenge = CHALLENGES.find(function (item) { return item.id === button.dataset.checkChallenge; });
        if (!challenge) return;
        var selected = document.querySelector('input[name="answer-' + challenge.id + '"]:checked');
        var feedback = document.querySelector('[data-challenge-feedback="' + challenge.id + '"]');
        if (!selected) {
          feedback.className = 'challenge-feedback alert warn';
          feedback.textContent = isArabic ? 'اختر إجابة أولاً.' : 'Choose an answer first.';
          return;
        }
        var correct = Number(selected.value) === challenge.answer;
        feedback.className = 'challenge-feedback alert ' + (correct ? 'ok' : 'err');
        feedback.textContent = (correct ? (isArabic ? 'إجابة صحيحة. ' : 'Correct. ') : (isArabic ? 'ليست الإجابة الأفضل. ' : 'Not the best answer. ')) +
          (isArabic ? challenge.explainAr : challenge.explainEn);
        if (correct) {
          var state = learningState();
          state.challenges[challenge.id] = true;
          saveLearning(state);
          var status = document.querySelector('[data-challenge-status="' + challenge.id + '"]');
          if (status) {
            status.className = 'chip ok';
            status.textContent = isArabic ? 'مكتمل' : 'Completed';
            status.closest('.challenge-card').classList.add('challenge-solved');
          }
          var score = document.querySelector('[data-challenge-score]');
          if (score) score.textContent = CHALLENGES.filter(function (item) { return state.challenges[item.id]; }).length + '/' + CHALLENGES.length;
        }
      });
    });
  }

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
      '<label class="glossary-search"><span>' + esc(L(H, 'ابحث عن مصطلح', 'Search terms')) + '</span><input id="glossary-search" type="search" value="' + esc(arg || '') + '" autocomplete="off"></label>' +
      '<p class="muted" id="glossary-count" aria-live="polite">' + items.length + ' ' + esc(L(H, 'مصطلح', 'terms')) + '</p><div class="grid" id="glossary-grid">' +
      items.map(function (g) { return '<div class="card cx glossary-card" data-glossary-term="' + esc(g.join(' ')) + '"><h3 style="direction:ltr;text-align:start;font-family:var(--mono)">' + esc(g[0]) + '</h3>' + (ar ? '<span class="chip mut">' + esc(g[1]) + '</span>' : '') + '<p>' + esc(ar ? g[2] : g[3]) + '</p></div>'; }).join('') + '</div><p class="alert" id="glossary-empty"' + (items.length ? ' hidden' : '') + '>' + esc(L(H, 'لم نعثر على مصطلحات مطابقة.', 'No matching terms found.')) + '</p>',
      L(H, 'مصطلحات الأمن والبرمجة بشرح مبسّط.', 'Security and dev terms, explained simply.'), H);
  };

  function bindGlossary() {
    var input = document.getElementById('glossary-search');
    if (!input) return;
    input.addEventListener('input', function () {
      var query = input.value.trim().toLowerCase();
      var cards = document.querySelectorAll('.glossary-card');
      var visible = 0;
      cards.forEach(function (card) {
        var matches = card.dataset.glossaryTerm.toLowerCase().indexOf(query) !== -1;
        card.hidden = !matches;
        if (matches) visible++;
      });
      var count = document.getElementById('glossary-count');
      var empty = document.getElementById('glossary-empty');
      if (count) count.textContent = visible + ' ' + (document.documentElement.lang === 'ar' ? 'مصطلح' : 'terms');
      if (empty) empty.hidden = visible > 0;
    });
  }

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
    { label: { ar: 'المعرفة', en: 'Knowledge' }, items: ['learn', 'academy', 'curriculum', 'challenges', 'progress', 'books', 'tips', 'glossary', 'checklist', 'research', 'terminal'] },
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
      else if (name === 'academy') bindLearning();
      else if (name === 'curriculum') bindCurriculum();
      else if (name === 'challenges') bindChallenges();
      else if (name === 'glossary') bindGlossary();
    }
  };
})();
