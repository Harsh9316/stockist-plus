# Stockist Plus

A working prototype for an FMCG superstockist: stock, bills, deliveries, payments, cheques and monthly reports, with bills read from a photo.

**Live: https://harsh9316.github.io/stockist-plus/**

Everything shown is made-up sample data. What you add is saved only in your own browser. The login is only a sample: any mobile number works and the code fills in by itself. There is no server yet, so it does not protect anything.

## What it does

- **Read a bill**: a photo or PDF becomes item lines. Handles sideways photos, pieces and boxes, discounts, GST, batch, expiry and pay-by date, and compares the lines with the printed total. The picture is read on your device and is not uploaded.
- **Make a bill** from a distributor's order slip. It asks only about unclear lines or short stock.
- **Stock** item by item: opening, came in, went out, in stock. A second view, Money, shows where the money lies: a bigger box holds more of it, a darker box keeps it longer, an amber box runs out soon. Press a box to see how long it lasts and to mark an order.
- **Deliveries** by route and by distributor, with a loading list.
- **Distributors and companies** with GST number (checked for typing mistakes), address, old balance, credit days and credit limit. Bills show CGST and SGST, or IGST for another state.
- **Payments** by cash (who collected it), cheque (details and reminder) and UPI, day by day.
- **Reports** each month: purchases by company, sales by distributor and area, top and bottom, to collect and to pay.

## Run it

```
cd app && python3 -m http.server 8080
```

Then open http://localhost:8080. Opening the file directly will not work, because the reader needs a server.

## Test it

```
cd tools && npm install && node test.mjs
```

Needs Google Chrome on a Mac. It drives the real app, including real bill reading, in about 20 seconds.

## Files

- `app/data.js`: sample data and all sums
- `app/ocr.js`: bill reading
- `app/app.js`: screens
- `app/pages.js`: login, home, money to collect, making a bill, the stock as a map of money, deliveries
- `app/art.js`: the drawings and the eight changing pictures
- `app/style.css`: one calm theme, colours at the top. Blue is sales and choices, green is received, red is only money still to come, amber needs attention. Movement stays on login and Home. Inside, only a made bill and the vehicles move, once
- `app/talk.js`: understands an order that is spoken or pasted, in English, Hindi and Gujarati
- `app/vendor/`: Tesseract.js and pdf.js. Keep `isEvalSupported: false` until pdf.js is upgraded (CVE-2024-4367).

Every change to `main` goes live by itself through `.github/workflows/pages.yml`.
