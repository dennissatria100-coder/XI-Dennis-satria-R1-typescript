/**
 * A university is selecting students for a full scholarship.
 * A student will receive the scholarship only if all of the following requirements are satisfied:
 * - GPA is at least 3.75
 * - Family monthly income is less than Rp5,000,000
 * - The student has participated in at least 3 competitions
 * - The student has no disciplinary violations
 * - The student has completed all administrative documents.
 * 
 * The admissions office receives the following student information.
 * | Information             | Value      |
 * | ----------------------- | ---------- |
 * | Student Name            | Alya Putri |
 * | GPA                     | 3.89       |
 * | Family Income           | 4200000    |
 * | Competition Count       | 4          |
 * | Has Disciplinary Record | No         |
 * | Documents Complete      | Yes        |
 * 
 * If the student qualifies:
 *  - Scholarship Amount = Rp12,000,000
 * 
 * Otherwise:
 *  - Scholarship Amount = Rp0
 * 
 * Finally, the system should also calculate how much funding remains if the 
 * university has a total scholarship budget of Rp500,000,000.
 * 
 * Task:
 * - Evaluate every requirement using comparison operators.
 * - Combine all conditions using logical operators.
 * - Determine the scholarship amount using the ternary operator.
 * - Calculate the remaining scholarship budget.
 * - Display whether the student is accepted.
 */
let namasiswa: string = "Alya Putri";
let gpa : number = 3.89;
let pendapatankeluarga : number = 4200000;
let jumlahlomba : number = 4;
let memilikicatatandisiplin : boolean = false;
let dokumenlengkap : boolean = true;

let persyaratan : number = (gpa >= 3.75 && pendapatankeluarga <= 5000000 && jumlahlomba >=3 
    && memilikicatatandisiplin && dokumenlengkap) ? 12000000  :0;
let sisaanggaran : number = 500000000 - persyaratan;

console.log("apakah  alya putri diterima sebagai penerima beasiswa =",persyaratan > 0)
console.log("sisa anggaran beasiswa  alya putri adalah =",sisaanggaran)
console.log("jumlah beasiswa yang diterima  alya putri adalah =",persyaratan)
console.log("gpa  alya putri adalah =",gpa)
console.log("pendapatan keluarga  alya putri adalah =",pendapatankeluarga)
console.log("jumlah lomba yang diikuti  alya putri adalah =",jumlahlomba)
console.log("apakah  alya putri memiliki catatan disiplin =",memilikicatatandisiplin)
console.log("apakah  alya putri memiliki dokumen lengkap =",dokumenlengkap)
console.log("nama siswa yang mendaftar beasiswa adalah =",namasiswa)
console.log("apakah  alya putri diterima sebagai penerima beasiswa =",persyaratan > 0)



