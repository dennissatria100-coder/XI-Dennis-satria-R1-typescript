/**
 * You are developing a simple exam analytics system.
 * Tasks: 
 * 1. Calculate student score (each correct answer get 20 points)
 * 2. Get students that pass (> 70)
 * 3. Find student who reach highest score 
 * 4. Calculate class's average score
 */    
const students = [
    {
        id: 1,
        name: "Andi",
        answers: ["A", "B", "C", "A", "B"],
    },
    {
        id: 2,
        name: "Budi",
        answers: ["A", "C", "C", "A", "D"],
    },
    {
        id: 3,
        name: "Citra",
        answers: ["B", "B", "C", "A", "B"],
    },
];

// Jawaban yang benar
const correctAnswers = ["A", "B", "C", "A", "B"];


// 1. Menghitung nilai setiap siswa
// Setiap jawaban benar mendapatkan 20 poin
const studentScores = students.map(student => {

    let correct = 0;

    // Membandingkan jawaban siswa dengan jawaban yang benar
    for (let i = 0; i < correctAnswers.length; i++) {
        if (student.answers[i] === correctAnswers[i]) {
            correct++;
        }
    }

    // Setiap jawaban benar bernilai 20
    const score = correct * 20;

    return {
        name: student.name,
        score: score
    };
});

console.log("Student Scores:");
console.log(studentScores);


// 2. Mencari siswa yang lulus
// Syarat lulus adalah nilai lebih dari 70
const passedStudents = studentScores.filter(
    student => student.score > 70
);

console.log("Passed Students:");
console.log(passedStudents);


// 3. Mencari siswa dengan nilai tertinggi
const highestStudent = studentScores.reduce(
    (highest, student) => {
        if (student.score > highest.score) {
            return student;
        }

        return highest;
    }
);

console.log("Highest Score:");
console.log(highestStudent);


// 4. Menghitung rata-rata nilai kelas
const totalScore = studentScores.reduce(
    (total, student) => total + student.score,
    0
);

const averageScore = totalScore / studentScores.length;

console.log("Class Average:");
console.log(averageScore);