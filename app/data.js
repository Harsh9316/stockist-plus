// Sample data and the sums that every screen uses. All parties, bills and rates here are made up.
const pad = n => String(n).padStart(2, '0')
const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())
const day = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d) }
const addDays = (s, n) => { const d = day(s); d.setDate(d.getDate() + n); return iso(d) }
const daysBetween = (a, b) => Math.round((day(b) - day(a)) / 864e5)
const todayIso = () => iso(new Date())
const sum = (a, f) => a.reduce((t, x) => t + f(x), 0)

const COMPANIES = [
  { id: 'hul', name: 'Hindustan Unilever', short: 'HUL', find: /hindustan\s*uni\s*lever/i },
  { id: 'tata', name: 'Tata Consumer Products', short: 'TATA', find: /tata\s*consumer/i },
  { id: 'colgate', name: 'Colgate-Palmolive India', short: 'Colgate', find: /colgate\W*palm/i },
]
// id, company, name, HSN, purchase rate per case, GST %, minimum stock in cases
const SKU_SEED = [
  ['H01', 'hul', 'Surf Excel Easy Wash 1kg', '3402', 1560, 18, 40], ['H02', 'hul', 'Rin Detergent Bar 250g', '3401', 980, 18, 35],
  ['H03', 'hul', 'Wheel Active Powder 1kg', '3402', 1140, 18, 40], ['H04', 'hul', 'Vim Dishwash Bar 300g', '3402', 1220, 18, 30],
  ['H05', 'hul', 'Lifebuoy Total Soap 125g', '3401', 1680, 5, 30], ['H06', 'hul', 'Lux Soft Glow Soap 100g', '3401', 1890, 5, 30],
  ['H07', 'hul', 'Clinic Plus Shampoo 175ml', '3305', 2150, 5, 20], ['H08', 'hul', 'Brooke Bond Red Label 500g', '0902', 2840, 5, 25],
  ['H09', 'hul', 'Kissan Mixed Fruit Jam 500g', '2007', 1760, 5, 15],
  ['T01', 'tata', 'Tata Salt Iodised 1kg', '2501', 610, 0, 60], ['T02', 'tata', 'Tata Tea Premium 500g', '0902', 2460, 5, 30],
  ['T03', 'tata', 'Tata Tea Gold 250g', '0902', 1980, 5, 25], ['T04', 'tata', 'Tata Sampann Toor Dal 1kg', '0713', 1720, 5, 25],
  ['T05', 'tata', 'Tata Sampann Haldi Powder 200g', '0910', 1340, 5, 15], ['T06', 'tata', 'Tata Coffee Grand 50g', '2101', 2210, 5, 12],
  ['C01', 'colgate', 'Colgate Strong Teeth 200g', '3306', 2380, 5, 35], ['C02', 'colgate', 'Colgate MaxFresh Red Gel 150g', '3306', 2120, 5, 25],
  ['C03', 'colgate', 'Colgate Total Paste 120g', '3306', 2560, 5, 15], ['C04', 'colgate', 'Colgate ZigZag Toothbrush', '9603', 1480, 5, 20],
  ['C05', 'colgate', 'Palmolive Aroma Shower Gel 250ml', '3401', 2940, 5, 10],
]
const AREAS = [
  ['Varachha', 'R1 Varachha–Katargam'], ['Katargam', 'R1 Varachha–Katargam'], ['Adajan', 'R2 Adajan–Rander'], ['Rander', 'R2 Adajan–Rander'],
  ['Udhna', 'R3 Udhna–Pandesara'], ['Bardoli', 'R4 Bardoli–Kamrej'], ['Kamrej', 'R4 Bardoli–Kamrej'], ['Olpad', 'R5 Olpad'],
]
const ROUTES = [...new Set(AREAS.map(a => a[1]))]
const VEHICLES = { [ROUTES[0]]: 'Tempo 1 · Mahesh', [ROUTES[1]]: 'Tempo 2 · Raju', [ROUTES[2]]: 'Tempo 3 · Imran', [ROUTES[3]]: 'Pickup 1 · Dinesh', [ROUTES[4]]: 'Pickup 2 · Kanti' }
// the first two digits of a GST number are the state
const STATES = { '01': 'Jammu and Kashmir', '02': 'Himachal Pradesh', '03': 'Punjab', '04': 'Chandigarh', '05': 'Uttarakhand', '06': 'Haryana', '07': 'Delhi', '08': 'Rajasthan', '09': 'Uttar Pradesh', 10: 'Bihar', 11: 'Sikkim', 12: 'Arunachal Pradesh', 13: 'Nagaland', 14: 'Manipur', 15: 'Mizoram', 16: 'Tripura', 17: 'Meghalaya', 18: 'Assam', 19: 'West Bengal', 20: 'Jharkhand', 21: 'Odisha', 22: 'Chhattisgarh', 23: 'Madhya Pradesh', 24: 'Gujarat', 26: 'Dadra and Nagar Haveli and Daman and Diu', 27: 'Maharashtra', 29: 'Karnataka', 30: 'Goa', 31: 'Lakshadweep', 32: 'Kerala', 33: 'Tamil Nadu', 34: 'Puducherry', 35: 'Andaman and Nicobar Islands', 36: 'Telangana', 37: 'Andhra Pradesh', 38: 'Ladakh' }
// the last character of a GST number is worked out from the other fourteen
const gstDigit = t => { const C = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'; let n = 0; for (let i = 0; i < 14; i++) { const p = C.indexOf(t[i]) * (i % 2 + 1); n += Math.floor(p / 36) + p % 36 } return C[(36 - n % 36) % 36] }
const COLLECTORS = ['Mahesh', 'Raju', 'Imran', 'Dinesh', 'Office counter']
const BANKS = ['SBI', 'HDFC Bank', 'Bank of Baroda', 'ICICI Bank', 'Axis Bank']
const AG_NAMES = ['Ambica Agency', 'Jay Traders', 'Krishna Distributors', 'Navkar Agency', 'Patidar Sales', 'Riddhi Enterprise', 'Sai Marketing', 'Umiya Trading Co', 'Balaji Agency', 'Gayatri Sales', 'Khodiyar Distributors', 'Mahavir Traders', 'New Star Agency', 'Om Enterprise', 'Parth Marketing', 'Royal Distributors', 'Shiv Shakti Agency', 'Tulsi Traders', 'Vardhman Sales', 'Welcome Agency', 'Yash Enterprise', 'Zenith Distributors']
const SHOP_A = ['Laxmi', 'Bhavani', 'Sardar', 'City', 'Apna', 'Nilkanth', 'Raj', 'Sagar', 'Vijay', 'Amul Chowk'], SHOP_B = ['Kirana', 'General Store', 'Provision', 'Super Mart', 'Stores']

const lineTotals = (lines, skus) => {
  const net = l => l.qty * l.rate - (l.disc || 0), taxable = sum(lines, net)
  const tax = sum(lines, l => net(l) * (l.gst ?? (skus.find(s => s.id === l.sku) || { gst: 0 }).gst) / 100)
  return { taxable: Math.round(taxable), tax: Math.round(tax), total: Math.round(taxable + tax), disc: Math.round(sum(lines, l => l.disc || 0)) }
}

// how the sample items look and what they are called where there is little room. An item that is not here gets both from its name
const LOOK = {
  H01: ['blue', 'SE', 'Surf Excel 1kg'], H02: ['sky', 'RB', 'Rin Bar 250g'], H03: ['leaf', 'WH', 'Wheel 1kg'], H04: ['amber', 'VB', 'Vim Bar 300g'], H05: ['orange', 'LB', 'Lifebuoy 125g'], H06: ['pink', 'LX', 'Lux Soap 100g'], H07: ['teal', 'CP', 'Clinic Plus 175ml'], H08: ['plum', 'RL', 'Red Label 500g'], H09: ['violet', 'KJ', 'Kissan Jam 500g'],
  T01: ['sky', 'TS', 'Tata Salt 1kg'], T02: ['leaf', 'TT', 'Tata Tea 500g'], T03: ['amber', 'TG', 'Tea Gold 250g'], T04: ['kraft', 'TD', 'Toor Dal 1kg'], T05: ['orange', 'HD', 'Haldi 200g'], T06: ['plum', 'CG', 'Coffee Grand 50g'],
  C01: ['orange', 'CO', 'Colgate 200g'], C02: ['blue', 'MF', 'MaxFresh 150g'], C03: ['teal', 'CT', 'Colgate Total 120g'], C04: ['violet', 'ZZ', 'ZigZag Brush'], C05: ['pink', 'PG', 'Palmolive Gel 250ml'],
}
const fyOf = d => (+d.slice(5, 7) > 3 ? +d.slice(0, 4) : d.slice(0, 4) - 1) + '-04', addMonths = (m, n) => { const d = new Date(+m.slice(0, 4), m.slice(5, 7) - 1 + n, 1); return d.getFullYear() + '-' + pad(d.getMonth() + 1) }
const monthList = (a, b) => { const L = []; for (let m = a; m <= b; m = addMonths(m, 1)) L.push(m); return L }
// goods go out on the next working day. Sunday is closed
const nextWork = d => { const x = addDays(d, 1); return day(x).getDay() ? x : addDays(x, 1) }
// October and November are the festival months
const SEASON = { '01': .9, '02': .87, '03': .97, '04': .84, '05': .9, '06': .78, '07': .82, '08': .97, '09': 1.03, 10: 1.28, 11: 1.12, 12: 1 }
// the months before the bills in this app begin, as totals only: [sold, cash, UPI, cheque]
function pastTotals(S) {
  let r = 4021; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647, got = {}, t = todayIso().slice(0, 7)
  S.bills.forEach(b => { const m = b.date.slice(0, 7); got[m] = (got[m] || 0) + b.total })
  const L = Object.keys(got).sort(), full = L.filter(m => m !== t && m !== L[0] || L.length < 3), base = sum(full, m => got[m] / SEASON[m.slice(5)]) / (full.length || 1), out = {}, now = fyOf(t + '-01')
  monthList(addMonths(now, -12), addMonths(L[0] || t, -1)).forEach(m => { const v = Math.round(base * SEASON[m.slice(5)] * (m < now ? .87 : .98) * (.96 + rnd() * .08)), c = Math.round(v * .31), u = Math.round(v * .35); out[m] = [v, c, u, v - c - u] })
  return out
}
// data saved by an earlier version of this page: keep every entry, add what is new
function grown(S) {
  if (!S.past) S.past = pastTotals(S)
  S.agencies.forEach(a => { if (/^98250 555\d\d$/.test(a.phone)) a.phone = a.phone.replace('98250', '00000') })
  // an old balance without a date is as old as the first bill
  ;[...S.agencies, ...S.companies].forEach(x => { if (x.opening && !x.openDate) x.openDate = S.bills[0]?.date || todayIso() })
  return S
}

function seedState() {
  let r = 20261; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647
  const pick = a => a[Math.floor(rnd() * a.length)], int = (a, b) => a + Math.floor(rnd() * (b - a + 1)), mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = int(0, i); [a[i], a[j]] = [a[j], a[i]] } return a }
  const today = todayIso(), start = [fyOf(today), addMonths(today.slice(0, 7), -2)].sort()[0] + '-01', open = d => day(d).getDay() || d === today, next = d => { do d = addDays(d, 1); while (!open(d)); return d }, prev = (() => { let d = addDays(today, -1); while (!open(d)) d = addDays(d, -1); return d })()
  const skus = SKU_SEED.map(([id, co, name, hsn, cost, gst, min]) => ({ id, co, name, hsn, cost, sale: Math.round(cost * 1.06), gst, min, opening: 0 }))
  // Numbers that start with 0 cannot be dialled, so no sample number belongs to anybody.
  const agencies = AG_NAMES.map((name, i) => {
    const [area, route] = AREAS[i % AREAS.length]
    const n = int(3, 6), shops = new Set(); while (shops.size < n) shops.add(pick(SHOP_A) + ' ' + pick(SHOP_B))
    return { id: 'A' + pad(i + 1), name, area, route, phone: '00000 555' + pad(i + 1), size: 0.5 + rnd() * 1.1, shops: [...shops] }
  })
  // Sample details. X is never used as the fourth letter of a PAN, so these GST numbers cannot belong to anyone. Two distributors are left incomplete on purpose.
  const WHO = ['Amit', 'Jignesh', 'Bhavesh', 'Nilesh', 'Paresh', 'Rakesh', 'Sunil', 'Vipul']
  const CREDIT_OF = i => [15, 21, 21, 30][i % 4]
  // what each one usually takes, on which days, and how soon they pay
  const HABIT = agencies.map((a, i) => { const top = i === 5 ? ['C01', 'H07', 'H08', 'C02'] : i === 3 ? ['H01', 'H04', 'H06', 'T02', 'H02', 'C01'] : mix(skus.map(s => s.id)).slice(0, int(4, 6)), late = { 4: [20, 46], 5: [10, 38], 3: [4, 26], 1: [6, 24], 7: [2, 20], 20: [0, 14], 17: [-2, 11], 10: [-4, 9], 2: [-6, 8], 21: [-8, 6], 13: [-8, 5], 0: [-8, 4] }[i]; return { wd: [1 + (i * 5 + 3) % 6, 1 + (i * 5) % 6].slice(0, i % 5 === 2 ? 1 : 2), top: top.map(id => [id, Math.max(2, Math.round(int(4, 10) * a.size))]), lag: late ? late.map(n => CREDIT_OF(i) + n) : [3, 12] } })
  agencies.forEach((a, i) => { Object.assign(a, { contact: WHO[i % WHO.length], state: '24', credit: CREDIT_OF(i), limit: 0, opening: 0 }); if (i === 1 || i === 17) return; const g = '24' + a.name.replace(/[^A-Z]/gi, '').slice(1, 4).toUpperCase() + 'X' + a.name[0] + '00' + pad(i + 1) + 'A1Z'; a.gstin = g + gstDigit(g); a.address = `Shop ${i + 3}, Main Road, ${a.area}, Surat`; a.pin = '395000' })
  const S = { v: 1, state: '24', business: 'Shree Superstockist', district: 'Surat district', seeded: today, companies: COMPANIES.map(({ id, name, short }) => ({ id, name, short })), skus, agencies, inward: [], bills: [], receipts: [], payouts: [] }
  let bn = 1200, rn = 800
  for (let d = start; d <= today; d = addDays(d, 1)) {
    if (!open(d)) continue
    const wd = day(d).getDay() || 4, L = mix(agencies.map((a, i) => i).filter(i => HABIT[i].wd.includes(wd) && (d === today || rnd() < .93))); if (d === today) L.length = Math.ceil(L.length * .55)
    L.forEach(i => {
      const a = agencies[i], h = HABIT[i], lines = h.top.filter(() => rnd() < .86).map(([id, q]) => [id, q * (.8 + rnd() * .4)]); if (rnd() < .4 || lines.length < 2) { const s = pick(skus); if (!lines.some(l => l[0] === s.id)) lines.push([s.id, int(2, 7) * a.size]) }
      const L2 = lines.map(([id, q]) => ({ sku: id, qty: Math.max(1, Math.round(q * SEASON[d.slice(5, 7)] * .86)), rate: skus.find(s => s.id === id).sale })), go = next(d) === prev && L.indexOf(i) % 2 ? today : next(d)
      const b = { id: 'B' + ++bn, no: 'SS/' + bn, ag: a.id, date: d, go, lines: L2, ...lineTotals(L2, skus), status: go < today ? 'Delivered' : go > today ? 'Pending' : ['Delivered', 'Out for delivery', 'Delivered', 'Loaded', 'Out for delivery', 'Pending'][S.bills.length % 6] }
      S.bills.push(b)
      const pd = addDays(d, int(...h.lag)); if (pd > today) return
      const m = rnd(), mode = m < .34 ? 'Cash' : m < .7 ? 'UPI' : 'Cheque'
      const x = { id: 'P' + ++rn, ag: a.id, date: pd, mode, amt: b.total }
      if (mode === 'Cash') x.by = pick(COLLECTORS)
      if (mode === 'UPI') x.ref = String(int(400000, 699999)) + String(int(100000, 999999))
      if (mode === 'Cheque') { const cd = addDays(pd, int(1, 15)); Object.assign(x, { chq: String(int(100000, 999999)), bank: pick(BANKS), chqDate: cd, remind: 1, chqStatus: 'In hand' }); if (addDays(cd, 2) < today) { x.chqStatus = rnd() < .03 ? 'Bounced' : 'Cleared'; x.closed = addDays(cd, 2) } }
      S.receipts.push(x)
    })
  }
  // today always has some collection, so the day sheet is not empty
  const early = S.bills.filter(b => b.date < addDays(today, -4)), paid = new Set(S.receipts.map(x => x.ag + x.amt))
  early.filter(b => !paid.has(b.ag + b.total)).slice(-4).forEach((b, i) => S.receipts.push({ id: 'P' + ++rn, ag: b.ag, date: today, amt: b.total, ...[{ mode: 'Cash', by: 'Mahesh' }, { mode: 'UPI', ref: '612045338817' }, { mode: 'Cheque', chq: '448210', bank: 'SBI', chqDate: addDays(today, 6), remind: 1, chqStatus: 'In hand' }, { mode: 'Cash', by: 'Raju' }][i] }))
  // weekly refill from each company: what went out in the last seven days
  let inn = 5100; const LOW = { H05: 18, T03: 14, C02: 22, T06: 9 }, out = {}; S.bills.forEach(b => b.lines.forEach(l => { const k = b.date + l.sku; out[k] = (out[k] || 0) + l.qty }))
  COMPANIES.forEach((c, ci) => {
    for (let d = addDays(start, 5 + ci); d <= today; d = addDays(d, 7)) {
      const week = Array.from({ length: 7 }, (_, i) => addDays(d, -i)), lines = skus.filter(s => s.co === c.id).map(s => ({ sku: s.id, rate: s.cost, qty: sum(week, w => out[w + s.id] || 0) })).filter(l => l.qty && rnd() > .04)
      if (lines.length) S.inward.push({ id: 'I' + ++inn, no: c.short.toUpperCase() + '/' + inn, co: c.id, date: d, due: addDays(d, 21), lines, src: 'Manual' })
    }
  })
  // opening stock: enough that no day ever went below zero. Four items came short with the last refill, so they are running out
  const moves = {}; [...S.inward.map(p => [p.date, 1, p]), ...S.bills.map(b => [b.date, -1, b])].sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] - b[1]).forEach(([, k, x]) => x.lines.forEach(l => (moves[l.sku] ||= []).push(k * l.qty)))
  skus.forEach(s => {
    let run = 0, low = 0; (moves[s.id] || []).forEach(q => { run += q; low = Math.min(low, run) })
    s.opening = -low + (LOW[s.id] ? 0 : int(Math.ceil(s.min * .9), s.min * 2)); let extra = LOW[s.id] ? run - low - LOW[s.id] : 0; if (extra < 0) s.opening -= extra
    for (const p of [...S.inward].reverse()) { if (extra <= 0) break; const l = p.lines.find(l => l.sku === s.id); if (!l) continue; const n = Math.min(extra, l.qty); extra -= n; l.qty -= n; if (!l.qty) p.lines.splice(p.lines.indexOf(l), 1) }
  })
  S.inward = S.inward.filter(p => p.lines.length)
  // paid 10 to 16 days later
  S.inward.forEach(p => {
    Object.assign(p, lineTotals(p.lines, skus)); const pay = addDays(p.date, int(10, 16)); if (pay > today) return
    const cd = addDays(pay, 7), cheque = rnd() < .6; S.payouts.push({ id: 'O' + p.id.slice(1), co: p.co, date: pay, amt: p.total, mode: cheque ? 'Cheque' : 'NEFT', ...(cheque ? { chq: String(int(100000, 999999)), bank: 'HDFC Bank', chqDate: cd, chqStatus: cd < today ? 'Cleared' : 'Issued', closed: cd < today ? cd : undefined } : { ref: 'N' + int(10000000, 99999999) }) })
  })
  // the reorder level follows how fast an item sells: about four working days
  const gone = {}, from = addDays(today, -28); S.bills.forEach(b => { if (b.date > from) b.lines.forEach(l => gone[l.sku] = (gone[l.sku] || 0) + l.qty) })
  stockRows(S).forEach(r => { const a = (gone[r.s.id] || 0) / 24, n = v => Math.ceil(v / 5) * 5; r.s.min = LOW[r.s.id] ? n(Math.max(a * 4, r.close * 1.35)) : Math.min(Math.floor(r.close * .8 / 5) * 5, n(a * 4)) })
  const due = agencyBalances(S); agencies.forEach((a, i) => { const d = due[i].due, big = Math.max(...S.bills.slice(-300).filter(b => b.ag === a.id).map(b => b.total), 0); a.limit = Math.max(3, Math.ceil((d * (i === 4 ? .97 : 1.12) + big * 1.3) / 1e5)) * 1e5 })
  S.past = pastTotals(S)
  return S
}

