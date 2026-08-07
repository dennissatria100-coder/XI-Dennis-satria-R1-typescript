/**
 * A bank evaluates loan applications using the following policy.
 * First Screening
 * Applicants must satisfy both requirements:
 * - Monthly income is at least Rp8,000,000
 * - Credit score is at least 700
 * If they pass the first screening, continue to the second screening.
 * 
 * Second Screening
 * - Existing debt must not exceed 30% of monthly income.
 * - Employment status must be permanent.
 * 
 * 
 * Decision Rules:
 * - Pass both screenings → Loan Approved
 * - Pass first screening only → Manual Review
 * - Fail first screening → Loan Rejected
 * 
 * Today's applicant:
 * | Information        | Value       |
 * | ------------------ | ----------- |
 * | Applicant          | Andi Wijaya |
 * | Monthly Income     | 10000000    |
 * | Credit Score       | 725         |
 * | Existing Debt      | 2500000     |
 * | Permanent Employee | Yes         |
 * 
 * Student Tasks:
 * 1. Declare all variables.
 * 2. Implement both screening stages.
 * 3. Display the loan decision.
 */
let applicant: string = "Andi Wijaya";
let monthlyIncome: number = 10000000;
let creditScore: number = 725;
let existingDebt: number = 2500000;
let isPermanentEmployee: boolean = true;

if (monthlyIncome >= 8000000 && creditScore >= 700) { // Periksa apakah pemohon lulus penyaringan pertama.
    if (existingDebt <= 0.3 * monthlyIncome && isPermanentEmployee) { // Periksa apakah pemohon lulus penyaringan kedua.
        console.log("Loan Approved"); // Tampilkan pesan jika pemohon memenuhi syarat untuk pinjaman.
    } else {
        console.log("Manual Review"); // Tampilkan pesan jika pemohon lulus penyaringan pertama tetapi gagal penyaringan kedua.
    }

} else {
    console.log("Loan Rejected"); // Tampilkan pesan jika pemohon gagal penyaringan pertama.
}