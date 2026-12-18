import data from './data.js';

// 1. Display all student records.
// for(let student of data.students){
//     console.log(student);
// }

// 2. Display only the name, email and course of each student using the map() method.

const studentDetails = data.students.map(student => {
    return {
        name: student.name,
        email: student.email,
        course: student.course
    };
});

// console.log(studentDetails);

// 3. Display all students enrolled in the MERN Stack course using the filter() method.

let mernStudents = data.students.filter(student => student.course === "MERN Stack");
console.log(mernStudents);

// 4. Display all students who have scored more than 75 marks using the filter() method.

let highScoringStudents = data.students.filter(student => student.marks > 75);
console.log(highScoringStudents);

// 5. Find the student whose ID is 3 using the find() method.
let studentById = data.students.find(student => student.id === 3);
console.log(studentById);

// 6. Sort students by their marks in descending order using the sort() method.
 let studentbydesc = [...data.students].sort((a, b) => b.marks - a.marks);
 console.log(studentbydesc);

// 7. Display the names of all students in uppercase using the map() method.
let uppercaseNames = data.students.map(student => student.name.toUpperCase());
console.log(uppercaseNames);