/**
 * An online learning platform stores course completion information.
 * The academy director wants a dashboard containing:
 * Completion Statistics:
 * - Total enrollments
 * - Completed enrollments
 * - Incomplete enrollments
 * - Completion percentage
 * 
 * Academic Statistics:
 * - Highest score
 * - Lowest score
 * - Average score
 * - Students with passing scores (≥ 75)
 * 
 * Course Statistics:
 * - Number of students enrolled in each course
 * - Average score for each course
 * 
 * Learning Statistics:
 * - Total learning hours
 * - Average learning duration
 * 
 * Student Tasks:
 * You must design your own program architecture.
 * Requirements
 * Your solution must contain:
 * - At least 10 non-void functions
 * - At least 2 void functions
 * - No duplicated calculations
 * - Each function must have one responsibility
 * - Every printed value must come from another function
 * - Use meaningful function names and parameters
 * Reuse existing functions whenever possible
 */
const enrollments = [
    {
        student: "Alya",
        course: "TypeScript",
        completed: true,
        score: 91,
        duration: 38
    },
    {
        student: "Budi",
        course: "TypeScript",
        completed: false,
        score: 45,
        duration: 12
    },
    {
        student: "Citra",
        course: "Database",
        completed: true,
        score: 87,
        duration: 42
    },
    {
        student: "Dimas",
        course: "Backend",
        completed: true,
        score: 96,
        duration: 40
    },
    {
        student: "Eka",
        course: "Database",
        completed: false,
        score: 60,
        duration: 18
    },
    {
        student: "Fajar",
        course: "Backend",
        completed: true,
        score: 82,
        duration: 35
    },
    {
        student: "Gita",
        course: "TypeScript",
        completed: true,
        score: 88,
        duration: 36
    },
    {
        student: "Hana",
        course: "Backend",
        completed: false,
        score: 70,
        duration: 20
    }
];


// 1. Menghitung total enrollment
function getTotalEnrollments(data: typeof enrollments): number {
    return data.length;
}


// 2. Menghitung jumlah siswa yang sudah selesai
function getCompletedEnrollments(data: typeof enrollments): number {
    return data.filter(enrollment => enrollment.completed).length;
}


// 3. Menghitung jumlah siswa yang belum selesai
function getIncompleteEnrollments(data: typeof enrollments): number {
    return data.filter(enrollment => !enrollment.completed).length;
}


// 4. Menghitung persentase completion
function getCompletionPercentage(data: typeof enrollments): number {
    const total = getTotalEnrollments(data);
    const completed = getCompletedEnrollments(data);

    return (completed / total) * 100;
}


// 5. Mencari nilai tertinggi
function getHighestScore(data: typeof enrollments): number {
    return Math.max(...data.map(enrollment => enrollment.score));
}


// 6. Mencari nilai terendah
function getLowestScore(data: typeof enrollments): number {
    return Math.min(...data.map(enrollment => enrollment.score));
}


// 7. Menghitung rata-rata nilai
function getAverageScore(data: typeof enrollments): number {
    const totalScore = data.reduce(
        (total, enrollment) => total + enrollment.score,
        0
    );

    return totalScore / getTotalEnrollments(data);
}


// 8. Mendapatkan siswa yang lulus
function getPassingStudents(data: typeof enrollments): string[] {
    return data
        .filter(enrollment => enrollment.score >= 75)
        .map(enrollment => enrollment.student);
}


// 9. Mendapatkan daftar course
function getCourses(data: typeof enrollments): string[] {
    return [...new Set(data.map(enrollment => enrollment.course))];
}


// 10. Menghitung jumlah siswa berdasarkan course
function getStudentsByCourse(
    data: typeof enrollments,
    course: string
): number {
    return data.filter(enrollment => enrollment.course === course).length;
}


// 11. Menghitung rata-rata nilai berdasarkan course
function getAverageScoreByCourse(
    data: typeof enrollments,
    course: string
): number {
    const courseData = data.filter(
        enrollment => enrollment.course === course
    );

    const totalScore = courseData.reduce(
        (total, enrollment) => total + enrollment.score,
        0
    );

    return totalScore / courseData.length;
}


// 12. Menghitung total jam belajar
function getTotalLearningHours(data: typeof enrollments): number {
    return data.reduce(
        (total, enrollment) => total + enrollment.duration,
        0
    );
}


// 13. Menghitung rata-rata durasi belajar
function getAverageLearningDuration(data: typeof enrollments): number {
    return getTotalLearningHours(data) / getTotalEnrollments(data);
}


// 14. Menampilkan Completion Statistics
function printCompletionStatistics(data: typeof enrollments): void {
    console.log("=== COMPLETION STATISTICS ===");
    console.log("Total Enrollments:", getTotalEnrollments(data));
    console.log("Completed Enrollments:", getCompletedEnrollments(data));
    console.log("Incomplete Enrollments:", getIncompleteEnrollments(data));
    console.log(
        "Completion Percentage:",
        getCompletionPercentage(data).toFixed(2) + "%"
    );
}


// 15. Menampilkan Academic Statistics
function printAcademicStatistics(data: typeof enrollments): void {
    console.log("\n=== ACADEMIC STATISTICS ===");
    console.log("Highest Score:", getHighestScore(data));
    console.log("Lowest Score:", getLowestScore(data));
    console.log("Average Score:", getAverageScore(data).toFixed(2));
    console.log("Passing Students:", getPassingStudents(data).join(", "));
}


// 16. Menampilkan Course Statistics
function printCourseStatistics(data: typeof enrollments): void {
    console.log("\n=== COURSE STATISTICS ===");

    const courses = getCourses(data);

    courses.forEach(course => {
        console.log("\nCourse:", course);
        console.log(
            "Number of Students:",
            getStudentsByCourse(data, course)
        );
        console.log(
            "Average Score:",
            getAverageScoreByCourse(data, course).toFixed(2)
        );
    });
}


// 17. Menampilkan Learning Statistics
function printLearningStatistics(data: typeof enrollments): void {
    console.log("\n=== LEARNING STATISTICS ===");
    console.log("Total Learning Hours:", getTotalLearningHours(data));
    console.log(
        "Average Learning Duration:",
        getAverageLearningDuration(data).toFixed(2)
    );
}


// Main program
function printDashboard(data: typeof enrollments): void {
    console.log("=================================");
    console.log("       ONLINE LEARNING DASHBOARD");
    console.log("=================================");

    printCompletionStatistics(data);
    printAcademicStatistics(data);
    printCourseStatistics(data);
    printLearningStatistics(data);
}


// Menjalankan program
printDashboard(enrollments);