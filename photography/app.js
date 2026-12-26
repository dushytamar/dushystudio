{
  const S = window.SITE, $ = id => document.getElementById(id), root = document.documentElement;
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const roll = film => {
    const NS = 'http://www.w3.org/2000/svg', s = document.createElementNS(NS, 'svg'), u = document.createElementNS(NS, 'use');
    u.setAttribute('href', '#roll'); s.dataset.film = film; s.setAttribute('aria-hidden', 'true'); s.append(u); return s;
  };
  const photo = (p, alt = p.alt) => el('div', { className: 'ph' }, el('img', { src: p.src, alt, decoding: 'async' }));

  /* films */
  const films = { noon: 'צהריים', sunset: 'שקיעה', sea: 'ים', bw: 'שחור לבן' };
  const rolls = document.querySelector('.rolls');
  const setFilm = f => {
    root.dataset.film = f;
    for (const b of rolls.children) b.setAttribute('aria-pressed', b.value === f);
    document.querySelector('meta[name=theme-color]').content = getComputedStyle(root).getPropertyValue('--bg').trim();
    try { localStorage.setItem('film', f); } catch {}
  };
  for (const [f, name] of Object.entries(films)) rolls.append(el('button', { type: 'button', value: f, onclick: () => setFilm(f) }, roll(f), name));
  let saved; try { saved = localStorage.getItem('film'); } catch {}
  setFilm(Object.hasOwn(films, saved) ? saved : 'noon');

  /* film strip and contact sheet */
  const stripPics = S.photos.filter(p => p.strip);
  $('strip').append(...stripPics.map(p => photo(p, '')));
  const frames = S.photos.map((p, i) => {
    const f = el('button', { type: 'button', className: 'frame' + (p.tall ? ' tall' : ''), onclick: () => show(i) }, photo(p));
    f.insertAdjacentHTML('beforeend', '<svg class="ring" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M8 6C40 1 78 0 95 6C101 30 100 72 96 95C66 101 28 100 5 96C-1 70 0 28 4 3L16 9"/></svg>');
    return f;
  });
  $('sheet').append(...frames);
  $('temp').hidden = !S.photos.some(p => p.src.endsWith('.svg'));
  const mark = id => {
    frames.forEach((f, i) => { const hit = S.photos[i].cat === id; f.classList.toggle('on', !!id && hit); f.classList.toggle('off', !!id && !hit); });
    for (const b of $('chips').children) b.setAttribute('aria-pressed', b.value === id);
  };
  $('chips').append(...[{ id: '', name: 'הכל' }, ...S.categories].map(c => el('button', { type: 'button', value: c.id, onclick: () => mark(c.id) }, c.name)));
  mark('');

  /* lightbox */
  let at = 0;
  const show = i => {
    at = (i + S.photos.length) % S.photos.length;
    const p = S.photos[at]; $('big').src = p.src; $('big').alt = p.alt; $('cap').textContent = p.alt;
    if (!$('box').open) $('box').showModal();
  };
  $('prev').onclick = () => show(at - 1);
  $('next').onclick = () => show(at + 1);
  $('shut').onclick = () => $('box').close();
  $('box').onclick = e => { if (e.target === $('box')) $('box').close(); };
  $('box').onkeydown = e => { if (e.key === 'ArrowLeft') show(at + 1); if (e.key === 'ArrowRight') show(at - 1); };

  /* presets */
  const demo = stripPics[1] || S.photos[0];
  for (const im of $('cmp').querySelectorAll('img')) im.src = demo.src;
  $('split').oninput = e => $('cmp').style.setProperty('--x', e.target.value + '%');
  $('shop').append(...S.presets.map(p => el('li', {},
    el('button', { type: 'button', onclick: () => setFilm(p.film) }, roll(p.film), el('div', {}, el('b', {}, p.name), p.text)),
    p.buy ? el('a', { className: 'buy', href: p.buy, target: '_blank', rel: 'noopener' }, 'לרכישה' + (p.price ? ' ' + p.price : '')) : el('span', { className: 'soon' }, 'בקרוב'))));

  /* booking */
  $('kinds').append(...[...S.categories.map(c => c.name), 'משהו אחר'].map((n, i) =>
    el('label', {}, el('input', { type: 'radio', name: 'kind', value: n, id: 'kind-' + i, required: true }), n)));
  const pad = n => String(n).padStart(2, '0');
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  $('f-date').min = today();
  const wa = S.whatsapp.replace(/\D/g, '');
  $('send').textContent = wa ? 'שליחה בוואטסאפ' : 'העתקה ושליחה באינסטגרם';
  $('form').onsubmit = async e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target)), t = k => (d[k] || '').trim();
    const msg = ['היי, אשמח לתאם יום צילום.', 'שם: ' + t('name'), 'סוג צילום: ' + t('kind'),
      t('date') && 'תאריך רצוי: ' + t('date').split('-').reverse().join('.'), t('place') && 'מיקום: ' + t('place'), t('note') && 'פרטים: ' + t('note')].filter(Boolean).join('\n');
    const url = wa ? `https://wa.me/${wa}?text=${encodeURIComponent(msg)}` : `https://ig.me/m/${S.instagram}`;
    const say = (text, link) => $('status').replaceChildren(text + ' ', el('a', { href: url, target: '_blank', rel: 'noopener' }, link));
    if (wa) { window.open(url, '_blank', 'noopener'); say('השיחה אמורה להיפתח בחלון חדש. לא נפתחה?', 'פתיחת וואטסאפ'); return; }
    const copied = navigator.clipboard ? navigator.clipboard.writeText(msg).then(() => true, () => false) : Promise.resolve(false);
    if (await copied) { window.open(url, '_blank', 'noopener'); say('ההודעה הועתקה. מדביקים אותה בשיחה באינסטגרם.', 'פתיחת אינסטגרם'); }
    else { say('ההעתקה נחסמה. אפשר להעתיק מכאן ולשלוח:', 'פתיחת אינסטגרם'); $('status').append(el('span', { style: 'display:block;white-space:pre-line;margin-top:8px;user-select:all' }, msg)); }
  };

  $('ig').href = 'https://www.instagram.com/' + S.instagram + '/';
  $('etsy').href = S.etsy;
}
