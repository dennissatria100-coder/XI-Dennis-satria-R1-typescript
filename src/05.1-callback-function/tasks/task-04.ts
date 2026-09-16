/**
 * An LMS stores assignment scores:
 */
const scores = [92, 68, 84, 73, 95, 61, 88];
/**
 * LMS perlu melakukan berbagai analisis:
* 1. Menentukan apakah setiap siswa lulus. Nilai kelulusan adalah 70.
* 2. Mengonversi setiap nilai menjadi predikat. 
* | Nilai | Predikat | 
* | ----- | -------- | 
* | ≥ 90  | A        | 
* | ≥ 80  | B        | 
* | ≥ 70  | C        | 
* | < 70  | D        | 
*
* 3. Menghitung nilai setelah menambahkan 5 poin bonus. 
* 4. Menentukan apakah nilai tersebut dikategorikan sebagai "Excellent" (istimewa). 
* Nilai di atas 90 akan dikategorikan sebagai "Excellent", sedangkan sisanya "Reguler". 
*
*
* Alih-alih membuat empat perulangan (loop) terpisah, buatlah fungsi yang dapat digunakan kembali (reusable) yang menerima *callback* untuk melakukan transformasi nilai. 
*/

// Function untuk memproses semua nilai menggunakan callback
function processScores(
    scores: number[],
    callback: (score: number) => void
): void {

    // Mengulang semua nilai satu per satu
    for (let i = 0; i < scores.length; i++) {

        // Mengirim setiap nilai ke callback
        callback(scores[i]);
    }
}

// 1. Menentukan apakah siswa lulus
function checkPassed(score: number): void {

    // Nilai 70 atau lebih dinyatakan lulus
    if (score >= 70) {
        console.log(`Score: ${score} - Passed`);
    } else {
        console.log(`Score: ${score} - Failed`);
    }
}

// 2. Mengubah nilai menjadi grade
function convertToGrade(score: number): void {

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

    console.log(`Score: ${score} - Grade: ${grade}`);
}

// 3. Menambahkan 5 poin bonus
function addBonus(score: number): void {

    // Menambahkan 5 poin ke nilai awal
    const bonusScore = score + 5;

    console.log(`Score: ${score} - After Bonus: ${bonusScore}`);
}

// 4. Menentukan apakah nilai Excellent atau Reguler
function checkExcellent(score: number): void {

    // Nilai lebih dari 90 dianggap Excellent
    if (score > 90) {
        console.log(`Score: ${score} - Excellent`);
    } else {
        console.log(`Score: ${score} - Reguler`);
    }
}

// Menentukan siswa yang lulus
processScores(scores, checkPassed);

console.log("");

// Mengubah nilai menjadi grade
processScores(scores, convertToGrade);

console.log("");

// Menambahkan 5 poin bonus
processScores(scores, addBonus);

console.log("");

// Menentukan nilai Excellent atau Reguler
processScores(scores, checkExcellent);