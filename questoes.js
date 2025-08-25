

// Exercicio 1

document.getElementById("submitParImpar").addEventListener("click", function verificarNumero(event) {
    event.preventDefault(); 

    const input = document.getElementById("numParImpar")
    const result = document.getElementById("imparParResult")

    let numero = Number(input.value);

    if ( numero % 2 === 0 ) {
        result.innerText = "O número é par";
    } else {
        result.innerText = "O número é impar";
    }
});

document.getElementById("submitMaxVelocity").addEventListener("click", function verificarNumero(event) {
    
    event.preventDefault(); 

    const MARGEM_VELOCIDADE = 0.2;

    const maxVelocity = document.getElementById("maxVelocityTxt")
    const carVelocity = document.getElementById("carVelocityTxt")
    const result = document.getElementById("maxVelocityResult")

    let velocidadeMaxima = Number(maxVelocity.value);
    let velocidadeCarro = Number(carVelocity.value)

    if ( velocidadeCarro <= velocidadeMaxima ) {
        result.innerText = "Sem multa";
        result.style.color = "green";
    } else if ( velocidadeCarro <= velocidadeMaxima * ( 1 + MARGEM_VELOCIDADE )){
        result.innerText = "Multa Leve";
        result.style.color = "orange";
    } else {
        result.innerText = "Multa Grave";
        result.style.color = "red";
    }
});

