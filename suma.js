const arr = [
  [17, 9, 36],
  [8, 7, 3],
  [15, 28, 57]
];

let sumaTotal = 0;
let count = 0;

for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    sumaTotal += arr[i][j];
    count++;
  }
}

const promedio = sumaTotal / count;
const limite = promedio * 0.60;

let si = [];
let no = [];
let sumaFinal = 0;

for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    const num = arr[i][j];
    if (num >= promedio - limite && num <= promedio + limite) {
      si.push(num);
      sumaFinal += num;
    } else {
      no.push(num);
    }
  }
}

console.log("La suma es:", sumaFinal);
console.log("Promedio:", promedio);
console.log("No aplican para sumar:", no.join(", "));
console.log("Sí aplican para sumar:", si.join(", "));
