/**
 * An LMS stores student performance data below.
 * The school wants to analyze students using different criteria.
 * A student is considered academically successful if:
 * - Score ≥ 75
 * - Attendance ≥ 90%
 * 
 * 
 * The teacher wants to generate:
 *  - Pass/fail status.
 *  - Academic performance category.
 *  - Attendance status.
 *  - Final recommendation.
 * 
 * Recommendation Rules:
 * ----------------------------------------------------------------|
 * | Condition                      | Recommendation               |
 * | ------------------------------ | ---------------------------- |
 * | Score ≥ 90 AND attendance ≥ 90 | Excellent                    |
 * | Score ≥ 75 AND attendance ≥ 90 | Good                         |
 * | Score ≥ 75 BUT attendance < 90 | Improve Attendance           |
 * | Score < 75                     | Improve Academic Performance |
 * ----------------------------------------------------------------|
 * 
 * Challenge:
 * - processStudents() should know nothing about these rules.
 * - It should only process the students and execute the callback.
 */

/**
 * Data siswa yang akan diproses.
 * Setiap siswa memiliki:
 * - name       = nama siswa
 * - score      = nilai akademik
 * - attendance = persentase kehadiran
 */

const students = [
    { name: "Alya", score: 92, attendance: 96 },
    { name: "Budi", score: 68, attendance: 88 },
    { name: "Citra", score: 84, attendance: 91 },
    { name: "Dimas", score: 73, attendance: 95 },
    { name: "Eka", score: 95, attendance: 82 },
    { name: "Fajar", score: 79, attendance: 97 }
];


/**
 */
function processStudents(students: any[], callback: Function) {

    // Melakukan perulangan untuk setiap siswa
    for (let student of students) {

        // Menjalankan callback dengan data siswa
        callback(student);
    }
}


/**
 * Callback digunakan untuk menentukan hasil dari setiap siswa.
 */
function analyzeStudent(student: any) {

    // Menentukan status akademik.
    // Siswa berhasil jika nilai minimal 75
    // dan kehadiran minimal 90%.
    let passFail: string;

    if (student.score >= 75 && student.attendance >= 90) {
        passFail = "Pass";
    } else {
        passFail = "Fail";
    }


    // Menentukan kategori akademik berdasarkan nilai.
    let performance: string;

    if (student.score >= 90) {
        performance = "Excellent";
    } else if (student.score >= 75) {
        performance = "Good";
    } else {
        performance = "Needs Improvement";
    }


    // Menentukan status kehadiran.
    let attendanceStatus: string;

    if (student.attendance >= 90) {
        attendanceStatus = "Good Attendance";
    } else {
        attendanceStatus = "Improve Attendance";
    }


    // Menentukan rekomendasi akhir berdasarkan
    // nilai dan kehadiran siswa.
    let recommendation: string;

    if (student.score >= 90 && student.attendance >= 90) {
        recommendation = "Excellent";
    } else if (student.score >= 75 && student.attendance >= 90) {
        recommendation = "Good";
    } else if (student.score >= 75 && student.attendance < 90) {
        recommendation = "Improve Attendance";
    } else {
        recommendation = "Improve Academic Performance";
    }


    // Menampilkan hasil analisis siswa
    console.log("--------------------------------");
    console.log(`Name: ${student.name}`);
    console.log(`Score: ${student.score}`);
    console.log(`Attendance: ${student.attendance}%`);
    console.log(`Pass/Fail: ${passFail}`);
    console.log(`Performance: ${performance}`);
    console.log(`Attendance Status: ${attendanceStatus}`);
    console.log(`Recommendation: ${recommendation}`);
}

// analyzeStudent = callback yang digunakan untuk menganalisis siswa.
processStudents(students, analyzeStudent);