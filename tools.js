/* EA in-browser utilities + interactive terminal. Everything runs locally in the visitor's browser. */
(function () {
  'use strict';

  /* ---------- pure logic (testable) ---------- */
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  const hex = (buf) => Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
  async function digest(alg, bytes) { return hex(await crypto.subtle.digest(alg, bytes)); }

  function b64enc(s) { let bin = ''; encoder.encode(s).forEach((x) => { bin += String.fromCharCode(x); }); return btoa(bin); }
  function b64dec(s) { const bin = atob(s.trim()); return decoder.decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))); }
  function b64urlDecode(s) {
    let x = s.replace(/-/g, '+').replace(/_/g, '/');
    while (x.length % 4) x += '=';
    return b64dec(x);
  }
  const HTML_ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  const codecs = {
    base64: { enc: b64enc, dec: b64dec },
    url: { enc: (s) => encodeURIComponent(s), dec: (s) => decodeURIComponent(s) },
    hex: {
      enc: (s) => Array.from(encoder.encode(s)).map((b) => b.toString(16).padStart(2, '0')).join(' '),
      dec: (s) => {
        const h = s.replace(/[^0-9a-fA-F]/g, '');
        if (!h.length || h.length % 2) throw new Error('hex');
        const out = new Uint8Array(h.length / 2);
        for (let i = 0; i < out.length; i++) out[i] = parseInt(h.substr(i * 2, 2), 16);
        return decoder.decode(out);
      }
    },
    binary: {
      enc: (s) => Array.from(encoder.encode(s)).map((b) => b.toString(2).padStart(8, '0')).join(' '),
      dec: (s) => {
        const b = s.replace(/[^01]/g, '');
        if (!b.length || b.length % 8) throw new Error('bin');
        const out = new Uint8Array(b.length / 8);
        for (let i = 0; i < out.length; i++) out[i] = parseInt(b.substr(i * 8, 8), 2);
        return decoder.decode(out);
      }
    },
    html: {
      enc: (s) => s.replace(/[&<>"']/g, (c) => HTML_ESC[c]),
      dec: (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&')
    }
  };

  const COMMON = ['password', '123456', '12345678', 'qwerty', 'letmein', 'admin', 'iloveyou', 'welcome', 'abc123', 'password1', '111111', '123456789'];
  function entropy(pw) {
    let pool = 0;
    if (/[a-z]/.test(pw)) pool += 26;
    if (/[A-Z]/.test(pw)) pool += 26;
    if (/[0-9]/.test(pw)) pool += 10;
    if (/[^A-Za-z0-9]/.test(pw)) pool += 33;
    const bits = pw.length && pool ? Math.round(pw.length * Math.log2(pool)) : 0;
    const common = COMMON.includes(pw.toLowerCase());
    let level = 'strong';
    if (common || bits < 28) level = 'very_weak';
    else if (bits < 36) level = 'weak';
    else if (bits < 60) level = 'fair';
    else if (bits < 80) level = 'good';
    return { bits: bits, level: level, common: common, length: pw.length };
  }

  function randInt(max) {
    const lim = Math.floor(0x100000000 / max) * max;
    const a = new Uint32Array(1);
    do { crypto.getRandomValues(a); } while (a[0] >= lim);
    return a[0] % max;
  }
  const SETS = { lower: 'abcdefghijklmnopqrstuvwxyz', upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', digits: '0123456789', symbols: '!@#$%^&*()-_=+[]{};:,.?/' };
  function genPw(len, opts) {
    const chosen = Object.keys(SETS).filter((k) => opts[k]);
    if (!chosen.length) return '';
    const all = chosen.map((k) => SETS[k]).join('');
    const out = chosen.map((k) => SETS[k][randInt(SETS[k].length)]);
    while (out.length < len) out.push(all[randInt(all.length)]);
    for (let i = out.length - 1; i > 0; i--) { const j = randInt(i + 1); const t = out[i]; out[i] = out[j]; out[j] = t; }
    return out.slice(0, len).join('');
  }

  function jwtDecode(token) {
    const parts = token.trim().split('.');
    if (parts.length < 2) throw new Error('jwt');
    const header = JSON.parse(b64urlDecode(parts[0]));
    const payload = JSON.parse(b64urlDecode(parts[1]));
    const times = {};
    ['exp', 'iat', 'nbf'].forEach((k) => { if (typeof payload[k] === 'number') times[k] = new Date(payload[k] * 1000).toISOString(); });
    return { header: header, payload: payload, times: times, signed: parts.length > 2 && parts[2].length > 0 };
  }

  function caesar(text, shift) {
    const s = ((shift % 26) + 26) % 26;
    return text.replace(/[a-z]/gi, (c) => {
      const base = c <= 'Z' ? 65 : 97;
      return String.fromCharCode(((c.charCodeAt(0) - base + s) % 26) + base);
    });
  }

  const ipStr = (n) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
  function cidr(str) {
    const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/.exec(String(str).trim());
    if (!m) return null;
    const o = [m[1], m[2], m[3], m[4]].map(Number);
    const p = Number(m[5]);
    if (o.some((x) => x > 255) || p > 32) return null;
    const ip = ((o[0] << 24) | (o[1] << 16) | (o[2] << 8) | o[3]) >>> 0;
    const mask = p === 0 ? 0 : (0xFFFFFFFF << (32 - p)) >>> 0;
    const net = (ip & mask) >>> 0;
    const bc = (net | (~mask >>> 0)) >>> 0;
    const total = Math.pow(2, 32 - p);
    const hosts = p >= 31 ? (p === 32 ? 1 : 2) : total - 2;
    return {
      network: ipStr(net), broadcast: ipStr(bc), mask: ipStr(mask), wildcard: ipStr(~mask >>> 0),
      first: ipStr(p >= 31 ? net : net + 1), last: ipStr(p >= 31 ? bc : bc - 1), hosts: hosts, prefix: p
    };
  }

  function fromUnix(v) {
    const n = Number(String(v).trim());
    if (!isFinite(n)) return null;
    const ms = Math.abs(n) >= 1e12 ? n : n * 1000;
    const d = new Date(ms);
    if (isNaN(d.getTime())) return null;
    return { iso: d.toISOString(), local: d.toString() };
  }

  /* ---------- UI ---------- */
  const L = (lang, ar, en) => (lang === 'ar' ? ar : en);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => HTML_ESC[c]);
  const $ = (root, sel) => root.querySelector(sel);
  const note = (lang) => '<p class="muted tl-note">🔒 ' + L(lang, 'كل شي يُحسب داخل متصفحك فقط، ولا يُرسل أي شي لأي خادم.', 'Everything is computed inside your browser. Nothing is sent to any server.') + '</p>';
  const copyBtn = (target, lang) => '<button type="button" class="btn ghost sm" data-copy="' + target + '">' + L(lang, 'نسخ', 'Copy') + '</button>';

  async function copyText(text, btn, lang) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(text);
      else { const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
      const old = btn.textContent; btn.textContent = '✓'; setTimeout(() => { btn.textContent = old; }, 1200);
    } catch (e) { btn.textContent = L(lang, 'فشل', 'Failed'); }
  }
  function wireCopy(root, lang) {
    root.querySelectorAll('[data-copy]').forEach((b) => {
      b.addEventListener('click', () => { const el = root.querySelector('#' + b.dataset.copy); if (el) copyText(el.value !== undefined ? el.value : el.textContent, b, lang); });
    });
  }

  const list = [
    { id: 'hash', icon: '#️⃣', ar: ['مولّد البصمة (Hash)', 'SHA-1/256/384/512 لنص أو ملف. تحقق من سلامة التنزيلات.'], en: ['Hash Generator', 'SHA-1/256/384/512 for text or files. Verify download integrity.'] },
    { id: 'encode', icon: '🔁', ar: ['ترميز وفك ترميز', 'Base64 وURL وHex وBinary وHTML.'], en: ['Encoder / Decoder', 'Base64, URL, Hex, Binary and HTML.'] },
    { id: 'pwcheck', icon: '🧮', ar: ['فاحص قوة كلمة المرور', 'قدّر الإنتروبيا (Entropy) وتعلّم ما الذي يجعلها قوية.'], en: ['Password Strength', 'Estimate entropy and learn what makes a password strong.'] },
    { id: 'pwgen', icon: '🎲', ar: ['مولّد كلمات مرور', 'كلمات عشوائية آمنة تُولَّد بمولّد المتصفح التشفيري.'], en: ['Password Generator', 'Secure random passwords from the browser cryptographic generator.'] },
    { id: 'jwt', icon: '🪪', ar: ['مفكك JWT', 'اقرأ الهيدر والحمولة وتواريخ الانتهاء بدون إرسالها لأحد.'], en: ['JWT Decoder', 'Read header, payload and expiry without sending it anywhere.'] },
    { id: 'caesar', icon: '🏛️', ar: ['شيفرة قيصر / ROT', 'تدرّب على التشفير الكلاسيكي وتحديات CTF التعليمية.'], en: ['Caesar / ROT Cipher', 'Practice classic ciphers and educational CTF puzzles.'] },
    { id: 'cidr', icon: '🌐', ar: ['حاسبة الشبكات الفرعية', 'CIDR: العنوان والبث والقناع وعدد الأجهزة.'], en: ['Subnet Calculator', 'CIDR: network, broadcast, mask and host count.'] },
    { id: 'time', icon: '⏱️', ar: ['محوّل الوقت (Unix)', 'حوّل بين Unix timestamp والتاريخ المقروء.'], en: ['Timestamp Converter', 'Convert between Unix timestamps and readable dates.'] }
  ];
  const find = (id) => list.find((x) => x.id === id);

  const view = {
    hash(lang) {
      return note(lang) + '<div class="form wide">' +
        '<label class="f"><span>' + L(lang, 'النص', 'Text') + '</span><textarea id="tl-in" class="io ltr" placeholder="..."></textarea></label>' +
        '<label class="f"><span>' + L(lang, 'أو اختر ملفاً (حتى 200MB) لحساب SHA-256', 'Or choose a file (up to 200MB) for SHA-256') + '</span><input type="file" id="tl-file"></label>' +
        ['SHA-1', 'SHA-256', 'SHA-384', 'SHA-512'].map((a) => '<label class="f"><span>' + a + '</span><div class="row-actions"><input id="tl-' + a + '" class="io ltr" readonly>' + copyBtn('tl-' + a, lang) + '</div></label>').join('') +
        '<p id="tl-filehash" class="muted ltr"></p></div>';
    },
    encode(lang) {
      return note(lang) + '<div class="form wide">' +
        '<label class="f"><span>' + L(lang, 'النوع', 'Type') + '</span><select id="tl-type"><option value="base64">Base64</option><option value="url">URL</option><option value="hex">Hex</option><option value="binary">Binary</option><option value="html">HTML entities</option></select></label>' +
        '<label class="f"><span>' + L(lang, 'المدخل', 'Input') + '</span><textarea id="tl-in" class="io ltr"></textarea></label>' +
        '<div class="row-actions"><button type="button" class="btn" id="tl-enc">' + L(lang, 'ترميز', 'Encode') + '</button><button type="button" class="btn ghost" id="tl-dec">' + L(lang, 'فك الترميز', 'Decode') + '</button></div>' +
        '<label class="f"><span>' + L(lang, 'النتيجة', 'Output') + '</span><textarea id="tl-out" class="io ltr" readonly></textarea></label>' + copyBtn('tl-out', lang) + '</div>';
    },
    pwcheck(lang) {
      return note(lang) + '<div class="form wide"><p class="alert warn">' + L(lang, 'للتعلم فقط: لا تكتب كلمة مرور حقيقية تستعملها في أي موقع. جرّب أمثلة.', 'For learning only: do not type a real password you use anywhere. Try examples.') + '</p>' +
        '<label class="f"><span>' + L(lang, 'كلمة مرور تجريبية', 'Sample password') + '</span><input id="tl-in" type="text" class="ltr" autocomplete="off"></label>' +
        '<div class="meter"><i id="tl-bar"></i></div><p id="tl-res" class="lead"></p></div>';
    },
    pwgen(lang) {
      return note(lang) + '<div class="form wide">' +
        '<label class="f"><span>' + L(lang, 'الطول', 'Length') + ': <b id="tl-lenv">16</b></span><input id="tl-len" type="range" min="8" max="64" value="16"></label>' +
        '<label class="chk"><input type="checkbox" id="tl-lower" checked><span>a-z</span></label><label class="chk"><input type="checkbox" id="tl-upper" checked><span>A-Z</span></label>' +
        '<label class="chk"><input type="checkbox" id="tl-digits" checked><span>0-9</span></label><label class="chk"><input type="checkbox" id="tl-symbols" checked><span>!@#$</span></label>' +
        '<div class="row-actions"><button type="button" class="btn" id="tl-go">' + L(lang, 'توليد', 'Generate') + '</button>' + copyBtn('tl-out', lang) + '</div>' +
        '<input id="tl-out" class="io ltr" readonly><p id="tl-res" class="muted"></p></div>';
    },
    jwt(lang) {
      return note(lang) + '<div class="form wide"><p class="alert warn">' + L(lang, 'الفك لا يتحقق من التوقيع. أي شخص يقدر يقرأ محتوى JWT، فلا تضع أسراراً داخله.', 'Decoding does not verify the signature. Anyone can read a JWT, so never put secrets inside.') + '</p>' +
        '<label class="f"><span>JWT</span><textarea id="tl-in" class="io ltr" placeholder="eyJ..."></textarea></label>' +
        '<button type="button" class="btn" id="tl-go">' + L(lang, 'فك', 'Decode') + '</button>' +
        '<pre id="tl-out" class="msg ltr"></pre></div>';
    },
    caesar(lang) {
      return note(lang) + '<div class="form wide">' +
        '<label class="f"><span>' + L(lang, 'النص (حروف إنجليزية)', 'Text (English letters)') + '</span><textarea id="tl-in" class="io ltr"></textarea></label>' +
        '<label class="f"><span>' + L(lang, 'الإزاحة', 'Shift') + ': <b id="tl-sv">3</b></span><input id="tl-shift" type="range" min="1" max="25" value="3"></label>' +
        '<div class="row-actions"><button type="button" class="btn" id="tl-enc">' + L(lang, 'تشفير', 'Encrypt') + '</button><button type="button" class="btn ghost" id="tl-dec">' + L(lang, 'فك', 'Decrypt') + '</button><button type="button" class="btn ghost" id="tl-all">' + L(lang, 'عرض كل الإزاحات', 'Show all shifts') + '</button></div>' +
        '<pre id="tl-out" class="msg ltr"></pre></div>';
    },
    cidr(lang) {
      return note(lang) + '<div class="form wide"><label class="f"><span>CIDR</span><input id="tl-in" class="ltr" value="192.168.1.0/24" inputmode="text" autocomplete="off"></label>' +
        '<button type="button" class="btn" id="tl-go">' + L(lang, 'احسب', 'Calculate') + '</button><div id="tl-out"></div></div>';
    },
    time(lang) {
      return note(lang) + '<div class="form wide">' +
        '<label class="f"><span>Unix timestamp</span><input id="tl-in" class="ltr" inputmode="numeric" autocomplete="off"></label>' +
        '<div class="row-actions"><button type="button" class="btn" id="tl-go">' + L(lang, 'حوّل', 'Convert') + '</button><button type="button" class="btn ghost" id="tl-now">' + L(lang, 'الآن', 'Now') + '</button></div><pre id="tl-out" class="msg ltr"></pre></div>';
    }
  };

  const bindings = {
    hash(root, lang) {
      const input = $(root, '#tl-in');
      const run = async () => {
        const bytes = encoder.encode(input.value);
        for (const a of ['SHA-1', 'SHA-256', 'SHA-384', 'SHA-512']) $(root, '#tl-' + a).value = await digest(a, bytes);
      };
      input.addEventListener('input', run); run();
      $(root, '#tl-file').addEventListener('change', async (e) => {
        const f = e.target.files[0]; const out = $(root, '#tl-filehash');
        if (!f) { out.textContent = ''; return; }
        if (f.size > 200 * 1024 * 1024) { out.textContent = L(lang, 'الملف أكبر من 200MB', 'File is larger than 200MB'); return; }
        out.textContent = '...';
        out.textContent = 'SHA-256(' + f.name + ') = ' + await digest('SHA-256', await f.arrayBuffer());
      });
    },
    encode(root, lang) {
      const go = (mode) => {
        const out = $(root, '#tl-out');
        try { out.value = codecs[$(root, '#tl-type').value][mode]($(root, '#tl-in').value); }
        catch (e) { out.value = L(lang, 'مدخل غير صالح لهذا النوع', 'Invalid input for this type'); }
      };
      $(root, '#tl-enc').addEventListener('click', () => go('enc'));
      $(root, '#tl-dec').addEventListener('click', () => go('dec'));
    },
    pwcheck(root, lang) {
      const labels = { very_weak: L(lang, 'ضعيفة جداً', 'Very weak'), weak: L(lang, 'ضعيفة', 'Weak'), fair: L(lang, 'مقبولة', 'Fair'), good: L(lang, 'جيدة', 'Good'), strong: L(lang, 'قوية', 'Strong') };
      const colors = { very_weak: '#e5222f', weak: '#ff7a45', fair: '#f1c40f', good: '#7bd88f', strong: '#2ecc71' };
      const input = $(root, '#tl-in');
      const run = () => {
        const r = entropy(input.value);
        const bar = $(root, '#tl-bar');
        bar.style.width = Math.min(100, (r.bits / 100) * 100) + '%'; bar.style.background = colors[r.level];
        let msg = input.value ? labels[r.level] + ' — ' + r.bits + ' bits' : '';
        if (r.common) msg += ' — ' + L(lang, 'من أشهر كلمات المرور المسربة!', 'one of the most common leaked passwords!');
        else if (input.value && r.length < 12) msg += ' — ' + L(lang, 'الأفضل 12 حرفاً أو أكثر', '12+ characters is better');
        $(root, '#tl-res').textContent = msg;
      };
      input.addEventListener('input', run); run();
    },
    pwgen(root, lang) {
      const len = $(root, '#tl-len');
      const run = () => {
        $(root, '#tl-lenv').textContent = len.value;
        const pw = genPw(Number(len.value), { lower: $(root, '#tl-lower').checked, upper: $(root, '#tl-upper').checked, digits: $(root, '#tl-digits').checked, symbols: $(root, '#tl-symbols').checked });
        $(root, '#tl-out').value = pw;
        $(root, '#tl-res').textContent = pw ? entropy(pw).bits + ' bits' : L(lang, 'اختر نوعاً واحداً على الأقل', 'Pick at least one type');
      };
      len.addEventListener('input', run); $(root, '#tl-go').addEventListener('click', run); run();
    },
    jwt(root, lang) {
      $(root, '#tl-go').addEventListener('click', () => {
        const out = $(root, '#tl-out');
        try {
          const r = jwtDecode($(root, '#tl-in').value);
          out.textContent = 'HEADER\n' + JSON.stringify(r.header, null, 2) + '\n\nPAYLOAD\n' + JSON.stringify(r.payload, null, 2) +
            (Object.keys(r.times).length ? '\n\nTIMES (UTC)\n' + Object.keys(r.times).map((k) => k + ': ' + r.times[k]).join('\n') : '') +
            '\n\n' + L(lang, r.signed ? 'يحتوي على توقيع (غير متحقق منه هنا).' : 'لا يوجد توقيع.', r.signed ? 'Has a signature (not verified here).' : 'No signature.');
        } catch (e) { out.textContent = L(lang, 'رمز JWT غير صالح', 'Invalid JWT'); }
      });
    },
    caesar(root) {
      const shift = $(root, '#tl-shift'); const out = $(root, '#tl-out'); const input = $(root, '#tl-in');
      shift.addEventListener('input', () => { $(root, '#tl-sv').textContent = shift.value; });
      $(root, '#tl-enc').addEventListener('click', () => { out.textContent = caesar(input.value, Number(shift.value)); });
      $(root, '#tl-dec').addEventListener('click', () => { out.textContent = caesar(input.value, -Number(shift.value)); });
      $(root, '#tl-all').addEventListener('click', () => { const lines = []; for (let i = 1; i <= 25; i++) lines.push(String(i).padStart(2, '0') + ': ' + caesar(input.value, i)); out.textContent = lines.join('\n'); });
    },
    cidr(root, lang) {
      const run = () => {
        const r = cidr($(root, '#tl-in').value); const out = $(root, '#tl-out');
        if (!r) { out.innerHTML = '<p class="alert err">' + L(lang, 'اكتب بالشكل 192.168.1.0/24', 'Use the form 192.168.1.0/24') + '</p>'; return; }
        const rows = [['Network', r.network], ['Broadcast', r.broadcast], ['Mask', r.mask], ['Wildcard', r.wildcard], ['First host', r.first], ['Last host', r.last], ['Usable hosts', r.hosts.toLocaleString('en-US')], ['Prefix', '/' + r.prefix]];
        out.innerHTML = '<div class="tbl"><table>' + rows.map((x) => '<tr><th>' + esc(x[0]) + '</th><td class="ltr">' + esc(x[1]) + '</td></tr>').join('') + '</table></div>';
      };
      $(root, '#tl-go').addEventListener('click', run); run();
    },
    time(root, lang) {
      const input = $(root, '#tl-in');
      const run = () => {
        const r = fromUnix(input.value);
        $(root, '#tl-out').textContent = r ? 'UTC:   ' + r.iso + '\nLocal: ' + r.local : L(lang, 'رقم غير صالح', 'Invalid number');
      };
      $(root, '#tl-go').addEventListener('click', run);
      $(root, '#tl-now').addEventListener('click', () => { input.value = String(Math.floor(Date.now() / 1000)); run(); });
      input.value = String(Math.floor(Date.now() / 1000)); run();
    }
  };

  /* ---------- interactive terminal ---------- */
  const PAGES = ['tools', 'learn', 'books', 'tips', 'research', 'academy', 'challenges', 'community', 'projects', 'services', 'disclosure', 'contact', 'about', 'home'];
  function terminal(root, lang, tips) {
    const out = $(root, '#term-out'); const input = $(root, '#term-in');
    if (!out || !input) return;
    const hist = []; let hi = 0;
    const print = (txt, cls) => { const d = document.createElement('div'); if (cls) d.className = cls; d.textContent = txt; out.appendChild(d); out.scrollTop = out.scrollHeight; };
    print('EA shell v1.0 — BEYOND THE SYSTEM', 'ok');
    print(L(lang, 'اكتب help لعرض الأوامر.', 'Type help to list commands.'));
    const cmds = {
      help() {
        ['help      - ' + L(lang, 'قائمة الأوامر', 'list commands'), 'whoami    - ' + L(lang, 'من أنت', 'who are you'), 'about     - ' + L(lang, 'عن EA', 'about EA'),
          'ls        - ' + L(lang, 'الصفحات المتاحة', 'available pages'), 'open <p>  - ' + L(lang, 'افتح صفحة أو أداة (مثال: open tools/hash)', 'open a page or tool (e.g. open tools/hash)'),
          'tools     - ' + L(lang, 'أدوات المتصفح', 'browser utilities'), 'tip       - ' + L(lang, 'نصيحة عشوائية', 'random tip'), 'date      - ' + L(lang, 'التاريخ', 'date'),
          'matrix    - ' + L(lang, 'تشغيل/إيقاف المطر', 'toggle the rain'), 'clear     - ' + L(lang, 'مسح الشاشة', 'clear screen')].forEach((x) => print(x));
      },
      whoami() { print('guest@eclipse-authority'); },
      about() { print(L(lang, 'EA — Eclipse Authority: أمن سيبراني، برمجة، أبحاث، تعليم ومجتمع. كل شي قانوني وبتفويض.', 'EA — Eclipse Authority: cybersecurity, development, research, education and community. Everything lawful and authorized.')); },
      ls() { print(PAGES.join('  ')); },
      tools() { list.forEach((x) => print(x.id.padEnd(9) + ' ' + x[lang][0])); print(L(lang, 'مثال: open tools/hash', 'Example: open tools/hash')); },
      tip() { const t = tips[Math.floor(Math.random() * tips.length)]; print('[tip] ' + t[lang === 'ar' ? 1 : 2] + ' — ' + t[lang === 'ar' ? 3 : 4]); },
      date() { print(new Date().toString()); },
      clear() { out.textContent = ''; },
      matrix() { window.dispatchEvent(new Event('ea-matrix-toggle')); print('ok', 'ok'); },
      open(arg) {
        const a = (arg || '').replace(/^\/+/, '');
        const ok = PAGES.includes(a) || (a.indexOf('tools/') === 0 && find(a.slice(6)));
        if (!ok) return print('open: ' + L(lang, 'صفحة غير معروفة. جرب ls', 'unknown page. try ls'), 'err');
        print('→ ' + a, 'ok'); location.hash = '#/' + a;
      },
      sudo() { print(L(lang, 'محاولة لطيفة 😉 هنا الاختبار فقط بتفويض وعلى أنظمة تملكها.', 'Nice try 😉 Testing here is only with authorization on systems you own.'), 'err'); }
    };
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp') { if (hi > 0) { hi--; input.value = hist[hi]; } e.preventDefault(); return; }
      if (e.key === 'ArrowDown') { if (hi < hist.length - 1) { hi++; input.value = hist[hi]; } else { hi = hist.length; input.value = ''; } e.preventDefault(); return; }
      if (e.key !== 'Enter') return;
      const line = input.value.trim(); input.value = '';
      if (!line) return;
      hist.push(line); hi = hist.length;
      print('guest@ea:~$ ' + line, 'cmd');
      const parts = line.split(/\s+/); const name = parts[0].toLowerCase();
      if (cmds[name] && Object.prototype.hasOwnProperty.call(cmds, name)) cmds[name](parts.slice(1).join(' '));
      else print(name + ': ' + L(lang, 'أمر غير معروف. اكتب help', 'command not found. type help'), 'err');
    });
    root.querySelector('.term').addEventListener('click', () => input.focus());
  }

  window.EA_TOOLS = {
    list: list,
    has: (id) => !!find(id),
    title: (id, lang) => (find(id) ? find(id)[lang][0] : ''),
    render: (id, lang) => (view[id] ? view[id](lang) : ''),
    bind: (id, root, lang) => { if (bindings[id]) { bindings[id](root, lang); wireCopy(root, lang); } },
    terminal: terminal,
    fn: { b64enc: b64enc, b64dec: b64dec, codecs: codecs, entropy: entropy, genPw: genPw, jwtDecode: jwtDecode, caesar: caesar, cidr: cidr, fromUnix: fromUnix, digest: digest }
  };
})();
