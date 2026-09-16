/**
 * Teacher has list of student score:
 */
const scores = [85, 72, 91, 64, 88];

/**
 * Guru ingin mengolah nilai-nilai tersebut dengan cara yang berbeda-beda. 
* Laporan pertama cukup menampilkan setiap nilai:
*
* Nilai: 85
* Nilai: 72
* Nilai: 91
* ...
*
* Laporan kedua harus menentukan apakah setiap siswa lulus. 
* Laporan ketiga harus menentukan peringkat (grade) nilai berdasarkan aturan berikut. 
* | Nilai | Peringkat | 
* | ----- | --------- | 
* | ≥ 90  | A         | 
* | ≥ 80  | B         | 
* | ≥ 70  | C         | 
* | < 70  | D         |

 *Alih-alih membuat berbagai fungsi perulangan, buatlah satu fungsi yang dapat digunakan kembali
* yang menerima logika pemrosesan sebagai callback. 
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