/**
 * A school library wants to create a digital system for managing books.
 * 
 * Each book has:
 * - ISBN
 * - Title
 * - Author
 * - Total pages
 * - Borrowing status
 * 
 * The library wants to prevent users from directly changing the borrowing status.
 * Instead, the status can only change through:
 * - borrow()
 * - returnBook()
 * 
 * Business Rules
 * - A book can only be borrowed when: status = available
 * - When a book is borrowed: available → borrowed
 * - A borrowed book cannot be borrowed again.
 * - When the book is returned: borrowed → available
 * - An available book cannot be returned.
 * 
 * Tasks:
 * - create class Book that minimum has property and method below:
 *   - private status: string;
 *   - borrow()
 *   - returnBook()
 *   - showInfo()
 *   - isAvailable()
 * - implement class with at least 2 objects
 */
/**
 * Sistem Perpustakaan Digital
 * Class Book digunakan untuk mengelola data dan status buku.
 */

class Book {
    // Property
    private status: string;

    constructor(
        private isbn: string,
        private title: string,
        private author: string,
        private totalPages: number
    ) {
        // Status awal buku adalah available
        this.status = "available";
    }

    // Method untuk meminjam buku
    public borrow(): void {
        if (this.status === "available") {
            this.status = "borrowed";
            console.log(`Buku "${this.title}" berhasil dipinjam.`);
        } else {
            console.log(`Buku "${this.title}" sedang dipinjam.`);
        }
    }

    // Method untuk mengembalikan buku
    public returnBook(): void {
        if (this.status === "borrowed") {
            this.status = "available";
            console.log(`Buku "${this.title}" berhasil dikembalikan.`);
        } else {
            console.log(`Buku "${this.title}" belum dipinjam.`);
        }
    }

    // Method untuk mengecek ketersediaan buku
    public isAvailable(): boolean {
        return this.status === "available";
    }

    // Method untuk menampilkan informasi buku
    public showInfo(): void {
        console.log("=== Informasi Buku ===");
        console.log(`ISBN        : ${this.isbn}`);
        console.log(`Judul       : ${this.title}`);
        console.log(`Penulis     : ${this.author}`);
        console.log(`Total Halaman: ${this.totalPages}`);
        console.log(`Status      : ${this.status}`);
        console.log("----------------------");
    }
}


// Membuat object buku pertama
const book1 = new Book(
    "978-602-1234-001",
    "Belajar TypeScript",
    "Andi Pratama",
    250
);

// Membuat object buku kedua
const book2 = new Book(
    "978-602-1234-002",
    "Pemrograman JavaScript",
    "Budi Santoso",
    300
);


// Menampilkan informasi awal
book1.showInfo();
book2.showInfo();


// Meminjam buku pertama
console.log("\n--- Proses Peminjaman ---");
book1.borrow();

// Mencoba meminjam lagi
book1.borrow();


// Mengembalikan buku
console.log("\n--- Proses Pengembalian ---");
book1.returnBook();

// Mencoba mengembalikan lagi
book1.returnBook();


// Mengecek ketersediaan buku
console.log("\n--- Cek Ketersediaan ---");
console.log(`Buku 1 tersedia: ${book1.isAvailable()}`);
console.log(`Buku 2 tersedia: ${book2.isAvailable()}`);


// Informasi akhir
console.log("\n--- Informasi Akhir ---");
book1.showInfo();
book2.showInfo();