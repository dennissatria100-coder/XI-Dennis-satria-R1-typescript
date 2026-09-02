/**
 * A company evaluates employees based on several projects.
 * Tasks:
 * 1. Calculate each employee's average score format {name, averageScore}
 * 2. Find employees whose average score is above 85.
 * 3. Find employees who have at least one project with a score below 80.
 */
/**
 */

const employees = [
    {
        name: "Andi",
        department: "Backend",
        projects: [
            { name: "LMS", score: 90 },
            { name: "Payment", score: 85 },
            { name: "API", score: 95 },
        ],
    },
    {
        name: "Budi",
        department: "Frontend",
        projects: [
            { name: "Dashboard", score: 80 },
            { name: "Landing Page", score: 75 },
        ],
    },
    {
        name: "Citra",
        department: "Backend",
        projects: [
            { name: "LMS", score: 95 },
            { name: "API", score: 88 },
        ],
    },
];


// 1. Menghitung rata-rata nilai setiap employee
const employeeAverages = employees.map(employee => {

    // Menjumlahkan semua nilai project
    const totalScore = employee.projects.reduce(
        (total, project) => total + project.score,
        0
    );

    // Menghitung rata-rata
    const averageScore = totalScore / employee.projects.length;

    // Mengembalikan format {name, averageScore}
    return {
        name: employee.name,
        averageScore: averageScore
    };
});

console.log("1. Average Score:");
console.log(employeeAverages);


// 2. Mencari employee yang rata-ratanya di atas 85
const above85 = employeeAverages.filter(
    employee => employee.averageScore > 85
);

console.log("\n2. Average Score Above 85:");
console.log(above85);


// 3. Mencari employee yang memiliki minimal 1 project dengan nilai di bawah 80
const below80 = employees.filter(employee =>
    employee.projects.some(project => project.score < 80)
);

console.log("\n3. Has Project Score Below 80:");
console.log(below80);