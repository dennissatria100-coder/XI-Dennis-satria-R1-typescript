/**
 * A customer has a shopping cart below.
 * Tasks:
 * 1. Count subtotal of all products (expected result: 3.350.000)
 * 2. Calculate discount with this rules.
 *  - subtotal >= 3,000,000 → 10% discount
 *  - subtotal >= 2,000,000 → 5% discount
 *  - otherwise             → 0%
 * 
 * 3. Calculate final subtotal after given discount
 * 4. Find expensive product ( > 1.000.000)
 */
const cart = [
    {
        product: "Keyboard",
        price: 350000,
        quantity: 2,
    },
    {
        product: "Mouse",
        price: 150000,
        quantity: 1,
    },
    {
        product: "Monitor",
        price: 2500000,
        quantity: 1,
    },
];


// 1. Menghitung subtotal semua produk
// Harga dikalikan jumlah barang, lalu dijumlahkan
const subtotal = cart.reduce(
    (total, item) => total + (item.price * item.quantity),
    0
);

console.log("Subtotal:", subtotal);


// 2. Menentukan dan menghitung diskon
// Subtotal >= 3.000.000 mendapat diskon 10%
// Subtotal >= 2.000.000 mendapat diskon 5%
// Selain itu tidak mendapat diskon
let discount = 0;

if (subtotal >= 3000000) {
    discount = subtotal * 0.10;
} else if (subtotal >= 2000000) {
    discount = subtotal * 0.05;
}

console.log("Discount:", discount);


// 3. Menghitung total setelah diskon
const finalSubtotal = subtotal - discount;

console.log("Final Subtotal:", finalSubtotal);


// 4. Mencari produk dengan harga lebih dari 1.000.000
const expensiveProducts = cart.filter(
    item => item.price > 1000000
);

console.log("Expensive Product:");
console.log(expensiveProducts);