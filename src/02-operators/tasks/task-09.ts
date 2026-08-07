/**
 * An online marketplace wants to calculate the customer's final payment and reward points after checkout.
 * The customer purchases the following items:
 * | Product             |  Price | Quantity |
 * | ------------------- | -----: | -------: |
 * | Mechanical Keyboard | 850000 |        1 |
 * | Wireless Mouse      | 275000 |        2 |
 * | Monitor Stand       | 420000 |        1 |
 * 
 * Customer Information:
 * | Information       | Value                            |
 * | ----------------- | -------------------------------- |
 * | Voucher Value     | 100000                           |
 * | Premium Member    | Yes                              |
 * | Reward Point Rate | 1 point for every Rp50,000 spent |
 * 
 * Business Rules:
 * - Premium members receive 10% discount.
 * - Voucher is deducted after the membership discount.
 * - Reward points are calculated from the final payment before tax.
 * - VAT is 11%.
 * - Free shipping is available if:
 * - Premium member OR
 * - Final payment before tax exceeds Rp1,500,000.
 * 
 * The checkout system must calculate:
 * - Product subtotal
 * - Membership discount
 * - Voucher deduction
 * - Payment before tax
 * - VAT
 * - Final payment
 * - Reward points
 * - Free shipping eligibility

 */
let mechanicalKeyboardPrice: number = 850000;
let wirelessMousePrice: number = 275000;
let monitorStandPrice: number = 420000;
let mechanicalKeyboardQuantity: number = 1;
let wirelessMouseQuantity: number = 2;
let monitorStandQuantity: number = 1;
let voucherValue: number = 100000;
let isPremiumMember: boolean = true;
let rewardPointRate: number = 50000;
let vatRate: number = 0.11;

let productSubtotal: number = (mechanicalKeyboardPrice * mechanicalKeyboardQuantity) + (wirelessMousePrice * wirelessMouseQuantity) + (monitorStandPrice * monitorStandQuantity);
let membershipDiscount: number = isPremiumMember ? productSubtotal * 0.10 : 0;
let paymentBeforeVoucher: number = productSubtotal - membershipDiscount;
let paymentAfterVoucher: number = paymentBeforeVoucher - voucherValue;
let vat: number = paymentAfterVoucher * vatRate;
let finalPayment: number = paymentAfterVoucher + vat;
let rewardPoints: number = Math.floor(paymentAfterVoucher / rewardPointRate);
let isEligibleForFreeShipping: boolean = isPremiumMember || paymentBeforeVoucher > 1500000;


console.log("Product subtotal is =", productSubtotal);
console.log("Membership discount is =", membershipDiscount);
console.log("Payment after voucher deduction is =", paymentAfterVoucher);
console.log("VAT is =", vat);
console.log("Final payment is =", finalPayment);
console.log("Reward points earned are =", rewardPoints);
console.log("Is eligible for free shipping =", isEligibleForFreeShipping);
