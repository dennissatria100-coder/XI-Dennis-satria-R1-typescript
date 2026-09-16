/**
 * An e-commerce company wants to manage product inventory.
 * Each product has:
 * - Product ID
 * - Product name
 * - Price
 * - Stock quantity
 * For example:
 * Product
 * - ID: PRD001
 * - Name: Gaming Laptop
 * - Price: Rp15,000,000
 * - Stock: 20
 * The company wants to make sure product data cannot be changed carelessly.
 * 
 * The system needs to support:
 * - Increasing stock
 * - Decreasing stock
 * - Changing price
 * - Checking stock availability
 * - Calculating inventory value
 * 
 * Student Tasks
 * - Create class Product
 * - Private Properties, at minimum:
 *   * private price: number;
 *   * private stock: number;
 * 
 * - Other properties can be public or private depending on the student's design.
 * - Required Methods
 *   * addStock(quantity)
 *   * removeStock(quantity)
 *   * changePrice(newPrice)
 *   * isAvailable()
 *   * getInventoryValue()
 *   * showProductInfo()
 * 
 * - Business Rules
 * addStock(): quantity must be greater than 0.
 * removeStock(): quantity must be greater than 0 and not greater than current stock
 * changePrice(): new price must be greater than 0.
 * isAvailable(): returns true when stock > 0, otherwise false
 * getInventoryValue(): calculate price × stock
 */

class Product {
    private price: number;
    private stock: number;

    constructor(
        private productId: string,
        private productName: string,
        price: number,
        stock: number
    ) {
        this.price = price;
        this.stock = stock;
    }

    public addStock(quantity: number): void {
        if (quantity <= 0) {
            console.log("Jumlah stock harus lebih dari 0.");
            return;
        }

        this.stock += quantity;
        console.log(`Stock berhasil ditambahkan: ${quantity}`);
    }

    public removeStock(quantity: number): void {
        if (quantity <= 0) {
            console.log("Jumlah stock harus lebih dari 0.");
            return;
        }

        if (quantity > this.stock) {
            console.log("Stock tidak mencukupi.");
            return;
        }

        this.stock -= quantity;
        console.log(`Stock berhasil dikurangi: ${quantity}`);
    }

    public changePrice(newPrice: number): void {
        if (newPrice <= 0) {
            console.log("Harga harus lebih dari 0.");
            return;
        }

        this.price = newPrice;
        console.log(`Harga berhasil diubah menjadi Rp${newPrice}`);
    }

    public isAvailable(): boolean {
        return this.stock > 0;
    }

    public getInventoryValue(): number {
        return this.price * this.stock;
    }

    public showProductInfo(): void {
        console.log("=== Product Information ===");
        console.log(`Product ID   : ${this.productId}`);
        console.log(`Product Name : ${this.productName}`);
        console.log(`Price        : Rp${this.price}`);
        console.log(`Stock        : ${this.stock}`);
        console.log(`Inventory Value: Rp${this.getInventoryValue()}`);
    }
}


// Membuat object Product
const laptop = new Product(
    "PRD001",
    "Gaming Laptop",
    15000000,
    20
);

laptop.addStock(5);
laptop.removeStock(3);
laptop.changePrice(14500000);

console.log(`Available: ${laptop.isAvailable()}`);
console.log(`Inventory Value: Rp${laptop.getInventoryValue()}`);

laptop.showProductInfo();