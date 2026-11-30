// Example-01
// 01- Basic variable in JS 
let studentName = "Kashif";
let semester = 5;

const university = "IUB";

console.log(studentName);
console.log(semester);
console.log(university);

//Exemple-02
//02- Updating variable in JS
studentName = "Kashif Munir";
semester = 6;
university = "UoB";

console.log(studentName);
console.log(semester);
console.log(university);

//Exemple-03
// Const with object in JS
const student = {
  name: "Kashif",
  semester: 5
};

student.semester = 6;

console.log(student);

//Exemple-04
// Normal vs Arrow function in JS

function greet() {
  return "Welcome to React";
}

const greetArrow = () => {
  return "Welcome to React";
};

console.log(greet());
console.log(greetArrow());

//Exemple-05
//  Parameters and calculations using arrow function 

const add = (a, b) => a + b;

const multiply = (a, b) => a * b;

console.log(add(10, 20));
console.log(multiply(5, 4));


//Exemple-06
// Object destructuring
const user = {
  name: "Kashif",
  age: 22,
  role: "Frontend Developer"
};

const { name, age, role } = user;

console.log(name);                //Question : Why is it not printing the name? 
console.log(age);
console.log(role);

//Solution 
// Example-06 (Again) Object Destructuring

// Step 1: Create an object containing user information
const users = {
  name1: "M Kashif Munir",
  age1: 22,
  role1: "Frontend Developer"
};

// Step 2: Extract properties into separate variables
const { name1, age1, role1 } = users;

// Step 3: Display extracted values in the console
console.log(name1); // Output: M Kashif Munir
console.log(age1);
console.log(role1);

