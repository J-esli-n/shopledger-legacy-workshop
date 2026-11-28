var assert = require('assert');
var invoice = require('../lib/invoice');

var order = {
  items: [
    { name: 'Rice', hsn: '1006', price: 640, qty: 4 },
    { name: 'Tea', hsn: '0902', price: 140, qty: 1 }
  ],
  coupon: 'SAVE10'
};

var figures = invoice.computeInvoiceFigures(order);

assert.strictEqual(figures.subtotal, 2700);
assert.strictEqual(figures.discount, 150);
assert.strictEqual(figures.tax, 144.69);
assert.strictEqual(figures.cgst, 72.35);
assert.strictEqual(figures.sgst, 72.34);
assert.strictEqual(figures.total, 2694.69);
assert.deepStrictEqual(figures.rows.map(function (row) {
  return [row.gstPercent, row.lineTax];
}), [
  [5, 120.89],
  [18, 23.8]
]);

console.log('invoice tests passed');
