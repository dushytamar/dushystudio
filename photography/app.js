{
  const S = window.SITE, $ = id => document.getElementById(id), view = $('view');
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const count = n => n === 1 ? 'תמונה אחת' : n + ' תמונות';
  const head = text => el('h1', { tabIndex: -1 }, text);
  const pic = ([src, alt], decorative) => el('img', { src, alt: decorative ? '' : alt, decoding: 'async' });

  const home = () => el('div', { className: 'doors' }, ...S.doors.map(d => {
    const im = el('img', { src: d.cover, alt: '' }); im.style.objectPosition = d.focus || '';
    return el('a', { className: 'door', href: '#' + d.id }, im, el('span', {}, el('b', {}, d.name)));
  }));

  const albumList = d => {
    const list = S.albums.filter(a => a.door === d.id);
    return el('section', { className: 'page' }, head(d.name),
      el('div', { className: 'albums' + (list.length === 1 ? ' solo' : '') }, ...list.map(a =>
        el('a', { className: 'album', href: '#' + a.id },
          el('div', { className: 'stack' }, ...a.photos.slice(0, 3).reverse().map(p => pic(p, true))),
          el('h2', {}, a.name), el('p', {}, count(a.photos.length))))));
  };

  const album = a => {
    const door = S.doors.find(d => d.id === a.door), mates = S.albums.filter(x => x.door === a.door);
    const next = mates[(mates.indexOf(a) + 1) % mates.length];
    const reel = el('div', { className: 'reel', tabIndex: 0, role: 'region', ariaLabel: a.name }, ...a.photos.map(p => pic(p)));
    // בעברית הגלילה מתחילה מימין, ולכן "הבאה" זזה שמאלה
    const go = dir => reel.scrollBy({ left: -dir * (reel.firstChild.offsetWidth + 16), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    const prev = el('button', { type: 'button', onclick: () => go(-1) }, 'הקודמת'), fwd = el('button', { type: 'button', onclick: () => go(1) }, 'הבאה');
    const sync = () => { const x = Math.abs(reel.scrollLeft), max = reel.scrollWidth - reel.clientWidth; prev.disabled = x < 4; fwd.disabled = x > max - 4; };
    reel.onscroll = sync; new ResizeObserver(sync).observe(reel);
    for (const im of reel.children) im.onload = sync;
    reel.onkeydown = e => { const d = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (d) { e.preventDefault(); go(d); } };
    return el('section', { className: 'open' },
      el('div', { className: 'bar' }, el('div', {}, el('a', { className: 'back', href: '#' + door.id }, 'חזרה ל' + door.name), head(a.name)),
        el('div', { className: 'arrows' }, prev, fwd)),
      reel,
      el('div', { className: 'end' }, el('a', { className: 'btn', href: '#book', onclick: () => pick(door.name) }, 'לתאם יום צילום כזה'),
        next !== a ? el('a', { className: 'back', href: '#' + next.id }, 'לאלבום הבא: ' + next.name) : ''));
  };

  $('links').append(...S.doors.map(d => el('a', { href: '#' + d.id }, d.name)));
  const show = first => {
    const id = location.hash.slice(1), door = S.doors.find(d => d.id === id), alb = S.albums.find(a => a.id === id), book = id === 'book';
    $('booking').hidden = !book; view.hidden = book;
    view.replaceChildren(book ? '' : door ? albumList(door) : alb ? album(alb) : home());
    const name = book ? 'תיאום צילום' : (door || alb || {}).name;
    document.title = (name ? name + ' | ' : '') + 'Dushy Photography';
    for (const l of $('links').children) l.ariaCurrent = l.hash.slice(1) === (alb ? alb.door : id) ? 'page' : null;
    scrollTo(0, 0);
    if (!first) (book ? $('booking') : view).querySelector('h1')?.focus({ preventScroll: true });
  };

  /* תיאום */
  $('kinds').append(...[...S.doors.map(d => d.name), 'משהו אחר'].map((n, i) =>
    el('label', {}, el('input', { type: 'radio', name: 'kind', value: n, id: 'kind-' + i, required: true }), n)));
  const pick = name => { for (const r of $('form').elements.kind) r.checked = r.value === name; };
  const pad = n => String(n).padStart(2, '0'), now = new Date();
  $('f-date').min = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  $('form').onsubmit = e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target)), t = k => (d[k] || '').trim();
    const msg = ['היי, אשמח לתאם יום צילום.', 'שם: ' + t('name'), 'סוג צילום: ' + t('kind'),
      t('date') && 'תאריך רצוי: ' + t('date').split('-').reverse().join('.'), t('place') && 'מיקום: ' + t('place'), t('note') && 'פרטים: ' + t('note')].filter(Boolean).join('\n');
    const url = `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener');
    $('status').replaceChildren('השיחה נפתחת בחלון חדש. לא נפתחה? ', el('a', { href: url, target: '_blank', rel: 'noopener' }, 'פתיחת וואטסאפ'));
  };
  $('ig').href = `https://www.instagram.com/${S.instagram}/`;
  addEventListener('hashchange', () => show());
  show(true);
}
