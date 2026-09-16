/**
 * An e-commerce platform receives orders from customers.
 */

type Order = {
    id: string
    customer: string
    total: number
    paid: boolean
}
const orders: Order[] = [
    {
        id: "ORD001",
        customer: "Alya",
        total: 850000,
        paid: true
    },
    {
        id: "ORD002",
        customer: "Budi",
        total: 1250000,
        paid: false
    },
    {
        id: "ORD003",
        customer: "Citra",
        total: 450000,
        paid: true
    },
    {
        id: "ORD004",
        customer: "Dimas",
        total: 2100000,
        paid: true
    }
];

/**
 * Sistem manajemen pesanan perlu memproses pesanan dengan cara yang berbeda bergantung pada operasinya. 
* 1. Operasi untuk status pembayaran. 
* ORD001 → PAID (LUNAS)
* ORD002 → UNPAID (BELUM DIBAYAR)
* ...
*
* 2. Menentukan Kategori Pengiriman. 
* Aturan bisnis:
* - Total ≥ Rp1.500.000 → PENGIRIMAN GRATIS
* - Total ≥ Rp500.000 → PENGIRIMAN STANDAR
* - Selain itu → PENGIRIMAN EKONOMI
 * 
 * 
 */



// Function untuk memproses semua order menggunakan callback
function processOrders(
    orders: Order[],
    callback: (order: Order) => void
): void {

    // Melakukan perulangan untuk setiap order
    for (let i = 0; i < orders.length; i++) {

        // Mengirim data order ke callback
        callback(orders[i]);
    }
}


// Function untuk menampilkan status pembayaran
function showPaymentStatus(order: Order): void {

    // Jika paid bernilai true, maka statusnya PAID
    if (order.paid === true) {
        console.log(`${order.id} → PAID`);
    } else {
        // Jika paid bernilai false, maka statusnya UNPAID
        console.log(`${order.id} → UNPAID`);
    }
}


// Function untuk menentukan kategori pengiriman
function showShippingCategory(order: Order): void {

    // Jika total 1.500.000 atau lebih
    // maka mendapatkan gratis ongkir
    if (order.total >= 1500000) {
        console.log(`${order.id} → FREE SHIPPING`);

    // Jika total 500.000 atau lebih
    // maka menggunakan pengiriman standar
    } else if (order.total >= 500000) {
        console.log(`${order.id} → STANDARD SHIPPING`);

    // Jika total kurang dari 500.000
    // maka menggunakan pengiriman ekonomi
    } else {
        console.log(`${order.id} → ECONOMY SHIPPING`);
    }
}


// Memproses order untuk menampilkan status pembayaran
processOrders(orders, showPaymentStatus);

console.log("");


// Memproses order untuk menentukan kategori pengiriman
processOrders(orders, showShippingCategory);