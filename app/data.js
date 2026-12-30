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

function seedState() {
  let r = 20261; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647
  const pick = a => a[Math.floor(rnd() * a.length)], int = (a, b) => a + Math.floor(rnd() * (b - a + 1))
  const today = todayIso(), t = day(today), start = iso(new Date(t.getFullYear(), t.getMonth() - 2, 1))
  const skus = SKU_SEED.map(([id, co, name, hsn, cost, gst, min]) => ({ id, co, name, hsn, cost, sale: Math.round(cost * 1.06), gst, min, opening: 0 }))
  const agencies = AG_NAMES.map((name, i) => {
    const [area, route] = AREAS[i % AREAS.length]
    const n = int(3, 6), shops = new Set(); while (shops.size < n) shops.add(pick(SHOP_A) + ' ' + pick(SHOP_B))
    return { id: 'A' + pad(i + 1), name, area, route, phone: '98250 555' + pad(i + 1), size: 0.4 + rnd() * 1.5, slow: rnd() < 0.3, shops: [...shops] }
  })
  // Sample details. X is never used as the fourth letter of a PAN, so these GST numbers cannot belong to anyone. Two distributors are left incomplete on purpose.
  const WHO = ['Amit', 'Jignesh', 'Bhavesh', 'Nilesh', 'Paresh', 'Rakesh', 'Sunil', 'Vipul']
  agencies.forEach((a, i) => { Object.assign(a, { contact: WHO[i % WHO.length], state: '24', credit: [21, 30, 30, 45][i % 4], limit: Math.ceil((2 + a.size * 3)) * 1e5, opening: 0 }); if (i === 1 || i === 17) return; const g = '24' + a.name.replace(/[^A-Z]/gi, '').slice(1, 4).toUpperCase() + 'X' + a.name[0] + '00' + pad(i + 1) + 'A1Z'; a.gstin = g + gstDigit(g); a.address = `Shop ${i + 3}, Main Road, ${a.area}, Surat`; a.pin = '395000' })
  const S = { v: 1, state: '24', business: 'Shree Superstockist', district: 'Surat district', seeded: today, companies: COMPANIES.map(({ id, name, short }) => ({ id, name, short })), skus, agencies, inward: [], bills: [], receipts: [], payouts: [] }
  let bn = 1200, rn = 800
  for (let d = start; d <= today; d = addDays(d, 1)) {
    if (day(d).getDay() === 0 && d !== today) continue
    const n = d === today ? 7 : int(3, 6), used = new Set()
    for (let i = 0; i < n; i++) {
      let ag = pick(agencies); if (rnd() > ag.size) ag = pick(agencies); if (used.has(ag.id)) continue; used.add(ag.id)
      const lines = [], k = int(3, 6), seen = new Set()
      for (let j = 0; j < k; j++) { const s = pick(skus); if (seen.has(s.id)) continue; seen.add(s.id); lines.push({ sku: s.id, qty: Math.max(1, Math.round(int(2, 12) * ag.size)), rate: s.sale }) }
      const b = { id: 'B' + ++bn, no: 'SS/' + bn, ag: ag.id, date: d, lines, ...lineTotals(lines, skus), status: d < today ? 'Delivered' : ['Pending', 'Loaded', 'Out for delivery'][i % 3] }
      S.bills.push(b)
      const pd = addDays(d, int(3, ag.slow ? 45 : 18)); if (pd > today) continue
      const m = rnd(), mode = m < .35 ? 'Cash' : m < .68 ? 'UPI' : 'Cheque'
      const x = { id: 'P' + ++rn, ag: ag.id, date: pd, mode, amt: b.total }
      if (mode === 'Cash') x.by = pick(COLLECTORS)
      if (mode === 'UPI') x.ref = String(int(400000, 699999)) + String(int(100000, 999999))
      if (mode === 'Cheque') { const cd = addDays(pd, int(2, 24)); Object.assign(x, { chq: String(int(100000, 999999)), bank: pick(BANKS), chqDate: cd, remind: 1, chqStatus: 'In hand' }); if (addDays(cd, 2) < today) { x.chqStatus = rnd() < .06 ? 'Bounced' : 'Cleared'; x.closed = addDays(cd, 2) } }
      S.receipts.push(x)
    }
  }
  // today always has some collection, so the day sheet is not empty
  const early = S.bills.filter(b => b.date < addDays(today, -5)), paid = new Set(S.receipts.map(x => x.ag + x.amt))
  early.filter(b => !paid.has(b.ag + b.total)).slice(-4).forEach((b, i) => S.receipts.push({ id: 'P' + ++rn, ag: b.ag, date: today, amt: b.total, ...[{ mode: 'Cash', by: 'Mahesh' }, { mode: 'UPI', ref: '612045338817' }, { mode: 'Cheque', chq: '448210', bank: 'SBI', chqDate: addDays(today, 6), remind: 1, chqStatus: 'In hand' }, { mode: 'Cash', by: 'Raju' }][i] }))
  // weekly refill from each company, then pay it 15 to 21 days later
  let inn = 5100
  COMPANIES.forEach((c, ci) => {
    for (let d = addDays(start, 5 + ci); d <= today; d = addDays(d, 7)) {
      const lines = skus.filter(s => s.co === c.id).map(s => ({ sku: s.id, rate: s.cost, qty: sum(S.bills.filter(b => b.date <= d && b.date > addDays(d, -7)), b => sum(b.lines.filter(l => l.sku === s.id), l => l.qty)) })).filter(l => l.qty && rnd() > .06)
      if (!lines.length) continue
      const p = { id: 'I' + ++inn, no: c.short.toUpperCase() + '/' + inn, co: c.id, date: d, due: addDays(d, 21), lines, ...lineTotals(lines, skus), src: 'Manual' }
      S.inward.push(p)
      const pay = addDays(d, int(10, 16))
      if (pay <= today) { const cd = addDays(pay, 7), cheque = rnd() < .6; S.payouts.push({ id: 'O' + inn, co: c.id, date: pay, amt: p.total, mode: cheque ? 'Cheque' : 'NEFT', ...(cheque ? { chq: String(int(100000, 999999)), bank: 'HDFC Bank', chqDate: cd, chqStatus: cd < today ? 'Cleared' : 'Issued', closed: cd < today ? cd : undefined } : { ref: 'N' + int(10000000, 99999999) }) }) }
    }
  })
  // opening stock: enough that no day ever went below zero
  skus.forEach(s => {
    const mv = [...S.inward.map(p => [p.date, 1, p]), ...S.bills.map(b => [b.date, -1, b])].sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] - b[1])
    let run = 0, low = 0; mv.forEach(([, k, x]) => x.lines.forEach(l => { if (l.sku === s.id) { run += k * l.qty; low = Math.min(low, run) } }))
    s.opening = -low + int(0, s.min * 2)
  })
  // a few items sit under their reorder level
  stockRows(S).forEach(r => { if (['H05', 'T03', 'C02', 'T06'].includes(r.s.id)) r.s.min = Math.ceil(r.close * 1.35 / 5) * 5 })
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
