/**
 * An airline automatically determines a passenger's check-in status.
 * Business Rules
 * Step 1
 * If the passenger has not checked in online, display:
 * "Please complete online check-in first.""
 * 
 * Otherwise, continue.
 * Step 2
 * If baggage weight exceeds 20 kg:
 * - Business Class → Extra baggage allowed.
 * - Economy Class → Additional baggage fee required.
 * 
 * Otherwise:
 * Proceed to boarding pass printing.
 * 
 * Passenger Information
 * | Information     | Value         |
 * | --------------- | ------------- |
 * | Passenger       | Fajar Nugroho |
 * | Online Check-in | Yes           |
 * | Cabin Class     | Economy       |
 * | Baggage Weight  | 24 kg         |
 * 
 * Student Tasks
 * 1. Declare all variables.
 * 2. Implement the airline decision process.
 * 3. Display the correct message.
 */
let passenger: string = "Fajar Nugroho";
let onlineCheckIn: boolean = true;
let cabinClass: string = "Economy";
let baggageWeight: number = 24;

if (!onlineCheckIn) { // Periksa apakah penumpang belum melakukan check-in online.
    console.log("Please complete online check-in first."); // Tampilkan pesan jika penumpang belum melakukan check-in online.
}       

else {
    if (baggageWeight > 20) { // Periksa apakah berat bagasi melebihi 20 kg.
        if (cabinClass === "Business") { // Periksa apakah penumpang berada di kelas bisnis.
            console.log("Extra baggage allowed."); // Tampilkan pesan jika penumpang kelas bisnis diperbolehkan membawa bagasi tambahan.
        } else if (cabinClass === "Economy") { // Periksa apakah penumpang berada di kelas ekonomi.
            console.log("Additional baggage fee required."); // Tampilkan pesan jika penumpang kelas ekonomi harus membayar biaya tambahan untuk bagasi.
        }
    } else {
        console.log("Proceed to boarding pass printing."); // Tampilkan pesan jika berat bagasi tidak melebihi 20 kg, lanjutkan ke pencetakan boarding pass.
    }
}