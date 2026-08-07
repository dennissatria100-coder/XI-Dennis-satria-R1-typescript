/**
 * A hotel determines room availability using the following rules.
 * First, the system checks whether rooms are still available.
 * If rooms are available:
 * - Premium members receive a free room upgrade.
 * - Regular customers receive the reserved room only.
 * 
 * If no rooms are available:
 * - Premium members are placed on the priority waiting list.
 * - Regular customers are informed that no rooms are available.
 * 
 * Today's reservation:
 * | Information    | Value       |
 * | -------------- | ----------- |
 * | Customer Name  | Nadia Putri |
 * | Premium Member | Yes         |
 * | Room Available | No          |
 * 
 * The system should display the appropriate message.
 * Student Tasks: 
 * 1. Declare all variables.
 * 2. Implement the logic using nested if statements.
 * 3. Display the reservation result.
 */
let customerName: string = "Nadia Putri";
let isPremiumMember: boolean = true;
let isRoomAvailable: boolean = false;

if (isRoomAvailable) { // Periksa apakah kamar tersedia.
    if (isPremiumMember) { // Periksa apakah pelanggan adalah anggota premium.
        console.log("Congratulations! You have received a free room upgrade."); // Tampilkan pesan jika pelanggan premium menerima upgrade kamar gratis.
    } else {
        console.log("Your reserved room is ready."); // Tampilkan pesan jika pelanggan reguler menerima kamar yang dipesan.
    }

} else {    // Jika kamar tidak tersedia.
    if (isPremiumMember) { // Periksa apakah pelanggan adalah anggota premium.
        console.log("You have been placed on the priority waiting list."); // Tampilkan pesan jika pelanggan premium ditempatkan pada daftar tunggu prioritas.
    } else {
        console.log("We apologize, but no rooms are available at the moment."); // Tampilkan pesan jika pelanggan reguler diberitahu bahwa tidak ada kamar yang tersedia.
    }
}

