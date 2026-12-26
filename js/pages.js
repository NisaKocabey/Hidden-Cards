/* The Hidden Cards – page code (Seminar 5). Each HTML page sets <body data-page="...">,
   and the matching function below fills in the parts that come from the data.
   tools/prerender.py runs the same functions once and saves the result into the HTML files,
   so the content is readable without JavaScript; in the browser the functions add the interactivity. */
'use strict';

/* ---------- illustrations: SVG image files in web/images/ (made by tools/make-images.js) ---------- */
const IMG = document.body.dataset.page === 'index' ? 'images/' : '../images/';
const ART_ALT = { mtg: 'five linked circles', fab: 'a sword', sorcery: 'a four-pointed star', 'grand-archive': 'a crescent moon', 'lotr-lcg': 'a ring', shadowverse: 'a crown', ashes: 'a flame' };
const gamePhoto = id => photoOf('games', id);
const gameCard = (g, line, hl = 3) => `<li><article class="game-card"><div class="art">${art(g.id)}</div><div class="gc-body"><h${hl}><a href="${gameUrl(g.id)}">${esc(g.name)}</a></h${hl}><p>${line}</p></div></article></li>`;
const art = (id, lazy = true) => gamePhoto(id) ? `<img src="${gamePhoto(id)}" alt="AI illustration for ${esc(G[id].name)}" width="443" height="443"${lazy ? ' loading="lazy"' : ''}>` : `<img src="${IMG}game-${id}.svg" alt="${esc(G[id].name)} card art: ${ART_ALT[id]} on a ${G[id].shortName} card" width="300" height="110"${lazy ? ' loading="lazy"' : ''}>`;

function setMeta(title, desc, crumb) {
  document.title = `${title} – The Hidden Cards 2027`;
  if (desc) $('meta[name="description"]').setAttribute('content', desc);
  const og = $('meta[property="og:title"]'); if (og) og.setAttribute('content', document.title);
  const c = $('#crumb-current'); if (c && crumb) c.textContent = crumb;
}
const notFound = (sel, what, back, backLabel) => { $(sel).innerHTML = `<h1>${what} not found</h1><p>Please go back to <a href="${back}">${backLabel}</a>.</p>`; };
const optionList = (pairs, sel, allLabel = 'All') => `<option value="">${allLabel}</option>` + pairs.map(([v, l]) => `<option value="${v}"${v === sel ? ' selected' : ''}>${esc(l)}</option>`).join('');
const sortByStart = (a, b) => a.start.localeCompare(b.start);
const meetText = c => c.meetings.map(x => `${x.weekday} ${x.start}–${x.end}${x.note ? ' (' + x.note + ')' : ''}`).join(' · ');

function groupCard(g, hl = 3) {
  const it = item(g.id), host = g.hostPerformerIds.map(i => `<a href="${perfUrl(i)}">${esc(P[i].name)}</a>`).join(', ');
  const left = placesLeft(g.id, g.capacity);
  return `<article class="group-card"><h${hl}>${esc(it.title)}</h${hl}>
  <p class="s-meta">${dayTag(g.dayId)} ${timeTag(g.start)}–${timeTag(g.end)} · ${esc(Z[g.zoneId].name)} · tables ${g.tables[0]}–${g.tables[1]} · ${g.kind === 'casual' ? 'casual, coach' : 'judge'}: ${host}</p>
  <p><span class="places">${left} of ${g.capacity}</span> ${g.capacityUnit} places left <span class="small">(demo numbers)</span></p>${saveBtn(g.id)}${clashSlot(g.id)}</article>`;
}
const clubCard = (c, hl = 3) => `<li><article class="card club-card"><h${hl}><a href="${clubUrl(c.id)}">${esc(c.name)}</a></h${hl}>
  <p>${c.gameIds.map(g => esc(G[g].name)).join(' · ')}</p><p><strong>Meets:</strong> ${esc(meetText(c))} · ${esc(c.place.district)}</p>
  ${c.newcomersWelcome ? '<span class="lv">Newcomers welcome</span>' : ''}</article></li>`;

