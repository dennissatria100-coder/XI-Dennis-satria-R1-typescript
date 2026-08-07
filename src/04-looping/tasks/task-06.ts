/**
 * A warehouse stores the stock quantity of each product in following array.
 * Warehouse Rules:
 * - Out of Stock → quantity = 0
 * - Low Stock → quantity < 10
 * - Safe Stock → quantity ≥ 10
 * 
 * Students have to Calculate:
 * - Number of Out of Stock products
 * - Number of Low Stock products
 * - Number of Safe Stock products
 * - Total inventory
 * - Average stock quantity
 */

const stocks = [
    25, 0, 18, 6, 42,
    9, 0, 55, 13, 2,
    30, 8, 41, 0, 16
];
const totalProducts = stocks.length;
let totalStock = 0;
let outOfStockCount = 0;
let lowStockCount = 0;
let safeStockCount = 0;

for (let i = 0; i < totalProducts; i++) {
    totalStock += stocks[i];
    if (stocks[i] === 0) {
        outOfStockCount++;
    }
    else if (stocks[i] < 10) {
        lowStockCount++;
    }
    else {
        safeStockCount++;
    }

}
const averageStock = totalStock / totalProducts;

console.log(`Number of Out of Stock Products: ${outOfStockCount}`);
console.log(`Number of Low Stock Products: ${lowStockCount}`);
console.log(`Number of Safe Stock Products: ${safeStockCount}`);
console.log(`Total Inventory: ${totalStock}`);
console.log(`Average Stock Quantity: ${averageStock}`);
