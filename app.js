const students = ["Nan Chai", "Aung Myat", "Priya Rao", "Maya Lin"];

const list = document.querySelector("#list");

list.innerHTML = students.map((name) => `<li>${name}</li>`).join("");

document.title = `Student Directory (${students.length})`;

// // ----- Part 2: practise promises -----

// const delay = (ms, value) =>
//   new Promise((resolve) => setTimeout(() => resolve(value), ms));

// delay(1000, "hello").then((value) => console.log(value));

// const step = (ms, value) =>
//   new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (value === "broken") {
//         reject(new Error("This step is broken"));
//       } else {
//         resolve(value);
//       }
//     }, ms);
//   });

// // step(500, "red")
// //   .then((colour) => {
// //     console.log(colour);
// //     return step(2000, "broken");
// //   })
// //   .then((colour) => {
// //     console.log(colour);
// //     return step(1000, "yellow");
// //   })
// //   .then((colour) => {
// //     console.log(colour);
// //   })
// //   .catch((err) => console.log("Stopped:", err.message));

// // ----- Part 3: the same code with async and await -----

// // const runLights = async () => {
// //   const first = await step(500, "red");
// //   console.log(first);
// //   const second = await step(2000, "green");
// //   console.log(second);
// //   const third = await step(1000, "yellow");
// //   console.log(third);
// // };
// // runLights();

// const runLights = async () => {
//   try {
//     console.log(await step(500, "red"));
//     console.log(await step(2000, "green"));
//     console.log(await step(1000, "yellow"));
//   } catch (err) {
//     console.log("Stopped:", err.message);
//   } finally {
//     console.log("Traffic light finished.");
//   }
// };

// // runLights();

// // ----- Part 4: get real data -----

// const url = "https://jsonplaceholder.typicode.com/users";

// const loadButton = document.querySelector("#load");
// const statusEl = document.querySelector("#status");
// const userList = document.querySelector("#users");

// // ----- Part 5: Show the Users on the page -----

// const showUsers = async () => {
//   statusEl.classList.remove("error");
//   statusEl.textContent = "Loading...";
//   userList.innerHTML = "";

//   // const res = await fetch(url);
//   // if (!res.ok) {
//   //   throw new Error(`HTTP ${res.status}`);
//   // }
//   // const users = await res.json();
//   // console.log(users);

//   // userList.innerHTML = users
//   //   .map(({ name, email }) => `<li>${name} — <span>${email}</span></li>`)
//   //   .join("");
//   // statusEl.textContent = `${users.length} users loaded.`;

//   try {
//     const res = await fetch(url);

//     if (!res.ok) {
//       throw new Error(`HTTP ${res.status}`);
//     }

//     const users = await res.json();

//     userList.innerHTML = users
//       .map(({ name, email }) => `<li>${name} — <span>${email}</span></li>`)
//       .join("");

//     statusEl.textContent = `${users.length} users loaded.`;
//   } catch (err) {
//     statusEl.classList.add("error");
//     statusEl.textContent = "Sorry, the users could not be loaded.";
//     console.error(err.message);
//   }
// };

// loadButton.addEventListener("click", showUsers);