const PAGES = {
  /* ---------------- home ---------------- */
  index() {
    const hero = photoOf('hero', 'hero');
    $('#hero-art').innerHTML = hero ? `<img src="${hero}" alt="" width="1672" height="941">`
      : `<img class="hero-fallback" src="${IMG}hero-cards.svg" alt="" width="420" height="210">`;
    $('#hero-art').closest('.hero').classList.toggle('has-photo', !!hero);
  },

  /* ---------------- programme: day tabs, time slots, faceted filters, state in the URL ---------------- */
  programme() {
    const openId = PR[params.get('open')] ? params.get('open') : '';
    const dayParam = params.get('day');
    const F = { day: openId ? PR[openId].dayId : (DAY[dayParam] || dayParam === 'all' ? dayParam : 'day-1'), view: params.get('view') === 'calendar' ? 'calendar' : 'list',
      level: params.getAll('level'), game: params.get('game') || '', zone: params.get('zone') || '', type: params.get('type') || '', text: params.get('text') || '' };
    const form = $('#flt-form'), tgl = $('#flt-toggle');
    const match = (p, skip) => (skip === 'day' || F.day === 'all' || p.dayId === F.day)
      && (skip === 'level' || !F.level.length || p.levelIds.some(l => F.level.includes(l)))
      && (skip === 'game' || !F.game || p.gameIds.includes(F.game)) && (skip === 'zone' || !F.zone || p.zoneId === F.zone)
      && (skip === 'type' || !F.type || p.type === F.type)
      && (skip === 'text' || !F.text || (p.title + ' ' + p.description + ' ' + p.gameIds.map(g => G[g].name).join(' ') + ' ' + p.performerIds.map(i => P[i].name).join(' ')).toLowerCase().includes(F.text.toLowerCase()));
    const count = (key, test) => D.programme.filter(p => match(p, key) && test(p)).length;
    const chips = (key, opts) => opts.map(([v, l, test]) => `<label class="chip"><input type="checkbox" name="${key}" value="${v}"${F[key].includes(v) ? ' checked' : ''}><span>${esc(l)} <small>(${count(key, test)})</small></span></label>`).join('');
    const sel = (key, opts) => `<option value="">All (${count(key, () => true)})</option>` + opts.map(([v, l, test]) => `<option value="${v}"${F[key] === v ? ' selected' : ''}>${esc(l)} (${count(key, test)})</option>`).join('');
    const dayLong = d => new Date(d.date).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    /* one day = one section; inside it the sessions that start at the same time share one slot heading,
       so parallel sessions in different zones can be compared side by side */
    /* calendar view (teacher feedback "make a whole calendar"): zones as columns, 15-minute rows from 10:00 to 22:00.
       Each session is a link to its page; the grid scrolls sideways on a phone (a 2-D layout, like a timetable). */
    const CAL_ZONES = D.zones.filter(z => D.programme.some(p => p.zoneId === z.id));
    const row = t => (new Date(t).getHours() - 10) * 4 + new Date(t).getMinutes() / 15 + 2;
    const calendar = (d, list) => {
      const hours = Array.from({ length: 12 }, (_, i) => 10 + i);
      return `<div class="cal-wrap" role="region" aria-label="${esc(d.label)} calendar" tabindex="0"><div class="cal" style="--cols:${CAL_ZONES.length}">
        <span class="cal-corner" aria-hidden="true"></span>${CAL_ZONES.map((z, i) => `<p class="cal-zone" style="grid-column:${i + 2}">${esc(z.name)}</p>`).join('')}
        ${hours.map(h => `<p class="cal-hour" style="grid-row:${(h - 10) * 4 + 2} / span 4" aria-hidden="true">${h}:00</p>`).join('')}
        ${hours.map(h => `<span class="cal-line" style="grid-row:${(h - 10) * 4 + 2}" aria-hidden="true"></span>`).join('')}
        ${list.map(p => `<div class="cal-item" style="grid-column:${CAL_ZONES.findIndex(z => z.id === p.zoneId) + 2};grid-row:${row(p.start)} / ${row(p.end)};--g:${gcol(p.gameIds[0])}">
          <a href="${sessUrl(p.id)}">${esc(p.title)}</a><span class="cal-time">${hm(p.start)}–${hm(p.end)}<span class="vh">, ${esc(Z[p.zoneId].name)}</span></span></div>`).join('')}
      </div></div>`;
    };
    const daySection = (d, list) => {
      const groups = [...new Set(list.map(p => p.start))].map(t => [t, list.filter(p => p.start === t)]);
      const body = !list.length ? '' : F.view === 'calendar' ? calendar(d, list) : groups.map(([key, x]) => {
        const hid = `t-${d.id}-${hm(key).replace(':', '')}`;
        const head = `${timeTag(key)} <span class="small${x.length > 1 ? ' parallel' : ''}">${x.length > 1 ? `${x.length} sessions start at the same time` : '1 session'}</span>`;
        return `<section class="slot" aria-labelledby="${hid}"><h3 id="${hid}">${head}</h3><ul class="sessions">${x.map(p => sessionCard(p, 4, false, '', false)).join('')}</ul></section>`;
      }).join('');
      const hidden = F.day !== 'all' && F.day !== d.id;
      return `<section class="day-group" id="${d.id}" aria-labelledby="h-${d.id}" data-nojs-show${hidden ? ' hidden' : ''}><h2 id="h-${d.id}">${esc(dayLong(d))}</h2>${body ||
        `<div class="empty"><p><strong>No session on ${esc(d.label)} matches these filters.</strong></p><button type="button" class="btn" data-rm="all">Clear filters</button></div>`}</section>`;
    };
    function draw(scrollToResults) {
      $('#day-tabs').innerHTML = [...D.festival.days.map(d => [d.id, `${d.label.slice(0, 3)} ${new Date(d.date).getDate()}`, d.label]), ['all', 'All days', 'All days']].map(([id, l, full]) =>
        `<li><a href="${id === 'all' ? '#res-list' : '#' + id}" data-day="${id}"${F.day === id ? ' aria-current="true"' : ''}><span aria-hidden="true">${esc(l)}</span><span class="vh">${esc(full)}</span><small>${count('day', p => id === 'all' || p.dayId === id)} sessions</small></a></li>`).join('');
      $('#f-level').innerHTML = chips('level', D.levels.map(l => [l.id, l.label, p => p.levelIds.includes(l.id)]));
      $('#f-game').innerHTML = sel('game', D.games.map(g => [g.id, g.name, p => p.gameIds.includes(g.id)]));
      $('#f-zone').innerHTML = sel('zone', D.zones.map(z => [z.id, z.name, p => p.zoneId === z.id]));
      $('#f-type').innerHTML = sel('type', D.programmeTypes.map(t => [t.id, t.label, p => p.type === t.id]));
      $$('input[name=view]').forEach(x => { x.checked = x.value === F.view; });
      if (document.activeElement !== $('#f-text')) $('#f-text').value = F.text;
      const r = D.programme.filter(p => match(p)).sort(sortByStart);
      const n = F.level.length + ['game', 'zone', 'type', 'text'].filter(k => F[k]).length;
      $('#res-count').textContent = `${r.length} of ${D.programme.length} sessions · ${F.day === 'all' ? 'all days' : DAY[F.day].label}${n ? ` · ${n} filter${n === 1 ? '' : 's'} on` : ''}`;
      tgl.textContent = n ? `More filters (${n} active)` : 'More filters';
      $('#f-show').textContent = r.length ? `Show ${r.length} session${r.length === 1 ? '' : 's'}` : 'No sessions – change the filters';
      const act = [...F.level.map(v => ['level', v, LV[v].label]),
        ...['game', 'zone', 'type'].filter(k => F[k]).map(k => [k, F[k], k === 'game' ? G[F[k]].name : k === 'zone' ? Z[F[k]].name : TYPE[F[k]].label]),
        ...(F.text ? [['text', F.text, `“${F.text}”`]] : [])];
      $('#active-chips').innerHTML = act.map(([k, v, l]) => `<li><button type="button" data-rm="${k}" data-v="${esc(v)}" aria-label="Remove filter ${esc(l)}">${esc(l)} ✕</button></li>`).join('') + (act.length > 1 ? '<li><button type="button" data-rm="all">Clear all</button></li>' : '');
      $('#res-list').innerHTML = D.festival.days.map(d => daySection(d, D.programme.filter(p => p.dayId === d.id && match(p, 'day')).sort(sortByStart))).join('');
      const u = new URLSearchParams(); if (F.day !== 'day-1') u.set('day', F.day); if (F.view !== 'list') u.set('view', F.view);
      F.level.forEach(v => u.append('level', v)); ['game', 'zone', 'type', 'text'].forEach(k => F[k] && u.set(k, F[k]));
      history.replaceState(null, '', location.pathname + (u.toString() ? '?' + u : '') + location.hash);
      paint();
      if (scrollToResults && innerWidth < 900) $('#res-count').scrollIntoView({ block: 'start' });
    }
    $('#day-tabs').addEventListener('click', e => {
      const a = e.target.closest('[data-day]'); if (!a) return;
      e.preventDefault(); F.day = a.dataset.day; draw(); $(`#day-tabs [data-day="${F.day}"]`).focus();
    });
    $('.view-switch').addEventListener('change', e => { F.view = e.target.value; draw(); e.target.focus(); });
    form.addEventListener('change', e => {
      const t = e.target;
      if (t.name === 'level') F.level = $$('input[name=level]:checked', form).map(x => x.value);
      else if (['game', 'zone', 'type'].includes(t.name)) F[t.name] = t.value;
      draw();
      const again = t.type === 'checkbox' ? $(`input[name=${t.name}][value="${t.value}"]`, form) : $('#' + t.id); if (again) again.focus();
    });
    let timer; $('#f-text').addEventListener('input', e => { clearTimeout(timer); timer = setTimeout(() => { F.text = e.target.value.trim(); draw(); }, 250); });
    const clear = () => { Object.assign(F, { level: [], game: '', zone: '', type: '', text: '' }); $('#f-text').value = ''; };
    form.addEventListener('reset', e => { e.preventDefault(); clear(); draw(); });
    form.addEventListener('submit', e => e.preventDefault());
    tgl.addEventListener('click', () => { const o = form.classList.toggle('open'); tgl.setAttribute('aria-expanded', o); });
    $('#f-show').addEventListener('click', () => { form.classList.remove('open'); tgl.setAttribute('aria-expanded', 'false'); const c = $('#res-count'); c.setAttribute('tabindex', '-1'); c.scrollIntoView({ block: 'start' }); c.focus({ preventScroll: true }); });
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-rm]'); if (!b) return;
      const k = b.dataset.rm;
      if (k === 'all') clear(); else if (k === 'level') F.level = F.level.filter(v => v !== b.dataset.v); else F[k] = '';
      draw(); $('#res-count').setAttribute('tabindex', '-1'); $('#res-count').focus();
    });
    draw();
    if (openId && $('#s-' + openId)) $('#s-' + openId).scrollIntoView({ block: 'center' });
  },

  /* ---------------- one page per programme session (teacher: "you can click the names for details") ---------------- */
  session() {
    const p = PR[document.body.dataset.id]; if (!p) return notFound('#session-view', 'Session', 'programme.html', 'the programme');
    const z = Z[p.zoneId], d = DAY[p.dayId];
    const dayLong = new Date(d.date).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    // the same workshop can run on several days, so the day is part of the title
    setMeta(`${p.title} (${d.label.split(' ')[0]})`, `${p.title}: ${dayLong}, ${hm(p.start)}–${hm(p.end)}, ${z.name} – The Hidden Cards 2027 in Prague. ${p.description}`.slice(0, 158), p.title);
    const same = D.programme.filter(x => x.id !== p.id && x.dayId === p.dayId && x.start < p.end && p.start < x.end).sort(sortByStart);
    const people = p.performerIds.map(i => P[i]);
    $('#session-view').innerHTML = `<p class="eyebrow">${esc(sessLabel(p))}</p><h1 id="page-h1">${esc(p.title)}</h1>
      <p class="when"><time datetime="${p.start}">${esc(dayLong)}, ${hm(p.start)}–${hm(p.end)}</time> · <a href="${BASE}venue.html#z-${z.id}">${esc(z.name)}</a></p>
      <div class="s-actions">${saveBtn(p.id)}</div>${clashSlot(p.id)}
      <p class="lead">${esc(p.description)}</p>
      <dl class="kv">${p.gameIds.length ? `<dt>Game${p.gameIds.length > 1 ? 's' : ''}</dt><dd>${gameLinks(p.gameIds)}</dd>` : ''}
        ${p.type !== 'beginner-session' ? `<dt>Level</dt><dd>${p.levelIds.length === 3 ? 'All levels' : p.levelIds.map(l => LV[l].label).join(', ')}</dd>` : ''}
        ${p.tables ? `<dt>Tables</dt><dd>${p.tables[0]}–${p.tables[1]}</dd>` : ''}${p.capacity ? `<dt>Places</dt><dd>${p.capacity} ${esc(p.capacityUnit || 'people')}</dd>` : ''}
        ${p.feeCZK ? `<dt>Entry fee</dt><dd>${p.feeCZK} CZK</dd>` : ''}</dl>
      ${people.length ? `<section aria-labelledby="ss-with"><h2 id="ss-with">With</h2><ul class="grid grid-3 people">${people.map(x => personCard(x, 3)).join('')}</ul></section>` : ''}
      <section aria-labelledby="ss-same"><h2 id="ss-same">At the same time</h2>${same.length ? `<ul class="sessions">${same.map(x => sessionCard(x, 3, false, 'same-', false)).join('')}</ul>` : '<p>Nothing else runs at this time.</p>'}
      <p><a href="${BASE}programme.html?day=${p.dayId}">Whole ${esc(d.label.split(' ')[0])} programme</a></p></section>`;
    $('#crumb-current').textContent = p.title;
    paint();
  },

  /* ---------------- games + quiz ---------------- */
  games() {
    $('#games-list').innerHTML = D.games.map(g => `<li><article class="game-card"><div class="art">${art(g.id)}</div><div class="gc-body"><h3><a href="${gameUrl(g.id)}">${esc(g.name)}</a></h3><p class="small">${g.mode === 'co-op' ? 'Co-op, 1–4 players' : 'Duel, 2 players'} · ${g.avgGameMinutes} min · learning curve: ${g.learningCurve}</p></div></article></li>`).join('');
    const Q = [{ q: 'How well do you know card games?', o: [['I am new to them', { easy: 3 }], ['I have played a little (e.g. some Magic)', { easy: 2, medium: 1 }], ['I play regularly', { medium: 2, hard: 2 }]] },
      { q: 'How do you like to play?', o: [['Me against one opponent', { duel: 3 }], ['Together with friends against the game', { 'co-op': 3 }]] },
      { q: 'Which art style appeals to you?', o: [...[...new Set(D.games.map(g => g.artStyle))].map(s => [s, { [s]: 2 }]), ['No preference', {}]] },
      { q: 'How long should one game take?', o: [['About 30 minutes or less', { short: 2 }], ['Around 31–40 minutes', { mid: 2 }], ['Longer is fine', { long: 2 }]] }];
    const len = g => g.avgGameMinutes <= 30 ? 'short' : g.avgGameMinutes <= 40 ? 'mid' : 'long';
    let st = null;
    const body = $('#quiz-body');
    function show() {
      if (st.i < Q.length) {
        const q = Q[st.i];
        body.innerHTML = `<div class="progress" role="progressbar" aria-label="Quiz progress" aria-valuemin="0" aria-valuemax="${Q.length}" aria-valuenow="${st.i}"><span style="width:${st.i / Q.length * 100}%"></span></div>
          <p class="small">Question ${st.i + 1} of ${Q.length}</p><h3 id="qq" tabindex="-1">${q.q}</h3><ul class="quiz-options">${q.o.map((o, j) => `<li><button type="button" data-ans="${j}">${esc(o[0])}</button></li>`).join('')}</ul>`;
        $('#qq').focus(); return;
      }
      const score = g => st.a.reduce((s, a) => s + (a[g.learningCurve] || 0) + (a[g.mode] || 0) + (a[g.artStyle] || 0) + (a[len(g)] || 0), 0);
      const best = [...D.games].sort((x, y) => score(y) - score(x))[0];
      const beg = D.programme.filter(p => p.type === 'beginner-session' && p.gameIds.includes(best.id)).sort(sortByStart);
      body.innerHTML = `<p class="small">Your hidden game</p><h3 id="qq" tabindex="-1">${esc(best.name)}</h3><p>${esc(best.description)}</p>
        <p>Beginner sessions: ${beg.map(p => `${DAY[p.dayId].label} ${hm(p.start)}`).join(', ') || 'see the game page'}.</p>
        <p class="cta-row"><a class="btn btn-primary" href="${gameUrl(best.id)}">Go to ${esc(best.name)}</a> <button type="button" class="btn" data-quiz-start>Take it again</button></p>`;
      $('#qq').focus();
    }
    document.addEventListener('click', e => {
      if (e.target.closest('[data-quiz-start]')) { st = { i: 0, a: [] }; show(); }
      const b = e.target.closest('[data-ans]'); if (b && st) { st.a.push(Q[st.i].o[b.dataset.ans][1]); st.i++; show(); }
    });
  },
  game() {
    const g = G[document.body.dataset.id]; if (!g) return notFound('#game-view', 'Game', 'games.html', 'all games');
    setMeta(g.name, `${g.name} at The Hidden Cards festival: how it plays, beginner sessions, play groups, qualifiers and Prague clubs.`, g.name);
    const ps = D.programme.filter(p => p.gameIds.includes(g.id)).sort(sortByStart);
    const beg = ps.filter(p => p.type === 'beginner-session'), groups = D.playGroups.filter(x => x.gameId === g.id && x.kind === 'casual'), clubs = D.clubs.filter(c => c.gameIds.includes(g.id));
    $('#game-view').innerHTML = `<div class="banner art">${art(g.id, false)}</div><h1 id="page-h1">${esc(g.name)}</h1>
      <ul class="facts-inline"><li>${g.mode === 'co-op' ? 'Co-op, 1–4 players' : 'Duel, 2 players'}</li><li>${g.avgGameMinutes} min per game</li><li>Learning curve: ${g.learningCurve}</li><li>${esc(g.publisher)}</li></ul>
      <p>${esc(g.description)}</p>
      <section aria-labelledby="g-start"><h2 id="g-start">New to ${esc(g.shortName)}? Start here</h2><ul class="sessions">${beg.map(p => sessionCard(p, 3)).join('') || '<li class="small">No beginner session for this game – try an Easy play group.</li>'}</ul>
      <h3>Easy play groups (every day 14:00–16:00)</h3><div class="grid grid-3">${groups.map(x => groupCard(x, 4)).join('')}</div></section>
      <section aria-labelledby="g-opp"><h2 id="g-opp">Players looking for an opponent</h2>${(() => { const op = D.opponentPosts.filter(o => o.gameId === g.id).sort(sortByStart);
        return (op.length ? `<ul class="grid grid-2">${op.map(o => `<li><article class="post"><h3>${dayTag(o.dayId)} from ${timeTag(o.start)} · ${esc(LV[o.levelId].label)}</h3><p>${esc(o.message)}</p><p class="small">${esc(o.author)} · ${esc(Z[o.zoneId].name)} · needs ${o.playersNeeded} player${o.playersNeeded === 1 ? '' : 's'}</p></article></li>`).join('')}</ul>` : `<p>No one has posted for ${esc(g.name)} yet.</p>`)
          + `<p><a class="btn" href="${BASE}take-part.html?game=${g.id}#opponents">See the board or add your post</a></p>`; })()}</section>
      <section aria-labelledby="g-clubs"><h2 id="g-clubs">Keep playing in Prague</h2><ul class="grid grid-2">${clubs.map(c => clubCard(c, 3)).join('')}</ul></section>
      <section aria-labelledby="g-all"><h2 id="g-all">All ${esc(g.shortName)} sessions</h2><p><a href="${BASE}programme.html?game=${g.id}">Open them in the programme with filters</a></p><ul class="sessions">${ps.map(p => sessionCard(p, 3, false, 'all-')).join('')}</ul></section>`;
  },

  /* ---------------- performers ---------------- */
  performers() {
    // grouped by role, in the order a visitor meets them; plural headings
    const GROUPS = [['host', 'Hosts', 'Hosts'], ['coach', 'Coaches', 'Coaches'], ['expert', 'Expert players and speakers', 'Players'], ['judge', 'Tournament judges', 'Judges'],
      ['artist', 'Card artists', 'Artists'], ['club-rep', 'Club representatives', 'Clubs'], ['cosplay-judge', 'Cosplay judges', 'Cosplay'], ['photographer', 'Photographers', 'Photographers']];
    const start = params.get('role') || '';
    $('#p-roles').innerHTML = [['', 'All', 'All'], ...GROUPS].map(([id, , short]) => `<label class="chip-radio"><input type="radio" name="role" value="${id}"${id === start ? ' checked' : ''}><span>${short}</span></label>`).join('');
    $('#p-game').innerHTML = optionList(D.games.map(g => [g.id, g.name]), params.get('game') || '', 'All games');
    const draw = () => {
      const t = $('#p-text').value.trim().toLowerCase(), r = ($('#p-roles input:checked') || {}).value || '', g = $('#p-game').value;
      const list = D.performers.filter(p => (!t || p.name.toLowerCase().includes(t)) && (!r || p.type === r) && (!g || p.gameIds.includes(g))).sort((a, b) => a.name.localeCompare(b.name));
      $('#perf-count').textContent = list.length === D.performers.length ? '' : `${list.length} of ${D.performers.length} performers`;
      $('#perf-list').innerHTML = GROUPS.map(([id, label]) => [id, label, list.filter(p => p.type === id)]).filter(([, , l]) => l.length)
        .map(([id, label, l]) => `<section class="perf-group" aria-labelledby="pg-${id}"><h2 id="pg-${id}">${label}</h2><ul class="people people-grid">${l.map(p => personCard(p, 3)).join('')}</ul></section>`).join('')
        || '<p class="empty">No performer matches. Try another role or game.</p>';
    };
    $('#perf-form').addEventListener('input', draw); $('#perf-form').addEventListener('submit', e => e.preventDefault()); draw();
  },
  performer() {
    const p = P[document.body.dataset.id]; if (!p) return notFound('#perf-view', 'Performer', 'performers.html', 'all performers');
    setMeta(p.name, `${p.name} – ${p.role} at The Hidden Cards festival. Bio and sessions.`, p.name);
    const club = D.clubs.find(c => c.representativePerformerId === p.id), ses = D.programme.filter(x => x.performerIds.includes(p.id)).sort(sortByStart);
    const hosts = D.playGroups.filter(g => g.kind === 'casual' && g.hostPerformerIds.includes(p.id));
    $('#perf-view').innerHTML = `<div class="profile-head">${avatar(p, true)}<div><h1 id="page-h1">${esc(p.name)}</h1><p class="s-meta">${esc(p.role)} · ${esc(PT[p.type].label)}</p></div></div>
      <p>${esc(p.bio)}</p>
      <dl class="kv">${p.gameIds.length ? `<dt>Games</dt><dd>${gameLinks(p.gameIds)}</dd>` : ''}<dt>From</dt><dd>${esc(p.country)}</dd>${club ? `<dt>Club</dt><dd><a href="${clubUrl(club.id)}">${esc(club.name)}</a></dd>` : ''}</dl>
      <section aria-labelledby="pf-s"><h2 id="pf-s">Sessions</h2><ul class="sessions">${ses.map(x => sessionCard(x, 3)).join('') || '<li class="small">No programme sessions.</li>'}</ul></section>
      ${hosts.length ? `<section aria-labelledby="pf-g"><h2 id="pf-g">Coaches these play groups</h2><div class="grid grid-3">${hosts.map(g => groupCard(g, 3)).join('')}</div></section>` : ''}`;
  },

  /* ---------------- venue ---------------- */
  venue() {
    const ZCOL = {"main-stage": "#4b34c4", "play-hall": "#2e8b57", "trading-market": "#b8901a", "beginners-room": "#0b8fc7", "cosplay-room": "#e4572e", "kids-vr-room": "#6c5ce7"};
    $('#zones').innerHTML = D.zones.map(z => `<article class="zone-row" id="z-${z.id}" tabindex="-1"><h3><span class="zone-dot" style="background:${ZCOL[z.id] || 'var(--accent)'}"></span>${esc(z.name)}</h3><p>${esc(z.description)}</p><p class="small">Capacity ${z.capacity}${z.tables ? ` · ${z.tables} tables` : ''}${z.kiosks ? ` · ${z.kiosks} kiosks` : ''}</p>${z.id === KV.zoneId || !D.programme.some(p => p.zoneId === z.id) ? `<a class="btn" href="${BASE}kids-vr.html">Book VR slots</a>` : `<a class="btn" href="${BASE}programme.html?zone=${z.id}&amp;day=all">Sessions in this zone</a>${z.id === 'trading-market' ? ` <a class="btn" href="#v-market">See the sellers</a>` : ''}`}</article>`).join('');
    const cat = byId(D.sellerCategories);
    const openMarket = () => { if (location.hash === '#v-market' || location.hash === '#market') { $('#market').open = true; $('#v-market').scrollIntoView(); } };
    openMarket(); addEventListener('hashchange', openMarket);
    const byCat = D.sellerCategories.map(c => [c, D.sellers.filter(s => s.category === c.id)]).filter(([, l]) => l.length);
    $('#sellers').innerHTML = byCat.map(([c, l]) => `<section class="seller-group" aria-labelledby="sc-${c.id}"><h3 id="sc-${c.id}">${esc(c.label)}</h3><ul>${l.map(s => `<li><strong>${esc(s.name)}</strong> <span class="kiosk">Kiosk ${s.kioskNumber}</span><span>${esc(s.description)}</span></li>`).join('')}</ul></section>`).join('');
  },

  /* ---------------- take part: play groups, cosplay and opponent board ---------------- */
  'take-part'() {
    $('#j-game').innerHTML = optionList(D.games.map(g => [g.id, g.name]), params.get('game') || '', 'Choose a game');
    $('#j-day').innerHTML = optionList(D.festival.days.map(d => [d.id, d.label]), params.get('day') || '', 'Choose a day');
    $('#j-level').innerHTML = optionList(D.levels.map(l => [l.id, l.label]), params.get('level') || '', 'Choose a level');
    $('#level-help').innerHTML = `<dl class="kv">${D.levels.map(l => `<dt>${esc(l.label)}</dt><dd>${esc(l.description)}</dd>`).join('')}</dl><p class="small">Medium and Hard groups on Friday and Saturday are the qualifier groups; their winners play the Sunday Grand Final.</p>`;
    const drawJoin = () => {
      const a = $('#j-game').value, b = $('#j-day').value, c = $('#j-level').value;
      if (!a || !b || !c) { $('#join-result').innerHTML = '<p class="small">Choose a game, a day and a level to see your group.</p>'; return; }
      const g = D.playGroups.find(x => x.gameId === a && x.dayId === b && x.levelId === c);
      $('#join-result').innerHTML = g ? groupCard(g, 3) : `<p class="msg msg-gap">There is no ${LV[c].label} group on ${DAY[b].label}. Sunday has the Grand Finals; Easy groups run every day 14:00–16:00.</p>`;
      paint();
    };
    $('#join-form').addEventListener('change', drawJoin); $('#join-form').addEventListener('submit', e => e.preventDefault()); drawJoin();

    /* ---- cosplay contest: one Best Dressed contest per day (programme items of type cosplay-contest) ---- */
    const CC = D.festival.cosplayContest, MAX = CC.maxContestantsPerDay;
    const contests = D.programme.filter(p => p.type === 'cosplay-contest').sort(sortByStart); // one per day
    const contestOf = dayId => contests.find(p => p.dayId === dayId);
    // fictional sample contestants (labelled "sample"); the visitor's own entries are stored in this browser
    const sample = [
      { id: 'cos-s1', name: 'Mira', character: 'Moonlit Sorceress', dayId: 'day-1', description: 'Hand-painted cloak with glowing runes.', votes: 14 },
      { id: 'cos-s2', name: 'Alex', character: 'Clockwork Guardian', dayId: 'day-2', description: 'Cardboard-and-foam mechanical armour.', votes: 9 },
      { id: 'cos-s3', name: 'Sam', character: 'Forest Card Mage', dayId: 'day-3', description: 'Inspired by the fantasy card worlds of the festival.', votes: 11 }];
    const own = () => store.get('hc_cosplay_entries', []).filter(e => e && DAY[e.dayId]);
    const votes = () => store.get('hc_cosplay_votes', {});            // { dayId: entryId } – one vote per contest day
    const entries = d => [...sample.map(e => ({ ...e, sample: true })), ...own()].filter(e => e.dayId === d);
    const mineEntry = d => isIn() ? own().find(e => e.dayId === d && e.owner === myId()) : null;
    $('#cos-day').innerHTML = optionList(contests.map(p => [p.dayId, `${DAY[p.dayId].label} ${hm(p.start)}`]), params.get('cosday') || '', 'Choose a day');
    const drawCosplay = () => {
      $('#cosplay-days').innerHTML = contests.map(p => {
        const n = entries(p.dayId).length, left = Math.max(0, MAX - n), me = mineEntry(p.dayId);
        return `<li><a href="${sessUrl(p.id)}">${dayTag(p.dayId)}&nbsp;${timeTag(p.start)}</a> <span><span class="places">${left} of ${MAX}</span> places left${me ? ' · <strong>you are registered</strong>' : ''}</span></li>`;
      }).join('');
      $('#cos-account').innerHTML = isIn() ? `<p class="small">Registering as <strong>${esc(S.account.name)}</strong>. The contest is added to your My Festival.</p>`
        : '<p class="small">You will be asked to log in or sign up when you register.</p>';
      const v = votes();
      $('#cosplay-entries').innerHTML = contests.map(p => {
        const list = entries(p.dayId);
        return `<h4 class="entry-day">${dayTag(p.dayId)} contest</h4><ul class="entries">${list.map(e => {
          const mineE = isIn() && e.owner === myId(), voted = v[p.dayId] === e.id, n = (e.votes || 0) + (voted ? 1 : 0);
          return `<li><article class="entry"><div><h5 class="h3">${esc(e.character)}</h5><p class="small">${esc(e.name)}${e.sample ? ' · sample entry' : ''}${mineE ? ' · your entry' : ''} · ${n} vote${n === 1 ? '' : 's'}</p>${e.description ? `<p class="small">${esc(e.description)}</p>` : ''}</div>
            <div class="s-actions"><button type="button" class="btn ${voted ? 'btn-save' : 'btn-ghost'} js-only" data-vote="${esc(e.id)}" data-day="${p.dayId}" aria-pressed="${voted}">${voted ? '✓ Your vote' : 'Vote'}<span class="vh"> for ${esc(e.character)}</span></button>${mineE ? `<button type="button" class="btn btn-ghost js-only" data-withdraw="${esc(e.id)}">Withdraw<span class="vh"> ${esc(e.character)}</span></button>` : ''}</div></article></li>`;
        }).join('') || '<li class="small">No contestants yet.</li>'}</ul>`;
      }).join('');
    };
    $('#cosplay-form').addEventListener('submit', e => {
      e.preventDefault();
      const dayId = $('#cos-day').value, character = $('#cos-character').value.trim(), description = $('#cos-description').value.trim(), err = $('#cos-error');
      if (!dayId || !character) { err.textContent = 'Please choose a contest day and enter your character or costume name.'; (dayId ? $('#cos-character') : $('#cos-day')).focus(); return; }
      requireLogin(() => {
        if (mineEntry(dayId)) { err.textContent = `You are already registered for ${DAY[dayId].label}. Withdraw that entry first to change it.`; return; }
        if (entries(dayId).length >= MAX) { err.textContent = `${DAY[dayId].label} is full (${MAX} contestants). Please choose another day.`; return; }
        const p = contestOf(dayId);
        store.set('hc_cosplay_entries', [...own(), { id: 'cos-' + Date.now().toString(36), owner: myId(), name: S.account.name, character, dayId, description }]);
        if (!has(p.id, 'me')) S.bookings.push({ k: p.id, who: 'me' });
        err.textContent = ''; e.target.reset(); changed();
        const o = overlapsFor(p.id, 'me');
        toast(`Registered: ${DAY[dayId].label} ${hm(p.start)}, ${Z[p.zoneId].name}. Added to My Festival${o.length ? ' – clash, see the card' : ''}.`);
      });
    });
    $('#cosplay-entries').addEventListener('click', e => {
      const b = e.target.closest('[data-vote]');
      if (b) { const v = votes(); v[b.dataset.day] = b.dataset.vote; store.set('hc_cosplay_votes', v); drawCosplay(); $(`[data-vote="${b.dataset.vote}"]`).focus(); toast(`Vote saved for ${DAY[b.dataset.day].label}.`); return; }
      const w = e.target.closest('[data-withdraw]'); if (!w) return;
      const it = own().find(x => x.id === w.dataset.withdraw); if (!it) return;
      store.set('hc_cosplay_entries', own().filter(x => x.id !== it.id));
      const p = contestOf(it.dayId); S.bookings = S.bookings.filter(x => !(x.k === p.id && x.who === 'me')); changed();
      toast('Entry withdrawn and removed from My Festival.'); $('#cosplay-title').focus();
    });
    $('#cosplay-title').setAttribute('tabindex', '-1');

    /* ---- looking-for-opponent board: posts from data.json (opponentPosts) plus the visitor's own posts ---- */
    const playZones = ['play-hall', 'beginners-room', 'trading-market'].filter(z => Z[z]);
    const ownPosts = () => store.get('hc_opponent_posts', []).filter(p => p && G[p.gameId] && DAY[p.dayId] && Z[p.zoneId]);
    const allPosts = () => [...ownPosts(), ...D.opponentPosts].sort(sortByStart);
    $('#opp-game').innerHTML = optionList(D.games.map(g => [g.id, g.name]), params.get('game') || '', 'All games');
    $('#opp-day').innerHTML = optionList(D.festival.days.map(d => [d.id, d.label]), '', 'All days');
    $('#opp-level').innerHTML = optionList(D.levels.map(l => [l.id, l.label]), '', 'All levels');
    $('#opp-new-game').innerHTML = optionList(D.games.map(g => [g.id, g.name]), '', 'Choose a game');
    $('#opp-new-level').innerHTML = optionList(D.levels.map(l => [l.id, l.label]), '', 'Choose your level');
    $('#opp-new-day').innerHTML = optionList(D.festival.days.map(d => [d.id, d.label]), '', 'Choose a day');
    $('#opp-new-time').innerHTML = optionList(Array.from({ length: 23 }, (_, i) => { const t = `${String(10 + Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`; return [t, t]; }), '', 'Choose a time');
    $('#opp-new-zone').innerHTML = optionList(playZones.map(z => [z, Z[z].name]), 'play-hall', 'Choose a place');
    const postCard = p => `<li><article class="post"><h3>${esc(G[p.gameId].name)} · ${esc(LV[p.levelId].label)}</h3>
      <p><strong>${dayTag(p.dayId)} from ${timeTag(p.start)}</strong> · <a href="${BASE}venue.html#z-${p.zoneId}">${esc(Z[p.zoneId].name)}</a> · needs ${p.playersNeeded} player${p.playersNeeded === 1 ? '' : 's'}</p>
      <p>${esc(p.message)}</p><p class="small">Posted by ${esc(p.author)}${p.demo ? ' · sample post' : ''}</p>
      ${p.owner && isIn() && p.owner === myId() ? `<button type="button" class="btn btn-ghost js-only" data-delete-post="${esc(p.id)}">Delete my post</button>` : ''}</article></li>`;
    let showAll = false;
    $('#opp-more').addEventListener('click', () => { showAll = true; drawPosts(); $('#opponent-list li:nth-child(5) a, #opponent-list li:nth-child(5) h3')?.focus?.(); });
    const drawPosts = () => {
      const game = $('#opp-game').value, day = $('#opp-day').value, level = $('#opp-level').value, all = allPosts();
      const visible = all.filter(p => (!game || p.gameId === game) && (!day || p.dayId === day) && (!level || p.levelId === level));
      $('#opponent-count').textContent = `${visible.length} of ${all.length} player posts`;
      $('#opponent-list').innerHTML = visible.map(postCard).join('') || '<li class="empty">No player matches these filters. Change a filter or add your own post.</li>';
      const more = $('#opp-more'); more.hidden = showAll || visible.length <= 4; more.textContent = 'Show all posts';
      $('#opponent-list').classList.toggle('short', !showAll);
      $('#opp-account').innerHTML = isIn() ? `<p class="small">Posting as <strong>${esc(S.account.name.split(' ')[0])}</strong>.</p>` : '<p class="small">You will be asked to log in or sign up when you publish.</p>';
    };
    $('#opponent-filter').addEventListener('change', drawPosts); $('#opponent-filter').addEventListener('submit', e => e.preventDefault());
    $('#opponent-form').addEventListener('submit', e => {
      e.preventDefault();
      const v = id => $('#' + id).value.trim(), err = $('#opp-error');
      const miss = [['opp-new-game', 'a game'], ['opp-new-level', 'your level'], ['opp-new-day', 'a day'], ['opp-new-time', 'a time'], ['opp-new-zone', 'a place'], ['opp-message', 'a message']].filter(([id]) => !v(id));
      if (miss.length) { err.textContent = `Please add ${miss.map(m => m[1]).join(', ')}.`; $('#' + miss[0][0]).focus(); return; }
      requireLogin(() => {
        const day = DAY[v('opp-new-day')];
        store.set('hc_opponent_posts', [{ id: 'own-' + Date.now().toString(36), owner: myId(), author: S.account.name.split(' ')[0], gameId: v('opp-new-game'), levelId: v('opp-new-level'), dayId: day.id,
          start: `${day.date}T${v('opp-new-time')}:00+02:00`, zoneId: v('opp-new-zone'), playersNeeded: +v('opp-new-players') || 1, message: v('opp-message') }, ...ownPosts()]);
        err.textContent = ''; e.target.reset(); $('#opp-new-zone').value = 'play-hall'; $('#opp-game').value = ''; $('#opp-day').value = ''; $('#opp-level').value = '';
        drawPosts(); toast('Your post is on the board.'); $('#opponent-count').setAttribute('tabindex', '-1'); $('#opponent-count').focus();
      });
    });
    $('#opponent-list').addEventListener('click', e => {
      const b = e.target.closest('[data-delete-post]'); if (!b) return;
      store.set('hc_opponent_posts', ownPosts().filter(p => p.id !== b.dataset.deletePost)); drawPosts(); toast('Your post was removed.'); $('#opponents-title').focus();
    });
    $('#opponents-title').setAttribute('tabindex', '-1');
    drawCosplay(); drawPosts();
    // tabs: one activity at a time (without JavaScript all three are shown)
    const panels = ['join', 'cosplay', 'opponents'];
    const showPanel = (focus) => {
      const h = location.hash.slice(1), cur = panels.includes(h) ? h : 'join';
      panels.forEach(id => { $('#' + id).hidden = id !== cur; $(`.tp-tabs a[href="#${id}"]`).setAttribute('aria-current', id === cur ? 'true' : 'false'); });
      if (focus) $(`#${cur} h2`).focus();
    };
    $('.tp-tabs').addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); history.replaceState(null, '', a.getAttribute('href')); showPanel(false); });
    addEventListener('hashchange', () => showPanel(true));
    $('#join-title').setAttribute('tabindex', '-1');
    showPanel(false);
    onChange(() => { drawJoin(); drawCosplay(); drawPosts(); });
  },
  /* ---------------- Kids' VR Room ---------------- */
  'kids-vr'() {
    let day = DAY[params.get('day')] ? params.get('day') : 'day-1';
    const draw = () => {
      $('#vr-account').innerHTML = isIn() ? (S.account.members.some(isChild) ? `Booking for: ${S.account.members.filter(isChild).map(m => esc(m.name)).join(', ')}.` : '<strong>Add your child in <a href="account.html#family">your profile</a> first.</strong>') : 'You book slots for a child from your profile – you will be asked to log in.';
      $('#vr-days').innerHTML = D.festival.days.map(d => `<button type="button" data-day="${d.id}" aria-pressed="${d.id === day}">${d.label}</button>`).join('');
      // all days are in the HTML (readable without JavaScript); the day buttons show one of them
      $('#vr-list').innerHTML = D.festival.days.map(d => `<li class="vr-day" data-nojs-show${d.id === day ? '' : ' hidden'}><h3>${dayTag(d.id)}</h3><ul class="slot-list">` + D.vrSlots.filter(v => v.dayId === d.id).map(v => { const l = placesLeft(v.id, v.capacity);
        return `<li><span><span class="slot-time">${timeTag(v.start)}–${timeTag(v.end)}</span><br><span class="small">${l} of ${v.capacity} places left (demo)</span></span>${saveBtn(v.id)}${clashSlot(v.id)}</li>`; }).join('') + '</ul></li>').join('');
      paint();
    };
    $('#vr-days').addEventListener('click', e => { const b = e.target.closest('[data-day]'); if (b) { day = b.dataset.day; draw(); $(`[data-day="${day}"]`).focus(); } });
    draw(); onChange(draw);
  },

  /* ---------------- clubs ---------------- */
  clubs() {
    $('#c-game').innerHTML = optionList(D.games.map(g => [g.id, g.name]), params.get('game') || '', 'All games');
    $('#c-level').innerHTML = optionList(D.levels.map(l => [l.id, l.label]), params.get('level') || '', 'All levels');
    const draw = () => {
      const g = $('#c-game').value, l = $('#c-level').value, r = D.clubs.filter(c => (!g || c.gameIds.includes(g)) && (!l || c.levelIds.includes(l)));
      $('#club-count').textContent = `${r.length} of ${D.clubs.length} clubs`;
      $('#club-list').innerHTML = r.map(c => clubCard(c, 2)).join('') || '<li class="empty">No club matches. Try another game.</li>';
    };
    $('#club-form').addEventListener('change', draw); $('#club-form').addEventListener('submit', e => e.preventDefault()); draw();
  },
  club() {
    const c = CL[document.body.dataset.id]; if (!c) return notFound('#club-view', 'Club', 'clubs.html', 'all clubs');
    setMeta(c.name, `${c.name}: a Prague club for ${c.gameIds.map(g => G[g].name).join(' and ')}. Meeting times, place and contact.`, c.name);
    const rep = P[c.representativePerformerId], ses = D.programme.filter(x => x.performerIds.includes(rep.id)).sort(sortByStart);
    const draw = () => {
      const sent = isIn() ? S.messages.filter(m => m.clubId === c.id) : [];
      $('#club-view').innerHTML = `<h1 id="page-h1">${esc(c.name)}</h1><p>${esc(c.description)}</p>
      <section class="card" aria-labelledby="cl-facts"><h2 id="cl-facts" class="vh">Club facts</h2><dl class="kv">
        <dt>Games</dt><dd>${gameLinks(c.gameIds)}</dd><dt>Levels</dt><dd>${c.levelIds.map(l => LV[l].label).join(', ')}${c.newcomersWelcome ? ' · newcomers welcome' : ''}</dd>
        <dt>Meets</dt><dd>${esc(meetText(c))}</dd><dt>Where</dt><dd><address>${esc(c.place.name.replace(/, [^,]*\(fictional\)$/, ' (fictional)'))}<br>${esc(c.place.street)}, ${esc(c.place.city)} – ${esc(c.place.district)}</address></dd>
        <dt>Representative</dt><dd><a href="${perfUrl(rep.id)}">${esc(rep.name)}</a></dd></dl></section>
      <section aria-labelledby="cl-meet"><h2 id="cl-meet">Meet the club at the festival</h2><ul class="sessions">${ses.map(p => sessionCard(p, 3)).join('')}</ul></section>
      <section aria-labelledby="cl-contact"><h2 id="cl-contact">Contact the club</h2>
        <form class="card" id="club-msg" novalidate><label for="cm-text">Your message</label><textarea id="cm-text" rows="4" maxlength="600" required aria-describedby="cm-help cm-err" placeholder="Hi! I just tried ${esc(G[c.gameIds[0]].shortName)} at The Hidden Cards…"></textarea>
        <p class="small" id="cm-help">At least 10 characters. Demo: the message is saved only in this browser and is not really sent.</p><p class="err" id="cm-err" aria-live="polite"></p>
        <button class="btn btn-primary" type="submit">Send message</button></form>
        ${sent.length ? `<h3>Your messages to this club</h3><ul class="res-list">${sent.map(m => `<li><time datetime="${m.sentAt}" class="small">${new Date(m.sentAt).toLocaleString('en-GB')}</time><br>${esc(m.text)}</li>`).join('')}</ul>` : ''}</section>`;
      paint();
    };
    document.addEventListener('submit', e => {
      if (e.target.id !== 'club-msg') return; e.preventDefault();
      const txt = $('#cm-text').value.trim();
      if (txt.length < 10) { $('#cm-err').textContent = 'Please write at least 10 characters.'; $('#cm-text').setAttribute('aria-invalid', 'true'); $('#cm-text').focus(); return; }
      requireLogin(() => { S.messages.push({ clubId: c.id, text: txt, sentAt: new Date().toISOString() }); changed(); toast('Message saved (demo – not really sent)'); });
    });
    draw(); onChange(draw);
  },

  /* ---------------- practical info ---------------- */
  info() {
    $('#ticket-table').innerHTML = `<table><caption class="vh">Ticket prices</caption><thead><tr><th scope="col">Ticket</th><th scope="col">What it includes</th><th scope="col">Price</th></tr></thead><tbody>${D.festival.ticketTypes.map(t => `<tr><th scope="row">${esc(t.label)}</th><td>${esc(t.description)}</td><td class="num">${t.priceCZK ? t.priceCZK + ' CZK' : 'Free'}</td></tr>`).join('')}</tbody></table>`;
  },

  /* ---------------- My Festival ---------------- */
  'my-festival'() {
    const draw = () => {
      if (!isIn()) { $('#my-view').innerHTML = `<div class="empty"><p>Log in to see your plan – sessions, play groups and VR slots for you and your family.</p><button type="button" class="btn btn-primary" data-login>Log in or sign up</button></div>`; return; }
      const cl = clashes(), cc = childcare(), bad = new Set(cl.flatMap(c => [c.a.k + c.who, c.b.k + c.who]));
      const notes = cl.map(c => `<p class="msg msg-warn" role="alert"><strong>Clash for ${esc(nameOf(c.who))}:</strong> “${esc(c.a.title)}” and “${esc(c.b.title)}” overlap on ${DAY[c.a.day].label} from ${hm(c.from)} to ${hm(c.to)}. Remove one of them.</p>`).join('')
        + [...new Set(cc.map(x => x.it.k))].map(k => {
          const rows = cc.filter(x => x.it.k === k), it = rows[0].it, ok = rows.filter(x => !x.gaps.length).map(x => x.child.name), gap = rows.filter(x => x.gaps.length);
          return (ok.length ? `<p class="msg msg-ok"><strong>Childcare covered:</strong> ${esc(ok.join(' and '))} ${ok.length > 1 ? 'are' : 'is'} in the Kids’ VR Room during “${esc(it.title)}” (${hm(it.start)}–${hm(it.end)}).</p>` : '')
            + gap.map(x => `<p class="msg msg-gap"><strong>Childcare gap:</strong> ${esc(x.child.name)} is not covered ${x.gaps.map(g => clock(g[0]) + '–' + clock(g[1])).join(', ')} during “${esc(it.title)}”. <a href="${BASE}kids-vr.html?day=${it.day}">Book a VR slot</a> · <a href="${BASE}account.html#family">${esc(x.child.name.split(' ')[0])} doesn’t need childcare</a></p>`).join('');
        }).join('');
      const ppl = people().filter(p => mine().some(b => b.who === p.id));
      const body = ppl.map(p => {
        const its = mine().filter(b => b.who === p.id).map(b => item(b.k)).sort(sortByStart);
        return `<section class="person-plan" aria-labelledby="pp-${p.id}"><h2 id="pp-${p.id}">${esc(p.name)}${p.id === 'me' ? '' : ` <span class="small">${p.age} years</span>`}</h2>` + D.festival.days.map(d => {
          const x = its.filter(i => i.day === d.id); if (!x.length) return '';
          return `<div class="plan-day"><h3>${dayTag(d.id)}</h3><ul class="plan-list">${x.map(i => `<li class="plan-item${bad.has(i.k + p.id) ? ' clash' : ''}"><span><strong>${timeTag(i.start)}–${timeTag(i.end)}</strong> ${bad.has(i.k + p.id) ? '<span class="lv">clash</span>' : ''}<br><a href="${i.href}">${esc(i.title)}</a><br><span class="small">${esc(Z[i.zone].name)} · ${esc(i.label)}</span></span><button type="button" class="btn btn-ghost" data-unsave="${i.k}" data-who="${p.id}" aria-label="Remove ${esc(i.title)} for ${esc(p.name)}">Remove</button></li>`).join('')}</ul></div>`;
        }).join('') + '</section>';
      }).join('');
      $('#my-view').innerHTML = `<p class="lead-sm">${mine().length} booking${mine().length === 1 ? '' : 's'} for ${ppl.length || 0} ${ppl.length === 1 ? 'person' : 'people'}. Clashes are checked per person.</p>` + notes
        + (body || `<div class="empty"><p>Nothing saved yet.</p><p><a class="btn btn-primary" href="${BASE}programme.html">Browse the programme</a> <a class="btn" href="${BASE}take-part.html#join">Join a play group</a></p></div>`);
    };
    document.addEventListener('click', e => {
      const u = e.target.closest('[data-unsave]');
      if (u) { // cross-review F03: same Undo as everywhere else
        const snap = S.bookings.slice(), title = item(u.dataset.unsave).title;
        S.bookings = S.bookings.filter(b => !(b.k === u.dataset.unsave && b.who === u.dataset.who)); changed(); $('#main').focus();
        toast(`Removed “${title}”`, () => { S.bookings = snap; changed(); toast('Undone – back in your plan'); });
      }
      if (e.target.closest('[data-login]')) requireLogin(() => { });
    });
    draw(); onChange(draw);
  },

  /* ---------------- account ---------------- */
  account() {
    const draw = () => {
      if (!isIn()) { setMeta(S.account ? 'Welcome back' : 'Start your plan', null, 'Account'); $('#page-h1').textContent = S.account ? 'Welcome back' : 'What’s your name?'; $('#acc-view').innerHTML = authForms(false); return; }
      setMeta('My profile', null, 'My profile'); $('#page-h1').textContent = 'My profile';
      $('#acc-view').innerHTML = `<section class="card" aria-labelledby="me-h"><h2 id="me-h">${esc(S.account.name)}</h2><button type="button" class="btn" data-logout>Log out</button></section>
      <section id="family" aria-labelledby="fam-h"><h2 id="fam-h">Family members</h2><p class="small">Add your children to book Kids’ VR Room slots for them (ages ${KV.ageMin}–${KV.ageMax}).</p>
        <ul class="plan-list">${S.account.members.map(m => `<li class="plan-item"><span><strong>${esc(m.name)}</strong> · ${m.age} years${isChild(m) ? `<br><label class="check inline-check"><input type="checkbox" data-care="${m.id}"${m.care !== false ? ' checked' : ''}> Needs childcare while I play</label>` : ' <span class="small">(VR is for ages 6–14)</span>'}</span><button type="button" class="btn btn-ghost" data-delmem="${m.id}" aria-label="Remove ${esc(m.name)}">Remove</button></li>`).join('') || '<li class="small">No family members yet.</li>'}</ul>
        <form class="card" id="member-form" novalidate><h3>Add a family member</h3><label for="mf-name">Name</label><input id="mf-name" type="text" maxlength="40" required autocomplete="off">
        <label for="mf-age">Age (whole years)</label><input id="mf-age" type="number" min="0" max="17" step="1" required inputmode="numeric" aria-describedby="mf-err"><p class="err" id="mf-err" aria-live="polite"></p><button class="btn btn-primary" type="submit">Add family member</button></form></section>
      <section aria-labelledby="msg-h"><h2 id="msg-h">Messages to clubs</h2><ul class="res-list">${S.messages.map(m => `<li><span class="small"><time datetime="${m.sentAt}">${new Date(m.sentAt).toLocaleString('en-GB')}</time> · to <a href="${clubUrl(m.clubId)}">${esc(CL[m.clubId].name)}</a></span><br>${esc(m.text)}</li>`).join('') || '<li class="small">No messages yet.</li>'}</ul></section>
      <p><button type="button" class="btn btn-ghost" data-delacc>Delete my plan from this browser</button></p>`;
      if (location.hash === '#family') $('#family').scrollIntoView();
    };
    document.addEventListener('click', e => {
      if (e.target.closest('[data-logout]')) { S.logged = false; changed(); toast('Logged out'); $('#page-h1').focus(); }
      if (e.target.closest('[data-delacc]') && confirm('Delete your name, family members, bookings and messages from this browser?')) { S.account = null; S.logged = false; S.bookings = []; S.messages = []; changed(); toast('Demo account deleted'); }
      // cross-review F06: confirm when bookings would be deleted, and offer Undo
      const d = e.target.closest('[data-delmem]');
      if (d) {
        const m = S.account.members.find(x => x.id === d.dataset.delmem), n = S.bookings.filter(b => b.who === m.id).length;
        if (n) openDlg(`<h2 id="dlg-title">Remove ${esc(m.name)}?</h2><p>This also removes ${n} booking${n === 1 ? '' : 's'} for ${esc(m.name.split(' ')[0])} (VR slots, sessions or groups).</p>
          <div class="dlg-actions"><button type="button" class="btn btn-primary" data-delmem-yes="${m.id}">Remove ${esc(m.name.split(' ')[0])} and ${n === 1 ? 'the booking' : 'the bookings'}</button><button type="button" class="btn" data-close>Keep</button></div>`);
        else removeMember(m.id);
      }
      const y = e.target.closest('[data-delmem-yes]'); if (y) { closeDlg(); removeMember(y.dataset.delmemYes); }
      const cb = e.target.closest('[data-care]');
      if (cb) { const m = S.account.members.find(x => x.id === cb.dataset.care); m.care = cb.checked; changed(); toast(cb.checked ? `${m.name} is now included in the childcare check` : `${m.name} is no longer included in the childcare check`); $(`[data-care="${m.id}"]`)?.focus(); }
    });
    const removeMember = id => {
      const snapM = S.account.members.slice(), snapB = S.bookings.slice(), m = S.account.members.find(x => x.id === id);
      S.account.members = S.account.members.filter(x => x.id !== id); S.bookings = S.bookings.filter(b => b.who !== id); changed(); $('#fam-h').focus();
      toast(`${m.name} removed`, () => { S.account.members = snapM; S.bookings = snapB; changed(); toast(`${m.name} and the bookings are back`); });
    };
    document.addEventListener('submit', e => {
      if (e.target.id !== 'member-form') return; e.preventDefault();
      // cross-review F05: whole years only – 6.9 is rejected, not silently turned into 6
      const n = $('#mf-name').value.trim(), raw = $('#mf-age').value.trim(), a = Number(raw);
      if (!n) { $('#mf-err').textContent = 'Please enter a name.'; $('#mf-name').focus(); return; }
      if (raw === '' || !Number.isInteger(a) || a < 0 || a > 17) { $('#mf-err').textContent = 'Please enter the age as a whole number from 0 to 17.'; $('#mf-age').setAttribute('aria-invalid', 'true'); $('#mf-age').focus(); return; }
      S.account.members.push({ id: 'm' + Date.now().toString(36), name: n, age: a, care: true }); changed();
      toast(isChild({ id: 'x', age: a }) ? `${n} added – you can now book Kids’ VR slots for ${n}` : `${n} added (VR slots are for ages ${KV.ageMin}–${KV.ageMax})`);
      $('#mf-name').focus();
    });
    $('#page-h1').setAttribute('tabindex', '-1');
    draw(); onChange(draw);
  },

  /* ---------------- search results ---------------- */
  search() {
    const q = (params.get('q') || '').trim(); $('#sq').value = q;
    if (!q) { $('#search-view').innerHTML = '<p>Type a game, a person, a club or a session title. Examples: <a href="search.html?q=Sorcery">Sorcery</a>, <a href="search.html?q=draft">draft</a>, <a href="search.html?q=dice">dice</a>.</p>'; return; }
    setMeta(`Search: ${q}`, null, `Results for “${q}”`); $('#page-h1').textContent = `Results for “${q}”`;
    const s = q.toLowerCase(), hit = t => t.toLowerCase().includes(s), gn = a => a.map(i => G[i].name).join(' ');
    const mark = t => { const i = t.toLowerCase().indexOf(s); return i < 0 ? esc(t) : esc(t.slice(0, i)) + '<mark>' + esc(t.slice(i, i + s.length)) + '</mark>' + esc(t.slice(i + s.length)); };
    const games = D.games.filter(x => hit(x.name + ' ' + x.shortName + ' ' + x.description)), clubs = D.clubs.filter(x => hit(x.name + ' ' + x.description + ' ' + gn(x.gameIds)));
    const ses = D.programme.filter(x => hit(x.title + ' ' + x.description + ' ' + gn(x.gameIds))).sort(sortByStart), per = D.performers.filter(x => hit(x.name + ' ' + x.role + ' ' + x.bio));
    const sel = D.sellers.filter(x => hit(x.name + ' ' + x.description + ' ' + gn(x.gameIds)));
    const total = games.length + clubs.length + ses.length + per.length + sel.length;
    const grp = (id, title, n, html) => n ? `<section class="res-group" aria-labelledby="${id}"><h2 id="${id}">${title} (${n})</h2>${html}</section>` : '';
    $('#search-view').innerHTML = `<p class="count">${total} results</p>` + (total ? '' : '<div class="empty"><p>Nothing found. Check the spelling or try a game name, a performer, a club or a session title.</p></div>')
      + grp('r-g', 'Games', games.length, `<ul class="res-list">${games.map(x => `<li><a href="${gameUrl(x.id)}">${mark(x.name)}</a></li>`).join('')}</ul>`)
      + grp('r-c', 'Clubs', clubs.length, `<ul class="res-list">${clubs.map(x => `<li><a href="${clubUrl(x.id)}">${mark(x.name)}</a><br><span class="small">${esc(meetText(x))}</span></li>`).join('')}</ul>`)
      + grp('r-s', 'Sessions', ses.length, `<ul class="sessions">${ses.map(p => sessionCard(p, 3)).join('')}</ul>`)
      + grp('r-p', 'Performers', per.length, `<ul class="res-list">${per.map(x => `<li><a href="${perfUrl(x.id)}">${mark(x.name)}</a> <span class="small">· ${esc(x.role)}</span></li>`).join('')}</ul>`)
      + grp('r-m', 'Market sellers', sel.length, `<ul class="res-list">${sel.map(x => `<li><strong>${mark(x.name)}</strong> <span class="small">· kiosk ${x.kioskNumber}</span><br><span class="small">${esc(x.description)}</span> <a href="${BASE}venue.html#v-market">Seller list</a></li>`).join('')}</ul>`);
  }
};
document.addEventListener('DOMContentLoaded', () => { const f = PAGES[document.body.dataset.page]; if (f) f(); paint(); });
