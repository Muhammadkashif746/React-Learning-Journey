 //------------------------------------05--Async/Await------------------------------------
  //Example 1 – Basic Async/Await
  async function greet() {
  return "Hello Kashif!";
}

greet().then(result => console.log(result));

//Example 2– Using Await 
const myPromise3= new Promise((resolve) => {
  resolve("Data Loaded!");
});

async function getData() {
  const result = await myPromise3;

  console.log(result);
}

getData();

//Example 3 – Async with setTimeout
function login() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Login Successful!");
    }, 2000);
  });
}

async function startLogin() {
  console.log("Please wait...");

  const result = await login();

  console.log(result);
}

startLogin();


//Example 4 – Async with Error Handling
async function getUser() {
  try {
    const response = await Promise.reject("Server Error");

    console.log(response);
  } catch (error) {
    console.log(error);
  }
}

getUser();
