/**
* Sistem sekolah perlu mengirimkan pemberitahuan kepada siswa setelah suatu peristiwa penting terjadi.
* Sistem pemberitahuan itu sendiri tidak perlu mengetahui jenis pemberitahuan apa yang akan dikirimkan.
* Sebaliknya, tindakan pemberitahuan tersebut disediakan oleh fungsi lain.
* Sebagai contoh, ketika seorang siswa berhasil mendaftar untuk suatu mata pelajaran, sistem dapat menampilkan pesan pendaftaran.
 */

// Function registerStudent digunakan untuk melakukan proses registrasi siswa
function registerStudent(
    // studentName digunakan untuk menyimpan nama siswa
    // Tipe string berarti data yang dimasukkan harus berupa teks
    studentName: string,

    // callback adalah function yang akan dijalankan setelah proses registrasi
    // callback menerima parameter name bertipe string
    // void berarti callback tidak mengembalikan nilai
    callback: (name: string) => void
): void {

    // Menampilkan pesan bahwa proses registrasi sedang dilakukan
    console.log(`Registering ${studentName}...`);

    // Menjalankan callback dan memberikan nama siswa sebagai parameter
    callback(studentName);
}


// Function ini digunakan untuk menampilkan pesan
// bahwa siswa berhasil melakukan registrasi
function showRegistrationMessage(name: string): void {

    // Menampilkan nama siswa dan pesan berhasil registrasi
    console.log(`${name} successfully registered.`);
}


// Function ini merupakan function tambahan sesuai dengan tugas
// untuk menampilkan pesan selamat datang kepada siswa
function showWelcomeMessage(name: string): void {

    // Menampilkan pesan selamat datang menggunakan nama siswa
    console.log(`Welcome to the school, ${name}!`);
}


// Memanggil function registerStudent
// "John Cena" diberikan sebagai nama siswa
// showRegistrationMessage diberikan sebagai callback
registerStudent("John Cena", showRegistrationMessage);


// Memanggil function registerStudent lagi
// "John Cena" diberikan sebagai nama siswa
// showWelcomeMessage diberikan sebagai callback
registerStudent("John Cena", showWelcomeMessage);