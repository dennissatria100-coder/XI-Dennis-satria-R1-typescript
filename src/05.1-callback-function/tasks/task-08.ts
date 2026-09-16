/**
 * A company has a simple data-processing engine used to analyze transaction records.
 */

const transactions = [
    {
        id: "TRX001",
        customer: "Alya",
        amount: 850000,
        status: "paid"
    },
    {
        id: "TRX002",
        customer: "Budi",
        amount: 1250000,
        status: "pending"
    },
    {
        id: "TRX003",
        customer: "Citra",
        amount: 450000,
        status: "paid"
    },
    {
        id: "TRX004",
        customer: "Dimas",
        amount: 2100000,
        status: "paid"
    },
    {
        id: "TRX005",
        customer: "Eka",
        amount: 780000,
        status: "cancelled"
    }
];

/** TUGAS:
* - Ekstrak hanya nama pelanggan ke dalam array
* - Tentukan Kategori Transaksi berdasarkan aturan berikut:
*   - ≥ Rp2.000.000 → HIGH VALUE
*   - ≥ Rp1.000.000 → MEDIUM VALUE
*   - < Rp1.000.000 → LOW VALUE
* - Hitung biaya platform:
*   - Transaksi yang dibayar → 2%
*   - Transaksi tertunda (pending) → 1%
*   - Transaksi dibatalkan → 0%
 */
/**
 * Data transaksi perusahaan
 */

// Mengambil nama customer saja dari data transaksi
const customerNames = transactions.map(transaction => transaction.customer);

console.log("Customer Names:");
console.log(customerNames);


// Menentukan kategori transaksi berdasarkan jumlah uang
const transactionCategories = transactions.map(transaction => {

    let category: string;

    if (transaction.amount >= 2000000) {
        category = "HIGH VALUE";
    } else if (transaction.amount >= 1000000) {
        category = "MEDIUM VALUE";
    } else {
        category = "LOW VALUE";
    }

    return category;
});

console.log("Transaction Categories:");
console.log(transactionCategories);


// Menghitung biaya platform berdasarkan status transaksi
const platformFees = transactions.map(transaction => {

    let fee: number;

    if (transaction.status === "paid") {
        fee = transaction.amount * 0.02; // 2%
    } else if (transaction.status === "pending") {
        fee = transaction.amount * 0.01; // 1%
    } else {
        fee = 0; // Cancelled = 0%
    }

    return fee;
});

console.log("Platform Fees:");
console.log(platformFees);