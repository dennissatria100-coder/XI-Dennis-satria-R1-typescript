/**
 * A manufacturing company monitors production machines continuously.

Business Rules

If the machine is powered off:

Display Machine Offline.

Otherwise, check its operating condition.

If the machine temperature exceeds 90°C:

If vibration level is High, display:
Emergency Shutdown
Otherwise:
Cooling Required

If the temperature is 90°C or below:

If production speed is below 80%, display:
Performance Warning
Otherwise:
Machine Operating Normally

Today's machine status:
| Information      | Value |
| ---------------- | ----- |
| Powered On       | Yes   |
| Temperature      | 95    |
| High Vibration   | No    |
| Production Speed | 92    |

Student Tasks
- Declare all variables.
- Translate every business rule into conditional statements.
- Display the final machine status.
 */

let isPoweredOn: boolean = true;
let temperature: number = 95;
let isHighVibration: boolean = false;
let productionSpeed: number = 92;

if (!isPoweredOn) { // Periksa apakah mesin dimatikan.
    console.log("Machine Offline"); // Tampilkan pesan jika mesin dimatikan.
}

else { // Jika mesin menyala, periksa kondisi operasinya.
    if (temperature > 90) { // Periksa apakah suhu mesin melebihi 90°C.
        if (isHighVibration) { // Periksa apakah tingkat getaran tinggi.
            console.log("Emergency Shutdown"); // Tampilkan pesan jika mesin mengalami getaran tinggi.
        }

        else {
            console.log("Cooling Required"); // Tampilkan pesan jika mesin memerlukan pendinginan.
        }   

    } else { // Jika suhu mesin 90°C atau di bawahnya.
        if (productionSpeed < 80) { // Periksa apakah kecepatan produksi di bawah 80%.
            console.log("Performance Warning"); // Tampilkan pesan jika mesin mengalami peringatan kinerja.
        }

        else {
            console.log("Machine Operating Normally"); // Tampilkan pesan jika mesin beroperasi normal.
        }

    }
}