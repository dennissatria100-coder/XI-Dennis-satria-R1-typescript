/**
 * A teacher has a list of students and their exam scores below.
 * The teacher wants to analyze the exam results.
 * Tasks:
 * 1. Get an array containing only the student names.
 * expected array: ["Andi", "Budi", "Citra", "Deni", "Eka"]
 * 2. Get students who passed. Passing score is >= 70. 
 * expected array: [
 * { name: "Andi", score: 85 },
 * { name: "Citra", score: 91 },
 * { name: "Deni", score: 74 }
 * ]
 * 
 * 3. Find the student named "Citra".
 * 4. Calculate the average score.
 */

const students = [
  { name: "Andi", score: 85 },
  { name: "Budi", score: 62 },
  { name: "Citra", score: 91 },
  { name: "Deni", score: 74 },
  { name: "Eka", score: 55 },
];
// 1. Mengambil nama siswa saja menggunakan map()
const studentNames = students.map(student => student.name);

console.log("Nama Siswa:");
console.log(studentNames);


// 2. Mengambil siswa yang lulus menggunakan filter()
// Syarat lulus adalah nilai >= 70
const passedStudents = students.filter(student => student.score >= 70);

console.log("Siswa yang Lulus:");
console.log(passedStudents);


// 3. Mencari siswa bernama "Citra" menggunakan find()
const citra = students.find(student => student.name === "Citra");

console.log("Data Citra:");
console.log(citra);


// 4. Menghitung rata-rata nilai menggunakan reduce()
const totalScore = students.reduce(
  (total, student) => total + student.score,
  0
);

const averageScore = totalScore / students.length;

console.log("Rata-rata Nilai:");
console.log(averageScore);