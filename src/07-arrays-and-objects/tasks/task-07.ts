/**
 * An online store has customer orders.
 * Tasks:
 * 1. Get only completed orders.
 * 2. Calculate the total value of each order.
 * 3. Find the customer who spent the most.
 * 4. Calculate the total revenue from completed orders.
 * 5. Find all products that have been purchased.
 */
/**
 * An online store has customer orders.
 * Tasks:
 * 1. Get only completed orders.
 * 2. Calculate the total value of each order.
 * 3. Find the customer who spent the most.
 * 4. Calculate the total revenue from completed orders.
 * 5. Find all products that have been purchased.
 */

const orders = [
    {
        id: 101,
        customer: "Andi",
        status: "completed",
        items: [
            { product: "Keyboard", price: 350000, quantity: 1 },
            { product: "Mouse", price: 150000, quantity: 2 },
        ],
    },
    {
        id: 102,
        customer: "Budi",
        status: "cancelled",
        items: [
            { product: "Monitor", price: 2500000, quantity: 1 },
        ],
    },
    {
        id: 103,
        customer: "Citra",
        status: "completed",
        items: [
            { product: "Monitor", price: 2500000, quantity: 2 },
            { product: "Keyboard", price: 350000, quantity: 1 },
        ],
    },
];

// 1. Mengambil hanya pesanan yang statusnya completed
const completedOrders = orders.filter(
    order => order.status === "completed"
);

console.log("1. Completed Orders:");
console.log(completedOrders);


// 2. Menghitung total harga setiap pesanan
const orderTotals = completedOrders.map(order => {
    const total = order.items.reduce(
        (sum, item) => sum + (item.price * item.quantity),
        0
    );

    return {
        customer: order.customer,
        total: total
    };
});

console.log("\n2. Total Value Each Order:");
console.log(orderTotals);


// 3. Mencari customer yang menghabiskan uang paling banyak
const highestSpender = orderTotals.reduce(
    (highest, order) => {
        if (order.total > highest.total) {
            return order;
        }

        return highest;
    }
);

console.log("\n3. Customer Who Spent the Most:");
console.log(highestSpender);


// 4. Menghitung total pendapatan dari semua completed orders
const totalRevenue = orderTotals.reduce(
    (total, order) => total + order.total,
    0
);

console.log("\n4. Total Revenue:");
console.log(totalRevenue);


// 5. Mengambil semua produk yang pernah dibeli
const purchasedProducts = completedOrders.flatMap(order =>
    order.items.map(item => item.product)
);

console.log("\n5. Products That Have Been Purchased:");
console.log(purchasedProducts);