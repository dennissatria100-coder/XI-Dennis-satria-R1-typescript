/**
 * SMK Telkom Malang is preparing the graduation list for Grade 12 students. A student is eligible to graduate only if all of the following requirements are satisfied:

 * - Final score is at least 75
 * - Attendance is at least 90%
 * - All tuition fees have been paid
 * 
 * The administration received the following student information.
 * | Information  | Value      |
 * | ------------ | ---------- |
 * | Student Name | Alya Putri |
 * | Final Score  | 82         |
 * | Attendance   | 94         |
 * | Tuition Paid | Yes        |
 * 
 * Tasks:
 * 1. Declare all required variables.
 * 2. Implement the decision using an if statement.
 * 3. Display the appropriate message. if student meets all requirement, 
 * will be display "Congratulations! You are eligible to graduate.", 
 * otherwise display "You are not eligible to graduate."
 */
let nama: string = "Alya Putri";
let nilaiakhir: number = 82;
let kehadiran : number = 94;
let biayalunas: boolean = true;

if (nilaiakhir >= 75 && kehadiran >= 90 && biayalunas) { // Periksa apakah semua persyaratan kelulusan telah terpenuhi.
    console.log("Congratulations! You are eligible to graduate."); // Tampilkan pesan kelulusan jika semua persyaratan terpenuhi.
}

else {
    console.log("You are not eligible to graduate.");// Tampilkan pesan tidak kelulusan jika salah satu persyaratan tidak terpenuhi.
}
