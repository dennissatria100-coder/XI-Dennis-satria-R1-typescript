/**
 * Teacher has list of student score:
 */
const scores = [85, 72, 91, 64, 88];

/**
 * The teacher wants to process the scores in different ways.
 * One report should simply display each score:
 * 
 * Score: 85
 * Score: 72
 * Score: 91
 * ...
 * 
 * Second report should determine whether each student passed.
 * Third report should determine grade of score with rules below.
 * | Score | Grade |
 * | ----- | ----- |
 * | ≥ 90  | A     |
 * | ≥ 80  | B     |
 * | ≥ 70  | C     |
 * | < 70  | D     |

 * Instead of creating different looping functions, create one reusable 
 * function that receives the processing logic as a callback.
 */

// Function untuk memproses semua nilai menggunakan callback
function processScores(
    scores: number[],
    callback: (score: number) => void
): void {

    // Mengulang semua nilai yang ada di dalam array
    for (let i = 0; i < scores.length; i++) {

        // Menjalankan callback untuk setiap nilai
        callback(scores[i]);
    }
}

// Function untuk menampilkan nilai siswa
function printScore(score: number): void {
    console.log(`Score: ${score}`);
}

// Function untuk menentukan grade berdasarkan nilai
function showGrade(score: number): void {

    let grade: string;

    if (score >= 90) {
        grade = "A";
    } else if (score >= 80) {
        grade = "B";
    } else if (score >= 70) {
        grade = "C";
    } else {
        grade = "D";
    }

    console.log(`Score: ${score}, Grade: ${grade}`);
}

// Memproses nilai dengan callback printScore
processScores(scores, printScore);

// Memproses nilai dengan callback showGrade
processScores(scores, showGrade);