// ===== Task 1: Connect JavaScript to an HTML Page =====
console.log("JavaScript is connected");

const statusParagraph = document.getElementById("status");
const changeButton = document.getElementById("changeButton");

changeButton.addEventListener("click", function () {
  statusParagraph.textContent = "Button clicked successfully";
});

// ===== Task 2: Variables and Operators =====
console.log("----- Task 2 -----");

const studentName = "Sara";
let marks = 72;
const bonusMarks = 5;

console.log("Student name: " + studentName);
console.log("Marks: " + marks);

marks = marks + bonusMarks;
console.log("Updated marks: " + marks);

console.log("Type of studentName: " + typeof studentName);
console.log("Type of marks: " + typeof marks);

console.log("Updated marks >= 50: " + (marks >= 50));

// ===== Task 3: Grade Checker Using Conditions =====
console.log("----- Task 3 -----");

function showGrade(score) {
  let grade;

  if (score >= 80) {
    grade = "A";
  } else if (score >= 70) {
    grade = "B";
  } else if (score >= 60) {
    grade = "C";
  } else if (score >= 50) {
    grade = "D";
  } else {
    grade = "F";
  }

  console.log("Marks " + score + " -> Grade " + grade);
}

showGrade(85);
showGrade(65);
showGrade(40);

// ===== Task 4: Function for PASS or FAIL =====
console.log("----- Task 4 -----");

function checkResult(marks) {
  if (marks >= 50) {
    return "PASS";
  } else {
    return "FAIL";
  }
}

console.log("checkResult(75): " + checkResult(75));
console.log("checkResult(35): " + checkResult(35));

// ===== Task 5: Array and For Loop =====
console.log("----- Task 5 -----");

const allMarks = [62, 75, 81, 49, 90];

console.log("First value: " + allMarks[0]);
console.log("Third value: " + allMarks[2]);

for (let i = 0; i < allMarks.length; i++) {
  console.log("Mark " + (i + 1) + ": " + allMarks[i]);
}

// ===== Task 6: Student Information Object and JSON =====
console.log("----- Task 6 -----");

const student = {
  name: "Sara",
  rollNumber: "CS-101",
  marks: 77
};

console.log("Name: " + student.name);
console.log("Marks: " + student.marks);

const jsonText = JSON.stringify(student);
console.log("JSON text: " + jsonText);

const parsedStudent = JSON.parse(jsonText);
console.log("Roll number: " + parsedStudent.rollNumber);

// ===== Task 7: Simple Marks Calculator =====
const firstMarksInput = document.getElementById("firstMarks");
const secondMarksInput = document.getElementById("secondMarks");
const addButton = document.getElementById("addButton");
const totalParagraph = document.getElementById("total");

addButton.addEventListener("click", function () {
  const first = Number(firstMarksInput.value);
  const second = Number(secondMarksInput.value);
  const total = first + second;

  totalParagraph.textContent = "Total: " + total;
});