// ---- sums ----
const settled = x => x.mode !== 'Cheque' || x.chqStatus === 'Cleared'
const settledOn = x => x.mode === 'Cheque' ? (x.closed || x.chqDate) : x.date
function stockRows(S, from = '0000', to = '9999') {
  const m = Object.fromEntries(S.skus.map(s => [s.id, { s, open: s.opening, inn: 0, out: 0 }]))
  const add = (list, k) => list.forEach(x => x.lines.forEach(l => { const r = m[l.sku]; if (!r || x.date > to) return; if (x.date < from) r.open += k === 'inn' ? l.qty : -l.qty; else r[k] += l.qty }))
  add(S.inward, 'inn'); add(S.bills, 'out')
  return Object.values(m).map(r => ({ ...r, close: r.open + r.inn - r.out }))
}
// receivable: billed, less money that has actually arrived. Cheques in hand still count as receivable.
function agencyBalances(S) {
  const m = Object.fromEntries(S.agencies.map(a => [a.id, { a, billed: 0, got: 0, inHand: 0 }]))
  S.bills.forEach(b => m[b.ag].billed += b.total); S.agencies.forEach(a => m[a.id].billed += a.opening || 0)
  S.receipts.forEach(x => { if (settled(x)) m[x.ag].got += x.amt; else if (x.chqStatus !== 'Bounced') m[x.ag].inHand += x.amt })
  return Object.values(m).map(r => ({ ...r, due: r.billed - r.got }))
}
function companyBalances(S) {
  const m = Object.fromEntries(S.companies.map(c => [c.id, { c, bought: 0, paid: 0, issued: 0 }]))
  S.inward.forEach(p => m[p.co].bought += p.total); S.companies.forEach(c => m[c.id].bought += c.opening || 0)
  S.payouts.forEach(x => { if (settled(x)) m[x.co].paid += x.amt; else if (x.chqStatus !== 'Bounced') m[x.co].issued += x.amt })
  return Object.values(m).map(r => ({ ...r, due: r.bought - r.paid }))
}
// oldest bill first: what is still unpaid on each bill
function billDues(S) {
  const left = {}, out = {}; agencyBalances(S).forEach(r => { const o = r.a.opening || 0; left[r.a.id] = Math.max(0, r.got - o); out['open:' + r.a.id] = Math.max(0, o - r.got) }) // the old balance is paid off first
  ;[...S.bills].sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0).forEach(b => { const u = Math.max(0, Math.min(left[b.ag], b.total)); left[b.ag] -= u; out[b.id] = b.total - u })
  return out
}
// the same for company bills. A cheque already given counts as paid here, so nobody is told to pay twice.
function companyDues(S) {
  const left = {}, out = {}; companyBalances(S).forEach(r => { const o = r.c.opening || 0, p = r.paid + r.issued; left[r.c.id] = Math.max(0, p - o); out['open:' + r.c.id] = Math.max(0, o - p) })
  ;[...S.inward].sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0).forEach(b => { const u = Math.max(0, Math.min(left[b.co], b.total)); left[b.co] -= u; out[b.id] = b.total - u })
  return out
}
function ledger(S, kind, id) {
  const rows = kind === 'ag'
    ? [...S.bills.filter(b => b.ag === id).map(b => ({ id: b.id, date: b.date, what: 'Bill ' + b.no, dr: b.total, cr: 0 })), ...S.receipts.filter(x => x.ag === id && settled(x)).map(x => ({ id: x.id, date: settledOn(x), what: x.mode + (x.chq ? ' ' + x.chq + ' cleared' : x.by ? ', collected by ' + x.by : ' received'), dr: 0, cr: x.amt }))]
    : [...S.inward.filter(p => p.co === id).map(p => ({ date: p.date, what: 'Purchase ' + p.no, dr: 0, cr: p.total })), ...S.payouts.filter(x => x.co === id && settled(x)).map(x => ({ date: settledOn(x), what: x.mode + (x.chq ? ' ' + x.chq + ' cleared' : ' paid'), dr: x.amt, cr: 0 }))]
  const x = (kind === 'ag' ? S.agencies : S.companies).find(x => x.id === id); if (x?.opening) rows.unshift({ id: 'open', date: x.openDate, what: 'Old balance brought in', dr: kind === 'ag' ? x.opening : 0, cr: kind === 'ag' ? 0 : x.opening })
  let bal = 0
  return rows.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0).map(r => ({ ...r, bal: bal += kind === 'ag' ? r.dr - r.cr : r.cr - r.dr }))
}
// ---- what the numbers say ----
const PAYS = ['Cash', 'UPI', 'Cheque']
const goDay = b => b.go || b.date
// agreed days to pay. Where nothing was agreed, 45 days are used
const termOf = a => a.credit || 45, lateBy = (a, date) => daysBetween(date, todayIso()) - termOf(a), AGES = [['Not due yet', n => n <= 0], ['1 to 15 days late', n => n > 0 && n < 16], ['16 to 30 days late', n => n > 15 && n < 31], ['More than 30 days late', n => n > 30]]
const byDate = a => [...a].sort((x, y) => x.date < y.date ? -1 : x.date > y.date ? 1 : 0)
// how each bill was paid: money clears the old balance first, then the oldest bill
function paidBy(S) {
  const pot = {}, out = {}, take = (L, o, put) => { while (o > 0 && L.length) { const u = Math.min(o, L[0][1]); put?.(L[0][0], u); o -= u; if ((L[0][1] -= u) <= 0) L.shift() } }
  S.receipts.filter(settled).sort((a, b) => settledOn(a) < settledOn(b) ? -1 : 1).forEach(x => (pot[x.ag] ||= []).push([x.mode, x.amt])); S.agencies.forEach(a => take(pot[a.id] || [], a.opening || 0))
  byDate(S.bills).forEach(b => { const p = out[b.id] = { Cash: 0, UPI: 0, Cheque: 0 }; take(pot[b.ag] || [], b.total, (k, v) => p[k] += v) }); return out
}
// sold, received and still to come: M by month, D by day. Months before the first bill come from the saved totals
function bookOf(S) {
  const due = billDues(S), by = paidBy(S), M = {}, D = {}, at = (o, k) => o[k] ||= { sold: 0, left: 0, Cash: 0, UPI: 0, Cheque: 0, n: 0 }
  Object.entries(S.past || {}).forEach(([m, [v, c, u, q]]) => Object.assign(at(M, m), { sold: v, Cash: c, UPI: u, Cheque: q }))
  S.bills.forEach(b => [at(M, b.date.slice(0, 7)), at(D, b.date)].forEach(x => { x.sold += b.total; x.left += due[b.id]; PAYS.forEach(k => x[k] += by[b.id][k]); x.n++ })); return { M, D, due }
}
// everyone who still has to pay, with how late each part is
function owing(S, due = billDues(S)) {
  const m = {}; S.bills.forEach(b => { if (due[b.id]) (m[b.ag] ||= []).push([b.date, due[b.id]]) }); S.agencies.forEach(a => { const o = due['open:' + a.id]; if (o) (m[a.id] ||= []).push([a.openDate, o]) })
  return S.agencies.filter(a => m[a.id]).map(a => { const L = m[a.id], v = AGES.map(([, f]) => sum(L.filter(x => f(lateBy(a, x[0]))), x => x[1])), old = L.map(x => x[0]).sort()[0]; return { a, v, due: sum(L, x => x[1]), late: Math.max(0, lateBy(a, old)), lateAmt: v[1] + v[2] + v[3], next: addDays(old, termOf(a)) } }).sort((x, y) => y.late - x.late || y.due - x.due)
}
// what a distributor usually takes: items on at least two in five of their last eight bills, with the middle quantity
function usualOf(S, id) {
  const B = byDate(S.bills.filter(b => b.ag === id)).slice(-8), L = {}; B.forEach(b => b.lines.forEach(l => (L[l.sku] ||= []).push(l.qty))); const mid = q => q.sort((a, b) => a - b)[q.length >> 1], R = Object.entries(L).map(([k, q]) => [k, mid(q), q.length]).sort((a, b) => b[2] - a[2] || b[1] - a[1]), need = B.length < 3 ? 1 : Math.ceil(B.length * .4)
  return { often: R.filter(r => r[2] >= need).slice(0, 6).map(r => [r[0], r[1]]), some: R.filter(r => r[2] < need).map(r => [r[0], r[1]]), n: B.length }
}
// the weekdays they usually order on
function daysOf(S, id) { const B = byDate(S.bills.filter(b => b.ag === id)).slice(-12), c = Array(7).fill(0); B.forEach(b => c[day(b.date).getDay()]++); return B.length < 4 ? [] : c.map((n, i) => [n, i]).filter(x => x[0] >= B.length * .3).sort((a, b) => a[1] - b[1]).map(x => x[1]) }
// how many go out on a working day, over the last four weeks
function paceOf(S) { const m = {}, from = addDays(todayIso(), -28); S.bills.forEach(b => { if (b.date > from) b.lines.forEach(l => m[l.sku] = (m[l.sku] || 0) + l.qty) }); Object.keys(m).forEach(k => m[k] /= 24); return m }
