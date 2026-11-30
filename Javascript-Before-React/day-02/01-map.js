// Day 2
//Understand how JavaScript handles arrays, transforms data, and works with asynchronous operations.

//01-Array map() method 
const numbers = [10, 20, 30, 40];

const result = numbers.map((num) => {
    return num * 2;
});

console.log(result);

// [20, 40, 60, 80] = result is


//Exemple-02 (short syntax for map() method)
const number = [1, 2, 3, 4];

const results = number.map(num => num + 5);

console.log(results);

// [6, 7, 8, 9] = result is

//Exemple-03 (Extract names)
const students = ["Ali", "Ahmed", "Kashif"];

const names = students.map(name => name.toUpperCase());

console.log(names);

// ["ALI", "AHMED", "KASHIF"]

//Exemple-04 (Object important for react)
const student = [
    { id: 1, name: "Ali" },
    { id: 2, name: "Kashif" },
    { id: 3, name: "Ahmed" }
];

const name = student.map(student => student.name);

console.log(names);

// ["Ali", "Kashif", "Ahmed"]