/**
 * A company pays employees based on their monthly salary and overtime hours.
 * Employee Information:
 * | Information    | Value   |
 * | -------------- | ------- |
 * | Employee Name  | Dimas   |
 * | Basic Salary   | 5000000 |
 * | Overtime Hours | 12      |
 * | Overtime Rate  | 50000   |
 *
 * 
 * The company has the following policy:
 * Employees who work more than 10 overtime hours receive an additional Rp300,000 performance bonus.
 * Otherwise, no bonus is given.
 * You need to calculatea and display:
 * - Overtime pay
 * - Bonus
 * - Final salary
 */

let namakaryawan : string = 'Dimas';
let gajipokok : number = 50000000;
let jamlembur : number = 12;
let tariflembur : number = 50000;
let bonus : number = jamlembur >= 10 ? 300000 : 0;


console.log  ("upah lembur sam dimas adalah =",jamlembur*tariflembur)
console.log ("bonus yang didapatkan sam dimas =",bonus )
console.log ("gaji akhir yang didapat sam dimas =",(tariflembur*jamlembur) + gajipokok + bonus)
      