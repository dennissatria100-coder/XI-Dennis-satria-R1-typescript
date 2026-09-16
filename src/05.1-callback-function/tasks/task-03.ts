/**
 * An online store has the following products:
 */
const products = [
    { name: "Keyboard", price: 850000 },
    { name: "Mouse", price: 275000 },
    { name: "Monitor", price: 2200000 },
    { name: "Headset", price: 650000 }
];

/**
* Sistem gudang perlu melakukan berbagai operasi pada daftar produk yang sama. 
* 1. Operasi untuk menampilkan produk
* Keyboard - Rp850.000
* Mouse - Rp275.000
* Monitor - Rp2.200.000
* Headset - Rp650.000
*
* 2. Menampilkan produk mahal - Hanya produk dengan harga di atas Rp1.000.000 yang ditampilkan. 
* 3. Menampilkan produk dengan harga lebih dari Rp500.000 serta menampilkan harga setelah diskon 10%. 
*
* Alih-alih membuat perulangan terpisah untuk setiap operasi, pengembang membuat fungsi pemrosesan yang dapat digunakan kembali. 
*/
// Data produk yang tersedia di toko

// Function untuk memproses semua produk menggunakan callback
function processProducts(
    products: { name: string; price: number }[],
    callback: (product: { name: string; price: number }) => void
): void {

    // Mengulang semua produk
    for (let i = 0; i < products.length; i++) {

        // Menjalankan callback untuk setiap produk
        callback(products[i]);
    }
}

// Function untuk menampilkan semua produk
function displayProduct(
    product: { name: string; price: number }
): void {

    console.log(`${product.name} - Rp${product.price}`);
}

// Function untuk menampilkan produk
// yang harganya lebih dari Rp1.000.000
function displayExpensiveProduct(
    product: { name: string; price: number }
): void {

    if (product.price > 1000000) {
        console.log(`${product.name} - Rp${product.price}`);
    }
}

// Function untuk menampilkan produk
// yang harganya lebih dari Rp500.000
// sekaligus menghitung harga setelah diskon 10%
function displayDiscountProduct(
    product: { name: string; price: number }
): void {

    if (product.price > 500000) {

        // Menghitung diskon sebesar 10%
        const discount = product.price * 0.10;

        // Menghitung harga setelah diskon
        const finalPrice = product.price - discount;

        console.log(
            `${product.name} - Harga awal: Rp${product.price}, ` +
            `Harga diskon: Rp${finalPrice}`
        );
    }
}

// Menampilkan semua produk
processProducts(products, displayProduct);

console.log("");

// Menampilkan produk dengan harga lebih dari Rp1.000.000
processProducts(products, displayExpensiveProduct);

console.log("");

// Menampilkan produk dengan harga lebih dari Rp500.000
// dan harga setelah diskon 10%
processProducts(products, displayDiscountProduct);