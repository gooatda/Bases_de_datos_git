let numeroSecreto = Math.floor(Math.random() * 10) + 1;
let intento = 0;
let numeroUsuario;

console.log("Juego: Adivina el número del 1 al 10");

while (numeroUsuario != numeroSecreto) {

    numeroUsuario = prompt("Adivina el número (1-10):");
    intento++;

    if (numeroUsuario == numeroSecreto) {
        console.log("Ganaste en " + intento + " intentos");
    } else {
        console.log("Intenta otra vez");
    }
}
