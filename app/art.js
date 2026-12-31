// Every picture in the app is drawn here from plain shapes. No product and no brand is drawn: an item is a carton with a colour and two letters,
// a distributor is a shop with a striped awning in the colour of its delivery route.
const ART = (() => {
  // each delivery route has its own colour: c strong, t light, s very light, d dark for text
  const HUES = {
    orange: { c: '#F2711C', t: '#FFE2CD', s: '#FFF1E7', d: '#8F3D05' }, teal: { c: '#009E9A', t: '#C6EFEC', s: '#E6F8F6', d: '#005E5B' }, violet: { c: '#7A4DF0', t: '#DED3FF', s: '#F2EDFF', d: '#4720B4' }, pink: { c: '#E8468F', t: '#FFD3E5', s: '#FFEEF5', d: '#9A1753' }, amber: { c: '#EFA000', t: '#FFE7B0', s: '#FFF6DF', d: '#7A4E00' },
    leaf: { c: '#6BA52A', t: '#DDF0C4', s: '#F2F9E8', d: '#3D6410' }, plum: { c: '#A7479C', t: '#F0CDEB', s: '#FBEEF9', d: '#6A1D60' }, kraft: { c: '#B97F45', t: '#F0DCC4', s: '#FAF3EA', d: '#69420F' },
  }
  const f2 = v => +(+v).toFixed(2)
  const P = (d, f, o = '') => `<path d="${d}" fill="${f}"${o ? ` opacity="${o}"` : ''}/>`
  const O = (x, y, r, f, o = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${o ? ` opacity="${o}"` : ''}/>`
  const R = (x, y, w, h, f, r = 0, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${o ? ` opacity="${o}"` : ''}/>`
  const S = (d, c, w = 2) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
  // ---- cartons ----
  const TONE = { blue: ['#3B66F5', '#9DB5FF', '#2546C2'], sky: ['#38AEE8', '#A5DEFA', '#1A7FB3'], teal: ['#12A5A0', '#8ADBD6', '#08736F'], leaf: ['#74B52E', '#BEE38F', '#4F841A'], amber: ['#F2AE1C', '#FFDC8A', '#BF8200'], orange: ['#F47B2A', '#FFC08F', '#C4550C'], pink: ['#EC5A9B', '#FFB5D4', '#BE2F70'], plum: ['#A7479C', '#DDA4D6', '#77296E'], violet: ['#8257F2', '#C6B1FF', '#5A30C8'], kraft: ['#CF9A62', '#EBC69D', '#A06E38'] }
  // x, y is the top left corner of the front; d is how deep it looks
  const cart = (x, y, w, h, d, t, { tape = true, edge = false } = {}) => { const [m, l, k] = TONE[t] || t, u = f2(d * .7), a = f2(w * .19), c = f2(x + w / 2 - a / 2); return P(`M${f2(x)} ${f2(y)}h${f2(w)}v${f2(h)}h-${f2(w)}z`, m) + P(`M${f2(x + w)} ${f2(y)}l${d}-${u}v${f2(h)}l-${d} ${u}z`, k) + P(`M${f2(x)} ${f2(y)}l${d}-${u}h${f2(w)}l-${d} ${u}z`, l) + (tape ? P(`M${c} ${f2(y)}l${d}-${u}h${a}l-${d} ${u}v${f2(h * .24)}h-${a}z`, '#FFFFFF', '.62') : '') + (edge ? `<path d="M${f2(x)} ${f2(y + h)}v-${f2(h)}h${f2(w)}v${f2(h)}M${f2(x + w)} ${f2(y)}l${d}-${u}" fill="none" stroke="${k}" stroke-width="${f2(Math.max(1, w * .035))}" stroke-linejoin="round"/>` : '') }
  const lettered = (t, s) => cart(2, 28, 48, 50, 12, t) + R(6, 44, 40, 27, '#FFFFFF', 3.5) + `<text x="26" y="64.500" text-anchor="middle" font-size="20" font-weight="600" fill="#17160F" letter-spacing="-.4">${s}</text>`, bare = t => cart(2, 26, 48, 50, 12, t)
  const svg = (w, h, vb, art, x = '') => `<svg width="${w}" height="${h}" viewBox="${vb}" aria-hidden="true"${x}>${art}</svg>`
  const item = ([t, s], w = 40, plain) => svg(w, f2(w * 1.25), '0 0 64 80', plain ? bare(t) : lettered(t, s), ' class="pk"')
  // a pile of cartons, bottom row first; "full" adds pale places for the ones that have gone out
  const pile = (n, t, { per = 3, w = 27, h = 21, d = 7, full = 0, line = '#A996EC', x = '' } = {}) => {
    const tot = Math.max(n, full), rows = Math.max(1, Math.ceil(tot / per)), W = per * w + d, H = f2(rows * h + d * .7 + 1), at = i => { const r = Math.floor(i / per), c = full ? per : Math.min(per, tot - r * per); return [(W - d - c * w) / 2 + (i % per) * w, H - 1 - (r + 1) * h] }
    let out = ''
    for (let i = n; i < tot; i++) { const [x, y] = at(i); out += `<rect x="${f2(x + 2)}" y="${f2(y + 2)}" width="${w - 4}" height="${h - 4}" rx="2.500" fill="none" stroke="${line}" stroke-width="1.200" stroke-dasharray="3 3"/>` }
    for (let i = 0; i < n; i++) { const [x, y] = at(i); let hid = false; for (let j = i + 1; j < n; j++) { const [a, b] = at(j); if (Math.abs(b - (y - h)) < 1 && Math.abs(a - x) < w * .9) hid = true } out += cart(x, y, w, h, d, t, { tape: !hid, edge: true }) }
    return svg(W, H, `0 0 ${W} ${H}`, out, x)
  }
  // ---- shops ----
  const awning = (n, w, h, H, y = 0, first = 0) => Array.from({ length: n }, (_, i) => P(`M${i * w} ${y}h${w}v${h}a${w / 2} ${w / 2} 0 0 1-${w} 0z`, (i + first) % 2 ? H.t : H.c)).join('')
  const shopArt = H => R(7, 24, 50, 35, H.s, 1.5) + R(8, 5, 48, 9, H.d, 2) + `<g transform="translate(4 12)">${awning(7, 8, 9, H)}</g>` + P('M4 12h56v2.500H4z', '#000', '.12') + R(4, 58.5, 56, 3, H.d, 1.5)
  const shop = (hue, letter, s = 42) => `<svg class="shp" width="${s}" height="${s}" viewBox="0 0 64 64" aria-hidden="true"><use href="#s-${hue}"/><text x="32" y="51.500" text-anchor="middle" font-size="22" font-weight="600" fill="${HUES[hue].d}">${letter}</text></svg>`
  const awn = hue => `<svg class="awn" viewBox="0 0 280 40" preserveAspectRatio="none" aria-hidden="true"><use href="#a-${hue}"/></svg>`
  // a big shop front, 240 wide and 214 tall, with what they usually buy on the shelves. items: [colour, letters]
  const at = (it, x, y, w, plain) => `<svg x="${x}" y="${y}" width="${w}" height="${w * 1.25}" viewBox="0 0 64 80">${plain ? bare(it[0]) : lettered(...it)}</svg>`
  const bigShop = (hue, name, items) => { const H = HUES[hue]; return `<svg viewBox="0 0 240 214" aria-hidden="true">` + R(10, 44, 220, 170, H.s) + P('M10 44h7v170h-7zM223 44h7v170h-7z', H.t) + R(17, 141, 206, 5, H.t) + items.slice(0, 4).map((k, i) => at(k, 26 + i * 48, 82, 47)).join('') + items.slice(4, 8).map((k, i) => at(k, 26 + i * 48, 134, 47, 1)).join('') + P('M17 146h206v9H17z', H.d, '.1') + R(4, 178, 232, 36, H.c, 3) + P('M4 178h232v6H4z', H.d, '.45') + [62, 120, 178].map(x => P(`M${x - 1} 184h2v30h-2z`, H.d, '.3')).join('') + R(6, 0, 228, 34, H.d, 6) + `<text x="120" y="23" text-anchor="middle" font-size="${name.length > 20 ? 14 : 17}" font-weight="600" fill="#FFFFFF" letter-spacing="-.2">${name}</text><g transform="translate(0 32)">${awning(12, 20, 22, H)}</g>` + P('M0 32h240v5H0z', '#000', '.12') + '</svg>' }
  // ---- tempos, 300 x 150, wheels on y 146 ----
  const CART = [['#E9A867', '#F6CB9A', '#C98544'], ['#7FA6FF', '#B7CDFF', '#5B83E6'], ['#FFC857', '#FFE1A0', '#DDA22F'], ['#FF9EBF', '#FFC9DC', '#E3759B'], ['#7ED6C9', '#B5EAE2', '#54B5A7']]
  const box = (x, y, k = 0, w = 34, h = 26) => { const [m, l, d] = CART[k % 5]; return P(`M${x} ${y}h${w}v${h}h-${w}z`, m) + P(`M${x} ${y}h${w}v5h-${w}z`, l) + P(`M${x + w / 2 - 4} ${y}h8v${h * .46}h-8z`, d) }
  const tempo = (H, load = [], wheel = 'wh') => load.map(b => box(...b)).join('') + P('M10 72h178v52H10z', H.c) + P('M10 72h178v6H10z', H.d, '.5') + [40, 70, 100, 130, 160].map(x => P(`M${x - 1.5} 82h3v36h-3z`, H.d, '.35')).join('') + P('M194 34a6 6 0 0 1 6-6h44c4 0 7 2 9 5l22 41 14 7a8 8 0 0 1 5 7v36H194z', H.c) + P('M206 40h34c3 0 5 1 6 4l15 30H206z', '#DDF0FF') + P('M206 40h16l-14 34h-2zM238 40l-13 34h7l11.500-31z', '#fff', '.55') + P('M194 80h3v44h-3zM262 80h2.500v42h-2.500z', H.d, '.4') + R(246, 86, 11, 3.5, H.d, 1.7) + P('M286 90h9v11h-9a4 4 0 0 1-4-4v-3a4 4 0 0 1 4-4z', '#FFE58A') + P('M4 124h294v8H4z', '#23221C') + [52, 246].map(x => `<g class="${wheel}" style="transform-origin: ${x}px 128px">` + O(x, 128, 19, '#23221C') + O(x, 128, 9, '#D9D6CC') + O(x, 128, 3, '#23221C') + P(`M${x - 1} 120h2v5h-2zM${x - 1} 131h2v5h-2zM${x - 8} 127h5v2h-5zM${x + 3} 127h5v2h-5z`, '#8D8A7E') + '</g>').join('')
  const SPOTS = [[16, 46, 0], [52, 46, 1], [88, 46, 3], [124, 46, 4], [34, 20, 2], [70, 20, 3], [106, 20, 0]]
  // n: how many cartons are still on it, up to 7
  const truck = (hue, n = 4, w = 112) => svg(w, f2(w * 146 / 300), '0 6 300 146', tempo(HUES[hue], SPOTS.slice(0, n), 'x'), ' class="trk"')
  // ---- small colour pictures for the menu, 24 x 24 ----
  const PIC = {
    home: P('M4.500 10.500h15V20a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1z', '#9DB1FF') + P('M12 3 2.500 11.200c-.4.4-.1 1 .4 1h18.200c.5 0 .8-.6.4-1z', '#2447E0') + P('M10 14.500h4V21h-4z', '#FFC21F'),
    collect: R(4, 3, 16, 18, '#E0263F', 2) + P('M4 5a2 2 0 0 1 2-2h1.500v18H6a2 2 0 0 1-2-2z', '#9E1026') + R(10, 7, 7.5, 5, '#FFE3E6', .8) + P('M10 15h7.500v1.500H10zM10 17.800h5v1.500h-5z', '#FF9DA9'),
    stock: P('M3 8.500h18V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z', '#EFA75F') + P('M5.500 3.500h13l2.500 5H3z', '#F8CF9F') + P('M10 3.500h4v10l-2-1.500-2 1.500z', '#C97B34'),
    bills: P('M5 2.500h14v19l-2.300-1.600-2.400 1.600-2.300-1.600-2.300 1.600-2.400-1.600L5 21.500z', '#C9D5FF') + P('M8 7h8v1.700H8zM8 10.700h8v1.700H8z', '#2447E0') + P('M8 14.400h4.500v1.700H8z', '#F2711C'),
    truck: R(1.5, 7, 12.5, 9.500, '#009E9A', 1.2) + P('M14.500 9.500h3.700c.5 0 1 .3 1.200.7l2.600 3.300c.3.300.5.700.5 1.100v2h-8z', '#5FD0CB') + P('M16 11h2.200l1.700 2.500H16z', '#E9FBFA') + O(6, 17.500, 2.600, '#23221C') + O(6, 17.500, 1, '#fff') + O(17.800, 17.500, 2.600, '#23221C') + O(17.800, 17.500, 1, '#fff'),
    cash: R(4, 5, 18, 11, '#7FCDBB', 1.8) + R(2, 8, 18, 11, '#00806A', 1.8) + O(11, 13.500, 3.200, '#D6F2EA') + O(5, 13.500, 1, '#7FCDBB') + O(17, 13.500, 1, '#7FCDBB'),
    chq: R(2, 5, 20, 14, '#FFD978', 1.8) + P('M2 6.800A1.800 1.800 0 0 1 3.800 5h16.400A1.800 1.800 0 0 1 22 6.800V8.500H2z', '#EFA000') + P('M4.500 11.500h8v1.500h-8z', '#A86E00') + S('M12.500 16.500c1-2.500 2 1 3-.5s1.500.8 4-.8', '#2447E0', 1.4),
    net: P('M4.500 11h15v9.500h-15z', '#FFA9CC') + P('M10 14h4v6.500h-4z', '#9A1753') + `<g transform="translate(3 4)">${awning(6, 3, 5.5, { c: '#E8468F', t: '#FFC2DA' })}</g>` + P('M3 3.500h18V5H3z', '#9A1753'),
    rep: R(3.5, 12, 4.5, 9, '#FFC21F', 1) + R(9.7, 7, 4.500, 14, '#E8468F', 1) + R(16, 3, 4.500, 18, '#7A4DF0', 1),
    upi: R(6, 2, 12, 20, '#2447E0', 2.5) + R(7.7, 4.5, 8.6, 13, '#E6ECFF', 1) + S('M9.800 11l1.600 1.600 2.800-3.200', '#2447E0', 1.7),
    more: R(3, 3, 8, 8, '#7F97FF', 2.5) + R(13, 3, 8, 8, '#FFC21F', 2.5) + R(3, 13, 8, 8, '#FF6B7F', 2.5) + R(13, 13, 8, 8, '#17160F', 2.5),
  }
  const pic = (k, s = 24) => `<svg class="pc" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true">${PIC[k]}</svg>`
  // ---- the green and the red tile ----
  const note = (x, y, r, c, d) => `<g transform="translate(${x} ${y}) rotate(${r})">${R(0, 0, 96, 50, c, 7)}${O(48, 25, 13, d)}${O(12, 25, 4, d)}${O(84, 25, 4, d)}</g>`
  const NOTES = svg(118, 100, '0 0 118 100', note(30, 44, -24, '#0A9078', '#00806A') + note(40, 36, -6, '#22A58C', '#0A9078') + note(56, 34, 12, '#48BCA5', '#22A58C'), ' class="art"')
  const mini = (x, y, s, a, b, c) => `<g transform="translate(${x} ${y}) scale(${s})">${R(7, 24, 50, 40, b, 0)}${R(8, 5, 48, 9, c, 2)}<g transform="translate(4 12)">${awning(7, 8, 9, { c, t: a })}</g>${R(25, 36, 14, 28, c, 1)}</g>`
  const STREET = svg(124, 100, '0 0 124 100', mini(4, 42, .74, '#F2707F', '#D01C36', '#B9142D') + mini(46, 28, .95, '#FF98A4', '#D01C36', '#B9142D') + mini(100, 42, .74, '#F2707F', '#D01C36', '#B9142D') + R(0, 88, 124, 2.5, '#B9142D'), ' class="art"')
  // ---- the four ways to fill a bill ----
  const wave = (n, x0, y, col) => Array.from({ length: n }, (_, i) => { const h = 14 + Math.abs(Math.sin(i * 1.7) * 34 + Math.sin(i * .6) * 22); return R(x0 + i * 13, f2(y - h / 2), 7, f2(h), col[i % col.length], 3.5) }).join('')
  const WAY = {
    speak: svg(230, 108, '0 0 230 108', wave(16, 12, 52, ['#FFFFFF', '#FFC21F', '#FF9EC6', '#8FE3DD'])),
    photo: svg(210, 122, '0 0 210 122', `<g transform="rotate(-6 120 80)">${R(62, 14, 118, 130, '#FFFEF7', 3)}${[40, 62, 84, 106].map(y => P(`M62 ${y}h118v1.500H62z`, '#CBD8EE')).join('')}${S('M76 33c6-8 12 4 18-2s8 3 14-1M150 33c2-6 6-6 8-1', '#1E2C7C', 2.6)}${S('M76 55c5-7 9 3 15-2s6 3 9 0M150 54c3-5 5-4 8 0', '#1E2C7C', 2.6)}${S('M76 77c6-8 13 4 20-2M150 77c2-6 6-5 9-1', '#1E2C7C', 2.6)}</g>${S('M44 34V16h18M184 16h18v18', '#17160F', 4)}`),
    msg: svg(220, 122, '0 0 220 122', P('M34 30a14 14 0 0 1 14-14h96a14 14 0 0 1 14 14v26a14 14 0 0 1-14 14H52L34 82z', '#FFFFFF') + [['blue', 48], ['amber', 82], ['pink', 116]].map(([t, x]) => at([t], x, 24, 28, 1)).join('') + P('M112 92a12 12 0 0 1 12-12h60a12 12 0 0 1 12 12v44H112z', '#8FE0C4') + P('M126 94h48v5h-48zM126 106h30v5h-30z', '#00806A', '.55')),
    type: svg(210, 122, '0 0 210 122', R(56, 18, 134, 120, '#FFFFFF', 9) + [38, 64, 90].map((y, i) => R(70, y, 16, 16, ['#7F97FF', '#FFC21F', '#8FE3DD'][i], 3) + R(94, y + 5, [46, 34, 54][i], 6, '#D7D3C9', 3) + R(160, y + 1, 18, 14, '#F3F2EE', 3)).join('') + S('M168 41v10', '#17160F', 2.4)),
  }
  // ---- the tempo that takes the bill away ----
  const road = hue => { const H = HUES[hue]; return `<div class="scene" style="background:${H.t}"><svg viewBox="0 -76 570 406" preserveAspectRatio="xMidYMax meet" role="img" aria-label="The cartons are on the tempo">${O(490, 6, 38, '#FFC21F')}${P('M58 62a13 13 0 0 1 2-25 19 19 0 0 1 35 3 12 12 0 0 1 3 22zM330 44a10 10 0 0 1 2-19 15 15 0 0 1 27 2 9 9 0 0 1 3 17z', '#FFFFFF', '.75')}${[[-178, 122, 48], [-120, 150, 44], [-66, 112, 52], [0, 132, 46], [40, 104, 52], [508, 128, 40], [540, 158, 30], [584, 110, 50], [644, 142, 44], [698, 120, 52]].map(([x, y, w]) => R(x, y, w, 262 - y, H.c, 0, '.2') + Array.from({ length: Math.floor((236 - y) / 26) }, (_, r) => [0, 1].map(c => x + 17 + c * 16 < x + w ? R(x + 9 + c * 16, y + 13 + r * 26, 8, 11, '#FFFFFF', 1, '.7') : '').join('')).join('')).join('')}${R(-700, 214, 1970, 48, H.c, 0, '.13')}${R(-700, 262, 1970, 68, '#23221C')}${R(-700, 256, 1970, 6, H.d, '.5')}${Array.from({ length: 15 }, (_, i) => R(-480 + i * 100, 302, 52, 4, '#FFFFFF', 2, '.45')).join('')}<g class="drv"><g transform="translate(92 66) scale(1.38)">${tempo(H, SPOTS)}</g></g></svg></div>` }
  // ---- eight small moments, 312 x 232 each. Each one plays once and stops on a picture that still tells the story ----
  const BG = ['#CFEFE4', '#DDE5FF', '#FFE1C9', '#E6DCFF', '#CDE9FF', '#FFD6E6', '#FFE49A', '#FFD0D3'], TINTS = ['#E7F7F2', '#EBF0FF', '#FFF0E4', '#F2ECFF', '#E4F3FF', '#FFE9F1', '#FFF3D3', '#FFE8EA']
  // what each one says, and the page that does the same thing
  const SAY = [
    ['A shop pays', 'The red amount turns green by itself.', 'owed'], ['A bill is made', 'Every line puts its cartons on the right tempo.', 'make'],
    ['The bill goes to the shop', 'Make it here, send it on WhatsApp.', 'make'], ['Stock is ordered', 'The empty places on the shelf fill up.', 'stock'],
    ['A photo is read', 'Handwriting becomes a clean bill.', 'scan:sale'], ['You speak, it writes', 'Say the order, and the items appear.', 'make:speak'],
    ['Good day', 'Everything is where you left it.', ''], ['You change your mind', 'Undo brings it straight back.', ''],
  ]
  const moments = (() => {
    const DOWN = 'cubic-bezier(.5,0,.9,.6)', UP = 'cubic-bezier(.2,.7,.4,1)', BACK = 'cubic-bezier(.3,1.6,.5,1)', LIN = 'linear', SOFT = 'cubic-bezier(.45,0,.25,1)'
    const BL = '#2447E0', INK = '#17160F'
    const txt = (x, y, t, z = 15, c = INK, w = 500, a = 'start') => `<text x="${x}" y="${y}" font-size="${z}" font-weight="${w}" fill="${c}" text-anchor="${a}" letter-spacing="-.2">${t}</text>`
    const tick = (x, y, r, c) => O(x, y, r, c) + S(`M${f2(x - r * .42)} ${f2(y + r * .04)}l${f2(r * .3)} ${f2(r * .32)} ${f2(r * .58)}-${f2(r * .66)}`, '#FFFFFF', f2(r * .2))
    const shop = (x, y, k, s = 1) => { const H = HUES[k]; return `<g transform="translate(${x} ${y}) scale(${s})">${R(3, 14, 38, 28, H.s)}${R(22, 25, 12, 17, H.d, 1.5, '.3')}${R(8, 25, 10, 9, H.t, 1)}${R(1, 4, 42, 8, H.d, 2)}<g transform="translate(-1 11)">${awning(6, 7.7, 10, H)}</g>${R(1, 41, 42, 2, H.d)}</g>` }
    const bill = (x, y, w, h, rows) => R(x, y, w, h, '#FFFFFF', 7) + R(x + 11, y + 12, w * .45, 7, INK, 3.5) + rows
    // --d lets a picture go on from where it was when the page is drawn again
    let n = 0, css = '.mv{animation-delay:var(--d,0s);animation-fill-mode:both;animation-timing-function:cubic-bezier(.3,.7,.3,1);transform-box:fill-box;transform-origin:center}'
    // keys: [second, css, easing to the next key]. The first and the last key are held to both ends
    const mv = (D, art, keys, o = '') => {
      const id = 'mo' + n++, T = D, pc = t => f2(t / T * 100) + '%'
      css += `@keyframes ${id}{${keys.map(([t, c, e], i) => `${i === 0 && t > 0 ? '0%,' : ''}${pc(t)}${i === keys.length - 1 && t < T ? ',100%' : ''}{${c}${e ? `;animation-timing-function:${e}` : ''}}`).join('')}}`
      return `<g class="mv" style="animation-name: ${id}; animation-duration: ${T}s${o ? `; transform-origin: ${o}` : ''}">${art}</g>`
    }
    const none = 'transform:none', gone = 'opacity:0', here = 'opacity:1'
    const pop = (D, t, art, o) => mv(D, art, [[t, 'transform:scale(0)', UP], [t + .24, 'transform:scale(1.18)'], [t + .42, none]], o), show = (D, t, art) => mv(D, art, [[t, gone], [t + .2, here]]), hide = (D, t, art) => mv(D, art, [[t, here], [t + .16, gone]])
    const rise = (D, t, art) => mv(D, art, [[t, 'transform:translateY(16px);opacity:0'], [t + .45, 'transform:none;opacity:1']])
    const list = []
    // 1. a shop pays: the coin lands on its row and the red amount turns green
    {
      const D = 3.4, L = 1.5, GR = '#00705C', RE = '#C8102E', row = (i, hue, w, a, b) => { const y = 22 + i * 64; return R(28, y, 256, 56, '#FFFFFF', 14) + shop(40, y + 6, hue) + R(98, y + 14, w, 8, INK, 4) + a(y) + b(y) }
      const open = y => `<circle cx="256" cy="${y + 28}" r="13" fill="none" stroke="#E0263F" stroke-width="2" stroke-dasharray="4 4.170"/>`
      const one = row(0, 'violet', 84, y => txt(98, y + 42, '₹8,200 received', 15, GR), y => tick(256, y + 28, 14, '#00806A'))
      const two = row(1, 'teal', 104, y => hide(D, L, txt(98, y + 42, '₹5,000 to come', 15, RE)) + show(D, L + .12, txt(98, y + 42, '₹5,000 received', 15, GR)), y => hide(D, L, open(y)) + pop(D, L + .08, tick(256, y + 28, 14, '#00806A')))
      const three = row(2, 'orange', 72, y => txt(98, y + 42, '₹3,600 to come', 15, RE), open)
      const coin = O(256, 116, 18, '#00664F') + O(256, 114.6, 17.5, '#12A37F') + O(256, 114.6, 13.5, '#0F8E6F') + txt(256, 121.200, '₹', 18, '#FFFFFF', 600, 'middle')
      list.push([rise(D, 0, one) + rise(D, .1, mv(D, two, [[L, none, UP], [L + .1, 'transform:translateY(5px)', UP], [L + .35, none]])) + rise(D, .2, three) + mv(D, coin, [[.7, 'transform:translateY(-190px);opacity:0', DOWN], [.78, 'transform:translateY(-185px);opacity:1', DOWN], [L, 'transform:none;opacity:1'], [L + .16, 'transform:scale(.7);opacity:0']]), 'Three shops. A coin falls on the middle one and its red amount turns green'])
    }
    // 2. a bill is made: every line of the bill sends its cartons to the tempo
    {
      const D = 5.2, tone = ['blue', 'pink', 'amber', 'leaf'], c = ['#3B66F5', '#EC5A9B', '#F2AE1C', '#74B52E'], to = [[121, 139], [153, 139], [185, 139], [137, 117]], at = i => 1 + i * .62
      const lines = tone.map((t, i) => mv(D, R(35, 58 + i * 19, 9, 9, c[i], 2.5) + R(50, 60 + i * 19, [40, 30, 44, 34][i], 5, '#C9CDDF', 2.5), [[at(i) - .18, 'opacity:0;transform:translateX(-8px)'], [at(i) + .1, 'opacity:1;transform:none']])).join('')
      const fly = to.map(([x, y], i) => { const a = at(i) + .06, dx = 40 - (x + 16), dy = 62 + i * 19 - (y + 9); return mv(D, mv(D, mv(D, cart(x, y, 26, 22, 7, tone[i], '', { edge: true }), [[a, 'transform:scale(.3);opacity:0'], [a + .05, 'transform:scale(.36);opacity:1'], [a + .45, 'transform:none;opacity:1']]), [[a, `transform:translateY(${dy}px)`, UP], [a + .26, `transform:translateY(${Math.min(dy, 0) - 26}px)`, DOWN], [a + .58, none]]), [[a, `transform:translateX(${dx}px)`, LIN], [a + .58, none]]) }).join('')
      const dip = to.flatMap((_, i) => [[at(i) + .62, none, UP], [at(i) + .7, 'transform:translateY(2.500px)', UP], [at(i) + .84, none]])
      const T = D, k = t => f2(t / T * 100) + '%'
      css += `.whk{animation:mow ${T}s var(--d,0s) both}@keyframes mow{0%{transform:rotate(-900deg);animation-timing-function:cubic-bezier(.2,.7,.3,1)}${k(.8)},${k(4)}{transform:none;animation-timing-function:${SOFT}}${k(5)},100%{transform:rotate(70deg)}}`
      const road = R(-1400, 180, 3200, 900, '#B9C6FB') + R(-1400, 180, 3200, 3, '#9BACF3') + Array.from({ length: 30 }, (_, i) => R(-1080 + i * 80, 212, 44, 4.5, '#FFFFFF', 2)).join('')
      const car = `<g transform="translate(109 111.800) scale(.6)">${tempo({ c: '#F2711C', d: '#8F3D05' }, [], 'whk')}</g>`
      list.push([road + rise(D, 0, bill(24, 28, 84, 116, lines) + pop(D, 3.55, tick(106, 142, 13, BL))) + mv(D, mv(D, fly + car, dip), [[0, 'transform:translateX(-420px)', 'cubic-bezier(.2,.7,.3,1)'], [.8, none, SOFT], [4, none, SOFT], [5, 'transform:translateX(13px)']]), 'A bill with four lines. Each line sends a carton to an orange tempo'])
    }
    // 3. the bill goes to the shop as a paper plane; two ticks when it is there
    {
      const D = 4, a = 1.2, b = 2.55, sheet = bill(24, 72, 76, 100, [94, 108, 122, 136].map((y, i) => R(35, y + 6, [48, 40, 52, 34][i], 5, '#D9CFC6', 2.5)).join('') + R(63, 156, 26, 7, BL, 3.5))
      const pt = t => { const u = 1 - t; return [u * u * u * 74 + 3 * u * u * t * 104 + 3 * u * t * t * 178 + t * t * t * 236, u * u * u * 112 + 3 * u * u * t * 22 + 3 * u * t * t * 8 + t * t * t * 62] }, N = 12
      const trail = Array.from({ length: 9 }, (_, i) => { const t = .2 + i * .077, [x, y] = pt(t); return show(D, a + (b - a) * t + .05, O(f2(x), f2(y), 2.6, '#E9964F')) }).join('')
      const plane = P('M-26 -4l54-24-17 50-12-18z', '#FFFFFF') + P('M-26 -4l25 8 29-32z', '#F3E9E0') + P('M-1 4l2 18 10-11.500z', '#D9BDA5')
      const steps = Array.from({ length: N + 1 }, (_, i) => { const t = i / N, [x, y] = pt(t), [p, q] = pt(Math.min(1, t + .02)), [r, s] = pt(Math.max(0, t - .02)), g = Math.atan2(q - s, p - r) * 57.3 + 28; return [a + (b - a) * t, `transform:translate(${f2(x)}px,${f2(y)}px) rotate(${f2(g)}deg) scale(${f2(1 - t * .35)});opacity:1`, LIN] })
      const fly = mv(D, `<g>${plane}</g>`, [[a - .12, `transform:translate(74px,112px) rotate(-20deg) scale(.5);opacity:0`], ...steps, [b + .12, 'transform:translate(240px,64px) scale(.3);opacity:0']], '0 0').replace('class="mv"', 'class="mv vb0"')
      const bub = `<g>${P('M205 34h76a11 11 0 0 1 11 11v26a11 11 0 0 1-11 11h-29l-9 10-9-10h-29a11 11 0 0 1-11-11V45a11 11 0 0 1 11-11z', '#FFFFFF')}${R(209, 45, 19, 26, '#FFF3E8', 3)}${R(213, 50, 9, 3, INK, 1.5)}${[56, 61].map(y => R(213, y, 11, 2.5, '#D9BDA5', 1)).join('')}${S('M242 58l7 7 14-15M256 62.500l3.500 2.500 14-15', '#1D8FE0', 3.4)}</g>`
      css += '.vb0{transform-box:view-box}'
      list.push([R(-1400, 192, 3200, 900, '#FFCFA8') + R(-1400, 192, 3200, 3, '#F0AF7C') + rise(D, 0, sheet) + mv(D, sheet, [[.65, 'transform:none;opacity:0'], [.7, 'transform:none;opacity:1', DOWN], [a - .05, 'transform:scale(.42,.3) rotate(-18deg);opacity:1'], [a + .02, 'transform:scale(.4,.28) rotate(-18deg);opacity:0']]) + trail + rise(D, .15, shop(197, 101, 'violet', 2.12)) + fly + pop(D, b + .02, bub, '50% 100%'), 'A bill folds into a paper plane, flies to a shop, and two ticks appear'])
    }
    // 4. stock is ordered: the empty places fill up
    {
      const D = 3.6, spot = Array.from({ length: 15 }, (_, i) => [40 + (i % 5) * 47, 46 + Math.floor(i / 5) * 58]), miss = [3, 4, 8, 9, 14], tone = ['blue', 'amber', 'pink', 'leaf', 'orange', 'teal', 'violet', 'sky']
      list.push([spot.map(([x, y], i) => { const k = miss.indexOf(i), a = .6 + k * .42, c = cart(x, y, 38, 34, 10, tone[(i * 3) % 8], '', { edge: true }); return k < 0 ? c : hide(D, a + .3, `<rect x="${x + 1}" y="${y + 1}" width="38" height="32" rx="3" fill="#FFFFFF" fill-opacity=".55" stroke="#7A5CD6" stroke-width="2" stroke-dasharray="5 4"/>`) + mv(D, c, [[a, 'opacity:0;transform:translateY(-46px)', DOWN], [a + .1, 'opacity:1;transform:translateY(-40px)', DOWN], [a + .32, 'opacity:1;transform:none', UP], [a + .42, 'opacity:1;transform:translateY(-5px)', DOWN], [a + .54, 'opacity:1;transform:none']]) }).join('') + [0, 1, 2].map(r => R(26, 80 + r * 58, 260, 7, '#8E74E8', 2) + R(26, 85 + r * 58, 260, 3, '#5E3FC4', 1)).join(''), 'Three shelves with cartons. The empty places fill up one after the other'])
    }
    // 5. a photo is read: a line goes down the paper and the handwriting becomes a clean bill
    {
      const D = 4.2, w = [92, 74, 86, 64, 80], hand = (x, y, v) => S(`M${x} ${y + 4}q8-9 14 0t13-2 12 3 14-5 11 6 ${v - 60} -3`, '#7E88A6', 2.6), at = y => 1.1 + (y - 22) / 190 * 1.9
      const rows = w.map((v, i) => { const y = 66 + i * 23, a = at(y); return hide(D, a, hand(96, y, v)) + mv(D, cart(96, y - 7, 14, 12, 4, ['blue', 'pink', 'amber', 'leaf', 'orange'][i], '', { tape: false }) + R(122, y - 2, v - 26, 7, '#AEB6D6', 3) + R(196, y - 2, 24, 7, INK, 3), [[a, 'opacity:0;transform:translateX(-8px)'], [a + .3, 'opacity:1;transform:none']]) }).join('')
      const sum = 188, end = R(92, 176, 128, 1.5, '#D8DEEE') + hide(D, at(sum), hand(150, sum, 66)) + show(D, at(sum), R(96, sum - 2, 38, 8, INK, 4) + R(182, sum - 3, 38, 10, BL, 4))
      const cor = S('M62 34V22a10 10 0 0 1 10-10h12M228 12h12a10 10 0 0 1 10 10v12M250 200v12a10 10 0 0 1-10 10h-12M84 222H72a10 10 0 0 1-10-10v-12', BL, 4)
      list.push([rise(D, 0, R(76, 22, 160, 190, '#FFFFFF', 8) + R(94, 36, 60, 9, INK, 4) + rows + end) + mv(D, cor, [[.35, 'opacity:0;transform:scale(1.16)'], [.7, 'opacity:1;transform:none'], [3.2, 'opacity:1;transform:none'], [3.45, 'opacity:0;transform:scale(1.05)']]) + mv(D, R(76, 22, 160, 190, '#FFFFFF', 8), [[.78, gone], [.84, 'opacity:.95'], [1.08, gone]]) + mv(D, R(66, 20, 180, 4, BL, 2) + R(66, -4, 180, 24, BL, 0, '.12'), [[1.1, 'opacity:0;transform:none', LIN], [1.18, 'opacity:1;transform:translateY(8px)', LIN], [2.95, 'opacity:1;transform:translateY(184px)', LIN], [3.08, 'opacity:0;transform:translateY(190px)']]) + pop(D, 3.3, tick(234, 208, 16, BL)), 'A handwritten paper. A blue line goes over it and it becomes a clean bill'])
    }
    // 6. you speak and the items appear
    {
      const D = 4.4, PK = '#E8468F', it = [['blue', '10 cases'], ['pink', '5 cases'], ['leaf', '20 cases']], hgt = (i, j) => .24 + .76 * Math.abs(Math.sin(i * 2.1 + j * 1.7 + i * j * .6))
      const bars = [0, 1, 2, 3, 4].map(i => mv(D, R(126 + i * 9, 94, 5, 44, PK, 2.5), [...Array.from({ length: 19 }, (_, j) => [.2 + j * .18, `transform:scaleY(${f2(hgt(i, j))})`, 'ease-in-out']), [3.8, 'transform:scaleY(.16)']])).join('')
      const ring = mv(D, `<circle cx="72" cy="116" r="35" fill="none" stroke="${PK}" stroke-width="3"/>`, [0, 1, 2].flatMap(i => [[.2 + i * 1.15, 'transform:none;opacity:.8', UP], [1.3 + i * 1.15, 'transform:scale(1.42);opacity:0', 'step-end']]))
      const chips = it.map(([t, s], i) => { const y = 38 + i * 56; return mv(D, R(182, y, 114, 46, '#FFFFFF', 13) + cart(193, y + 13, 23, 20, 6.5, t, '', { edge: true }) + txt(230, y + 29, s, 14), [[1 + i * .95, 'opacity:0;transform:translateX(-30px) scale(.8)', BACK], [1.42 + i * .95, 'opacity:1;transform:none']]) }).join('')
      list.push([ring + O(72, 116, 35, PK) + `<g transform="translate(55.500 99.500) scale(1.38)">${S('M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3M6 11v1a6 6 0 0 0 12 0v-1M12 18v3', '#FFFFFF', 2)}</g>` + bars + chips, 'A microphone. While somebody speaks, three items appear next to it'])
    }
    // 7. our three boxes hop in turn: a greeting, and also what moves while something loads
    {
      const D = 3.2, bx = [['#FFC21F', 118, 122, 0], ['#FF8FB8', 160, 122, 1], ['#7D97FF', 139, 82, 2]].map(([c, x, y, i]) => { const u = i === 2 ? 15 : 13, t = [.75, 2].map(s => s + i * .2); return mv(D, R(x, y, 36, 36, c, 7), t.flatMap(a => [[a, none], [a + .1, 'transform:scale(1.12,.84)', UP], [a + .28, `transform:translateY(-${u}px)`, DOWN], [a + .46, none, UP], [a + .54, 'transform:scale(1.09,.89)'], [a + .68, none]]), '50% 100%') }).join('')
      list.push([mv(D, O(156, 116, 98, '#FFD15C'), [[0, 'transform:scale(.4);opacity:0', UP], [.6, 'transform:none;opacity:1']]) + mv(D, R(96, 56, 120, 120, INK, 30) + bx, [[.1, 'transform:scale(.6);opacity:0', BACK], [.6, 'transform:none;opacity:1']]), 'The three boxes of our logo hop one after the other'])
    }
    // 8. a mistake: it slides away, and Undo brings it straight back
    {
      const D = 4.8, row = (y, t, s) => R(30, y, 252, 54, '#FFFFFF', 14) + cart(46, y + 16, 25, 22, 7, t, '', { edge: true }) + txt(94, y + 32, s, 15) + S(`M248 ${y + 22}l10 10M258 ${y + 22}l-10 10`, '#8A877C', 2), tap = (x, y) => `transform:translate(${x}px,${y}px)`
      const pill = R(58, 164, 196, 44, INK, 13), back = 2.75
      const f = mv(D, O(0, 0, 13, BL, '.35') + O(0, 0, 7, BL), [[.35, tap(300, 226) + ';opacity:0', SOFT], [.5, tap(296, 215) + ';opacity:1', SOFT], [.95, tap(253, 115)], [1.05, tap(253, 115) + ' scale(.7)'], [1.2, tap(253, 115)], [1.75, tap(253, 115), SOFT], [2.4, tap(218, 186)], [2.55, tap(218, 186) + ' scale(.7)'], [2.7, tap(218, 186) + ';opacity:1', SOFT], [3.3, tap(292, 226) + ';opacity:0']], '0 0').replace('class="mv"', 'class="mv vb0"')
      list.push([rise(D, 0, row(24, 'blue', '10 cases')) + rise(D, .1, mv(D, row(88, 'amber', '12 cases'), [[1.15, 'transform:none;opacity:1', DOWN], [1.5, 'transform:translateX(-120px);opacity:0'], [back, 'transform:translateX(-120px);opacity:0', UP], [back + .32, 'transform:translateX(8px);opacity:1'], [back + .5, 'transform:none;opacity:1']])) + mv(D, pill + hide(D, back - .06, txt(78, 191, 'Taken out', 15, '#FFFFFF') + R(184, 170, 64, 32, '#45433A', 8) + txt(216, 191, 'Undo', 15, '#FFFFFF', 500, 'middle')) + show(D, back + .1, txt(78, 191, 'It is back', 15, '#FFFFFF') + S('M218 187l6 6 13-14', '#FFFFFF', 3)), [[1.4, 'opacity:0;transform:translateY(18px)'], [1.75, 'opacity:1;transform:none']]) + f, 'An item is taken out of a list by mistake, and Undo brings it back'])
    }
    return { css, n: list.length, draw: (i, sec = 0) => `<svg class="mo m${i}" style="--d:-${f2(sec)}s" viewBox="0 0 312 232" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${list[i][1]}">${list[i][0]}</svg>` }
  })()
  // shapes that are used many times, and the movements, are put on the page once
  const st = document.createElement('style'), df = document.createElement('div'); st.textContent = moments.css; document.head.append(st)
  df.innerHTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${Object.entries(HUES).map(([k, H]) => `<symbol id="s-${k}" viewBox="0 0 64 64">${shopArt(H)}</symbol><symbol id="a-${k}" viewBox="0 0 280 40" preserveAspectRatio="none">${awning(14, 20, 28, H)}</symbol>`).join('')}</svg>`; document.body.append(df.firstChild)
  return { HUES, TONE, BG, TINTS, SAY, P, O, R, S, svg, item, pile, cart, shop, awn, bigShop, tempo, truck, pic, NOTES, STREET, WAY, road, moments }
})()
