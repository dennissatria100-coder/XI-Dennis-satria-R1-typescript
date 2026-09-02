/**
 * A hospital stores patient information in the following array.
 * The hospital director requests a daily report containing:
 * - Total patients
 * - Total admitted patients
 * - Total discharged patients
 * - Number of patients in each department
 * - Highest hospital bill
 * - Lowest hospital bill
 * - Average hospital bill
 * - Total hospital revenue
 * - Names of admitted patients
 * 
 * Student Tasks
 * Design a program using multiple reusable functions.
 * 
 * Requirements
 * - Create at least 8 non-void functions.
 * - Create 1 void function to print the report.
 * - Each function should perform only one responsibility.
 * - printHospitalReport() must only display results.
 * - No duplicated calculations.
 */
const patients = [
    {
        id: "PT001",
        name: "Alya",
        age: 17,
        department: "Pediatrics",
        admitted: true,
        bill: 850000
    },
    {
        id: "PT002",
        name: "Budi",
        age: 45,
        department: "Cardiology",
        admitted: false,
        bill: 1200000
    },
    {
        id: "PT003",
        name: "Citra",
        age: 68,
        department: "Cardiology",
        admitted: true,
        bill: 2500000
    },
    {
        id: "PT004",
        name: "Dimas",
        age: 33,
        department: "Orthopedics",
        admitted: true,
        bill: 640000
    },
    {
        id: "PT005",
        name: "Eka",
        age: 14,
        department: "Pediatrics",
        admitted: false,
        bill: 350000
    }
];


// Function untuk menghitung total pasien
function countTotalPatients(): number {

    // Mengembalikan jumlah seluruh pasien
    return patients.length;
}


// Function untuk menghitung pasien yang sedang dirawat
function countAdmittedPatients(): number {

    // Menyimpan jumlah pasien yang dirawat
    let count = 0;

    // Mengecek setiap pasien
    for (const patient of patients) {

        // Jika pasien sedang dirawat
        if (patient.admitted) {
            count++;
        }
    }

    // Mengembalikan jumlah pasien yang dirawat
    return count;
}


// Function untuk menghitung pasien yang sudah keluar
function countDischargedPatients(): number {

    // Menyimpan jumlah pasien yang sudah keluar
    let count = 0;

    // Mengecek setiap pasien
    for (const patient of patients) {

        // Jika pasien tidak sedang dirawat
        if (!patient.admitted) {
            count++;
        }
    }

    // Mengembalikan jumlah pasien yang sudah keluar
    return count;
}


// Function untuk menghitung jumlah pasien berdasarkan department
function countPatientsByDepartment(department: string): number {

    // Menyimpan jumlah pasien dalam department tertentu
    let count = 0;

    // Mengecek setiap pasien
    for (const patient of patients) {

        // Jika department pasien sesuai
        if (patient.department === department) {
            count++;
        }
    }

    // Mengembalikan jumlah pasien
    return count;
}


// Function untuk mencari tagihan rumah sakit tertinggi
function findHighestBill(): number {

    // Menganggap tagihan pertama sebagai yang tertinggi
    let highest = patients[0].bill;

    // Mengecek tagihan pasien lainnya
    for (let i = 1; i < patients.length; i++) {

        // Jika tagihan saat ini lebih tinggi
        if (patients[i].bill > highest) {
            highest = patients[i].bill;
        }
    }

    // Mengembalikan tagihan tertinggi
    return highest;
}


// Function untuk mencari tagihan rumah sakit terendah
function findLowestBill(): number {

    // Menganggap tagihan pertama sebagai yang terendah
    let lowest = patients[0].bill;

    // Mengecek tagihan pasien lainnya
    for (let i = 1; i < patients.length; i++) {

        // Jika tagihan saat ini lebih rendah
        if (patients[i].bill < lowest) {
            lowest = patients[i].bill;
        }
    }

    // Mengembalikan tagihan terendah
    return lowest;
}


// Function untuk menghitung rata-rata tagihan
function calculateAverageBill(): number {

    // Menyimpan total seluruh tagihan
    let total = 0;

    // Menjumlahkan semua tagihan
    for (const patient of patients) {
        total += patient.bill;
    }

    // Menghitung dan mengembalikan rata-rata tagihan
    return total / countTotalPatients();
}


// Function untuk menghitung total pendapatan rumah sakit
function calculateTotalRevenue(): number {

    // Menyimpan total pendapatan
    let total = 0;

    // Menjumlahkan seluruh tagihan pasien
    for (const patient of patients) {
        total += patient.bill;
    }

    // Mengembalikan total pendapatan
    return total;
}


// Function untuk mendapatkan nama pasien yang sedang dirawat
function getAdmittedPatientNames(): string[] {

    // Array untuk menyimpan nama pasien yang dirawat
    const names: string[] = [];

    // Mengecek setiap pasien
    for (const patient of patients) {

        // Jika pasien sedang dirawat
        if (patient.admitted) {

            // Menambahkan nama pasien ke array
            names.push(patient.name);
        }
    }

    // Mengembalikan daftar nama pasien
    return names;
}


// Function untuk menampilkan laporan rumah sakit
function printHospitalReport(): void {

    // Menampilkan judul laporan
    console.log("=== HOSPITAL DAILY REPORT ===");

    // Menampilkan total pasien
    console.log("Total Patients:", countTotalPatients());

    // Menampilkan jumlah pasien yang dirawat
    console.log("Admitted Patients:", countAdmittedPatients());

    // Menampilkan jumlah pasien yang sudah keluar
    console.log("Discharged Patients:", countDischargedPatients());

    // Menampilkan jumlah pasien Pediatrics
    console.log(
        "Pediatrics Patients:",
        countPatientsByDepartment("Pediatrics")
    );

    // Menampilkan jumlah pasien Cardiology
    console.log(
        "Cardiology Patients:",
        countPatientsByDepartment("Cardiology")
    );

    // Menampilkan jumlah pasien Orthopedics
    console.log(
        "Orthopedics Patients:",
        countPatientsByDepartment("Orthopedics")
    );

    // Menampilkan tagihan tertinggi
    console.log("Highest Hospital Bill: Rp", findHighestBill());

    // Menampilkan tagihan terendah
    console.log("Lowest Hospital Bill: Rp", findLowestBill());

    // Menampilkan rata-rata tagihan
    console.log(
        "Average Hospital Bill: Rp",
        calculateAverageBill()
    );

    // Menampilkan total pendapatan rumah sakit
    console.log(
        "Total Hospital Revenue: Rp",
        calculateTotalRevenue()
    );

    // Menampilkan nama pasien yang sedang dirawat
    console.log(
        "Admitted Patient Names:",
        getAdmittedPatientNames().join(", ")
    );
}


// Memanggil function untuk menampilkan laporan
printHospitalReport();