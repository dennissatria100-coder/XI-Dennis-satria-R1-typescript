/**
 * A company wants to create an employee salary management system.
 * Each employee has:
 * - Employee ID
 * - Name
 * - Position
 * - Basic salary
 * - Performance bonus
 * 
 * for example:
 * | Property     | Value            |
 * | ------------ | ---------------- |
 * | Employee ID  | EMP001           |
 * | Name         | Kevin De Bruyne  |
 * | Position     | Senior Developer |
 * | Basic Salary | Rp12,000,000     |
 * | Bonus        | Rp2,000,000      |
 * 
 * The company does not want employees or other parts of the application to directly modify their salary.
 * Student Tasks
 * - Create class Employee
 * - Use private properties for sensitive data such as:
 *   * private basicSalary: number;
 *   * private bonus: number;
 * - Create methods:
 *   * getBasicSalary()
 *   * setBasicSalary()
 *   * addBonus()
 *   * getTotalSalary()
 *   * showProfile()
 * - Business Rules
 *   * setBasicSalary():
 *     - Salary cannot be negative.
 *     - Salary must be greater than 0.
 *   * addBonus():
 *     - Bonus cannot be negative.
 *   * getTotalSalary():
 *     - basicSalary + bonus
 * - Implement class with object
 */

class Employee {
    private basicSalary: number;
    private bonus: number;

    constructor(
        private employeeId: string,
        private name: string,
        private position: string,
        basicSalary: number
    ) {
        this.basicSalary = basicSalary;
        this.bonus = 0;
    }

    public getBasicSalary(): number {
        return this.basicSalary;
    }

    public setBasicSalary(salary: number): void {
        if (salary <= 0) {
            console.log("Gaji harus lebih dari 0.");
            return;
        }

        this.basicSalary = salary;
        console.log("Gaji berhasil diubah.");
    }

    public addBonus(amount: number): void {
        if (amount < 0) {
            console.log("Bonus tidak boleh negatif.");
            return;
        }

        this.bonus += amount;
        console.log(`Bonus berhasil ditambahkan: Rp${amount}`);
    }

    public getTotalSalary(): number {
        return this.basicSalary + this.bonus;
    }

    public showProfile(): void {
        console.log("=== Employee Profile ===");
        console.log(`Employee ID : ${this.employeeId}`);
        console.log(`Name        : ${this.name}`);
        console.log(`Position    : ${this.position}`);
        console.log(`Basic Salary: Rp${this.basicSalary}`);
        console.log(`Bonus       : Rp${this.bonus}`);
        console.log(`Total Salary: Rp${this.getTotalSalary()}`);
    }
}


// Membuat object Employee
const employee = new Employee(
    "EMP001",
    "Kevin De Bruyne",
    "Senior Developer",
    12000000
);

// Menambahkan bonus
employee.addBonus(2000000);

// Menampilkan total gaji
console.log(`Total Salary: Rp${employee.getTotalSalary()}`);

// Menampilkan profile
employee.showProfile();