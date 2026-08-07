/**
 * A university is selecting students for a full scholarship.
 * The first screening requires:
 *  - GPA ≥ 3.75
 *  - Family income < Rp5,000,000
 * 
 * If the student passes the first screening, the university performs a second screening.
 * The second screening requires:
 *  - Competition participation ≥ 3
 *  - No disciplinary violations
 *  - Administrative documents are complete
 * 
 * Only students who pass both screening stages receive the scholarship.
 * Student information:
 * | Information             | Value         |
 * | ----------------------- | ------------- |
 * | Student Name            | Fajar Hidayat |
 * | GPA                     | 3.86          |
 * | Family Income           | 4200000       |
 * | Competition Count       | 4             |
 * | Has Disciplinary Record | No            |
 * | Documents Complete      | Yes           |
 * 
 * Display one of the following messages:
 *  - Scholarship Approved
 *  - Passed First Screening, but Failed Second Screening
 *  - Passed First Screening, but Failed Second Screening
 * 
 * Student Tasks
 *  - Declare all variables.
 *  - Implement the first screening.
 *  - Implement the second screening only if the first screening is passed.
 *  - Display the correct result.
 */
let studentName: string = "Fajar Hidayat";
let gpa: number = 3.86;
let familyIncome: number = 4200000;
let competitionCount: number = 4;
let hasDisciplinaryRecord: boolean = false;
let documentsComplete: boolean = true;

if (gpa >= 3.75 && familyIncome < 5000000) { // Periksa apakah siswa lulus penyaringan pertama.
    if (competitionCount >= 3 && !hasDisciplinaryRecord && documentsComplete) { // Periksa apakah siswa lulus penyaringan kedua.
        console.log("Scholarship Approved"); // Tampilkan pesan jika siswa memenuhi syarat untuk beasiswa.
    } else {
        console.log("Passed First Screening, but Failed Second Screening"); // Tampilkan pesan jika siswa lulus penyaringan pertama tetapi gagal penyaringan kedua.
    }

} else {
    console.log("Failed First Screening"); // Tampilkan pesan jika siswa gagal penyaringan pertama.
}