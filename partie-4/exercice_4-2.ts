const numbers = [1, 2, 3, 4, 5, 6];

// 1. Somme utilisant reduce 
function sum(arr: number[]): number {
  return arr.reduce((acc, n) => acc + n, 0);
}

// 2. Moyenne réutilisant sum 
function average(arr: number[]): number {
  return arr.length === 0 ? 0 : sum(arr) / arr.length;
}

// 3. Produit utilisant reduce 
const product = (arr: number[]) => arr.reduce((acc, n) => acc * n, 1);


// Vérification
console.log(sum(numbers));     // 21  (1 + 2 + 3 + 4 + 5 + 6)
console.log(average(numbers)); // 3.5 (21 / 6)
console.log(product(numbers)); // 720 (1 * 2 * 3 * 4 * 5 * 6)