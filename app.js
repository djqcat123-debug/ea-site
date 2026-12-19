(function () {
  'use strict';

  /* ---------- setup ---------- */
  const cfg = window.EA_CONFIG || {};
  const configured = !!(cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY && !/PASTE/i.test(cfg.SUPABASE_URL + cfg.SUPABASE_ANON_KEY));
  let sb = null;
  if (configured && window.supabase) {
    sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY, {
      auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    });
  }
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  };
  const S = { lang: store.get('ea_lang') === 'en' ? 'en' : 'ar', user: null, profile: null, settings: {} };

  const TYPES = ['web_dev', 'app_dev', 'security_consult', 'security_review', 'collaboration', 'join'];
  const CATS = ['research', 'security', 'development', 'academy', 'challenge'];
  const REQ_STATUS = ['pending', 'in_review', 'approved', 'rejected', 'completed'];
  const REP_STATUS = ['new', 'in_review', 'accepted', 'rejected', 'fixed', 'closed'];
  const ART_STATUS = ['draft', 'review', 'published', 'archived'];
  const PJ_STATUS = ['planned', 'active', 'completed'];
  const SEVERITY = ['low', 'medium', 'high', 'critical'];
  const ROLES = ['owner', 'admin', 'moderator', 'member'];
  const NAV = ['about', 'services', 'projects', 'research', 'academy', 'community', 'disclosure', 'contact'];

  /* ---------- helpers ---------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const t = (k) => (window.I18N[S.lang] && window.I18N[S.lang][k]) || window.I18N.en[k] || k;
  const pick = (o, f) => o[f + '_' + S.lang] || o[f + '_ar'] || o[f + '_en'] || '';
  const safeUrl = (u) => (/^https:\/\/[^\s"'<>]+$/i.test(u || '') ? u : '');
  const fdate = (d) => (d ? new Date(d).toLocaleDateString(S.lang === 'ar' ? 'ar-IQ' : 'en-GB') : '');
  const fdt = (d) => (d ? new Date(d).toLocaleString(S.lang === 'ar' ? 'ar-IQ' : 'en-GB') : '');
  const role = () => (S.profile ? S.profile.role : null);
  const isStaff = () => ['owner', 'admin', 'moderator'].includes(role());
  const isAdmin = () => ['owner', 'admin'].includes(role());
  const isOwner = () => role() === 'owner';
  const paras = (txt) => String(txt || '').split(/\n{2,}/).map((p) => '<p>' + esc(p.trim()).replace(/\n/g, '<br>') + '</p>').join('');

  function toast(msg, type) {
    const box = $('#toast');
    const d = document.createElement('div');
    d.className = 'toast ' + (type || 'ok');
    d.textContent = msg;
    box.appendChild(d);
    setTimeout(() => d.remove(), 4200);
  }
  function fail(e) {
    console.error(e);
    const m = (e && e.message) || '';
    if (/rate_limit/.test(m)) return toast(t('err_rate'), 'err');
    if (/Invalid login/i.test(m)) return toast(t('err_login'), 'err');
    if (/already registered/i.test(m)) return toast(t('err_exists'), 'err');
    if (/not confirmed/i.test(m)) return toast(t('err_unconfirmed'), 'err');
    if (/owner_protected|forbidden_role_change/.test(m)) return toast(t('err_forbidden'), 'err');
    if (e && e.code === '23505') return toast(t('err_dup'), 'err');
    if (e && (e.code === '42501' || /row-level security/i.test(m))) return toast(t('err_forbidden'), 'err');
    toast(t('err_generic'), 'err');
  }
  function go(hash) { if (location.hash === hash) route(); else location.hash = hash; }

  const logo = (s) => '<svg class="logo" width="' + (s || 34) + '" height="' + (s || 34) + '" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="19" fill="#E52230"/><circle cx="29" cy="22" r="17" fill="#08090E"/></svg>';
  const page = (title, body, sub) => '<section class="wrap pg"><h1 class="h1">' + esc(title) + '</h1>' + (sub ? '<p class="lead">' + esc(sub) + '</p>' : '') + body + '</section>';
  const need = () => '<section class="wrap pg"><div class="alert warn">' + esc(t(configured ? 'lib_missing' : 'config_missing')) + '</div></section>';
  const gate = () => page(t('login_required'), '<p class="lead">' + esc(t('login_required_d')) + '</p><a class="btn" href="#/login">' + esc(t('login')) + '</a>');
  const empty = () => '<p class="alert">' + esc(t('empty')) + '</p>';

  const EXT = window.EA_EXT || { pages: {} };
  const H = { S, esc, t, pick, safeUrl, fdate, page, empty, sb: () => sb, isStaff, isAdmin, isOwner, artCard: (a) => artCard(a), pjCard: (p) => pjCard(p) };


  const field = (name, label, attrs, val) => '<label class="f"><span>' + esc(label) + '</span><input name="' + name + '" value="' + esc(val) + '" ' + (attrs || '') + '></label>';
  const area = (name, label, attrs, val) => '<label class="f"><span>' + esc(label) + '</span><textarea name="' + name + '" ' + (attrs || '') + '>' + esc(val) + '</textarea></label>';
  const sel = (name, label, opts, cur) => '<label class="f"><span>' + esc(label) + '</span><select name="' + name + '">' + opts.map((o) => '<option value="' + esc(o[0]) + '"' + (o[0] === cur ? ' selected' : '') + '>' + esc(o[1]) + '</option>').join('') + '</select></label>';
  const statusOpts = (list) => list.map((s) => [s, t('st_' + s)]);
  const avatar = (p, cls) => {
    const u = safeUrl(p.avatar_url);
    const ch = esc(((p.display_name || p.username || '?').trim()[0] || '?').toUpperCase());
    return u ? '<img class="avatar ' + (cls || '') + '" src="' + esc(u) + '" alt="" loading="lazy">' : '<div class="avatar ' + (cls || '') + '">' + ch + '</div>';
  };

  /* ---------- session ---------- */
  async function loadProfile() {
    S.profile = null;
    if (!sb || !S.user) return;
    const r = await sb.from('profiles').select('*').eq('id', S.user.id).maybeSingle();
    S.profile = r.data || null;
  }
  async function loadSettings() {
    S.settings = {};
    if (!sb) return;
    const r = await sb.from('organization_settings').select('key,value');
    (r.data || []).forEach((x) => { S.settings[x.key] = x.value; });
  }

  /* ---------- shell ---------- */
  function renderShell() {
    document.documentElement.lang = S.lang;
    document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
    const cur = parse().name;
    const flat = [];
    const link = (x) => '<a href="#/' + x + '" class="' + (cur === x ? 'on' : '') + '">' + esc(t('nav_' + x)) + '</a>';
    let links;
    if (EXT.nav) {
      links = EXT.nav.map((g) => {
        if (g.items) {
          g.items.forEach((x) => flat.push(x));
          return '<div class="dd' + (g.items.includes(cur) ? ' on' : '') + '"><button type="button" data-action="dd">' + esc(g.label[S.lang]) + ' ▾</button><div class="dd-menu">' + g.items.map(link).join('') + '</div></div>';
        }
        flat.push(g.r);
        return g.label ? '<a href="#/' + g.r + '" class="' + (cur === g.r ? 'on' : '') + '">' + esc(g.label[S.lang]) + '</a>' : link(g.r);
      }).join('');
    } else { links = NAV.map(link).join(''); NAV.forEach((x) => flat.push(x)); }
    let auth;
    if (S.user) {
      auth = '<a href="#/dashboard" class="' + (cur === 'dashboard' ? 'on' : '') + '">' + esc(t('nav_dashboard')) + '</a>' +
        '<a href="#/profile">' + esc(t('nav_profile')) + '</a>' +
        (isStaff() ? '<a href="#/admin">' + esc(t('nav_admin')) + '</a>' : '') +
        '<button type="button" data-action="logout">' + esc(t('logout')) + '</button>';
    } else {
      auth = '<a href="#/login">' + esc(t('login')) + '</a><a class="btn sm" href="#/signup">' + esc(t('signup')) + '</a>';
    }
    $('#hdr').innerHTML = '<header class="hdr"><div class="wrap hdr-in">' +
      '<a class="brand" href="#/home">' + logo(36) + '<span><b>EA</b><small>BEYOND THE SYSTEM</small></span></a>' +
      '<nav id="nav" class="nav">' + links + auth + '<button type="button" data-action="lang">' + (S.lang === 'ar' ? 'English' : 'عربي') + '</button></nav>' +
      '<div class="hdr-r"><button class="burger" type="button" data-action="menu" aria-label="menu">☰</button></div></div></header>';
    const ann = S.settings['announcement_' + S.lang] || '';
    $('#ann').innerHTML = ann ? '<div class="ann">' + esc(ann) + '</div>' : '';
    const fl = flat.concat(['sections']).filter((x, i, a) => a.indexOf(x) === i).map((x) => '<a href="#/' + x + '">' + esc(x === 'tools' ? (S.lang === 'ar' ? 'الأدوات' : 'Tools') : t('nav_' + x)) + '</a>').join('');
    $('#ftr').innerHTML = '<div class="wrap ft"><div><b style="color:#fff">EA — Eclipse Authority</b><br><span style="letter-spacing:3px;color:var(--red)">BEYOND THE SYSTEM</span><br>© ' + new Date().getFullYear() + '</div><nav>' + fl + '<button type="button" class="ftr-btn" data-action="matrix">Matrix ⌁</button></nav></div>';
  }

  /* ---------- router ---------- */
  function parse() {
    const h = location.hash.replace(/^#\/?/, '');
    const parts = h.split('/');
    let arg = '';
    try { arg = parts.slice(1).map(decodeURIComponent).join('/'); } catch (e) { arg = ''; }
    return { name: parts[0] || 'home', arg: arg };
  }
  async function route() {
    const p = parse();
    const fn = (EXT.pages && EXT.pages[p.name]) || pages[p.name] || pages.notfound;
    const main = $('#main');
    renderShell();
    main.innerHTML = '<div class="loading">' + esc(t('loading')) + '</div>';
    window.scrollTo(0, 0);
    try {
      main.innerHTML = await fn(p.arg, H);
      if (EXT.after) { try { EXT.after(p.name, p.arg, H); } catch (e2) { console.error(e2); } }
    } catch (e) {
      console.error(e);
      main.innerHTML = '<section class="wrap pg"><p class="alert err">' + esc(t('err_generic')) + '</p></section>';
    }
  }

  /* ---------- cards ---------- */
  const artCard = (a) => '<a class="card art" href="#/article/' + esc(a.slug) + '">' + (safeUrl(a.cover_url) ? '<img src="' + esc(a.cover_url) + '" alt="" loading="lazy">' : '') +
    '<div class="card-b"><span class="chip">' + esc(t('cat_' + a.category)) + '</span><h3>' + esc(pick(a, 'title')) + '</h3><p>' + esc(pick(a, 'excerpt')) + '</p><small>' + esc(fdate(a.published_at || a.created_at)) + '</small></div></a>';
  const pjCard = (p) => {
    const u = safeUrl(p.url);
    return '<div class="card"><span class="chip ' + (p.status === 'completed' ? 'ok' : p.status === 'planned' ? 'mut' : '') + '">' + esc(t('pst_' + p.status)) + '</span><h3>' + esc(pick(p, 'title')) + '</h3><p>' + esc(pick(p, 'description')) + '</p>' +
      (u ? '<p style="margin-top:10px"><a class="btn ghost sm" href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + esc(t('open_link')) + '</a></p>' : '') + '</div>';
  };

  /* ---------- pages ---------- */
  const pages = {};

  pages.home = async () => {
    let stats = null, arts = [], projs = [];
    if (sb) {
      const r = await Promise.all([
        sb.rpc('get_public_stats'),
        sb.from('articles').select('*').eq('status', 'published').order('published_at', { ascending: false }).limit(3),
        sb.from('projects').select('*').eq('is_public', true).order('created_at', { ascending: false }).limit(3)
      ]);
      stats = r[0].data; arts = r[1].data || []; projs = r[2].data || [];
    }
    const secs = [['cyber', '🛡️'], ['dev', '⚙️'], ['research', '🔬'], ['academy', '🎓'], ['community', '🌐']];
    return '<div class="wrap"><div class="hero">' + logo(84) + '<h1>Eclipse Authority</h1><div class="tag">BEYOND THE SYSTEM</div><p>' + esc(t('hero_intro')) + '</p>' +
      '<div class="cta"><a class="btn" href="#/signup">' + esc(t('join_now')) + '</a><a class="btn ghost" href="#/about">' + esc(t('learn_more')) + '</a></div></div>' +
      '<h2 class="h2">' + esc(t('sections_title')) + '</h2><div class="grid">' + secs.map((s) => '<a class="card" href="#/sections"><div class="ico">' + s[1] + '</div><h3>' + esc(t('sec_' + s[0])) + '</h3><p>' + esc(t('sec_' + s[0] + '_d')) + '</p></a>').join('') + '</div>' +
      '<h2 class="h2">' + esc(t('nav_services')) + '</h2><div class="grid">' + TYPES.filter((x) => x !== 'join').map((x) => '<a class="card" href="#/contact/' + x + '"><h3>' + esc(t('type_' + x)) + '</h3><p>' + esc(t('type_' + x + '_d')) + '</p></a>').join('') + '</div>' +
      (arts.length ? '<h2 class="h2">' + esc(t('latest_research')) + '</h2><div class="grid">' + arts.map(artCard).join('') + '</div>' : '') +
      (projs.length ? '<h2 class="h2">' + esc(t('nav_projects')) + '</h2><div class="grid">' + projs.map(pjCard).join('') + '</div>' : '') +
      (stats ? '<h2 class="h2">' + esc(t('stats_title')) + '</h2><div class="stats"><div class="stat"><b>' + Number(stats.members) + '</b><span>' + esc(t('stat_members')) + '</span></div><div class="stat"><b>' + Number(stats.articles) + '</b><span>' + esc(t('stat_articles')) + '</span></div><div class="stat"><b>' + Number(stats.projects) + '</b><span>' + esc(t('stat_projects')) + '</span></div></div>' : '') +
      '<div class="join"><h2 class="h2" style="margin-top:0">' + esc(t('join_title')) + '</h2><p class="lead" style="margin-inline:auto">' + esc(t('join_d')) + '</p><a class="btn" href="#/signup">' + esc(t('signup')) + '</a></div></div>';
  };

  pages.about = async () => page(t('nav_about'),
    '<div class="prose"><p>' + esc(t('about_1')) + '</p><p>' + esc(t('about_2')) + '</p></div>' +
    '<h2 class="h2">' + esc(t('values_title')) + '</h2><div class="grid">' + ['v1', 'v2', 'v3'].map((v) => '<div class="card"><h3>' + esc(t(v)) + '</h3><p>' + esc(t(v + '_d')) + '</p></div>').join('') + '</div>' +
    '<div class="alert warn" style="margin-top:24px">' + esc(t('legal_note')) + '</div>');

  pages.sections = async () => {
    const m = [['cyber', '#/research/security', '🛡️'], ['dev', '#/projects', '⚙️'], ['research', '#/research', '🔬'], ['academy', '#/academy', '🎓'], ['community', '#/community', '🌐']];
    return page(t('sections_title'), '<div class="grid">' + m.map((s) => '<a class="card" href="' + s[1] + '"><div class="ico">' + s[2] + '</div><h3>' + esc(t('sec_' + s[0])) + '</h3><p>' + esc(t('sec_' + s[0] + '_d')) + '</p></a>').join('') + '</div>');
  };

  pages.services = async () => page(t('nav_services'), '<div class="grid">' + TYPES.map((x) => '<a class="card" href="#/contact/' + x + '"><h3>' + esc(t('type_' + x)) + '</h3><p>' + esc(t('type_' + x + '_d')) + '</p><p style="margin-top:10px"><span class="btn ghost sm">' + esc(t('send_request')) + '</span></p></a>').join('') + '</div>', t('services_lead'));

  pages.projects = async () => {
    if (!sb) return need();
    const r = await sb.from('projects').select('*').eq('is_public', true).order('created_at', { ascending: false });
    if (r.error) throw r.error;
    return page(t('nav_projects'), r.data.length ? '<div class="grid">' + r.data.map(pjCard).join('') + '</div>' : empty());
  };

  async function articleList(cats, title, extra, active, base) {
    if (!sb) return need();
    let q = sb.from('articles').select('*').eq('status', 'published').order('published_at', { ascending: false });
    q = q.in('category', cats);
    const r = await q;
    if (r.error) throw r.error;
    return page(title, (extra || '') + (r.data.length ? '<div class="grid">' + r.data.map(artCard).join('') + '</div>' : empty()));
  }
  pages.research = async (arg) => {
    const cats = ['research', 'security', 'development'];
    const cur = cats.includes(arg) ? arg : '';
    const chips = '<div class="chips"><a href="#/research" class="' + (cur ? '' : 'on') + '">' + esc(t('all')) + '</a>' + cats.map((c) => '<a href="#/research/' + c + '" class="' + (cur === c ? 'on' : '') + '">' + esc(t('cat_' + c)) + '</a>').join('') + '</div>';
    return articleList(cur ? [cur] : cats, t('nav_research'), chips);
  };
  pages.academy = async () => articleList(['academy'], t('nav_academy'), '<p class="lead">' + esc(t('academy_lead')) + '</p><p><a class="btn ghost sm" href="#/challenges">' + esc(t('nav_challenges')) + '</a></p>');
  pages.challenges = async () => articleList(['challenge'], t('nav_challenges'), '<p class="lead">' + esc(t('challenges_lead')) + '</p>');

  pages.article = async (slug) => {
    if (!sb) return need();
    const r = await sb.from('articles').select('*').eq('slug', slug).maybeSingle();
    if (r.error) throw r.error;
    const a = r.data;
    if (!a) return pages.notfound();
    const body = pick(a, 'content');
    return '<section class="wrap pg"><a class="muted" href="#/research">← ' + esc(t('back')) + '</a><h1 class="h1" style="margin-top:10px">' + esc(pick(a, 'title')) + '</h1>' +
      '<p class="muted"><span class="chip">' + esc(t('cat_' + a.category)) + '</span> ' + esc(a.author_name || 'EA Team') + ' · ' + esc(fdate(a.published_at || a.created_at)) + (a.status !== 'published' ? ' · <span class="chip warn">' + esc(t('st_' + a.status)) + '</span>' : '') + '</p>' +
      (safeUrl(a.cover_url) ? '<img class="cover" src="' + esc(a.cover_url) + '" alt="">' : '') +
      '<div class="prose">' + (body ? paras(body) : empty()) + '</div>' +
      ((a.tags || []).length ? '<div class="tags">' + a.tags.map((x) => '<span class="chip mut">#' + esc(x) + '</span>').join('') + '</div>' : '') + '</section>';
  };

  pages.community = async () => {
    if (!sb) return need();
    const r = await sb.from('profiles').select('username,display_name,avatar_url,bio,role,created_at').eq('is_public', true).order('created_at', { ascending: false }).limit(60);
    if (r.error) throw r.error;
    const cards = r.data.map((p) => '<a class="card" href="#/u/' + esc(p.username) + '"><div class="prof" style="margin:0">' + avatar(p, 'sm-av') + '<div><h3 style="margin:0">' + esc(p.display_name || p.username) + '</h3><small>@' + esc(p.username) + ' · ' + esc(t('role_' + p.role)) + '</small></div></div><p style="margin-top:8px">' + esc((p.bio || '').slice(0, 120)) + '</p></a>').join('');
    return page(t('nav_community'), '<p class="lead">' + esc(t('community_lead')) + '</p>' + (r.data.length ? '<div class="grid">' + cards + '</div>' : empty()) + (S.user ? '' : '<p style="margin-top:20px"><a class="btn" href="#/signup">' + esc(t('signup')) + '</a></p>'));
  };

  pages.u = async (username) => {
    if (!sb) return need();
    const r = await sb.from('profiles').select('username,display_name,avatar_url,bio,role,created_at,is_public').eq('username', username).maybeSingle();
    if (r.error) throw r.error;
    const p = r.data;
    if (!p) return pages.notfound();
    return page(p.display_name || p.username, '<div class="prof">' + avatar(p) + '<div><p>@' + esc(p.username) + '</p><span class="chip">' + esc(t('role_' + p.role)) + '</span><p class="muted">' + esc(t('joined')) + ': ' + esc(fdate(p.created_at)) + '</p></div></div><div class="prose">' + (p.bio ? paras(p.bio) : '') + '</div>');
  };

  pages.contact = async (type) => {
    if (!sb) return need();
    const cur = TYPES.includes(type) ? type : 'collaboration';
    const em = S.user ? S.user.email : '';
    const nm = S.profile ? (S.profile.display_name || '') : '';
    return page(t('nav_contact'),
      '<form class="form" data-form="contact" autocomplete="on">' +
      field('name', t('f_name'), 'required maxlength="100"', nm) + field('email', t('f_email'), 'type="email" required maxlength="254" class="ltr"', em) +
      sel('request_type', t('f_type'), TYPES.map((x) => [x, t('type_' + x)]), cur) +
      field('subject', t('f_subject'), 'required maxlength="150"') + area('message', t('f_message'), 'required minlength="5" maxlength="3000"') +
      '<div class="hp" aria-hidden="true"><input name="website" tabindex="-1" autocomplete="off"></div>' +
      '<button class="btn" type="submit">' + esc(t('send')) + '</button></form>', t('contact_lead'));
  };

  pages.disclosure = async () => {
    if (!sb) return need();
    return page(t('nav_disclosure'),
      '<div class="alert warn">' + esc(t('rd_rules')) + '</div>' +
      '<form class="form" data-form="report">' +
      field('reporter_name', t('f_name'), 'required maxlength="100"', S.profile ? (S.profile.display_name || '') : '') +
      field('reporter_email', t('f_email'), 'type="email" required maxlength="254" class="ltr"', S.user ? S.user.email : '') +
      field('title', t('f_rep_title'), 'required minlength="3" maxlength="200"') +
      field('affected_system', t('f_system'), 'required maxlength="300"') +
      sel('severity', t('f_severity'), SEVERITY.map((x) => [x, t('sev_' + x)]), 'low') +
      area('description', t('f_desc'), 'required minlength="10" maxlength="6000"') +
      area('safe_proof', t('f_proof'), 'maxlength="4000"') +
      '<label class="chk"><input type="checkbox" name="authorized"><span>' + esc(t('f_authorized')) + '</span></label>' +
      '<button class="btn" type="submit">' + esc(t('send_report')) + '</button></form>', t('rd_lead'));
  };

  const authForm = (name, title, fields, btn, alt) => page(title, '<form class="form" data-form="' + name + '">' + fields + '<button class="btn" type="submit">' + esc(btn) + '</button></form>' + (alt ? '<p class="alt">' + alt + '</p>' : ''));
  pages.login = async () => {
    if (!sb) return need();
    return authForm('login', t('login'), field('email', t('f_email'), 'type="email" required class="ltr" autocomplete="email"') + field('password', t('f_password'), 'type="password" required class="ltr" autocomplete="current-password"'), t('login'),
      '<a href="#/reset">' + esc(t('forgot')) + '</a> · ' + esc(t('no_account')) + ' <a href="#/signup">' + esc(t('signup')) + '</a>');
  };
  pages.signup = async () => {
    if (!sb) return need();
    return authForm('signup', t('signup'), field('display_name', t('f_display'), 'required maxlength="60"') + field('email', t('f_email'), 'type="email" required class="ltr" autocomplete="email"') + field('password', t('f_password_new'), 'type="password" required minlength="8" class="ltr" autocomplete="new-password"') + field('password2', t('f_password2'), 'type="password" required minlength="8" class="ltr" autocomplete="new-password"'), t('signup'),
      esc(t('have_account')) + ' <a href="#/login">' + esc(t('login')) + '</a>');
  };
  pages.reset = async () => {
    if (!sb) return need();
    return authForm('reset', t('forgot'), field('email', t('f_email'), 'type="email" required class="ltr"'), t('send_reset'));
  };
  pages['update-password'] = async () => {
    if (!sb) return need();
    if (!S.user) return gate();
    return authForm('newpass', t('new_password'), field('password', t('f_password_new'), 'type="password" required minlength="8" class="ltr" autocomplete="new-password"'), t('save'));
  };

  pages.profile = async () => {
    if (!sb) return need();
    if (!S.user || !S.profile) return gate();
    const p = S.profile;
    return page(t('nav_profile'),
      '<div class="prof">' + avatar(p) + '<div><span class="chip">' + esc(t('role_' + p.role)) + '</span><p class="muted">' + esc(S.user.email) + '</p><p class="muted">' + esc(t('joined')) + ': ' + esc(fdate(p.created_at)) + '</p></div></div>' +
      '<form class="form" data-form="profile">' +
      field('username', t('f_username'), 'required pattern="[A-Za-z0-9_]{3,30}" maxlength="30" class="ltr"', p.username) +
      field('display_name', t('f_display'), 'required maxlength="60"', p.display_name) +
      field('avatar_url', t('f_avatar'), 'type="url" maxlength="500" class="ltr" placeholder="https://"', p.avatar_url) +
      area('bio', t('f_bio'), 'maxlength="500"', p.bio) +
      '<label class="chk"><input type="checkbox" name="is_public"' + (p.is_public ? ' checked' : '') + '><span>' + esc(t('f_public')) + '</span></label>' +
      '<button class="btn" type="submit">' + esc(t('save')) + '</button></form>');
  };

  pages.dashboard = async () => {
    if (!sb) return need();
    if (!S.user || !S.profile) return gate();
    const r = await Promise.all([
      sb.from('contact_requests').select('id,subject,request_type,status,created_at').eq('user_id', S.user.id).order('created_at', { ascending: false }).limit(30),
      sb.from('security_reports').select('id,title,severity,status,created_at').eq('reporter_id', S.user.id).order('created_at', { ascending: false }).limit(30)
    ]);
    const rq = r[0].data || [], rp = r[1].data || [];
    const rows = (arr, f) => arr.length ? '<div class="tbl"><table>' + arr.map(f).join('') + '</table></div>' : '<p class="alert">' + esc(t('empty_mine')) + '</p>';
    return page(t('nav_dashboard') + ' — ' + (S.profile.display_name || S.profile.username),
      '<div class="row-actions"><span class="chip">' + esc(t('role_' + S.profile.role)) + '</span><a class="btn ghost sm" href="#/profile">' + esc(t('nav_profile')) + '</a>' + (isStaff() ? '<a class="btn sm" href="#/admin">' + esc(t('nav_admin')) + '</a>' : '') + '</div>' +
      '<h2 class="h2">' + esc(t('my_requests')) + '</h2>' + rows(rq, (x) => '<tr><td>' + esc(t('type_' + x.request_type)) + '</td><td>' + esc(x.subject) + '</td><td><span class="chip">' + esc(t('st_' + x.status)) + '</span></td><td>' + esc(fdate(x.created_at)) + '</td></tr>') +
      '<h2 class="h2">' + esc(t('my_reports')) + '</h2>' + rows(rp, (x) => '<tr><td>' + esc(x.title) + '</td><td>' + esc(t('sev_' + x.severity)) + '</td><td><span class="chip">' + esc(t('st_' + x.status)) + '</span></td><td>' + esc(fdate(x.created_at)) + '</td></tr>'));
  };

  pages.notfound = async () => page('404', '<a class="btn" href="#/home">' + esc(t('back_home')) + '</a>');

  /* ---------- admin ---------- */
  const cnt = (q) => q.then((r) => r.count || 0);
  const adminTabs = {};

  adminTabs.overview = async () => {
    const c = (tb) => sb.from(tb).select('id', { count: 'exact', head: true });
    const v = await Promise.all([
      cnt(c('profiles')), cnt(c('articles').eq('status', 'published')), cnt(c('articles').eq('status', 'review')),
      cnt(c('contact_requests')), cnt(c('contact_requests').eq('status', 'pending')),
      cnt(c('security_reports')), cnt(c('security_reports').eq('status', 'new')), cnt(c('projects'))
    ]);
    const L = [['stat_members', v[0]], ['stat_articles', v[1]], ['stat_review', v[2]], ['stat_requests', v[3]], ['stat_pending', v[4]], ['stat_reports', v[5]], ['stat_newreports', v[6]], ['stat_projects', v[7]]];
    return '<div class="stats">' + L.map((x) => '<div class="stat"><b>' + Number(x[1]) + '</b><span>' + esc(t(x[0])) + '</span></div>').join('') + '</div>';
  };

  adminTabs.users = async () => {
    const r = await sb.from('profiles').select('id,username,display_name,role,is_public,created_at').order('created_at', { ascending: false }).limit(300);
    if (r.error) throw r.error;
    const rows = r.data.map((u) => {
      const locked = !isOwner() || u.role === 'owner' || u.id === S.user.id;
      const opts = ROLES.filter((x) => x !== 'owner').map((x) => '<option value="' + x + '"' + (u.role === x ? ' selected' : '') + '>' + esc(t('role_' + x)) + '</option>').join('');
      return '<tr><td>' + esc(u.display_name || '') + '</td><td class="ltr">@' + esc(u.username) + '</td><td>' +
        (locked ? '<span class="chip">' + esc(t('role_' + u.role)) + '</span>' : '<select data-change="role" data-id="' + esc(u.id) + '">' + opts + '</select>') +
        '</td><td>' + esc(fdate(u.created_at)) + '</td></tr>';
    }).join('');
    return (isOwner() ? '' : '<p class="alert">' + esc(t('owner_only_roles')) + '</p>') + '<div class="tbl"><table><tr><th>' + esc(t('f_display')) + '</th><th>' + esc(t('f_username')) + '</th><th>' + esc(t('f_role')) + '</th><th>' + esc(t('joined')) + '</th></tr>' + rows + '</table></div>';
  };

  adminTabs.requests = async () => {
    const r = await sb.from('contact_requests').select('*').order('created_at', { ascending: false }).limit(100);
    if (r.error) throw r.error;
    if (!r.data.length) return empty();
    return r.data.map((x) => '<details class="row"><summary><span class="chip">' + esc(t('st_' + x.status)) + '</span><b>' + esc(x.subject) + '</b><small>' + esc(t('type_' + x.request_type)) + ' · ' + esc(fdt(x.created_at)) + '</small></summary><div class="body">' +
      '<div>' + esc(x.name) + ' — <a class="ltr" href="mailto:' + esc(x.email) + '">' + esc(x.email) + '</a></div><pre class="msg">' + esc(x.message) + '</pre>' +
      '<label class="f"><span>' + esc(t('f_status')) + '</span><select data-change="status" data-table="contact_requests" data-id="' + esc(x.id) + '">' + statusOpts(REQ_STATUS).map((o) => '<option value="' + o[0] + '"' + (x.status === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>').join('') + '</select></label>' +
      '<label class="f"><span>' + esc(t('f_notes')) + '</span><textarea data-notes maxlength="2000">' + esc(x.admin_notes || '') + '</textarea></label>' +
      '<div class="row-actions"><button class="btn sm" type="button" data-action="save-note" data-table="contact_requests" data-id="' + esc(x.id) + '">' + esc(t('save')) + '</button>' +
      (isOwner() ? '<button class="btn danger sm" type="button" data-action="del-row" data-table="contact_requests" data-id="' + esc(x.id) + '">' + esc(t('delete')) + '</button>' : '') + '</div></div></details>').join('');
  };

  adminTabs.reports = async () => {
    const r = await sb.from('security_reports').select('*').order('created_at', { ascending: false }).limit(100);
    if (r.error) throw r.error;
    if (!r.data.length) return empty();
    return r.data.map((x) => '<details class="row"><summary><span class="chip">' + esc(t('st_' + x.status)) + '</span><span class="chip warn">' + esc(t('sev_' + x.severity)) + '</span><b>' + esc(x.title) + '</b><small>' + esc(fdt(x.created_at)) + '</small></summary><div class="body">' +
      '<div>' + esc(x.reporter_name) + ' — <a class="ltr" href="mailto:' + esc(x.reporter_email) + '">' + esc(x.reporter_email) + '</a></div>' +
      '<div><b>' + esc(t('f_system')) + ':</b> ' + esc(x.affected_system) + '</div><pre class="msg">' + esc(x.description) + '</pre>' +
      (x.safe_proof ? '<div><b>' + esc(t('f_proof')) + ':</b></div><pre class="msg">' + esc(x.safe_proof) + '</pre>' : '') +
      '<label class="f"><span>' + esc(t('f_status')) + '</span><select data-change="status" data-table="security_reports" data-id="' + esc(x.id) + '">' + statusOpts(REP_STATUS).map((o) => '<option value="' + o[0] + '"' + (x.status === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>').join('') + '</select></label>' +
      '<label class="f"><span>' + esc(t('f_notes')) + '</span><textarea data-notes maxlength="2000">' + esc(x.admin_notes || '') + '</textarea></label>' +
      '<div class="row-actions"><button class="btn sm" type="button" data-action="save-note" data-table="security_reports" data-id="' + esc(x.id) + '">' + esc(t('save')) + '</button>' +
      (isOwner() ? '<button class="btn danger sm" type="button" data-action="del-row" data-table="security_reports" data-id="' + esc(x.id) + '">' + esc(t('delete')) + '</button>' : '') + '</div></div></details>').join('');
  };

  adminTabs.articles = async (id) => {
    if (id) {
      let a = {};
      if (id !== 'new') {
        const r = await sb.from('articles').select('*').eq('id', id).maybeSingle();
        if (r.error) throw r.error;
        a = r.data || {};
      }
      const stOpts = (isAdmin() ? ART_STATUS : ['draft', 'review']).map((s) => [s, t('st_' + s)]);
      return '<form class="form wide" data-form="article"><input type="hidden" name="id" value="' + esc(a.id || '') + '">' +
        field('title_ar', t('f_title_ar'), 'maxlength="200"', a.title_ar) + field('title_en', t('f_title_en'), 'maxlength="200" class="ltr"', a.title_en) +
        field('slug', t('f_slug'), 'required pattern="[a-z0-9\\-]{3,80}" class="ltr"', a.slug) +
        sel('category', t('f_category'), CATS.map((c) => [c, t('cat_' + c)]), a.category || 'research') +
        area('excerpt_ar', t('f_excerpt_ar'), 'maxlength="400"', a.excerpt_ar) + area('excerpt_en', t('f_excerpt_en'), 'maxlength="400" class="ltr"', a.excerpt_en) +
        area('content_ar', t('f_content_ar'), 'style="min-height:220px"', a.content_ar) + area('content_en', t('f_content_en'), 'style="min-height:220px" class="ltr"', a.content_en) +
        field('cover_url', t('f_cover'), 'type="url" class="ltr" placeholder="https://"', a.cover_url) +
        field('tags', t('f_tags'), 'maxlength="200"', (a.tags || []).join(', ')) +
        sel('status', t('f_status'), stOpts, a.status || 'draft') +
        '<div class="row-actions"><button class="btn" type="submit">' + esc(t('save')) + '</button><a class="btn ghost" href="#/admin/articles">' + esc(t('cancel')) + '</a></div></form>';
    }
    const r = await sb.from('articles').select('id,slug,title_ar,title_en,category,status,created_at,author_id').order('created_at', { ascending: false }).limit(200);
    if (r.error) throw r.error;
    const rows = r.data.map((a) => '<tr><td>' + esc(a.title_ar || a.title_en) + '</td><td>' + esc(t('cat_' + a.category)) + '</td><td><span class="chip ' + (a.status === 'published' ? 'ok' : 'mut') + '">' + esc(t('st_' + a.status)) + '</span></td><td>' + esc(fdate(a.created_at)) + '</td><td class="row-actions">' +
      '<a class="btn ghost sm" href="#/article/' + esc(a.slug) + '">' + esc(t('view')) + '</a>' +
      (isAdmin() || (role() === 'moderator' && a.author_id === S.user.id && ['draft', 'review'].includes(a.status)) ? '<a class="btn ghost sm" href="#/admin/articles/' + esc(a.id) + '">' + esc(t('edit')) + '</a>' : '') +
      (isAdmin() ? '<button class="btn danger sm" type="button" data-action="del-row" data-table="articles" data-id="' + esc(a.id) + '">' + esc(t('delete')) + '</button>' : '') + '</td></tr>').join('');
    return '<p><a class="btn" href="#/admin/articles/new">+ ' + esc(t('new_article')) + '</a></p>' + (r.data.length ? '<div class="tbl"><table>' + rows + '</table></div>' : empty());
  };

  adminTabs.projects = async (id) => {
    if (id) {
      let p = {};
      if (id !== 'new') {
        const r = await sb.from('projects').select('*').eq('id', id).maybeSingle();
        if (r.error) throw r.error;
        p = r.data || {};
      }
      return '<form class="form wide" data-form="project"><input type="hidden" name="id" value="' + esc(p.id || '') + '">' +
        field('title_ar', t('f_title_ar'), 'maxlength="200"', p.title_ar) + field('title_en', t('f_title_en'), 'maxlength="200" class="ltr"', p.title_en) +
        area('description_ar', t('f_desc_ar'), 'maxlength="1500"', p.description_ar) + area('description_en', t('f_desc_en'), 'maxlength="1500" class="ltr"', p.description_en) +
        field('url', t('f_url'), 'type="url" class="ltr" placeholder="https://"', p.url) +
        sel('status', t('f_status'), PJ_STATUS.map((s) => [s, t('pst_' + s)]), p.status || 'active') +
        '<label class="chk"><input type="checkbox" name="is_public"' + (p.is_public === false ? '' : ' checked') + '><span>' + esc(t('f_visible')) + '</span></label>' +
        '<div class="row-actions"><button class="btn" type="submit">' + esc(t('save')) + '</button><a class="btn ghost" href="#/admin/projects">' + esc(t('cancel')) + '</a></div></form>';
    }
    const r = await sb.from('projects').select('*').order('created_at', { ascending: false });
    if (r.error) throw r.error;
    const rows = r.data.map((p) => '<tr><td>' + esc(p.title_ar || p.title_en) + '</td><td>' + esc(t('pst_' + p.status)) + '</td><td>' + (p.is_public ? '✓' : '—') + '</td><td class="row-actions"><a class="btn ghost sm" href="#/admin/projects/' + esc(p.id) + '">' + esc(t('edit')) + '</a><button class="btn danger sm" type="button" data-action="del-row" data-table="projects" data-id="' + esc(p.id) + '">' + esc(t('delete')) + '</button></td></tr>').join('');
    return '<p><a class="btn" href="#/admin/projects/new">+ ' + esc(t('new_project')) + '</a></p>' + (r.data.length ? '<div class="tbl"><table>' + rows + '</table></div>' : empty());
  };

  adminTabs.settings = async () => {
    if (!isOwner()) return '<p class="alert err">' + esc(t('forbidden')) + '</p>';
    const s = S.settings;
    return '<form class="form" data-form="settings">' + field('announcement_ar', t('f_ann_ar'), 'maxlength="300"', s.announcement_ar) + field('announcement_en', t('f_ann_en'), 'maxlength="300" class="ltr"', s.announcement_en) + field('contact_email', t('f_contact_email'), 'type="email" maxlength="254" class="ltr"', s.contact_email) + '<button class="btn" type="submit">' + esc(t('save')) + '</button></form>';
  };

  adminTabs.audit = async () => {
    const r = await sb.from('audit_logs').select('*').order('created_at', { ascending: false }).limit(100);
    if (r.error) throw r.error;
    if (!r.data.length) return empty();
    const ids = Array.from(new Set(r.data.map((x) => x.actor_id).filter(Boolean)));
    const pr = await sb.from('profiles').select('id,display_name,username').in('id', ids);
    const names = {};
    (pr.data || []).forEach((p) => { names[p.id] = p.display_name || p.username; });
    return '<div class="tbl"><table><tr><th>' + esc(t('when')) + '</th><th>' + esc(t('who')) + '</th><th>' + esc(t('what')) + '</th><th>' + esc(t('details')) + '</th></tr>' +
      r.data.map((x) => {
        const d = x.details || {};
        const det = [d.title, d.old_status && d.new_status ? d.old_status + ' → ' + d.new_status : d.new_status, d.old_role && d.new_role ? d.old_role + ' → ' + d.new_role : ''].filter(Boolean).join(' | ');
        return '<tr><td>' + esc(fdt(x.created_at)) + '</td><td>' + esc(names[x.actor_id] || '—') + '</td><td>' + esc(x.action + ' ' + x.table_name) + '</td><td>' + esc(det) + '</td></tr>';
      }).join('') + '</table></div>';
  };

  pages.admin = async (arg) => {
    if (!sb) return need();
    if (!S.user || !S.profile) return gate();
    if (!isStaff()) return page(t('forbidden'), '<a class="btn" href="#/dashboard">' + esc(t('nav_dashboard')) + '</a>');
    const parts = (arg || '').split('/');
    const tabs = isAdmin() ? ['overview', 'articles', 'requests', 'reports', 'projects', 'users', 'audit'].concat(isOwner() ? ['settings'] : []) : ['articles'];
    const cur = tabs.includes(parts[0]) ? parts[0] : tabs[0];
    const nav = '<div class="tabs">' + tabs.map((x) => '<a class="tab ' + (x === cur ? 'on' : '') + '" href="#/admin/' + x + '">' + esc(t('tab_' + x)) + '</a>').join('') + '</div>';
    const body = await adminTabs[cur](parts[1]);
    return page(isOwner() ? 'EA Owner Dashboard' : t('admin_dash'), nav + body);
  };

  /* ---------- forms ---------- */
  const forms = {
    async login(f, d) {
      const r = await sb.auth.signInWithPassword({ email: d.email.trim(), password: d.password });
      if (r.error) throw r.error;
      S.user = r.data.user; await loadProfile();
      toast(t('ok_login')); go('#/dashboard');
    },
    async signup(f, d) {
      if (d.password.length < 8) return toast(t('err_pass'), 'err');
      if (d.password !== d.password2) return toast(t('err_pass_match'), 'err');
      const r = await sb.auth.signUp({ email: d.email.trim(), password: d.password, options: { data: { display_name: d.display_name.trim().slice(0, 60) }, emailRedirectTo: location.origin + location.pathname } });
      if (r.error) throw r.error;
      if (r.data.session) { S.user = r.data.session.user; await loadProfile(); toast(t('ok_signup')); go('#/dashboard'); }
      else f.outerHTML = '<p class="alert ok">' + esc(t('ok_signup_verify')) + '</p>';
    },
    async reset(f, d) {
      const r = await sb.auth.resetPasswordForEmail(d.email.trim(), { redirectTo: location.origin + location.pathname });
      if (r.error) throw r.error;
      toast(t('ok_reset'));
    },
    async newpass(f, d) {
      if (d.password.length < 8) return toast(t('err_pass'), 'err');
      const r = await sb.auth.updateUser({ password: d.password });
      if (r.error) throw r.error;
      toast(t('ok_saved')); go('#/dashboard');
    },
    async contact(f, d) {
      if (d.website) { f.reset(); return toast(t('ok_sent')); }
      const r = await sb.from('contact_requests').insert({ name: d.name.trim(), email: d.email.trim(), request_type: d.request_type, subject: d.subject.trim(), message: d.message.trim() });
      if (r.error) throw r.error;
      f.reset(); toast(t('ok_sent'));
    },
    async report(f, d) {
      if (d.authorized !== 'on') return toast(t('err_authorized'), 'err');
      const r = await sb.from('security_reports').insert({ reporter_name: d.reporter_name.trim(), reporter_email: d.reporter_email.trim(), title: d.title.trim(), affected_system: d.affected_system.trim(), severity: d.severity, description: d.description.trim(), safe_proof: (d.safe_proof || '').trim(), authorized: true });
      if (r.error) throw r.error;
      f.reset(); toast(t('ok_report'));
    },
    async profile(f, d) {
      if (!/^[A-Za-z0-9_]{3,30}$/.test(d.username)) return toast(t('err_username'), 'err');
      const av = (d.avatar_url || '').trim();
      if (av && !safeUrl(av)) return toast(t('err_url'), 'err');
      const r = await sb.from('profiles').update({ username: d.username, display_name: d.display_name.trim(), avatar_url: av || null, bio: (d.bio || '').trim() || null, is_public: d.is_public === 'on' }).eq('id', S.user.id);
      if (r.error) throw r.error;
      await loadProfile(); renderShell(); toast(t('ok_saved'));
    },
    async article(f, d) {
      const row = { title_ar: d.title_ar.trim(), title_en: d.title_en.trim(), slug: d.slug.trim().toLowerCase(), category: d.category, excerpt_ar: d.excerpt_ar.trim(), excerpt_en: d.excerpt_en.trim(), content_ar: d.content_ar.trim(), content_en: d.content_en.trim(), cover_url: safeUrl(d.cover_url.trim()) || null, tags: d.tags.split(',').map((x) => x.trim()).filter(Boolean).slice(0, 10), status: d.status };
      if (!row.title_ar && !row.title_en) return toast(t('err_title'), 'err');
      if (!/^[a-z0-9-]{3,80}$/.test(row.slug)) return toast(t('err_slug'), 'err');
      if (d.cover_url.trim() && !row.cover_url) return toast(t('err_url'), 'err');
      let r;
      if (d.id) r = await sb.from('articles').update(row).eq('id', d.id);
      else { row.author_id = S.user.id; row.author_name = S.profile.display_name || S.profile.username; r = await sb.from('articles').insert(row); }
      if (r.error) throw r.error;
      toast(t('ok_saved')); go('#/admin/articles');
    },
    async project(f, d) {
      const row = { title_ar: d.title_ar.trim(), title_en: d.title_en.trim(), description_ar: d.description_ar.trim(), description_en: d.description_en.trim(), url: safeUrl(d.url.trim()) || null, status: d.status, is_public: d.is_public === 'on' };
      if (!row.title_ar && !row.title_en) return toast(t('err_title'), 'err');
      if (d.url.trim() && !row.url) return toast(t('err_url'), 'err');
      let r;
      if (d.id) r = await sb.from('projects').update(row).eq('id', d.id);
      else { row.created_by = S.user.id; r = await sb.from('projects').insert(row); }
      if (r.error) throw r.error;
      toast(t('ok_saved')); go('#/admin/projects');
    },
    async settings(f, d) {
      const rows = ['announcement_ar', 'announcement_en', 'contact_email'].map((k) => ({ key: k, value: (d[k] || '').trim(), updated_at: new Date().toISOString() }));
      const r = await sb.from('organization_settings').upsert(rows, { onConflict: 'key' });
      if (r.error) throw r.error;
      await loadSettings(); renderShell(); toast(t('ok_saved'));
    }
  };

  document.addEventListener('submit', async (e) => {
    const f = e.target.closest('form[data-form]');
    if (!f) return;
    e.preventDefault();
    if (!sb) return toast(t('config_missing'), 'err');
    const btn = f.querySelector('button[type=submit]');
    if (btn) btn.disabled = true;
    try { await forms[f.dataset.form](f, Object.fromEntries(new FormData(f))); }
    catch (err) { fail(err); }
    finally { if (btn) btn.disabled = false; }
  });

  /* ---------- actions ---------- */
  const TABLES = ['contact_requests', 'security_reports'];
  const DEL_TABLES = ['contact_requests', 'security_reports', 'articles', 'projects'];

  document.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-action]');
    if (!b || b.dataset.action !== 'dd') document.querySelectorAll('.dd.open').forEach((d) => { if (!b || !d.contains(b)) d.classList.remove('open'); });
    if (!b) {
      const nav = $('#nav');
      if (nav && nav.classList.contains('open') && e.target.closest('#nav a')) nav.classList.remove('open');
      return;
    }
    const a = b.dataset.action;
    try {
      if (a === 'menu') { $('#nav').classList.toggle('open'); }
      else if (a === 'dd') { const d = b.closest('.dd'); const was = d.classList.contains('open'); document.querySelectorAll('.dd.open').forEach((x) => x.classList.remove('open')); if (!was) d.classList.add('open'); }
      else if (a === 'matrix') { window.dispatchEvent(new Event('ea-matrix-toggle')); }
      else if (a === 'lang') { S.lang = S.lang === 'ar' ? 'en' : 'ar'; store.set('ea_lang', S.lang); route(); }
      else if (a === 'logout') { await sb.auth.signOut(); S.user = null; S.profile = null; toast(t('ok_logout')); go('#/home'); }
      else if (a === 'save-note') {
        if (!TABLES.includes(b.dataset.table)) return;
        const ta = b.closest('.body').querySelector('[data-notes]');
        const r = await sb.from(b.dataset.table).update({ admin_notes: ta.value.trim() || null }).eq('id', b.dataset.id);
        if (r.error) throw r.error;
        toast(t('ok_saved'));
      } else if (a === 'del-row') {
        if (!DEL_TABLES.includes(b.dataset.table) || !confirm(t('confirm_del'))) return;
        const r = await sb.from(b.dataset.table).delete().eq('id', b.dataset.id);
        if (r.error) throw r.error;
        toast(t('ok_deleted')); route();
      }
    } catch (err) { fail(err); }
  });

  document.addEventListener('change', async (e) => {
    const s = e.target.closest('[data-change]');
    if (!s) return;
    try {
      if (s.dataset.change === 'status') {
        if (!TABLES.includes(s.dataset.table)) return;
        const r = await sb.from(s.dataset.table).update({ status: s.value }).eq('id', s.dataset.id);
        if (r.error) throw r.error;
        toast(t('ok_saved'));
      } else if (s.dataset.change === 'role') {
        if (!ROLES.includes(s.value) || s.value === 'owner') return;
        const r = await sb.from('profiles').update({ role: s.value }).eq('id', s.dataset.id);
        if (r.error) throw r.error;
        toast(t('ok_saved'));
      }
    } catch (err) { fail(err); route(); }
  });

  window.addEventListener('hashchange', route);

  /* ---------- init ---------- */
  async function init() {
    if (sb) {
      sb.auth.onAuthStateChange((ev, session) => {
        S.user = session ? session.user : null;
        setTimeout(async () => {
          await loadProfile();
          renderShell();
          if (ev === 'PASSWORD_RECOVERY') go('#/update-password');
          else if (ev === 'SIGNED_OUT') { const n = parse().name; if (['dashboard', 'profile', 'admin'].includes(n)) go('#/home'); }
        }, 0);
      });
      try {
        const r = await sb.auth.getSession();
        S.user = r.data.session ? r.data.session.user : null;
        await loadProfile();
        await loadSettings();
      } catch (e) { console.error(e); }
      if (location.search) history.replaceState(null, '', location.pathname + location.hash);
    }
    route();
  }
  init();
})();
