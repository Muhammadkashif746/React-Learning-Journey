//------------------------------------- ---- 07. Fetch API --------------------------------------
//logic is to fetch data from an API and handle the response using promises and async/await.
fetch("https://jsonplaceholder.typicode.com/users")
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.log(error));

  //Example 2 – Fetch using Async/Await
  async function getUsers() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    const data = await response.json();

    console.log(data);
  } catch (error) {
    console.log("Error:", error);
  }
}

getUsers();

//Exemple 3 – Display user names 
async function getUsers() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    const users = await response.json();

    users.map(user => {
      console.log(user.name);
    });

  } catch (error) {
    console.log(error);
  }
}

getUsers();