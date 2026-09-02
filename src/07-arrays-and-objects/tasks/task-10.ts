/**
 * An online exam has students and questions.
 * Tasks:
 * 1. Calculate each student's score (each correct answer get 25 points)
 * 2. Determine each student's correct answer, exp: [{student:"Andi", correct:0, wrong: 4}]
 * 3. Calculate the average score for each category.
 * 4. Generate final exam analytics
 * expeced result: {
        totalStudents: 3,
        averageScore: 66.67,
        highestScore: 100,
        lowestScore: 50,
        passedStudents: 1,
        failedStudents: 2,
        passRate: 33.33
    }
 */
/**
 */

const questions = [
    {
        id: 1,
        question: "What is TypeScript?",
        correctAnswer: "A",
        category: "TypeScript",
    },
    {
        id: 2,
        question: "Which method transforms an array?",
        correctAnswer: "B",
        category: "Array",
    },
    {
        id: 3,
        question: "Which method filters an array?",
        correctAnswer: "C",
        category: "Array",
    },
    {
        id: 4,
        question: "What does reduce() do?",
        correctAnswer: "D",
        category: "Array",
    },
];

const submissions = [
    {
        student: "Andi",
        answers: [
            { questionId: 1, answer: "A" },
            { questionId: 2, answer: "B" },
            { questionId: 3, answer: "C" },
            { questionId: 4, answer: "D" },
        ],
    },
    {
        student: "Budi",
        answers: [
            { questionId: 1, answer: "B" },
            { questionId: 2, answer: "B" },
            { questionId: 3, answer: "A" },
            { questionId: 4, answer: "D" },
        ],
    },
    {
        student: "Citra",
        answers: [
            { questionId: 1, answer: "A" },
            { questionId: 2, answer: "C" },
            { questionId: 3, answer: "C" },
            { questionId: 4, answer: "B" },
        ],
    },
];


// 1. Menghitung score setiap siswa
const studentScores = submissions.map(submission => {

    // Menghitung jumlah jawaban yang benar
    const correct = submission.answers.filter(answer => {
        const question = questions.find(
            question => question.id === answer.questionId
        );

        return question?.correctAnswer === answer.answer;
    }).length;

    // Setiap jawaban benar mendapat 25 poin
    const score = correct * 25;

    return {
        student: submission.student,
        score: score
    };
});

console.log("1. Student Scores:");
console.log(studentScores);


// 2. Menentukan jumlah jawaban benar dan salah
const answerResults = submissions.map(submission => {

    const correct = submission.answers.filter(answer => {
        const question = questions.find(
            question => question.id === answer.questionId
        );

        return question?.correctAnswer === answer.answer;
    }).length;

    const wrong = submission.answers.length - correct;

    return {
        student: submission.student,
        correct: correct,
        wrong: wrong
    };
});

console.log("\n2. Correct and Wrong Answers:");
console.log(answerResults);


// 3. Menghitung rata-rata score untuk setiap kategori
const categories = ["TypeScript", "Array"];

const categoryAverages = categories.map(category => {

    let totalScore = 0;
    let totalAnswers = 0;

    submissions.forEach(submission => {
        submission.answers.forEach(answer => {

            const question = questions.find(
                question => question.id === answer.questionId
            );

            // Hanya menghitung soal dari kategori yang dipilih
            if (question?.category === category) {
                totalAnswers++;

                if (question.correctAnswer === answer.answer) {
                    totalScore += 25;
                }
            }
        });
    });

    return {
        category: category,
        averageScore: totalScore / totalAnswers
    };
});

console.log("\n3. Average Score by Category:");
console.log(categoryAverages);


// 4. Final exam analytics

// Total seluruh score
const totalScore = studentScores.reduce(
    (total, student) => total + student.score,
    0
);

// Rata-rata score
const averageScore = totalScore / studentScores.length;

// Score tertinggi
const highestScore = Math.max(
    ...studentScores.map(student => student.score)
);

// Score terendah
const lowestScore = Math.min(
    ...studentScores.map(student => student.score)
);

// Siswa yang lulus (score >= 75)
const passedStudents = studentScores.filter(
    student => student.score >= 75
).length;

// Siswa yang gagal
const failedStudents = studentScores.filter(
    student => student.score < 75
).length;

// Persentase kelulusan
const passRate = (passedStudents / studentScores.length) * 100;

const analytics = {
    totalStudents: studentScores.length,
    averageScore: Number(averageScore.toFixed(2)),
    highestScore: highestScore,
    lowestScore: lowestScore,
    passedStudents: passedStudents,
    failedStudents: failedStudents,
    passRate: Number(passRate.toFixed(2))
};

console.log("\n4. Final Exam Analytics:");
console.log(analytics);