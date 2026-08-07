/**
 * An internet café charges customers Rp8,000 per hour. 
 * Customers are billed for every started hour. If the total playing time exceeds 5 hours, they receive a 15% discount.
 * Today, a customer used a computer for:
 * 7 hours and 35 minutes
 * 
 * 
 * You need to determine:
 * - Total playing time in minutes
 * - Remaining minutes after full hours
 * - Total billed hours
 * - Total payment before discount
 * - Discount amount
 * - Final payment
 */
let totalWaktuMain: number = (7 * 60) + 35; // Total playing time in minutes
let sisaMenit: number = totalWaktuMain % 60;
let totalJam: number = Math.ceil(totalWaktuMain / 60); // Total billed hours
let tarifPerJam: number = 8000;
let totalBayarSebelumDiskon: number = totalJam * tarifPerJam;
let diskon: number = totalBayarSebelumDiskon > (5 * tarifPerJam) ? totalBayarSebelumDiskon * 0.15 : 0;
let totalBayarAkhir: number = totalBayarSebelumDiskon - diskon;
 
console.log("total waktu main adalah =",totalWaktuMain,"menit")
console.log("sisa menit  adalah =",sisaMenit,"menit")
console.log("total jam yang ditagihkan  adalah =",totalJam,"jam")
console.log("total bayar sebelum diskon adalah =",totalBayarSebelumDiskon)
console.log("diskon yang didapatkan  adalah =",diskon)
console.log("total bayar akhir adalah =",totalBayarAkhir)
