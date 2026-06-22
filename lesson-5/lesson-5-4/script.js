const students = [
  { name: "Vlad", grade: 88, subject: "math" },
  { name: "Anna", grade: 92, subject: "literature" },
  { name: "Boris", grade: 75, subject: "math" },
  { name: "Olga", grade: 95, subject: "math" },
  { name: "Petro", grade: 60, subject: "literature" },
];

const studentNames = students.map((student) => student.name);
const studentMath = students.filter((student) => student.subject === "math");
const studentHighGrade = students.filter((student) => student.grade > 80);
const averageMathGrade =
  students
    .filter((student) => student.subject === "math")
    .reduce((acc, student, idx, array) => acc + student.grade, 0) /
  studentMath.length;

const bestGrade = students.reduce(
  (acc, student) => (student.grade > acc ? student.grade : acc),
  0,
);

const groupByTopic = students.reduce((acc, student) => {
  acc[student.subject] = (acc[student.subject] || 0) + 1;
  return acc;
}, {});
console.log(studentNames);
console.log(studentMath);
console.log(averageMathGrade);
console.log("bestgrade = ", bestGrade);
console.log(groupByTopic);

const wordCount = (text) => {
  return text
    .toLowerCase()
    .split(" ")
    .reduce((acc, current) => {
      acc[current] = (acc[current] || 0) + 1;
      return acc;
    }, {});
};

console.log(wordCount("apple banana apple cherry banana apple"));
