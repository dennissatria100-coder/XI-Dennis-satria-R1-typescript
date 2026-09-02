/**
 * A university stores enrollment information at following array
 * The university needs a report containing:
 * - Total students
 * - Active students
 * - Inactive students
 * - Software Engineering students
 * - Networking students
 * - Multimedia students
 * 
 * Complete following functions!
 */

const students = [
    {
        name: "Alya",
        major: "Software Engineering",
        active: true
    },
    {
        name: "Budi",
        major: "Networking",
        active: false
    },
    {
        name: "Citra",
        major: "Software Engineering",
        active: true
    },
    {
        name: "Dimas",
        major: "Multimedia",
        active: true
    },
    {
        name: "Eka",
        major: "Networking",
        active: false
    }
];


// 1. MENGHITUNG SISWA AKTIF
function countActiveStudents(
    students: { name: string; major: string; active: boolean }[]
): number {

    let count = 0;

    for (let i = 0; i < students.length; i++) {

        if (students[i].active === true) {
            count++;
        }

    }

    return count;
}



// 2. MENGHITUNG SISWA TIDAK AKTIF

function countInactiveStudents(
    students: { name: string; major: string; active: boolean }[]
): number {

    let count = 0;

    for (let i = 0; i < students.length; i++) {

        if (students[i].active === false) {
            count++;
        }

    }

    return count;
}


// 3. MENGHITUNG SISWA BERDASARKAN JURUSAN


function countStudentsByMajor(
    students: { name: string; major: string; active: boolean }[],
    major: string
): number {

    let count = 0;

    for (let i = 0; i < students.length; i++) {

        if (students[i].major === major) {
            count++;
        }

    }

    return count;
}

// 4. MENAMPILKAN LAPORAN

function printEnrollmentReport(
    students: { name: string; major: string; active: boolean }[]
): void {

    console.log("====================================");
    console.log("        ENROLLMENT REPORT");
    console.log("====================================");

    // Menampilkan jumlah seluruh siswa
    console.log(
        "Total Students:",
        students.length
    );

    // Menampilkan jumlah siswa aktif
    console.log(
        "Active Students:",
        countActiveStudents(students)
    );

    // Menampilkan jumlah siswa tidak aktif
    console.log(
        "Inactive Students:",
        countInactiveStudents(students)
    );

    // Menampilkan jumlah siswa Software Engineering
    console.log(
        "Software Engineering Students:",
        countStudentsByMajor(
            students,
            "Software Engineering"
        )
    );

    // Menampilkan jumlah siswa Networking
    console.log(
        "Networking Students:",
        countStudentsByMajor(
            students,
            "Networking"
        )
    );

    // Menampilkan jumlah siswa Multimedia
    console.log(
        "Multimedia Students:",
        countStudentsByMajor(
            students,
            "Multimedia"
        )
    );

    console.log("====================================");
}
// MENJALANKAN PROGRAM
printEnrollmentReport(students);