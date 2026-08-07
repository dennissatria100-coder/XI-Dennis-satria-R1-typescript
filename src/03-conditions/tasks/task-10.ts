/**
 * A university allows students to register for advanced programming courses only if they satisfy all academic requirements.

Registration Process

Step 1 — Academic Status
The student must:
 - Be actively enrolled.
 - Have completed tuition payment.

If either requirement is not satisfied:
Registration Rejected

Otherwise, continue.

Step 2 — Academic Requirements
The student must:
- Pass Programming Fundamentals.
- Pass Database Systems.
- Have a GPA of at least 3.20.
If these requirements are satisfied, continue.
Otherwise:
Academic Requirements Not Met

Step 3 — Seat Availability
If seats are still available:
- Registration Successful
Otherwise:
- Added to Waiting List

Student Information:
| Information                     | Value       |
| ------------------------------- | ----------- |
| Student Name                    | Nadia Putri |
| Active Student                  | Yes         |
| Tuition Paid                    | Yes         |
| Passed Programming Fundamentals | Yes         |
| Passed Database Systems         | Yes         |
| GPA                             | 3.45        |
| Seats Available                 | No          |

Student Tasks
- Declare all variables.
- Implement the registration workflow.
- Use nested conditional statements.
- Display the final registration result.
 */

let studentName: string = "Nadia Putri";
let isActiveStudent: boolean = true;
let isTuitionPaid: boolean = true;
let hasPassedProgrammingFundamentals: boolean = true;
let hasPassedDatabaseSystems: boolean = true;
let gpa: number = 3.45;
let areSeatsAvailable: boolean = false;     

if (isActiveStudent && isTuitionPaid) { // Periksa apakah mahasiswa aktif dan telah membayar biaya kuliah.
    if (hasPassedProgrammingFundamentals && hasPassedDatabaseSystems && gpa >= 3.20) { // Periksa apakah mahasiswa telah lulus mata kuliah dasar pemrograman, sistem basis data, dan memiliki IPK minimal 3.20.
        if (areSeatsAvailable) { // Periksa apakah masih ada kursi yang tersedia.   
            console.log("Registration Successful"); // Tampilkan pesan jika pendaftaran berhasil.
        } else {
            console.log("Added to Waiting List"); // Tampilkan pesan jika mahasiswa ditambahkan ke daftar tunggu.
        }   
    } else {
        console.log("Academic Requirements Not Met"); // Tampilkan pesan jika mahasiswa tidak memenuhi persyaratan akademik.
    }

} else {
    console.log("Registration Rejected"); // Tampilkan pesan jika mahasiswa tidak aktif atau belum membayar biaya kuliah.
}