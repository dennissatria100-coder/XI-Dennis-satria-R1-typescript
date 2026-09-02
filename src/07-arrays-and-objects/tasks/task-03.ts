/**
 * A school has attendance data below.
 * Tasks:
 * 1. Get all student's names who are present
 * expected array: ["Andi","Citra"]
 * 2. Get all students who are present
 * expected array: ["Budi"]
 * 3. Get students who are late
 * expected array: ["Deni"]
 * 4. Generate array that contains {name, status}
 */

/**
 */
const students = [
    { id: 1, name: "Andi" },
    { id: 2, name: "Budi" },
    { id: 3, name: "Citra" },
    { id: 4, name: "Deni" },
];

/**
 * Data kehadiran siswa
 */
const attendance = [
    { studentId: 1, status: "present" },
    { studentId: 2, status: "absent" },
    { studentId: 3, status: "present" },
    { studentId: 4, status: "late" },
];


// 1. Mengambil nama siswa yang hadir
// filter() memilih siswa dengan status "present"
// map() mengambil nama siswanya saja
const presentStudents = attendance
    .filter(data => data.status === "present")
    .map(data => students.find(student => student.id === data.studentId)?.name);

console.log("Siswa yang Hadir:");
console.log(presentStudents);


// 2. Mengambil siswa yang tidak hadir
// Status "absent" berarti siswa tidak hadir
const absentStudents = attendance
    .filter(data => data.status === "absent")
    .map(data => students.find(student => student.id === data.studentId)?.name);

console.log("Siswa yang Tidak Hadir:");
console.log(absentStudents);


// 3. Mengambil siswa yang terlambat
// Status "late" berarti siswa terlambat
const lateStudents = attendance
    .filter(data => data.status === "late")
    .map(data => students.find(student => student.id === data.studentId)?.name);

console.log("Siswa yang Terlambat:");
console.log(lateStudents);


// 4. Membuat array yang berisi nama dan status
// find() digunakan untuk mencocokkan studentId dengan id siswa
const studentAttendance = attendance.map(data => ({
    name: students.find(student => student.id === data.studentId)?.name,
    status: data.status
}));

console.log("Data Nama dan Status:");
console.log(studentAttendance);