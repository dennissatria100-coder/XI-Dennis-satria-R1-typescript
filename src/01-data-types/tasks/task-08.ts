/**
 * The school's Smart Greenhouse system automatically records the air temperature every hour from 08:00 until 15:00. 
 * Instead of storing each temperature in a separate variable, the developer wants to store all temperature readings in a 
 * single collection so they can easily calculate the highest, lowest, and average temperature later.
 * Today, the recorded temperatures are:
 * 
| Time  | Temperature (°C) |
| ----- | ---------------- |
| 08:00 | 24.5             |
| 09:00 | 25.1             |
| 10:00 | 26.8             |
| 11:00 | 28.4             |
| 12:00 | 30.2             |
| 13:00 | 31.1             |
| 14:00 | 30.7             |
| 15:00 | 29.3             |

 * Task:
 * 
 * 1. Define a proper type for the temperature information.
 * 2. Store the temperature data in a single collection.
 * 3. Display the temperature data using console.log.
 */
const temperatureReadings: { time: string; temperature: number }[] = [
    { time: "08:00", temperature: 24.5 },
    { time: "09:00", temperature: 25.1 },
    { time: "10:00", temperature: 26.8 },
    { time: "11:00", temperature: 28.4 },
    { time: "12:00", temperature: 30.2 },
    { time: "13:00", temperature: 31.1 },
    { time: "14:00", temperature: 30.7 },
    { time: "15:00", temperature: 29.3 },
];
console.log("Temperature Readings:", temperatureReadings);
const highestTemperature = Math.max(...temperatureReadings.map(reading => reading.temperature));
const lowestTemperature = Math.min(...temperatureReadings.map(reading => reading.temperature));
const averageTemperature = temperatureReadings.reduce((sum, reading) => sum + reading.temperature, 0) / temperatureReadings.length;
console.log("Highest Temperature:", highestTemperature);
console.log("Lowest Temperature:", lowestTemperature);
console.log("Average Temperature:", averageTemperature.toFixed(2));
console.log("Temperature Readings Table:");
console.log("| Time  | Temperature (°C) |");
console.log("| ----- | ---------------- |");console.log("| 08:00 | 24.5             |");
console.log("| 09:00 | 25.1             |");
console.log("| 10:00 | 26.8             |");
console.log("| 11:00 | 28.4             |");
console.log("| 12:00 | 30.2             |");
console.log("| 13:00 | 31.1             |");
console.log("| 14:00 | 30.7             |");
console.log("| 15:00 | 29.3             |");
