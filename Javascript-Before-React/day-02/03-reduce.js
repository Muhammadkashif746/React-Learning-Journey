//  --------------------------------  03 Array reduce()method  ----------------------------------------------
//03. Array reduce() method
const number4 = [10, 20, 30, 40];

const total = number4.reduce((sum, num) => {
    return sum + num;
}, 0);

console.log(total);

// 100

//exemple-02 (CAlculating total price of products)
const prices = [500, 1000, 1500];

const total2 = prices.reduce((sum, price) => sum + price, 0);

console.log(total2);

// 3000

//exemple-03 (Count Numbers )
const number5 = [1, 2, 3, 4, 5];

const count = number5.reduce((total) => total + 1, 0);

console.log(count);

// 5

//exemple-04 (Calculate student marks)
const student6 = [
    { name: "Ali", marks: 80 },
    { name: "Ahmed", marks: 70 },
    { name: "Kashif", marks: 90 }
];

const totalMarks = student6.reduce(
    (sum, student6) => sum + student6.marks,
    0
);

console.log(totalMarks);

// 240
