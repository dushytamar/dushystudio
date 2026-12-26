{
  const S = { ...window.SITE, albums: window.SITE.albums.filter(a => !a.hidden) }, $ = id => document.getElementById(id), view = $('view'), full = $('full'), slides = $('slides');
  const T = {
    he: { dir: 'rtl', other: 'English', otherLang: 'en', cta: 'תיאום צילום', nav: 'ניווט ראשי', about: 'עליי', how: 'איך זה עובד', whereTitle: 'איפה אני', prev: 'הקודמת', next: 'הבאה', close: 'סגירה', ig: 'אינסטגרם',
      photos: n => n === 1 ? 'תמונה אחת' : n + ' תמונות', videos: n => n === 1 ? 'סרטון אחד' : n + ' סרטונים',
      back: d => 'חזרה ל' + d, nextAlbum: a => 'לאלבום הבא: ' + a, like: 'לתאם יום צילום כזה', enlarge: 'הגדלה: ',
      bookTitle: 'מתאמים יום צילום', bookText: 'ממלאים כמה פרטים, ונפתחת שיחת וואטסאפ עם הודעה מוכנה. התאריך נסגר רק אחרי שמדברים.',
      fName: 'שם', fKind: 'מה מצלמים?', fDate: 'תאריך רצוי', fPlace: 'מיקום', placeHint: 'עיר, סטודיו, מלון', fNote: 'עוד משהו שכדאי לדעת', fSend: 'שליחה בוואטסאפ', otherKind: 'משהו אחר',
      hi: 'היי, אשמח לתאם יום צילום.', mName: 'שם', mKind: 'סוג צילום', mDate: 'תאריך רצוי', mPlace: 'מיקום', mNote: 'פרטים',
      opened: 'השיחה נפתחת בחלון חדש. לא נפתחה? ', open: 'פתיחת וואטסאפ' },
    en: { dir: 'ltr', other: 'עברית', otherLang: 'he', cta: 'Book a shoot', nav: 'Main', about: 'About', how: 'How it works', whereTitle: 'Where I am', prev: 'Previous', next: 'Next', close: 'Close', ig: 'Instagram',
      photos: n => n + (n === 1 ? ' photo' : ' photos'), videos: n => n + (n === 1 ? ' video' : ' videos'),
      back: d => 'Back to ' + d, nextAlbum: a => 'Next album: ' + a, like: 'Book a shoot like this', enlarge: 'Enlarge: ',
      bookTitle: 'Book a shoot day', bookText: 'Fill in a few details and a WhatsApp chat opens with your message ready. The date is set only after we talk.',
      fName: 'Name', fKind: 'What are we shooting?', fDate: 'Preferred date', fPlace: 'Location', placeHint: 'City, studio, hotel', fNote: 'Anything else worth knowing', fSend: 'Send on WhatsApp', otherKind: 'Something else',
      hi: 'Hi, I would like to book a shoot day.', mName: 'Name', mKind: 'Type of shoot', mDate: 'Preferred date', mPlace: 'Location', mNote: 'Details',
      opened: 'The chat opens in a new window. Nothing opened? ', open: 'Open WhatsApp' }
  };
  let L = 'he', t = T.he;
  const pad = n => String(n).padStart(2, '0'), d0 = new Date(), today = `${d0.getFullYear()}-${pad(d0.getMonth() + 1)}-${pad(d0.getDate())}`;
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const head = text => el('h1', { tabIndex: -1 }, text);
  // כתובות: #zimmer בעברית, ‎#en-zimmer באנגלית
  const to = (id, lang = L) => '#' + (lang === 'en' ? (id === 'home' ? 'en' : 'en-' + id) : id);
  const isVideo = src => src.endsWith('.mp4'), poster = src => src.replace(/\.mp4$/, '.jpg');
  const alt = p => (L === 'en' && p[2]) || p[1];

  // סרטונים מתנגנים בלי קול, ורק כשהם על המסך
  const watch = new IntersectionObserver(es => { for (const e of es) e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause(); }, { threshold: .5 });
  const media = (p, controls) => {
    if (!isVideo(p[0])) return el('img', { src: p[0], alt: alt(p), loading: controls ? 'eager' : 'lazy' });
    const v = el('video', { src: p[0], poster: poster(p[0]), muted: true, loop: true, playsInline: true, preload: 'metadata', controls, ariaLabel: alt(p) });
    if (!calm) watch.observe(v);
    return v;
  };

  /* מסך מלא: גוללים למטה מתמונה לתמונה */
  const at = () => Math.round(slides.scrollTop / slides.clientHeight);
  const sync = () => { $('full-prev').disabled = at() < 1; $('full-next').disabled = at() >= slides.children.length - 1; };
  const go = d => slides.scrollTo({ top: (at() + d) * slides.clientHeight, behavior: calm ? 'auto' : 'smooth' });
  $('full-prev').onclick = () => go(-1); $('full-next').onclick = () => go(1); slides.onscroll = sync;
  full.onkeydown = e => {
    const fwd = t.dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight', d = { ArrowDown: 1, ArrowUp: -1, [fwd]: 1 }[e.key] ?? (/^Arrow/.test(e.key) ? -1 : 0);
    if (d) { e.preventDefault(); go(d); }
  };
  const enlarge = (photos, i) => {
    slides.replaceChildren(...photos.map(p => media(p, true)));
    full.showModal(); slides.scrollTop = i * slides.clientHeight; sync(); slides.focus();
  };

  // קיר תמונות: כל תמונה נכנסת לטור הקצר ביותר. מספר הטורים נקבע ב-style.css
  const wall = (photos, cls) => {
    const box = el('div', { className: 'wall ' + cls });
    const items = photos.map((p, i) => el('button', { type: 'button', ariaLabel: t.enlarge + alt(p), onclick: () => enlarge(photos, i) }, media(p, false)));
    let n = 0;
    new ResizeObserver(() => {
      const want = +getComputedStyle(box).getPropertyValue('--cols');
      if (!want || want === n) return;
      n = want;
      const cols = Array.from({ length: n }, () => ({ h: 0, box: el('div') }));
      items.forEach((b, i) => {
        const c = cols.reduce((a, x) => x.h < a.h - .01 ? x : a); c.box.append(b); c.h += isVideo(photos[i][0]) ? 16 / 9 : 1.5;
        const v = b.querySelector('video'); if (v && !calm) { watch.unobserve(v); watch.observe(v); }
      });
      box.replaceChildren(...cols.map(c => c.box));
    }).observe(box);
    return box;
  };
  $('full-close').onclick = () => full.close();
  full.onclose = () => slides.replaceChildren();

  // קיר אחד מכל האלבומים, מעורבב כך ששתי הקטגוריות מתחלפות לאורך כל הדף
  const mixed = () => S.doors.flatMap(d => {
    // תמונה מכל אלבום בתורו, כדי שתמונות מאותו יום לא יישבו צמוד
    const lists = S.albums.filter(a => a.door === d.id).map(a => a.photos), out = [];
    for (let i = 0; lists.some(l => l[i]); i++) for (const l of lists) if (l[i]) out.push(l[i]);
    return out.map((p, i) => ({ p, at: (i + .5) / out.length }));
  }).sort((a, b) => a.at - b.at).map(x => x.p);

  const home = () => {
    const all = mixed();
    return el('div', { className: 'home' }, el('h1', { className: 'lead', tabIndex: -1 }, S.lead[L]),
      el('div', { className: 'pick' }, ...S.doors.map(d => el('a', { href: to(d.id) }, d.name[L]))),
      wall(all, 'all'),
    el('div', { className: 'hello' }, el('p', { className: 'say' }, S.about.quote[L]),
      el('div', {}, el('a', { className: 'btn', href: to('book') }, t.cta), el('a', { className: 'back', href: to('about') }, S.about.title[L]))));
  };

  const count = a => {
    const v = a.photos.filter(p => isVideo(p[0])).length, n = a.photos.length - v;
    return [n && t.photos(n), v && t.videos(v)].filter(Boolean).join(', ');
  };
  const albumList = d => {
    const list = S.albums.filter(a => a.door === d.id);
    return el('section', { className: 'page' }, head(d.name[L]),
      el('div', { className: 'albums' + (['', ' solo', ' duo'][list.length] || '') }, ...list.map(a =>
        el('a', { className: 'album', href: to(a.id) },
          el('img', { src: poster(a.photos[0][0]), alt: '', decoding: 'async' }),
          el('h2', {}, a.name[L]), el('p', {}, count(a))))));
  };

  const album = a => {
    const door = S.doors.find(d => d.id === a.door), mates = S.albums.filter(x => x.door === a.door);
    const next = mates[(mates.indexOf(a) + 1) % mates.length];
    return el('section', { className: 'open' },
      el('div', { className: 'bar' }, el('a', { className: 'back', href: to(door.id) }, t.back(door.name[L])), head(a.name[L])),
      wall(a.photos, a.photos.length < 5 ? 'few' : ''),
      el('div', { className: 'end' }, el('a', { className: 'btn', href: to('book'), onclick: pick(S.doors.indexOf(door)) }, t.like),
        next !== a ? el('a', { className: 'back', href: to(next.id) }, t.nextAlbum(next.name[L])) : ''));
  };

  const pick = i => () => { $('kind-' + i).checked = true; };
  const about = () => {
    const A = S.about, now = A.where.filter(w => today <= w.until);
    const arch = A.photo
      ? el('div', { className: 'arch' }, el('img', { src: A.photo, alt: A.title[L] }))
      : el('div', { className: 'arch' }, el('p', {}, A.quote[L]));
    return el('div', { className: 'about' },
      el('section', { className: 'me' },
        el('div', {}, head(A.title[L]), ...A.text[L].map(x => el('p', {}, x)), A.photo ? el('p', { className: 'say' }, A.quote[L]) : '',
          el('h2', {}, t.whereTitle), ...now.map(w => el('p', { className: 'where' }, w[L])), el('p', {}, A.invite[L])),
        arch),
      el('section', { className: 'how' }, el('h2', {}, t.how),
        el('div', {}, ...A.how.map(h => {
          const i = S.doors.findIndex(d => d.id === h.door);
          return el('article', {}, el('h3', {}, S.doors[i].name[L]),
            el('dl', {}, ...h.rows.map(w => el('div', { className: w.big ? 'big' : '' }, el('dt', {}, w[L][0]), el('dd', {}, w[L][1])))),
            el('a', { className: 'btn', href: to('book'), onclick: pick(i) }, t.cta));
        }))));
  };

  /* שפה: עוברים רק על הטקסטים, כך שמה שהוקלד בטופס נשאר */
  const kindNames = () => [...S.doors.map(d => d.name[L]), t.otherKind];
  $('kinds').append(...kindNames().map((n, i) => el('label', {}, el('input', { type: 'radio', name: 'kind', value: String(i), id: 'kind-' + i, required: true }), el('span'))));
  const setLang = lang => {
    L = lang; t = T[L];
    document.documentElement.lang = L; document.documentElement.dir = t.dir;
    for (const n of document.querySelectorAll('[data-t]')) n.textContent = t[n.dataset.t];
    kindNames().forEach((n, i) => { $('kind-' + i).nextElementSibling.textContent = n; });
    $('f-place').placeholder = t.placeHint; $('nav').ariaLabel = t.nav; $('status').replaceChildren();
    $('logo').href = to('home'); $('cta').href = to('book'); $('to-about').href = to('about');
    $('links').replaceChildren(...S.doors.map(d => el('a', { href: to(d.id) }, d.name[L])));
  };

  const show = first => {
    const h = location.hash.slice(1), en = h ? /^en(-|$)/.test(h) : !/^(he|iw)/i.test(navigator.language);
    const id = h.replace(/^en(-|$)/, '') || 'home';
    if (full.open) full.close();
    watch.disconnect();
    setLang(en ? 'en' : 'he');
    const door = S.doors.find(d => d.id === id), alb = S.albums.find(a => a.id === id), book = id === 'book', me = id === 'about';
    $('booking').hidden = !book; view.hidden = book;
    view.replaceChildren(book ? '' : door ? albumList(door) : alb ? album(alb) : me ? about() : home());
    const name = book ? t.cta : me ? t.about : (door || alb || {}).name?.[L];
    document.title = (name ? name + ' | ' : '') + 'Dushy Photography';
    for (const l of $('links').children) l.ariaCurrent = l.hash === to(alb ? alb.door : id) ? 'page' : null;
    $('to-about').ariaCurrent = me ? 'page' : null;
    Object.assign($('lang'), { href: to(door || alb || book || me ? id : 'home', t.otherLang), lang: t.otherLang, textContent: t.other });
    scrollTo(0, 0);
    if (!first) (book ? $('booking') : view).querySelector('h1')?.focus({ preventScroll: true });
  };

  /* תיאום */
  $('f-date').min = today;
  $('form').onsubmit = e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target)), v = k => (d[k] || '').trim();
    const msg = [t.hi, `${t.mName}: ${v('name')}`, `${t.mKind}: ${kindNames()[d.kind]}`,
      v('date') && `${t.mDate}: ${v('date').split('-').reverse().join('.')}`, v('place') && `${t.mPlace}: ${v('place')}`, v('note') && `${t.mNote}: ${v('note')}`].filter(Boolean).join('\n');
    const url = `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener');
    $('status').replaceChildren(t.opened, el('a', { href: url, target: '_blank', rel: 'noopener' }, t.open));
  };
  $('ig').href = `https://www.instagram.com/${S.instagram}/`;
  addEventListener('hashchange', () => show());
  show(true);
}
