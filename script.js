// ============================================================
// LAB: Arrays and Objects in JavaScript
// ============================================================

// Subtask 2.1 – Create Arrays storing different data values
const fruits = ["Apple", "Banana", "Cherry", "Mango", "Grape"];
const scores = [95, 82, 76, 90, 88, 71];
const mixed = ["Hello", 42, true, null, 3.14];

console.log("=== STEP 2.1: Create Arrays ===");
console.log("Fruits:", fruits);
console.log("Scores:", scores);
console.log("Mixed:", mixed);

// Subtask 2.2 – Use Array Methods: push, pop, shift, unshift, length
console.log("\n=== STEP 2.2: Array Methods ===");


fruits.push("Pineapple");
console.log("After push('Pineapple'):", fruits);


const removedLast = fruits.pop();
console.log("After pop() – removed:", removedLast, "| Array:", fruits);

fruits.unshift("Avocado");
console.log("After unshift('Avocado'):", fruits);


const removedFirst = fruits.shift();
console.log("After shift() – removed:", removedFirst, "| Array:", fruits);


console.log("Length of fruits array:", fruits.length);


// ============================================================
// STEP 3: IMPLEMENT OBJECTS
// ============================================================

// Subtask 3.1 – Create Objects with properties and values
console.log("\n=== STEP 3.1: Create Objects ===");

const student = {
  name: "Maria Santos",
  age: 20,
  course: "Computer Science",
  gpa: 3.85,
  isEnrolled: true,
};

const product = {
  id: 101,
  name: "Wireless Mouse",
  price: 799.99,
  stock: 50,
  category: "Electronics",
};

console.log("Student:", student);
console.log("Product:", product);

// Subtask 3.2 – Access and Modify Object Properties
console.log("\n=== STEP 3.2: Access & Modify Object Properties ===");

console.log("Student Name (dot):", student.name);
console.log("Student GPA (dot):", student.gpa);

console.log("Course (bracket):", student["course"]);
console.log("Product Price (bracket):", product["price"]);

student.age = 21;
product["price"] = 749.99;
console.log("Updated Student Age:", student.age);
console.log("Updated Product Price:", product.price);


student.yearLevel = "2nd Year";
console.log("Added yearLevel:", student.yearLevel);


// ============================================================
// STEP 4: USE BUILT-IN METHODS
// ============================================================


console.log("\n=== STEP 4.1: Array Processing Methods ===");


console.log("Fruits (forEach):");
fruits.forEach((fruit, index) => {
  console.log(`  [${index}] ${fruit}`);
});


const upperFruits = fruits.map((fruit) => fruit.toUpperCase());
console.log("Uppercase Fruits (map):", upperFruits);

const doubledScores = scores.map((score) => score * 2);
console.log("Doubled Scores (map):", doubledScores);

const highScores = scores.filter((score) => score >= 85);
console.log("High Scores >= 85 (filter):", highScores);

const longNameFruits = fruits.filter((fruit) => fruit.length > 5);
console.log("Fruits with name > 5 chars (filter):", longNameFruits);

// Subtask 4.2 – Combine Objects and Arrays
console.log("\n=== STEP 4.2: Combine Objects and Arrays ===");

const students = [
  { name: "Juan dela Cruz", age: 19, gpa: 3.5, course: "IT" },
  { name: "Ana Reyes",      age: 21, gpa: 3.9, course: "CS" },
  { name: "Carlo Bautista", age: 20, gpa: 3.2, course: "IT" },
  { name: "Liza Gomez",     age: 22, gpa: 3.75, course: "CS" },
  { name: "Marco Torres",   age: 18, gpa: 2.95, course: "IT" },
];

console.log("All Students:");
students.forEach((s) => console.log(`  ${s.name} | GPA: ${s.gpa} | Course: ${s.course}`));


const csStudents = students.filter((s) => s.course === "CS");
console.log("\nCS Students (filter):");
csStudents.forEach((s) => console.log(`  ${s.name}`));


const studentNames = students.map((s) => s.name);
console.log("\nStudent Names (map):", studentNames);

const withGrades = students.map((s) => ({
  ...s,
  letterGrade: s.gpa >= 3.75 ? "A" : s.gpa >= 3.5 ? "B" : s.gpa >= 3.0 ? "C" : "D",
}));
console.log("\nStudents with Letter Grades (map):");
withGrades.forEach((s) =>
  console.log(`  ${s.name} | GPA: ${s.gpa} | Grade: ${s.letterGrade}`)
);


// ============================================================
// STEP 5: TESTING AND VALIDATION
// ============================================================

console.log("\n=== STEP 5: Testing and Validation ===");


console.log("Test 1 – Fruits array length is", fruits.length, "(expected 5):",
  fruits.length === 5 ? "PASS ✓" : "FAIL ✗");

console.log("Test 2 – Student age updated to 21:",
  student.age === 21 ? "PASS ✓" : "FAIL ✗");


console.log("Test 3 – High scores count (>= 85) is", highScores.length, "(expected 3):",
  highScores.length === 3 ? "PASS ✓" : "FAIL ✗");


console.log("Test 4 – CS students count is", csStudents.length, "(expected 2):",
  csStudents.length === 2 ? "PASS ✓" : "FAIL ✗");


console.log("Test 5 – studentNames length matches students length:",
  studentNames.length === students.length ? "PASS ✓" : "FAIL ✗");


const anaGrade = withGrades.find((s) => s.name === "Ana Reyes").letterGrade;
console.log("Test 6 – Ana Reyes gets grade 'A':",
  anaGrade === "A" ? "PASS ✓" : "FAIL ✗");

console.log("\n✅ All operations completed successfully!");