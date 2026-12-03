type User = { name: string; age: number; country: string };

const data: User[] = [
  { name: "Alice", age: 25, country: "France" },
  { name: "Bob", age: 15, country: "France" },
  { name: "Charlie", age: 30, country: "Spain" },
  { name: "Diana", age: 22, country: "France" },
];

// 1. Récupérer les adultes français
const frenchAdults = data.filter(u => u.country === "France" && u.age >= 18);

// 2. Extraire leurs noms
const frenchAdultNames = frenchAdults.map(u => u.name); // ["Alice", "Diana"]

// 3. Les trier par âge décroissant (sans modifier frenchAdults)
const sortedByAgeDesc = [...frenchAdults].sort((a, b) => b.age - a.age);

// 4. Calculer la moyenne d’âge
const averageAge =
  frenchAdults.reduce((acc, u) => acc + u.age, 0) / frenchAdults.length;

console.log({
  frenchAdults,
  frenchAdultNames,
  sortedByAgeDesc,
  averageAge, // 23.5 ((25 + 22) / 2)
});