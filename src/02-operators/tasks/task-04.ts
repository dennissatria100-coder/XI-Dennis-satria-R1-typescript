/**
 * An online store is processing a customer's shopping cart.
 * The customer purchased:
 * 
 * | Product             |  Price | Quantity |
 * | ------------------- | -----: | -------: |
 * | Mechanical Keyboard | 850000 |        1 |
 * | Wireless Mouse      | 275000 |        2 |
 * | Mouse Pad           | 120000 |        1 |
 * 
 * Business Rules:
 * - Customers receive 10% discount if the total purchase exceeds Rp1,000,000.
 * - Only Premium members receive free shipping.
 * - Every purchased product increases the total item counter.
 * 
 * Additional Information: Current customer is Premium member.
 * 
 * Task:
 *  - Calculate subtotal.
 *  - Count the total purchased items using an increment operator.
 *  - Determine whether a discount should be applied.
 *  - Calculate the final payment.

 */

const mk : number = 850000;
const wm : number = 275000;
const mp : number = 120000;
const mkq : number = 1;
const wmq : number = 2;
const mpq : number = 1;
const discount : number = 1/10;
const memberpremium : boolean =true;
const mendapatdiskon : boolean = true;
const subtotal : number = (mk*mkq) + (wm*wmq) + (mp*mpq);
let totalitem : number = 0;
totalitem += mkq;
totalitem += wmq;
totalitem += mpq;

console.log("subtotal belanjaan sam dimas adalah =",subtotal)
if (subtotal > 1000000 && mendapatdiskon)
    console.log("total belanjaan sam dimas setelah diskon adalah =",subtotal - (subtotal * discount))  
    console.log("total item belanjaan sam dimas adalah =",totalitem)


