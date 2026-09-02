/**
 * An LMS stores assignment submission data at following array.
 * Business Rules
 * - Passing score = 75
 * - Students who do not submit receive 0
 * - Submitted assignments below 75 require revision.
 * 
 * The principal requests a report showing:
 * - Total students
 * - Submitted assignments
 * - Missing assignments
 * - Passed students
 * - Students requiring revision
 * - Average score
 * - Highest score
 * - Lowest score
 * 
 * Student Tasks
 * 1. Design your own functions.
 * At minimum, your solution must contain:
 * - 7 non-void functions
 * - 1 void function to display the report.
 * 
 */
const submissions = [
    {
        student: "Alya",
        submitted: true,
        score: 90
    },
    {
        student: "Budi",
        submitted: false,
        score: 0
    },
    {
        student: "Citra",
        submitted: true,
        score: 84
    },
    {
        student: "Dimas",
        submitted: true,
        score: 72
    },
    {
        student: "Eka",
        submitted: false,
        score: 0
    },
    {
        student: "Fajar",
        submitted: true,
        score: 96
    }
];

console.log (submissions[0].submitted); // true


function countTotalStudents(): number {

    // Mengembalikan jumlah data siswa
    return submissions.length;
}


//siswa yang sudah mengumpulkan tugas
function countSubmittedAssignments(): number {

    // Menyimpan jumlah siswa yang sudah mengumpulkan
    let count = 0;

    // Mengecek setiap data siswa
    for (let i = 0; i < submissions.length; i++) {

        
        if (submissions[i].submitted === true) { //submission[0]

            // Menambahkan jumlah pengumpulan
            count++
            console.log (count)
        }
    }
                
    // Mengembalikan jumlah siswa yang sudah mengumpulkan
    return count;
}


// Function untuk menghitung jumlah siswa yang belum mengumpulkan tugas
function countMissingAssignments(): number {

    // Menyimpan jumlah siswa yang belum mengumpulkan
    let count = 0;

    // Mengecek setiap data siswa
    for (let i = 0; i < submissions.length; i++) {

        // Jika siswa belum mengumpulkan tugas
        if (submissions[i].submitted === false) {

            // Menambahkan jumlah tugas yang belum dikumpulkan
            count++;
        }
    }

    // Mengembalikan jumlah siswa yang belum mengumpulkan
    return count;
}


// Function untuk menghitung jumlah siswa yang lulus
function countPassedStudents(): number {

    // Menyimpan jumlah siswa yang lulus
    let count = 0;

    // Mengecek setiap data siswa
    for (let i = 0; i < submissions.length; i++) {

        // Siswa lulus jika sudah mengumpulkan dan nilainya minimal 75
        if (
            submissions[i].submitted === true &&
            submissions[i].score >= 75
        ) {

            // Menambahkan jumlah siswa yang lulus
            count++;
        }
    }

    // Mengembalikan jumlah siswa yang lulus
    return count;
}


// Function untuk menghitung siswa yang membutuhkan revisi
function countRevisionStudents(): number {

    // Menyimpan jumlah siswa yang membutuhkan revisi
    let count = 0;

    // Mengecek setiap data siswa
    for (let i = 0; i < submissions.length; i++) {

        // Siswa membutuhkan revisi jika sudah mengumpulkan
        // tetapi nilainya masih di bawah 75
        if (
            submissions[i].submitted === true &&
            submissions[i].score < 75
        ) {

            // Menambahkan jumlah siswa yang membutuhkan revisi
            count++;
        }
    }

    // Mengembalikan jumlah siswa yang membutuhkan revisi
    return count;
}


// Function untuk menghitung rata-rata nilai
function calculateAverageScore(): number {

    // Menyimpan total seluruh nilai
    let total = 0;

    // Menjumlahkan semua nilai siswa
    for (let i = 0; i < submissions.length; i++) {
        total += submissions[i].score;
    }
    // Menghitung dan mengembalikan nilai rata-rata
    return total / submissions.length;
}


// Function untuk mencari nilai tertinggi
function findHighestScore(): number {

    // Menganggap nilai siswa pertama sebagai nilai tertinggi sementara
    let highest = submissions[0].score;

    // Mengecek nilai siswa lainnya
    for (let i = 1; i < submissions.length; i++) {

        // Jika nilai saat ini lebih tinggi
        if (submissions[i].score > highest) {

            // Mengubah nilai tertinggi
            highest = submissions[i].score;
        }
    }

    // Mengembalikan nilai tertinggi
    return highest;
}


// Function untuk mencari nilai terendah
function findLowestScore(): number {

    // Menganggap nilai siswa pertama sebagai nilai terendah sementara
    let lowest = submissions[0].score;

    // Mengecek nilai siswa lainnya
    for (let i = 1; i < submissions.length; i++) {

        // Jika nilai saat ini lebih rendah
        if (submissions[i].score < lowest) {

            // Mengubah nilai terendah
            lowest = submissions[i].score;
        }
    }

    // Mengembalikan nilai terendah
    return lowest;
}


// Function untuk menampilkan seluruh laporan
function displayReport(): void {

    // Menampilkan judul laporan
    console.log("=== ASSIGNMENT REPORT ===");

    // Menampilkan jumlah seluruh siswa
    console.log("Total Students:", countTotalStudents());

    // Menampilkan jumlah tugas yang sudah dikumpulkan
    console.log(
        "Submitted Assignments:",
        countSubmittedAssignments()
    );

    // Menampilkan jumlah tugas yang belum dikumpulkan
    console.log(
        "Missing Assignments:",
        countMissingAssignments()
    );

    // Menampilkan jumlah siswa yang lulus
    console.log(
        "Passed Students:",
        countPassedStudents()
    );

    // Menampilkan jumlah siswa yang membutuhkan revisi
    console.log(
        "Students Requiring Revision:",
        countRevisionStudents()
    );

    // Menampilkan nilai rata-rata
    console.log(
        "Average Score:",
        calculateAverageScore()
    );

    // Menampilkan nilai tertinggi
    console.log(
        "Highest Score:",
        findHighestScore()
    );

    // Menampilkan nilai terendah
    console.log(
        "Lowest Score:",
        findLowestScore()
    );
}


// Memanggil function untuk menampilkan laporan
displayReport();