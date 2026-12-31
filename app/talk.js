// Turns words into an order: what somebody says, or a message a distributor wrote.
// English, Hindi and Gujarati, in their own letters or in English letters. Everything here runs on this device.
const TALK = (() => {
  // ---- letters: Hindi and Gujarati are laid out the same way, so one table does both ----
  const CON = { क: 'k', ख: 'kh', ग: 'g', घ: 'gh', ङ: 'n', च: 'ch', छ: 'chh', ज: 'j', झ: 'jh', ञ: 'n', ट: 't', ठ: 'th', ड: 'd', ढ: 'dh', ण: 'n', त: 't', थ: 'th', द: 'd', ध: 'dh', न: 'n', प: 'p', फ: 'f', ब: 'b', भ: 'bh', म: 'm', य: 'y', र: 'r', ल: 'l', ळ: 'l', व: 'v', श: 'sh', ष: 'sh', स: 's', ह: 'h' }
  const VOW = { अ: 'a', आ: 'a', इ: 'i', ई: 'i', उ: 'u', ऊ: 'u', ऋ: 'ri', ऍ: 'e', ए: 'e', ऐ: 'ai', ऑ: 'o', ओ: 'o', औ: 'au' }, MAT = { 'ा': 'a', 'ि': 'i', 'ी': 'i', 'ु': 'u', 'ू': 'u', 'ृ': 'ri', 'ॅ': 'e', 'े': 'e', 'ै': 'ai', 'ॉ': 'o', 'ो': 'o', 'ौ': 'au' }
  const deva = t => t.replace(/[\u0A80-\u0AFF]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x180)).normalize('NFD')
  function latin(w) {
    const s = [...deva(w)]; let out = ''
    s.forEach((c, i) => {
      const n = s[i + 1] === '\u093C' ? s[i + 2] : s[i + 1]
      if (CON[c]) out += (s[i + 1] === '\u093C' && (c === 'ड' || c === 'ढ') ? 'r' : CON[c]) + (n && !MAT[n] && n !== '\u094D' ? 'a' : '')
      else if (VOW[c]) out += VOW[c]; else if (MAT[c]) out += MAT[c]; else if (c === '\u0902' || c === '\u0901') out += 'n'; else if (/[\u0966-\u096F]/.test(c)) out += c.charCodeAt(0) - 0x966; else if (!/[\u093C\u094D\u0903]/.test(c)) out += c
    })
    return out.toLowerCase()
  }
  // the same sound written in different ways becomes the same word; "bones" also drops the vowels
  const sound = w => w.replace(/ph/g, 'f').replace(/chh?/g, '#').replace(/ck/g, 'k').replace(/c(?=[eiy])/g, 's').replace(/[cq]/g, 'k').replace(/#/g, 'c').replace(/x/g, 'ks').replace(/wh/g, 'v').replace(/w/g, 'v').replace(/z/g, 'j').replace(/sh/g, 's').replace(/([kgbdj])h/g, '$1').replace(/ee|ii/g, 'i').replace(/oo|uu/g, 'u').replace(/aa/g, 'a').replace(/(.)\1/g, '$1').replace(/(?<=.)h$/, '')
  const bones = w => { const s = sound(w).replace(/th/g, 't').replace(/(?<=.)h/g, ''); return s[0] + s.slice(1).replace(/[aeiouy]/g, '').replace(/(.)\1/g, '$1') }

  // ---- numbers in words ----
  const list = (t, from = 1) => { const m = {}; t.split(' ').forEach((w, i) => w.split('/').forEach(x => { if (x !== '-') m[sound(x)] = from + i })); return m }
  const EN = { ...list('one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'), [sound('thirty')]: 30, [sound('forty')]: 40, [sound('fifty')]: 50, [sound('sixty')]: 60, [sound('seventy')]: 70, [sound('eighty')]: 80, [sound('ninety')]: 90, [sound('hundred')]: 100, [sound('dozen')]: 12, [sound('darjan')]: 12 }
  const HI = { ...list('ek do teen chaar paanch chhe/che/chhah/cheh saat aath nau/no das gyarah barah terah chaudah pandrah solah satrah/satra atharah/athara unnis bees ikkis bais/baees teis/teees chaubis/chobis pachees chhabbis sattais atthais untis/unatis tees ikattis/ikatis battis taintis/tentis chauntis/chautis paintis/pentis chhattis saintis/sentis adtis/artis untalis/unchalis chalis iktalis bayalis taintalis/tentalis chauvalis/chavalis paintalis/pentalis chhiyalis saintalis/sentalis adtalis/artalis unchas pachas'), [sound('pachpan')]: 55, sath: 60, [sound('sattar')]: 70, [sound('pachattar')]: 75, [sound('pachhattar')]: 75, [sound('assi')]: 80, [sound('nabbe')]: 90, [sound('sau')]: 100, dedh: 1.5, ded: 1.5, [sound('dhai')]: 2.5 }
  const GU = { ...list('ek be tran/tan char panch chha/chh/che sat/saat ath/aath nav das agiyar/agyar bar/baar ter/teer chaud pandar sol/sola sattar adhar ognis/ogni/oganis vis/vees ekvis bavis trevis/tevis chovis pachis chhavis/chavis satyavis/sattavis athyavis/aththavis/atthavis ogantris tris ekatris batris tetris chotris/chotrees patris/pantris chhatris sadatris adatris oganchalis/ogunchalis chalis ektalis betalis tetalis chumalis pistalis chhetalis sudtalis adtalis oganpachas pachas'), sath: 60, saith: 60, [sound('sitter')]: 70, [sound('ensi')]: 80, [sound('nevu')]: 90, nevun: 90, so: 100, [sound('dodh')]: 1.5, [sound('adhi')]: 2.5 }
  // in a message written in English letters these could be an ordinary word, so they do not count as Gujarati numbers there
  const RISKY = new Set(['be', 'bar', 'ter', 'sol', 'sola', 'so', 'nav', 'tan', 'sat', 'satar', 'c', 'ce'].map(sound))
  const mixed = { ...Object.fromEntries(Object.entries(GU).filter(([k]) => !RISKY.has(k))), ...HI, ...EN }

  const set = t => new Set(t.split(' ')), has = (s, w) => s.has(w) || s.has(sound(w))
  const words = t => { const s = set(t); [...s].forEach(w => s.add(sound(w))); return s }
  const UNIT = words('peti petti peta case cases cs box boxes carton cartons ctn kartun khokha khokhu dabba dabbe dabbo dibba dibbe bori bag bags'), PIECE = words('pcs pc piece pieces pis nang nag tukda tukde packet packets')
  const SIZE = /^(\d+(?:\.\d+)?)(kg|kgs|kilo|g|gm|gms|gram|grams|ml|l|ltr|litre|liter)$/, SIZEW = set('kg kgs kilo g gm gms gram grams graam ml l ltr litre liter')
  const GONE = words('hata hatao hatado hatade nikal nikaal nikalo nikaldo remove delete cancel cut kadhi kadho kaadhi nahi nai mat radd'), MORE = words('more extra add badha badhao jodo jod vadhare vadharo umero plus'), AND = words('aur and ane tatha or evam pachi phir fir'), VERB = words('kar kari karo de bhej bhejo mokal dal daal likh laga lagao bana rakh nikal hata badha jod kam')
  const TODAY = words('today aaj aaje abhi atyare'), NEXT = words('tomorrow kal kale kaale aavtikale avtikale'), NOTQ = words('rupaye rupees rupaya rupiya rupya rs baje vagye tarikh date taarikh din days divas'), IDLE = words('subah savare savar shaam sanje sanj dopahar bapore bhai ben saheb bhejna bhejo bhej bhejdo bhejdena moklo mokli mokaljo moklavo dena dejo joiye chahiye chaiye please send give order me hume mane mujhe hello namaste ok okay haan theek monday tuesday wednesday thursday friday saturday sunday somvar mangalvar budhvar guruvar shukravar shanivar ravivar paisa paise payment'), SAME = { namak: 'salt', nimak: 'salt', mithu: 'salt', mithun: 'salt', chai: 'tea', cha: 'tea', chay: 'tea', chaa: 'tea', sabun: 'soap', sabu: 'soap', haldar: 'haldi', haladar: 'haldi', hardar: 'haldi', tuver: 'toor', tuvar: 'toor', arhar: 'toor', kofi: 'coffee' }
  const FIRM = set('agency agencies traders trader trading distributors distributor sales enterprise enterprises marketing co company and the stores store')
  const apart = t => t.toLowerCase().split(/[^a-z0-9]+/).filter(w => w.length > 1 && !/\d/.test(w)), sizeOf = t => (t.toLowerCase().match(/(\d+(?:\.\d+)?)\s*(kg|g|ml|l)\b/) || []).slice(1).join('')
  // how surely a heard word is a word we know
  const close = (w, k) => { if (w === k) return 1; const a = sound(w), b = sound(k); if (a === b) return .98; const x = bones(w), y = bones(k), d = dist(a, b); if (x === y && (x.length > 2 || d <= (x.length > 1 ? 2 : 0))) return .94 - d * .02; if (w.length > 2 && k.length > 3 && b.startsWith(a)) return .9; return Math.min(a.length, b.length) > 4 && d <= 1 ? .85 : 0 }

  // lang: 'hi', 'gu' or 'en' when it was spoken in a chosen language, '' for a written message. usual: what this shop takes, [item, cases]
  function read(text, S, { lang = '', usual = [], short = s => s.name } = {}) {
    const book = new Map(), add = (w, id) => (book.get(w) || book.set(w, new Set()).get(w)).add(id)
    S.skus.forEach(s => [...apart(s.name), ...apart(short(s))].forEach(w => w.length > 2 && add(w, s.id))); const known = [...book.keys()]
    const T = [...text.matchAll(/[\p{L}\p{M}\p{N}]+(?:\.\d+)?|[^\s]/gu)].flatMap(m => {
      const raw = m[0], g = /[\u0A80-\u0AFF]/.test(raw), w = latin(raw), at = m.index, one = { raw, w, at, end: at + raw.length, g }, cut = w.match(/^(\d+)([a-z]+)$/); if (!cut || SIZE.test(w)) return [one]
      return [{ ...one, w: cut[1], end: at + cut[1].length }, { ...one, w: cut[2], at: at + cut[1].length }]
    })
    const numOf = t => /^\d+$/.test(t.w) ? +t.w : (t.g || lang === 'gu' ? { ...EN, ...HI, ...GU } : lang ? { ...EN, ...HI } : mixed)[sound(t.w)]
    // what each word is
    T.forEach((t, i) => {
      const p = T[i - 1], n = T[i + 1]; if (!/[\p{L}\p{N}]/u.test(t.w)) { t.k = /[,;.\n+&]/.test(t.w) ? 'cut' : ''; return }
      if (SIZE.test(t.w)) { t.k = 'size'; const m = t.w.match(SIZE); t.v = m[1] + (/^k/.test(m[2]) ? 'kg' : m[2][0] === 'g' ? 'g' : m[2] === 'ml' ? 'ml' : 'l'); return }
      if (/^\d+$/.test(t.w) && n && SIZEW.has(n.w)) { t.k = 'size'; t.v = t.w + (/^k/.test(n.w) ? 'kg' : n.w[0] === 'g' ? 'g' : n.w === 'ml' ? 'ml' : 'l'); n.k = 'size'; n.v = ''; return } if (t.k === 'size') return
      const v = numOf(t), two = sound(t.w) === 'do' && !/^\d/.test(t.w)
      if (v && !(two && (!n || p && has(VERB, p.w) || p?.k === 'num')) && !(p?.k === 'item' && book.has(t.w) && !((t.g || lang === 'gu') && n && !numOf(n) && /\p{L}/u.test(n.w)))) { t.k = 'num'; t.v = v; return }
      const same = SAME[t.w] || SAME[sound(t.w)], runs = p?.k === 'item' && book.has(t.w) && [...book.get(t.w)].some(id => p.ids.has(id)) // "plus" in Clinic Plus is part of the name
      if (!runs) {
      if (has(UNIT, t.w) && p?.k === 'num') { t.k = 'unit'; return } if (has(PIECE, t.w) && p?.k === 'num') { t.k = 'unit'; t.pcs = 1; return }
      if (has(NOTQ, t.w)) { t.k = 'notq'; return } if (has(TODAY, t.w) || has(NEXT, t.w)) { t.k = 'when'; t.v = has(TODAY, t.w) ? 'today' : 'next'; return } if (has(GONE, t.w)) { t.k = 'gone'; return } if (has(AND, t.w)) { t.k = 'and'; return } if (has(MORE, t.w)) { t.k = 'more'; return }
      if (has(IDLE, t.w)) return t.idle = 1
      }
      const best = same && book.has(same) ? { w: same, c: 1 } : t.w.length < 3 ? null : known.map(w => ({ w, c: close(t.w, w) })).sort((a, b) => b.c - a.c)[0]
      if (best?.c >= .82) { t.k = 'item'; t.ids = new Set(known.filter(w => w === best.w || close(t.w, w) >= best.c - .001).flatMap(w => [...book.get(w)])); t.word = best.w; t.c = best.c; return }
      // two words that are one word in the list: "max fresh"
      if (n && /\p{L}/u.test(n.w)) { const j = known.find(w => w.length > 5 && close(t.w + n.w, w) >= .9); if (j) { t.k = n.k = 'item'; t.ids = n.ids = new Set(book.get(j)); t.word = n.word = j; t.c = n.c = .95 } }
    })
    // which shop
    let party = '', top = 0
    S.agencies.forEach(a => { const N = apart(a.name).filter(w => !FIRM.has(w)); if (!N.length) return
      for (let i = 0; i + N.length <= T.length; i++) { const c = N.map((w, j) => T[i + j].k === 'num' && /^\d/.test(T[i + j].w) ? 0 : close(T[i + j].w, w)), m = Math.min(...c) + N.length * .01; if (Math.min(...c) >= (N.join('').length < 4 ? .98 : .84) && m > top && (T[i].k !== 'item' || Math.min(...c) >= T[i].c)) { top = m; party = a.id; T.forEach(t => { if (t.k === 'shop') { t.k = t.was; if (t.k !== 'item') delete t.k } }); N.forEach((_, j) => { const t = T[i + j]; t.was = t.k; t.k = 'shop' }) } } })
    T.forEach((t, i) => { if (t.k === 'shop') for (let j = i + 1; j < T.length && (FIRM.has(T[j].w) || /^(ko|ne|ka|ki|na|bhai|from|for)$/.test(T[j].w)) && !T[j].k; j++) T[j].k = 'shop' })
    // hundreds: "do sau bees" is 220
    for (let i = 0; i < T.length; i++) if (T[i].k === 'num' && !/^\d/.test(T[i].w)) { let j = i, v = T[i].v; if (T[j + 1]?.k === 'num' && T[j + 1].v === 100 && v < 100) { v *= 100; j++ } if (v >= 100 && T[j + 1]?.k === 'num' && T[j + 1].v < 100 && !/^\d/.test(T[j + 1].w) && T[j + 2]?.k !== 'item' === false) { v += T[j + 1].v; j++ } else if (v >= 20 && v < 100 && v % 10 === 0 && T[j + 1]?.k === 'num' && T[j + 1].v < 10 && EN[sound(T[i].w)] && EN[sound(T[j + 1].w)]) { v += T[j + 1].v; j++ } if (j > i) { T[i].v = v; for (let k = i + 1; k <= j; k++) { T[k].k = 'part'; T[k].of = i } } }
    // numbers and items, in the order they were said
    const E = []; let g = null
    T.forEach((t, i) => {
      if (t.k === 'item') { const both = g && new Set([...g.ids].filter(x => t.ids.has(x))); if (g && both.size) { g.ids = both; g.words.add(t.word); g.t.push(i) } else { if (g && t.ids.size > 1 && T[i - 1].k === 'item' && g.ids.size === 1) return g.t.push(i); E.push(g = { item: 1, ids: t.ids, words: new Set([t.word]), t: [i], size: '' }) } }
      else if (t.k === 'size') { if (g) { g.size ||= t.v; g.t.push(i) } }
      else if (t.k === 'num') { const nx = T.slice(i + 1).find(x => x.k !== 'part'); if (nx?.k !== 'notq' && T[i - 1]?.raw !== '₹' && Number.isInteger(t.v) && t.v < 1e4) E.push({ num: t.v, t: [i, ...T.flatMap((x, j) => x.k === 'part' && x.of === i ? [j] : [])] }); g = null }
      else if (t.k === 'unit') { const l = E[E.length - 1]; if (l?.num) { l.t.push(i); l.pcs = t.pcs } }
      else if (t.k === 'part') return
      else if (t.k === 'cut' || t.k === 'and' || t.k === 'gone' || t.k === 'more') { E.push({ [t.k]: 1, t: [i] }); g = null } else if (t.k) g = null; else if (t.w.length > 3) g = null
    })
    // a number with words we do not know beside it: nothing may get lost, so it is asked about
    const odd = j => T[j] && !T[j].k && !T[j].idle && T[j].w.length > 2 && /\p{L}/u.test(T[j].w), stray = e => { let a = Math.max(...e.t) + 1, b = a; while (odd(b)) b++; if (a === b) { b = Math.min(...e.t); a = b; while (odd(a - 1)) a-- } if (b > a) items.push({ ids: new Set(), words: new Set(), t: Array.from({ length: b - a }, (_, i) => a + i), q: e }) }
    // inside one part of the sentence the number stands either before every item or after every item
    const items = []; let seg = []
    const flush = end => { const first = seg.find(e => e.item || e.num), X = seg.filter(e => e.item || e.num); X.forEach((e, i) => { if (!e.item) return; const a = X[i - 1], b = X[i + 1], q = first?.num ? (a?.num && !a.used ? a : b?.num && !X[i + 2]?.item ? b : null) : (b?.num ? b : a?.num && !a.used ? a : null); if (q) q.used = 1; e.q = q }); X.forEach(e => { if (e.item) items.push(e); else if (!e.used) stray(e) }); if (end) X.forEach(e => e.item && end(e)); seg = [] }
    E.forEach((e, i) => { if (e.cut) flush(); else if (e.and) { const later = E.slice(i + 1).some(x => x.item || x.num); if (later) flush(); else seg.forEach(x => { if (x.item) x.plus = 1 }) } else if (e.gone) flush(x => x.del = 1); else if (e.more) seg.forEach(x => { if (x.item) x.plus = 1 }), E.slice(i + 1, i + 4).forEach(x => { if (x.item) x.plus = 1 }); else seg.push(e) }); flush()
    const mine = new Map(usual)
    const out = items.map(e => {
      let ids = [...e.ids]; const all = ids.map(id => S.skus.find(s => s.id === id)); let hit = all
      if (e.size) { const z = all.filter(s => sizeOf(s.name) === e.size); if (z.length) hit = z }
      // what they said is the whole short name of one item
      if (hit.length > 1) { const x = hit.filter(s => { const w = new Set(apart(short(s))); return w.size === e.words.size && [...e.words].every(y => w.has(y)) }); if (x.length === 1) hit = x }
      if (hit.length > 1) { const u = hit.filter(s => mine.has(s.id)); if (u.length === 1) hit = u }
      e.t.concat(e.q?.t || []).forEach(j => T[j].it = e); const o = { sku: hit.length === 1 ? hit[0].id : '', like: hit.map(s => s.id), name: e.t.map(j => T[j].raw).join(' '), qty: e.q ? e.q.num : 0, ...(e.q?.pcs ? { pcs: 1 } : {}), ...(e.del ? { del: 1 } : {}), ...(e.plus ? { more: 1 } : {}) }; e.out = o; return o
    })
    // the text again, cut into the parts that were understood and the rest
    const when = T.filter(t => t.k === 'when').at(-1)?.v || '', parts = []; let pos = 0
    const push = (t, k, o) => { const l = parts[parts.length - 1]; if (l && l.k === k && l.o === o) l.t += t; else parts.push({ t, k, o }) }
    T.forEach(t => { const k = t.it ? 'item' : t.k === 'shop' ? 'shop' : t.k === 'when' ? 'when' : '', o = t.it?.out, l = parts[parts.length - 1], gap = text.slice(pos, t.at); if (gap) l && l.k === k && l.o === o ? l.t += gap : push(gap, ''); push(text.slice(t.at, t.end), k, o); pos = t.end }); if (pos < text.length) push(text.slice(pos), '')
    return { party, items: out, when, parts }
  }
  // puts what was understood on the bill. L: [{ sku, qty, like?, name? }]
  function put(L, items, usual = []) {
    L = L.map(l => ({ ...l })); const mine = new Map(usual)
    items.forEach(x => {
      const on = L.find(l => x.sku ? l.sku === x.sku : l.sku && x.like.includes(l.sku)); if (x.del) { if (on) L.splice(L.indexOf(on), 1); return }
      if (on) { on.qty = x.more ? on.qty + (x.qty || 1) : x.qty || on.qty; if (x.qty) delete on.guess; return }
      L.push({ sku: x.sku, qty: x.qty || mine.get(x.sku) || 1, ...(x.qty ? {} : { guess: 1 }), ...(x.pcs ? { pcs: 1 } : {}), ...(x.sku ? {} : { like: x.like.slice(0, 4), name: x.name }) })
    }); return L
  }
  return { read, put, latin, sound }
})()
