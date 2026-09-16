/**
 *Sebuah perusahaan memiliki data gaji karyawan seperti di bawah ini. 
* Departemen HR ingin memproses data karyawan yang sama menggunakan aturan yang berbeda. 
* Contohnya:
* - Menghitung gaji akhir. 
* - Menentukan kelayakan mendapatkan bonus. 
* - Menghasilkan status kinerja karyawan. 
*
* Aturan bonus:
* - Kinerja ≥ 90 → 15% dari gaji dan status "Melampaui Ekspektasi"
* - Kinerja ≥ 80 → 10% dari gaji dan status "Memenuhi Ekspektasi"
* - Kinerja ≥ 70 → 5% dari gaji dan status "Perlu Peningkatan"
* - Di bawah 70 → tidak ada bonus dan status "Tidak Memuaskan"
*
* TUGAS:
* Buatlah fungsi yang dapat digunakan kembali (reusable) yang menerima:
* - array karyawan
* - fungsi callback
*
* Callback tersebut harus menentukan operasi apa yang dilakukan terhadap setiap karyawan. 
* Siswa harus membuat setidaknya tiga callback di bawah ini. 
* Fungsi pemroses tidak boleh memuat aturan bisnis HR tersebut. 
*/
// Membuat type Employee untuk menentukan data setiap karyawan
type Employee = {
    name: string
    salary: number
    performance: number
}

// Menentukan pilihan status berdasarkan performance
type PERFORMANCE_STATUS =
    | "Exceeds Expectations"
    | "Meets Expectations"
    | "Needs Improvement"

// Menambahkan data bonus ke Employee
type EMPLOYEE_BONUS = Employee & {
    bonus: number
}

// Menambahkan data status ke Employee
type EMPLOYEE_PERFORMANCE = Employee & {
    status: PERFORMANCE_STATUS
}


// Data karyawan
const employees: Employee[] = [
    { name: "Alya", salary: 5000000, performance: 92 },
    { name: "Budi", salary: 6500000, performance: 78 },
    { name: "Citra", salary: 7200000, performance: 88 },
    { name: "Dimas", salary: 4500000, performance: 95 },
    { name: "Eka", salary: 8000000, performance: 69 }
]


// Function untuk menghitung bonus dan final salary
function calculateFinalSalary(
    selectedEmployee: Employee
): EMPLOYEE_BONUS {

    let bonus = 0

    // Performance 90 atau lebih mendapatkan bonus 15%
    if (selectedEmployee.performance >= 90) {
        bonus = selectedEmployee.salary * 0.15

    // Performance 80 sampai 89 mendapatkan bonus 10%
    } else if (selectedEmployee.performance >= 80) {
        bonus = selectedEmployee.salary * 0.10

    // Performance 70 sampai 79 mendapatkan bonus 5%
    } else if (selectedEmployee.performance >= 70) {
        bonus = selectedEmployee.salary * 0.05

    // Performance di bawah 70 tidak mendapatkan bonus
    } else {
        bonus = 0
    }

    // Mengembalikan data employee dan bonus
    return {
        ...selectedEmployee,
        bonus: bonus
    }
}


// Function untuk menentukan status performance karyawan
function getPerformanceStatus(
    selectedEmployee: Employee
): EMPLOYEE_PERFORMANCE {

    let status: PERFORMANCE_STATUS

    // Performance 90 atau lebih
    if (selectedEmployee.performance >= 90) {
        status = "Exceeds Expectations"

    // Performance 80 sampai 89
    } else if (selectedEmployee.performance >= 80) {
        status = "Meets Expectations"

    // Performance 70 sampai 79
    } else if (selectedEmployee.performance >= 70) {
        status = "Needs Improvement"

    // Karena type PERFORMANCE_STATUS tidak menyediakan
    // status untuk performance di bawah 70,
    // kita menggunakan status terdekat yang tersedia.
    } else {
        status = "Needs Improvement"
    }

    // Mengembalikan data employee dan status
    return {
        ...selectedEmployee,
        status: status
    }
}


// Function reusable untuk memproses employee
// menggunakan callback yang diberikan
function employeeProcess<T>(
    arr: Employee[],
    callback: (employee: Employee) => T
): T[] {

    // Array untuk menyimpan hasil proses
    const result: T[] = []

    // Melakukan perulangan semua employee
    for (let i = 0; i < arr.length; i++) {

        // Memproses employee menggunakan callback
        const processedEmployee = callback(arr[i])

        // Memasukkan hasil ke array
        result.push(processedEmployee)
    }

    // Mengembalikan semua hasil proses
    return result
}


// Memproses employee untuk mendapatkan bonus
const employeeWithFinalSalary =
    employeeProcess(employees, calculateFinalSalary)


// Memproses employee untuk mendapatkan performance status
const employeeWithPerformanceStatus =
    employeeProcess(employees, getPerformanceStatus)


// Menampilkan hasil employee dengan bonus
console.log("====== EMPLOYEES WITH FINAL SALARY + BONUS ======")
console.log(employeeWithFinalSalary)


// Menampilkan hasil employee dengan performance status
console.log("====== EMPLOYEES WITH PERFORMANCE STATUS ======")
console.log(employeeWithPerformanceStatus)
