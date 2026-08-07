/**
 * A hospital emergency department must determine the priority level of every arriving patient.
 * The hospital follows these rules:
 * 1. If the patient's condition is critical, they are immediately assigned to the Emergency Room.
 * 2. Otherwise, if the patient has an appointment:
 *  - Elderly patients (age ≥ 60) receive Priority Queue.
 *  - Other patients receive Regular Queue.
 * 3. Otherwise:
 *  - Patients with health insurance are assigned to the Insurance Registration Counter.
 *  - Patients without insurance are assigned to the General Registration Counter.
 * 
 * Today's patient information:
 * | Information        | Value      |
 * | ------------------ | ---------- |
 * | Patient Name       | Siti Rahma |
 * | Critical Condition | No         |
 * | Has Appointment    | Yes        |
 * | Age                | 67         |
 * | Has Insurance      | Yes        |
 * 
 * Tasks: 
 * 1. Declare all required variables.
 * 2. Implement the hospital workflow using conditional statements.
 * 3. Display the patient's destination.
 */
let patientName: string = "Siti Rahma";
let isCriticalCondition: boolean = false;
let hasAppointment: boolean = true;
let age: number = 67;
let hasInsurance: boolean = true;

if (isCriticalCondition) { // Periksa apakah kondisi pasien kritis.
    console.log("Patient assigned to Emergency Room."); // Tampilkan pesan jika pasien dikirim ke ruang gawat darurat.
}

else if (hasAppointment) { // Periksa apakah pasien memiliki janji temu.
    if (age >= 60) { // Periksa apakah pasien berusia 60 tahun atau lebih.
        console.log("Patient assigned to Priority Queue."); // Tampilkan pesan jika pasien lansia dikirim ke antrean prioritas.
    } else {
        console.log("Patient assigned to Regular Queue."); // Tampilkan pesan jika pasien non-lansia dikirim ke antrean reguler.
    }

} else { // Jika pasien tidak memiliki janji temu.
    if (hasInsurance) { // Periksa apakah pasien memiliki asuransi kesehatan.
        console.log("Patient assigned to Insurance Registration Counter."); // Tampilkan pesan jika pasien dengan asuransi dikirim ke loket pendaftaran asuransi.
    } else {
        console.log("Patient assigned to General Registration Counter."); // Tampilkan pesan jika pasien tanpa asuransi dikirim ke loket pendaftaran umum.
    }    

}