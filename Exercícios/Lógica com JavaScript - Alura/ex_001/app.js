alert('Este é o jogo do número secreto!')

let numeroSecreto = parseInt(Math.random() * nMax + 1)
let nMax = 100
console.log(numeroSecreto)
let chute = Number(prompt(`Escolha um número entre 1 e ${nMax}`))
let tentativas = 0
Aviso()

function Aviso() {
    while (chute != numeroSecreto) {
        tentativas++
        console.log(tentativas)
        if (chute > numeroSecreto) {
            alert(`Você errou! O número secreto é menor que ${chute}`)
        } else {
            alert(`Você errou! O número secreto é maior que ${chute}`)
        }

    
        chute = Number(prompt('Escolha um número entre 1 e 10'))
    }

    if (chute == numeroSecreto) {
        alert(`Isso aí! Você descobriu o número secreto (${numeroSecreto}). Seu número de tentativas foram ${tentativas}.`)
    }
}