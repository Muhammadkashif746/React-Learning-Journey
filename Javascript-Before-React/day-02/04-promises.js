//  -----------------------------------------  04 Promises -------------------------------------------------
//Example 1 – Basic Promise
const myPromise = new Promise((resolve, reject) => {
    resolve("Login Successful!");
});

myPromise.then((result) => {
    console.log(result);
});
//Exemple 2 – Promise with Rejection
const myPromise2 = new Promise((resolve, reject) => {
    reject("Login Failed!");
});

myPromise2
    .then(result => console.log(result))
    .catch(error => console.log(error));

//Exemple 3 – Promise with Dalay
const login = new Promise((resolve) => {
    setTimeout(() => {
        resolve("Login Successful!");
    }, 2000);
});

login.then(result => console.log(result));

//Exemple 4 – Promise with condition
const age = 22;

const checkAge = new Promise((resolve, reject) => {
  if (age >= 18) {
    resolve("You are eligible!");
  } else {
    reject("You are not eligible!");
  }
});

checkAge
  .then(result => console.log(result))
  .catch(error => console.log(error));

  //Exemple 5 – Promise with multiple conditions
const age1 = 22;

const checkAge1 = new Promise((resolve, reject) => {    
  if (age1 >= 18 && age1 <= 65) {
    resolve("You are eligible for the job!");
  } else {
    reject("You are not eligible for the job!");
  }
});

checkAge1
  .then(result => console.log(result))
  .catch(error => console.log(error));