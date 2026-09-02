/**
 * A school library records book borrowing transactions.
 * Tasks:
 * 1. Find all borrowing transactions for "Andi".
 * 2. Find the book information for every borrowing transaction.
 * 3. Find students who borrowed a programming book.
 * 4. Calculate the total number of borrowing transactions.
 * 5. Calculate the average borrowing duration.
 * 6. Find students who borrowed books for more than 7 days.
 */

const books = [
    { id: 1, title: "Clean Code", category: "Programming", stock: 3 },
    { id: 2, title: "Atomic Habits", category: "Self Development", stock: 5 },
    { id: 3, title: "The Pragmatic Programmer", category: "Programming", stock: 2 },
    { id: 4, title: "Design Patterns", category: "Programming", stock: 1 },
];

// Data transaksi peminjaman
const borrowings = [
    { student: "Andi", bookId: 1, days: 7 },
    { student: "Budi", bookId: 2, days: 3 },
    { student: "Citra", bookId: 1, days: 10 },
    { student: "Deni", bookId: 3, days: 5 },
    { student: "Eka", bookId: 1, days: 4 },
    { student: "Andi", bookId: 3, days: 8 },
];


// 1. Mencari semua transaksi peminjaman Andi
const andiBorrowings = borrowings.filter(
    borrowing => borrowing.student === "Andi"
);

console.log("Peminjaman Andi:");
console.log(andiBorrowings);


// 2. Mencari informasi buku dari setiap transaksi
// find() digunakan untuk mencari buku berdasarkan bookId
const borrowingBooks = borrowings.map(borrowing => {
    return books.find(book => book.id === borrowing.bookId);
});

console.log("Informasi Buku yang Dipinjam:");
console.log(borrowingBooks);


// 3. Mencari siswa yang meminjam buku kategori Programming
const programmingStudents = borrowings
    .filter(borrowing => {
        const book = books.find(book => book.id === borrowing.bookId);
        return book?.category === "Programming";
    })
    .map(borrowing => borrowing.student);

console.log("Siswa yang Meminjam Buku Programming:");
console.log(programmingStudents);


// 4. Menghitung jumlah seluruh transaksi peminjaman
const totalBorrowings = borrowings.length;

console.log("Total Peminjaman:");
console.log(totalBorrowings);


// 5. Menghitung rata-rata lama peminjaman
const totalDays = borrowings.reduce(
    (total, borrowing) => total + borrowing.days,
    0
);

const averageDays = totalDays / borrowings.length;

console.log("Rata-rata Lama Peminjaman:");
console.log(averageDays);


// 6. Mencari siswa yang meminjam lebih dari 7 hari
const studentsMoreThan7Days = borrowings
    .filter(borrowing => borrowing.days > 7)
    .map(borrowing => borrowing.student);

console.log("Siswa yang Meminjam Lebih dari 7 Hari:");
console.log(studentsMoreThan7Days);