/**
 * An Internet Service Provider recommends an internet package based on the customer's monthly data usage.
 * Business Rules
 * | Monthly Usage    | Recommended Package |
 * | ---------------- | ------------------- |
 * | Less than 50 GB  | Basic               |
 * | 50–150 GB        | Standard            |
 * | More than 150 GB | Premium             |
 * 
 * Today's customer has used:
 * | Information   | Value        |
 * | ------------- | ------------ |
 * | Customer Name | Raka Saputra |
 * | Monthly Usage | 124 GB       |
 * 
 * Tasks:
 * 1. Declare all variables.
 * 2. Implement the business rules using if...else if...else.
 * 3. Display the recommended package.
 */
let customerName: string = "Raka Saputra";
let monthlyUsage: number = 124;
let recommendedPackage: string;     

if (monthlyUsage < 50) { // Periksa apakah penggunaan bulanan kurang dari 50 GB.
    recommendedPackage = "Basic"; // Tetapkan paket yang direkomendasikan sebagai "Basic".
}   

else if (monthlyUsage >= 50 && monthlyUsage <= 150) { // Periksa apakah penggunaan bulanan antara 50 GB dan 150 GB.
    recommendedPackage = "Standard"; // Tetapkan paket yang direkomendasikan sebagai "Standard".
}