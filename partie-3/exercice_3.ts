function applyNTimes(f: (x: number) => number, n: number, x: number): number {
  let result = x;

  for (let i = 0; i < n; i++) {
    result = f(result);
  }

  return result;
}

//verification 
const double = (x: number) => x * 2;

console.log(applyNTimes(double, 3, 1)); // 8 
console.log(applyNTimes(double, 0, 5)); // 5 (appliquée 0 fois)

/*
valeur initiale : 1
  1ère application : double(1) = 1*2 = 2
  2ème application : double(2) = 2*2 = 4
  3ème application : double(4) = 4*2 = 8
*/