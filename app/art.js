// The drawings for the log in page and for Home, made from plain shapes. No product and no brand is drawn: an item is a carton in its colour.
// The other pages use letters and line icons only.
const ART = (() => {
  // each delivery route has its own colour: c strong, t light, s very light, d dark for text
  const HUES = {
    orange: { c: '#CF8865', t: '#F6E6DA', s: '#FCF2EB', d: '#7A4D37' }, teal: { c: '#5C9693', t: '#D6ECEA', s: '#EAF7F5', d: '#355A58' }, violet: { c: '#756BAD', t: '#DBD6ED', s: '#F2F0FA', d: '#46427F' }, pink: { c: '#BE738E', t: '#F4DBE5', s: '#FCF0F4', d: '#813F55' }, amber: { c: '#D5AA70', t: '#F4EAD3', s: '#FAF5E9', d: '#6D5536' },
    leaf: { c: '#7D9E62', t: '#E3EDD7', s: '#F4F7EE', d: '#4A6039' }, plum: { c: '#935E8B', t: '#E5D2E2', s: '#F8EFF7', d: '#5C3355' }, kraft: { c: '#A78668', t: '#EADFD1', s: '#F8F3ED', d: '#5E4831' },
  }
  const f2 = v => +(+v).toFixed(2)
  const P = (d, f, o = '') => `<path d="${d}" fill="${f}"${o ? ` opacity="${o}"` : ''}/>`
  const O = (x, y, r, f, o = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${o ? ` opacity="${o}"` : ''}/>`
  const R = (x, y, w, h, f, r = 0, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${o ? ` opacity="${o}"` : ''}/>`
  const S = (d, c, w = 2) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
  // ---- cartons ----
  const TONE = { blue: ['#4B79B1', '#9EBADF', '#2C598E'], sky: ['#73AACA', '#BAD9E9', '#517D99'], teal: ['#629D99', '#A9D3D0', '#436E6B'], leaf: ['#88AC6C', '#C7DCAE', '#617E4C'], amber: ['#DAB578', '#EBE1CA', '#AB8A59'], orange: ['#D38F6A', '#EAC6AC', '#A76A4D'], pink: ['#C87C99', '#EAC0D0', '#9F5671'], plum: ['#935E8B', '#CEAEC9', '#683E61'], violet: ['#7D72B4', '#C2B7E3', '#57508F'], kraft: ['#BDA082', '#DDC9B2', '#907559'] }
  // x, y is the top left corner of the front; d is how deep it looks
  const cart = (x, y, w, h, d, t, { tape = true, edge = false } = {}) => { const [m, l, k] = TONE[t] || t, u = f2(d * .7), a = f2(w * .19), c = f2(x + w / 2 - a / 2); return P(`M${f2(x)} ${f2(y)}h${f2(w)}v${f2(h)}h-${f2(w)}z`, m) + P(`M${f2(x + w)} ${f2(y)}l${d}-${u}v${f2(h)}l-${d} ${u}z`, k) + P(`M${f2(x)} ${f2(y)}l${d}-${u}h${f2(w)}l-${d} ${u}z`, l) + (tape ? P(`M${c} ${f2(y)}l${d}-${u}h${a}l-${d} ${u}v${f2(h * .24)}h-${a}z`, '#FFFFFF', '.62') : '') + (edge ? `<path d="M${f2(x)} ${f2(y + h)}v-${f2(h)}h${f2(w)}v${f2(h)}M${f2(x + w)} ${f2(y)}l${d}-${u}" fill="none" stroke="${k}" stroke-width="${f2(Math.max(1, w * .035))}" stroke-linejoin="round"/>` : '') }
  const svg = (w, h, vb, art, x = '') => `<svg width="${w}" height="${h}" viewBox="${vb}" aria-hidden="true"${x}>${art}</svg>`
  const item = ([t], w = 40) => svg(w, f2(w * 1.05), '0 24 64 56', cart(2, 26, 48, 50, 12, t))
  // a pile of cartons, bottom row first
  const pile = (n, t, { per = 3, w = 27, h = 21, d = 7, x = '' } = {}) => {
    const rows = Math.max(1, Math.ceil(n / per)), W = per * w + d, H = f2(rows * h + d * .7 + 1), at = i => { const r = Math.floor(i / per), c = Math.min(per, n - r * per); return [(W - d - c * w) / 2 + (i % per) * w, H - 1 - (r + 1) * h] }
    let out = ''
    for (let i = 0; i < n; i++) { const [x, y] = at(i); let hid = false; for (let j = i + 1; j < n; j++) { const [a, b] = at(j); if (Math.abs(b - (y - h)) < 1 && Math.abs(a - x) < w * .9) hid = true } out += cart(x, y, w, h, d, t, { tape: !hid, edge: true }) }
    return svg(W, H, `0 0 ${W} ${H}`, out, x)
  }
  // ---- shops ----
  const awning = (n, w, h, H, y = 0, first = 0) => Array.from({ length: n }, (_, i) => P(`M${i * w} ${y}h${w}v${h}a${w / 2} ${w / 2} 0 0 1-${w} 0z`, (i + first) % 2 ? H.t : H.c)).join('')
  // ---- tempos, 300 x 150, wheels on y 146 ----
  const CART = [['#D4AF8D', '#E6CEB3', '#B48E6D'], ['#87ACD8', '#BACFE8', '#638CBD'], ['#EACC94', '#EFE5CE', '#C8A873'], ['#E5ADBF', '#ECD1DA', '#C7899C'], ['#A0CDC6', '#C7E3DF', '#7DADA4']]
  const box = (x, y, k = 0, w = 34, h = 26) => { const [m, l, d] = CART[k % 5]; return P(`M${x} ${y}h${w}v${h}h-${w}z`, m) + P(`M${x} ${y}h${w}v5h-${w}z`, l) + P(`M${x + w / 2 - 4} ${y}h8v${h * .46}h-8z`, d) }
  const tempo = (H, load = [], wheel = 'wh') => load.map(b => box(...b)).join('') + P('M10 72h178v52H10z', H.c) + P('M10 72h178v6H10z', H.d, '.5') + [40, 70, 100, 130, 160].map(x => P(`M${x - 1.5} 82h3v36h-3z`, H.d, '.35')).join('') + P('M194 34a6 6 0 0 1 6-6h44c4 0 7 2 9 5l22 41 14 7a8 8 0 0 1 5 7v36H194z', H.c) + P('M206 40h34c3 0 5 1 6 4l15 30H206z', '#E5F0F8') + P('M206 40h16l-14 34h-2zM238 40l-13 34h7l11.500-31z', '#fff', '.55') + P('M194 80h3v44h-3zM262 80h2.500v42h-2.500z', H.d, '.4') + R(246, 86, 11, 3.5, H.d, 1.7) + P('M286 90h9v11h-9a4 4 0 0 1-4-4v-3a4 4 0 0 1 4-4z', '#EEE7D0') + P('M4 124h294v8H4z', '#2A3835') + [52, 246].map(x => `<g class="${wheel}" style="transform-origin: ${x}px 128px">` + O(x, 128, 19, '#2A3835') + O(x, 128, 9, '#CFD9D4') + O(x, 128, 3, '#2A3835') + P(`M${x - 1} 120h2v5h-2zM${x - 1} 131h2v5h-2zM${x - 8} 127h5v2h-5zM${x + 3} 127h5v2h-5z`, '#848C88') + '</g>').join('')
  const SPOTS = [[16, 46, 0], [52, 46, 1], [88, 46, 3], [124, 46, 4], [34, 20, 2], [70, 20, 3], [106, 20, 0]]
  // n: how many cartons are still on it, up to 7
  const truck = (hue, n = 4, w = 112) => svg(w, f2(w * 146 / 300), '0 6 300 146', tempo(HUES[hue], SPOTS.slice(0, n), 'x'), ' class="trk"')
  // ---- the green and the red tile ----
  const note = (x, y, r, c, d) => `<g transform="translate(${x} ${y}) rotate(${r})">${R(0, 0, 96, 50, c, 7)}${O(48, 25, 13, d)}${O(12, 25, 4, d)}${O(84, 25, 4, d)}</g>`
  const NOTES = svg(118, 100, '0 0 118 100', note(30, 44, -24, '#53887A', '#499971') + note(40, 36, -6, '#639C8D', '#53887A') + note(56, 34, 12, '#7BB2A5', '#639C8D'), ' class="art"')
  const mini = (x, y, s, a, b, c) => `<g transform="translate(${x} ${y}) scale(${s})">${R(7, 24, 50, 40, b, 0)}${R(8, 5, 48, 9, c, 2)}<g transform="translate(4 12)">${awning(7, 8, 9, { c, t: a })}</g>${R(25, 36, 14, 28, c, 1)}</g>`
  const STREET = svg(162, 100, '0 0 162 100', mini(4, 42, .74, '#D1888D', '#A14B48', '#8E3835') + mini(46, 28, .95, '#E3A8AD', '#A14B48', '#8E3835') + mini(100, 42, .74, '#D1888D', '#A14B48', '#8E3835') + R(0, 88, 148, 2.5, '#8E3835'), ' class="art"')
  // ---- eight small moments, 312 x 232 each. Each one plays once and stops on a picture that still tells the story ----
  const BG = ['#DBEDE6', '#DEE8F5', '#F6E5D8', '#E6E0F4', '#D9E8F5', '#F4DDE6', '#EFE7D0', '#F0D5D6'], TINTS = ['#EBF6F2', '#EDF0FB', '#FBF3EC', '#F2EFFA', '#EBF3FA', '#FAEDF2', '#FBF5E3', '#F9ECED']
  // what each one says, and the page that does the same thing
  const SAY = [
    ['A shop pays', 'The red amount turns green by itself.', 'owed'], ['A bill is made', 'Every line puts its cartons on the right tempo.', 'make'],
    ['The bill goes to the shop', 'Make it here, send it on WhatsApp.', 'make'], ['Stock is ordered', 'The empty places on the shelf fill up.', 'stock'],
    ['A photo is read', 'Handwriting becomes a clean bill.', 'scan:sale'], ['You speak, it writes', 'Say the order, and the items appear.', 'make:speak'],
    ['Good day', 'Everything is where you left it.', ''], ['You change your mind', 'Undo brings it straight back.', ''],
  ]
  const moments = (() => {
    const DOWN = 'cubic-bezier(.5,0,.9,.6)', UP = 'cubic-bezier(.2,.7,.4,1)', BACK = 'cubic-bezier(.3,1.6,.5,1)', LIN = 'linear', SOFT = 'cubic-bezier(.45,0,.25,1)'
    const BL = '#2F5C94', INK = '#1E2C29'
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
      const D = 3.4, L = 1.5, GR = '#3F6A5E', RE = '#9A3D39', row = (i, hue, w, a, b) => { const y = 22 + i * 64; return R(28, y, 256, 56, '#FFFFFF', 14) + shop(40, y + 6, hue) + R(98, y + 14, w, 8, INK, 4) + a(y) + b(y) }
      const open = y => `<circle cx="256" cy="${y + 28}" r="13" fill="none" stroke="#A14B48" stroke-width="2" stroke-dasharray="4 4.170"/>`
      const one = row(0, 'violet', 84, y => txt(98, y + 42, '₹8,200 received', 15, GR), y => tick(256, y + 28, 14, '#499971'))
      const two = row(1, 'teal', 104, y => hide(D, L, txt(98, y + 42, '₹5,000 to come', 15, RE)) + show(D, L + .12, txt(98, y + 42, '₹5,000 received', 15, GR)), y => hide(D, L, open(y)) + pop(D, L + .08, tick(256, y + 28, 14, '#499971')))
      const three = row(2, 'orange', 72, y => txt(98, y + 42, '₹3,600 to come', 15, RE), open)
      const coin = O(256, 116, 18, '#396153') + O(256, 114.6, 17.5, '#5F9985') + O(256, 114.6, 13.5, '#528674') + txt(256, 121.200, '₹', 18, '#FFFFFF', 600, 'middle')
      list.push([rise(D, 0, one) + rise(D, .1, mv(D, two, [[L, none, UP], [L + .1, 'transform:translateY(5px)', UP], [L + .35, none]])) + rise(D, .2, three) + mv(D, coin, [[.7, 'transform:translateY(-190px);opacity:0', DOWN], [.78, 'transform:translateY(-185px);opacity:1', DOWN], [L, 'transform:none;opacity:1'], [L + .16, 'transform:scale(.7);opacity:0']]), 'Three shops. A coin falls on the middle one and its red amount turns green'])
    }
    // 2. a bill is made: every line of the bill sends its cartons to the tempo
    {
      const D = 5.2, tone = ['blue', 'pink', 'amber', 'leaf'], c = ['#4B79B1', '#C87C99', '#DAB578', '#88AC6C'], to = [[121, 139], [153, 139], [185, 139], [137, 117]], at = i => 1 + i * .62
      const lines = tone.map((t, i) => mv(D, R(35, 58 + i * 19, 9, 9, c[i], 2.5) + R(50, 60 + i * 19, [40, 30, 44, 34][i], 5, '#CACCD7', 2.5), [[at(i) - .18, 'opacity:0;transform:translateX(-8px)'], [at(i) + .1, 'opacity:1;transform:none']])).join('')
      const fly = to.map(([x, y], i) => { const a = at(i) + .06, dx = 40 - (x + 16), dy = 62 + i * 19 - (y + 9); return mv(D, mv(D, mv(D, cart(x, y, 26, 22, 7, tone[i], '', { edge: true }), [[a, 'transform:scale(.3);opacity:0'], [a + .05, 'transform:scale(.36);opacity:1'], [a + .45, 'transform:none;opacity:1']]), [[a, `transform:translateY(${dy}px)`, UP], [a + .26, `transform:translateY(${Math.min(dy, 0) - 26}px)`, DOWN], [a + .58, none]]), [[a, `transform:translateX(${dx}px)`, LIN], [a + .58, none]]) }).join('')
      const dip = to.flatMap((_, i) => [[at(i) + .62, none, UP], [at(i) + .7, 'transform:translateY(2.500px)', UP], [at(i) + .84, none]])
      const T = D, k = t => f2(t / T * 100) + '%'
      css += `.whk{animation:mow ${T}s var(--d,0s) both}@keyframes mow{0%{transform:rotate(-900deg);animation-timing-function:cubic-bezier(.2,.7,.3,1)}${k(.8)},${k(4)}{transform:none;animation-timing-function:${SOFT}}${k(5)},100%{transform:rotate(70deg)}}`
      const road = R(-1400, 180, 3200, 900, '#B6CAE4') + R(-1400, 180, 3200, 3, '#98B2D5') + Array.from({ length: 30 }, (_, i) => R(-1080 + i * 80, 212, 44, 4.5, '#FFFFFF', 2)).join('')
      const car = `<g transform="translate(109 111.800) scale(.6)">${tempo({ c: '#CF8865', d: '#7A4D37' }, [], 'whk')}</g>`
      list.push([road + rise(D, 0, bill(24, 28, 84, 116, lines) + pop(D, 3.55, tick(106, 142, 13, BL))) + mv(D, mv(D, fly + car, dip), [[0, 'transform:translateX(-420px)', 'cubic-bezier(.2,.7,.3,1)'], [.8, none, SOFT], [4, none, SOFT], [5, 'transform:translateX(13px)']]), 'A bill with four lines. Each line sends a carton to an orange tempo'])
    }
    // 3. the bill goes to the shop as a paper plane; two ticks when it is there
    {
      const D = 4, a = 1.2, b = 2.55, sheet = bill(24, 72, 76, 100, [94, 108, 122, 136].map((y, i) => R(35, y + 6, [48, 40, 52, 34][i], 5, '#CAD4CF', 2.5)).join('') + R(63, 156, 26, 7, BL, 3.5))
      const pt = t => { const u = 1 - t; return [u * u * u * 74 + 3 * u * u * t * 104 + 3 * u * t * t * 178 + t * t * t * 236, u * u * u * 112 + 3 * u * u * t * 22 + 3 * u * t * t * 8 + t * t * t * 62] }, N = 12
      const trail = Array.from({ length: 9 }, (_, i) => { const t = .2 + i * .077, [x, y] = pt(t); return show(D, a + (b - a) * t + .05, O(f2(x), f2(y), 2.6, '#CFA17D')) }).join('')
      const plane = P('M-26 -4l54-24-17 50-12-18z', '#FFFFFF') + P('M-26 -4l25 8 29-32z', '#F1EAE3') + P('M-1 4l2 18 10-11.500z', '#CFBFB2')
      const steps = Array.from({ length: N + 1 }, (_, i) => { const t = i / N, [x, y] = pt(t), [p, q] = pt(Math.min(1, t + .02)), [r, s] = pt(Math.max(0, t - .02)), g = Math.atan2(q - s, p - r) * 57.3 + 28; return [a + (b - a) * t, `transform:translate(${f2(x)}px,${f2(y)}px) rotate(${f2(g)}deg) scale(${f2(1 - t * .35)});opacity:1`, LIN] })
      const fly = mv(D, `<g>${plane}</g>`, [[a - .12, `transform:translate(74px,112px) rotate(-20deg) scale(.5);opacity:0`], ...steps, [b + .12, 'transform:translate(240px,64px) scale(.3);opacity:0']], '0 0').replace('class="mv"', 'class="mv vb0"')
      const bub = `<g>${P('M205 34h76a11 11 0 0 1 11 11v26a11 11 0 0 1-11 11h-29l-9 10-9-10h-29a11 11 0 0 1-11-11V45a11 11 0 0 1 11-11z', '#FFFFFF')}${R(209, 45, 19, 26, '#FCF4EC', 3)}${R(213, 50, 9, 3, INK, 1.5)}${[56, 61].map(y => R(213, y, 11, 2.5, '#CFBFB2', 1)).join('')}${S('M242 58l7 7 14-15M256 62.500l3.500 2.500 14-15', '#5C8FBB', 3.4)}</g>`
      css += '.vb0{transform-box:view-box}'
      list.push([R(-1400, 192, 3200, 900, '#E9D4C4') + R(-1400, 192, 3200, 3, '#DBB69B') + rise(D, 0, sheet) + mv(D, sheet, [[.65, 'transform:none;opacity:0'], [.7, 'transform:none;opacity:1', DOWN], [a - .05, 'transform:scale(.42,.3) rotate(-18deg);opacity:1'], [a + .02, 'transform:scale(.4,.28) rotate(-18deg);opacity:0']]) + trail + rise(D, .15, shop(197, 101, 'violet', 2.12)) + fly + pop(D, b + .02, bub, '50% 100%'), 'A bill folds into a paper plane, flies to a shop, and two ticks appear'])
    }
    // 4. stock is ordered: the empty places fill up
    {
      const D = 3.6, spot = Array.from({ length: 15 }, (_, i) => [40 + (i % 5) * 47, 46 + Math.floor(i / 5) * 58]), miss = [3, 4, 8, 9, 14], tone = ['blue', 'amber', 'pink', 'leaf', 'orange', 'teal', 'violet', 'sky']
      list.push([spot.map(([x, y], i) => { const k = miss.indexOf(i), a = .6 + k * .42, c = cart(x, y, 38, 34, 10, tone[(i * 3) % 8], '', { edge: true }); return k < 0 ? c : hide(D, a + .3, `<rect x="${x + 1}" y="${y + 1}" width="38" height="32" rx="3" fill="#FFFFFF" fill-opacity=".55" stroke="#776CAD" stroke-width="2" stroke-dasharray="5 4"/>`) + mv(D, c, [[a, 'opacity:0;transform:translateY(-46px)', DOWN], [a + .1, 'opacity:1;transform:translateY(-40px)', DOWN], [a + .32, 'opacity:1;transform:none', UP], [a + .42, 'opacity:1;transform:translateY(-5px)', DOWN], [a + .54, 'opacity:1;transform:none']]) }).join('') + [0, 1, 2].map(r => R(26, 80 + r * 58, 260, 7, '#8C81C0', 2) + R(26, 85 + r * 58, 260, 3, '#5C5594', 1)).join(''), 'Three shelves with cartons. The empty places fill up one after the other'])
    }
    // 5. a photo is read: a line goes down the paper and the handwriting becomes a clean bill
    {
      const D = 4.2, w = [92, 74, 86, 64, 80], hand = (x, y, v) => S(`M${x} ${y + 4}q8-9 14 0t13-2 12 3 14-5 11 6 ${v - 60} -3`, '#7F8A99', 2.6), at = y => 1.1 + (y - 22) / 190 * 1.9
      const rows = w.map((v, i) => { const y = 66 + i * 23, a = at(y); return hide(D, a, hand(96, y, v)) + mv(D, cart(96, y - 7, 14, 12, 4, ['blue', 'pink', 'amber', 'leaf', 'orange'][i], '', { tape: false }) + R(122, y - 2, v - 26, 7, '#B2B6C8', 3) + R(196, y - 2, 24, 7, INK, 3), [[a, 'opacity:0;transform:translateX(-8px)'], [a + .3, 'opacity:1;transform:none']]) }).join('')
      const sum = 188, end = R(92, 176, 128, 1.5, '#DAE0E8') + hide(D, at(sum), hand(150, sum, 66)) + show(D, at(sum), R(96, sum - 2, 38, 8, INK, 4) + R(182, sum - 3, 38, 10, BL, 4))
      const cor = S('M62 34V22a10 10 0 0 1 10-10h12M228 12h12a10 10 0 0 1 10 10v12M250 200v12a10 10 0 0 1-10 10h-12M84 222H72a10 10 0 0 1-10-10v-12', BL, 4)
      list.push([rise(D, 0, R(76, 22, 160, 190, '#FFFFFF', 8) + R(94, 36, 60, 9, INK, 4) + rows + end) + mv(D, cor, [[.35, 'opacity:0;transform:scale(1.16)'], [.7, 'opacity:1;transform:none'], [3.2, 'opacity:1;transform:none'], [3.45, 'opacity:0;transform:scale(1.05)']]) + mv(D, R(76, 22, 160, 190, '#FFFFFF', 8), [[.78, gone], [.84, 'opacity:.95'], [1.08, gone]]) + mv(D, R(66, 20, 180, 4, BL, 2) + R(66, -4, 180, 24, BL, 0, '.12'), [[1.1, 'opacity:0;transform:none', LIN], [1.18, 'opacity:1;transform:translateY(8px)', LIN], [2.95, 'opacity:1;transform:translateY(184px)', LIN], [3.08, 'opacity:0;transform:translateY(190px)']]) + pop(D, 3.3, tick(234, 208, 16, BL)), 'A handwritten paper. A blue line goes over it and it becomes a clean bill'])
    }
    // 6. you speak and the items appear
    {
      const D = 4.4, PK = '#BE738E', it = [['blue', '10 cases'], ['pink', '5 cases'], ['leaf', '20 cases']], hgt = (i, j) => .24 + .76 * Math.abs(Math.sin(i * 2.1 + j * 1.7 + i * j * .6))
      const bars = [0, 1, 2, 3, 4].map(i => mv(D, R(126 + i * 9, 94, 5, 44, PK, 2.5), [...Array.from({ length: 19 }, (_, j) => [.2 + j * .18, `transform:scaleY(${f2(hgt(i, j))})`, 'ease-in-out']), [3.8, 'transform:scaleY(.16)']])).join('')
      const ring = mv(D, `<circle cx="72" cy="116" r="35" fill="none" stroke="${PK}" stroke-width="3"/>`, [0, 1, 2].flatMap(i => [[.2 + i * 1.15, 'transform:none;opacity:.8', UP], [1.3 + i * 1.15, 'transform:scale(1.42);opacity:0', 'step-end']]))
      const chips = it.map(([t, s], i) => { const y = 38 + i * 56; return mv(D, R(182, y, 114, 46, '#FFFFFF', 13) + cart(193, y + 13, 23, 20, 6.5, t, '', { edge: true }) + txt(230, y + 29, s, 14), [[1 + i * .95, 'opacity:0;transform:translateX(-30px) scale(.8)', BACK], [1.42 + i * .95, 'opacity:1;transform:none']]) }).join('')
      list.push([ring + O(72, 116, 35, PK) + `<g transform="translate(55.500 99.500) scale(1.38)">${S('M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3M6 11v1a6 6 0 0 0 12 0v-1M12 18v3', '#FFFFFF', 2)}</g>` + bars + chips, 'A microphone. While somebody speaks, three items appear next to it'])
    }
    // 7. our three boxes hop in turn: a greeting, and also what moves while something loads
    {
      const D = 3.2, bx = [['#DDB565', 118, 122, 0], ['#E2A2B7', 160, 122, 1], ['#7AA2D5', 139, 82, 2]].map(([c, x, y, i]) => { const u = i === 2 ? 15 : 13, t = [.75, 2].map(s => s + i * .2); return mv(D, R(x, y, 36, 36, c, 7), t.flatMap(a => [[a, none], [a + .1, 'transform:scale(1.12,.84)', UP], [a + .28, `transform:translateY(-${u}px)`, DOWN], [a + .46, none, UP], [a + .54, 'transform:scale(1.09,.89)'], [a + .68, none]]), '50% 100%') }).join('')
      list.push([mv(D, O(156, 116, 98, '#EDD499'), [[0, 'transform:scale(.4);opacity:0', UP], [.6, 'transform:none;opacity:1']]) + mv(D, R(96, 56, 120, 120, INK, 30) + bx, [[.1, 'transform:scale(.6);opacity:0', BACK], [.6, 'transform:none;opacity:1']]), 'The three boxes of our logo hop one after the other'])
    }
    // 8. a mistake: it slides away, and Undo brings it straight back
    {
      const D = 4.8, row = (y, t, s) => R(30, y, 252, 54, '#FFFFFF', 14) + cart(46, y + 16, 25, 22, 7, t, '', { edge: true }) + txt(94, y + 32, s, 15) + S(`M248 ${y + 22}l10 10M258 ${y + 22}l-10 10`, '#818985', 2), tap = (x, y) => `transform:translate(${x}px,${y}px)`
      const pill = R(58, 164, 196, 44, INK, 13), back = 2.75
      const f = mv(D, O(0, 0, 13, BL, '.35') + O(0, 0, 7, BL), [[.35, tap(300, 226) + ';opacity:0', SOFT], [.5, tap(296, 215) + ';opacity:1', SOFT], [.95, tap(253, 115)], [1.05, tap(253, 115) + ' scale(.7)'], [1.2, tap(253, 115)], [1.75, tap(253, 115), SOFT], [2.4, tap(218, 186)], [2.55, tap(218, 186) + ' scale(.7)'], [2.7, tap(218, 186) + ';opacity:1', SOFT], [3.3, tap(292, 226) + ';opacity:0']], '0 0').replace('class="mv"', 'class="mv vb0"')
      list.push([rise(D, 0, row(24, 'blue', '10 cases')) + rise(D, .1, mv(D, row(88, 'amber', '12 cases'), [[1.15, 'transform:none;opacity:1', DOWN], [1.5, 'transform:translateX(-120px);opacity:0'], [back, 'transform:translateX(-120px);opacity:0', UP], [back + .32, 'transform:translateX(8px);opacity:1'], [back + .5, 'transform:none;opacity:1']])) + mv(D, pill + hide(D, back - .06, txt(78, 191, 'Taken out', 15, '#FFFFFF') + R(184, 170, 64, 32, '#3D4541', 8) + txt(216, 191, 'Undo', 15, '#FFFFFF', 500, 'middle')) + show(D, back + .1, txt(78, 191, 'It is back', 15, '#FFFFFF') + S('M218 187l6 6 13-14', '#FFFFFF', 3)), [[1.4, 'opacity:0;transform:translateY(18px)'], [1.75, 'opacity:1;transform:none']]) + f, 'An item is taken out of a list by mistake, and Undo brings it back'])
    }
    return { css, n: list.length, draw: (i, sec = 0) => `<svg class="mo m${i}" style="--d:-${f2(sec)}s" viewBox="0 0 312 232" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${list[i][1]}">${list[i][0]}</svg>` }
  })()
  // the movements are put on the page once
  const st = document.createElement('style'); st.textContent = moments.css; document.head.append(st)
  return { HUES, TONE, BG, TINTS, SAY, svg, item, pile, truck, NOTES, STREET, moments }
})()
