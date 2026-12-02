let number = prompt("Escribe tu número");

if (number === null || number.trim() === "") {
    console.log("Error: ingresa un número.");
} else {
    number = Number(number);

    if (number < 0 || Number.isInteger(number) === false) {
        console.log("Error: ingresa un número entero no negativo.");
    } else if (number > 170) {
        console.log("Error: el número es demasiado grande para calcular su factorial con Number.");
    } else {
        let factorial = 1;

        for (let i = 1; i <= number; i++) {
            factorial = factorial * i;
        }

        console.log(factorial);
    }
}
