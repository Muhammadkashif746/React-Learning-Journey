// ------------------------------------ 6. Try / Catch --------------------------------------

try {
  // Code that might produce an error
} catch (error) {
  // Handle the error
}

//Exemple 1 – Basic Try/Catch
try {
  console.log(myVariable);
} catch (error) {
  console.log("Something went wrong!");
}

//Exemple 2 – Manually Throwing an Error
try {
  throw new Error("Invalid Password");
} catch (error) {
  console.log(error.message);
}

//Exemple 3 – Async error handling with Try/Catch
async function getData() {
  try {
    const result = await Promise.reject("Data not found");

    console.log(result);
  } catch (error) {
    console.log(error);
  }
}

getData();
