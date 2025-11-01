/* 1. Crie um contador que comece em 1 e vá até 10 usando um loop while. Mostre cada número.

2. Crie um contador que começa em 10 e vá até 0 usando um loop while. Mostre cada número.

3 .Crie um programa de contagem regressiva. Peça um número e conte deste número até 0, usando um loop while no console do navegador.

4. Crie um programa de contagem progressiva. Peça um número e conte de 0 até esse número, usando um loop while no console do navegador. */

//1º
function Q1() {
    let x = 1
    while (x <= 10) {
        console.log(x)
        x++
    }
}

//2º
function Q2() {
    let x = 10
    while (x != 0) {
        console.log(x)
        x--
    }
}

//3º
function Q3() {
    let nRegressivo = Number(prompt('Insira um número para uma contagem regressiva:'))
    while (nRegressivo >= 0) {
        console.log(nRegressivo)
        nRegressivo--
    }
}

//4º
function Q4() {
    let nProgressivo = Number(prompt('Insira um número para uma contagem Progressiva:'))
    let zero = 0
    while (zero <= nProgressivo) {
        console.log(zero)
        zero++
    }
}
