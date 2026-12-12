
// profile.js - creates and prints Mari's profile card

const firstName = "Mari";
const city = "Batumi";
const isStudent = true;

let age = 24;
let sessionsDone = 1;

// Update the number of completed sessions.
sessionsDone = sessionsDone + 1;

// Print the profile card.
console.log(`
===== MY PROFILE =====
Name: ${firstName}
Age: ${age}
City: ${city}
Student: ${isStudent}
Sessions completed: ${sessionsDone}
======================
`);

// Print variable types.
console.log("Type of firstName:", typeof firstName);
console.log("Type of age:", typeof age);
console.log("Type of isStudent:", typeof isStudent);
