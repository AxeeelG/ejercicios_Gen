let num1 = Number(prompt("Ingresa un número"));
let num2 = Number(prompt("Ingresa un segundo número"));
let num3 = Number(prompt("Ingresa el último número"));

// Verificamos que los tres valores ingresados sean números válidos
if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
  console.log("Error: Por favor ingresa solo números válidos.");
} else if (num1 === num2 && num2 === num3) {
  console.log("Los números son iguales");
} else {
  let numeros = [num1, num2, num3];
  let mayorAMenor = [...numeros].sort((a, b) => b - a);
  let menorAMayor = [...numeros].sort((a, b) => a - b);

  console.log("De mayor a menor:", mayorAMenor.join(", "));
  console.log("De menor a mayor:", menorAMayor.join(", "));
}
