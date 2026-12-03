let counter = 0;
//pure
function add(a: number, b: number): number {
  return a + b;
}
//impure
function increment(): number {
  counter++;
  return counter;
}

//reponses
console.log("--- Fonction pure add(2, 3) ---");
console.log(add(2, 3)); // 5
console.log(add(2, 3)); // 5
console.log(add(2, 3)); // 5

console.log("--- Fonction impure increment() ---");
console.log(increment()); // 1
console.log(increment()); // 2
console.log(increment()); // 3

/*
- Pourquoi add est-elle prévisible ?
=> Parce qu'elle retourne toujours le même résultat pour les mêmes arguments.
- Pourquoi increment ne l’est pas ?
=> Parce qu'elle modifie l'état de la variable counter, donc le résultat dépend de l'état précédent.
*/