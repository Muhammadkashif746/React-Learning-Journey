//  -------------------------------------------------  02 Array filter() -------------------------------------------------

//02. Array filter() method

const numbers1 = [1, 2, 3, 4, 5, 6];

const even = numbers1.filter(num => num % 2 === 0);

console.log(even);

// [2, 4, 6]

//Exemple-02 (Find numbers greater than 50)
const marks = [30, 65, 80, 45, 90];

const result2 = marks.filter(mark => mark > 50);

console.log(result2);

// [65, 80, 90]


//Exemple-03 (Find students who passed)
const students2 = [
    { name: "Ali", marks: 80 },
    { name: "Ahmed", marks: 35 },
    { name: "Kashif", marks: 90 }
];

const passed = students2.filter(student => student.marks >= 50);

console.log(passed);

// Exemple-04 (Filters Active users)
const users = [
    { name: "Ali", active: true },
    { name: "Kashif", active: false },
    { name: "Ahmed", active: true }
];

const activeUsers = users.filter(user => user.active);

console.log(activeUsers);