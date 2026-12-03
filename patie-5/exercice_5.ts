const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 15 },
  { name: "Charlie", age: 30 },
  { name: "Diana", age: 17 },
];

// Exercice 5.1 — find
const firstAdult = users.find(u => u.age >= 18);
console.log(firstAdult); // { name: "Alice", age: 25 }

// Exercice 5.2 — some / every
const hasMinor = users.some(u => u.age < 18);
const allOver10 = users.every(u => u.age > 10);
console.log(hasMinor, allOver10); // true, true

// Exercice 5.3 — includes
const names = users.map(u => u.name);
console.log(names.includes("Alice")); // true
console.log(names.includes("Eve"));   // false

// Exercice 5.4 — flatMap
const usersWithHobbies = [
  { name: "Alice", hobbies: ["climbing", "yoga"] },
  { name: "Bob", hobbies: ["gaming"] },
  { name: "Charlie", hobbies: ["reading", "hiking"] },
];

const allHobbies = usersWithHobbies.flatMap(u => u.hobbies);
console.log(allHobbies); // ["climbing", "yoga", "gaming", "reading", "hiking"]

// Exercice 5.5 — sort et slice

const twoYoungest = [...users]
  .sort((a, b) => a.age - b.age)
  .slice(0, 2);

console.log(twoYoungest); // [{ name: "Bob", age: 15 }, { name: "Diana", age: 17 }]