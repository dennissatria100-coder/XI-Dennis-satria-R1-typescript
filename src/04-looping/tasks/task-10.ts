/**
 * An LMS stores assignment submission information on array below.
 * Business Rules
 * - Students who do not submit automatically receive a score of 0.
 * - A passing score is 75.
 * - Submitted assignments with a score below 75 require revision.
 * 
 * Student Tasks using a loop for:
 * - Count students who submitted their assignment.
 * - Count students who did not submit.
 * - Count students who passed.
 * - Count students who must revise their assignment.
 * - Display the names of students who did not submit.
 * - Display the names of students who must revise.
 * - Calculate the class average score.
 */

const assignments = [
    { name: "Alya", submitted: true, score: 88 },
    { name: "Budi", submitted: true, score: 71 },
    { name: "Citra", submitted: false, score: 0 },
    { name: "Dimas", submitted: true, score: 63 },
    { name: "Eka", submitted: true, score: 84 },
    { name: "Fajar", submitted: false, score: 0 },  
    { name: "Gita", submitted: true, score: 92 },
    { name: "Hana", submitted: true, score: 67 }
];
const totalStudents = assignments.length;
let submittedCount = 0;
let notSubmittedCount = 0;
let passedCount = 0;
let reviseCount = 0;
const notSubmittedStudents: string[] = [];
const reviseStudents: string[] = [];
let totalScore = 0;

for (let i = 0; i < totalStudents; i++) {
    const assignment = assignments[i];
    totalScore += assignment.score;
    if (assignment.submitted) {
        submittedCount++;
        if (assignment.score >= 75) {
            passedCount++;
        }
        else {
            reviseCount++;
            reviseStudents.push(assignment.name);
        }
    } else {
        notSubmittedCount++;
        notSubmittedStudents.push(assignment.name);
    }
}
const averageScore = totalScore / totalStudents;

console.log(`Number of Students Who Submitted: ${submittedCount}`);
console.log(`Number of Students Who Did Not Submit: ${notSubmittedCount}`);
console.log(`Number of Students Who Passed: ${passedCount}`);
console.log(`Number of Students Who Must Revise: ${reviseCount}`);
console.log(`Students Who Did Not Submit: ${notSubmittedStudents.join(", ")}`);
console.log(`Students Who Must Revise: ${reviseStudents.join(", ")}`);
console.log(`Class Average Score: ${averageScore}`);


  


