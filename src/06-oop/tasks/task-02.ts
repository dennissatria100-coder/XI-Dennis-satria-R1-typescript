/**
 * A digital wallet application stores information about a user's account.
 * 
 * A wallet has:
 * - Owner name
 * - Wallet ID
 * - Balance
 * 
 * For example, Jude Bellingham creates a wallet with:
 * | Property        | Value           |
 * | --------------- | --------------- |
 * | Wallet ID       | WAL001          |
 * | Owner           | Harry Maguire   |
 * | Initial Balance | Rp500,000       |
 * 
 * The application allows the user to:
 * - Deposit money
 * - Withdraw money
 * - Check the current balance
 * However, the balance must not be changed directly from outside the class.
 * 
 * Student Tasks:
 * Create: class DigitalWallet
 * Use:
 * - private balance: number;
 * 
 * The class should provide public methods:
 * - deposit(amount)
 * - withdraw(amount)
 * - getBalance()
 * - showWalletInfo()
 * 
 * Business Rules
 * deposit():
 * - Amount must be greater than 0.
 * 
 * withdraw():
 * - Amount must be greater than 0.
 * - Amount cannot exceed the current balance.
 */

class DigitalWallet {
    // Property
    private balance: number;

    constructor(
        private walletId: string,
        private owner: string,
        initialBalance: number
    ) {
        this.balance = initialBalance;
    }

    // Menambah saldo
    public deposit(amount: number): void {
        if (amount > 0) {
            this.balance += amount;
            console.log(`Deposit berhasil: Rp${amount}`);
        } else {
            console.log("Jumlah deposit harus lebih dari 0.");
        }
    }

    // Mengurangi saldo
    public withdraw(amount: number): void {
        if (amount <= 0) {
            console.log("Jumlah penarikan harus lebih dari 0.");
        } else if (amount > this.balance) {
            console.log("Saldo tidak mencukupi.");
        } else {
            this.balance -= amount;
            console.log(`Penarikan berhasil: Rp${amount}`);
        }
    }

    // Melihat saldo
    public getBalance(): number {
        return this.balance;
    }

    // Menampilkan informasi wallet
    public showWalletInfo(): void {
        console.log("=== Digital Wallet ===");
        console.log(`Wallet ID : ${this.walletId}`);
        console.log(`Owner     : ${this.owner}`);
        console.log(`Balance   : Rp${this.balance}`);
    }
}

// Membuat objek wallet
const wallet = new DigitalWallet(
    "WAL001",
    "Harry Maguire",
    500000
);

// Menampilkan informasi awal
wallet.showWalletInfo();

console.log("\n--- Deposit ---");
wallet.deposit(200000);
console.log(`Saldo sekarang: Rp${wallet.getBalance()}`);

console.log("\n--- Withdraw ---");
wallet.withdraw(100000);
console.log(`Saldo sekarang: Rp${wallet.getBalance()}`);

console.log("\n--- Withdraw Terlalu Besar ---");
wallet.withdraw(1000000);

console.log("\n--- Informasi Akhir ---");
wallet.showWalletInfo();