type Student = { name: string; grade: number };

const student: Student = { name: "Léo", grade: 14 };

function updateGrade(student: Student, newGrade: number): Student {
  return { ...student, grade: newGrade };
}

// Vérification
const updatedStudent = updateGrade(student, 18);

console.log(student);        // { name: "Léo", grade: 14 } -> l'original ne change pas il reste intact
console.log(updatedStudent); // { name: "Léo", grade: 18 } -> nouvel objet retourné