/* 1. Mostre um alerta com a mensagem "Boas vindas ao nosso site!".

2. Declare uma variável chamada nome e atribua a ela o valor "Lua".

3. Crie uma variável chamada idade e atribua a ela o valor 25.

4. Defina uma variável numeroDeVendas e atribua a ela o valor 50.

5. Defina uma variável saldoDisponivel e atribua a ela o valor 1000.

6. Exiba um alerta com o texto "Erro! Preencha todos os campos"

7. Declare uma variável chamada mensagemDeErro e atribua a ela o valor "Erro! Preencha todos os campos" Agora exiba um alerta com o valor da variável mensagemDeErro.

8. Use um prompt para perguntar o nome do usuário e armazená-lo na variável nome.

9. Peça ao usuário para digitar sua idade usando um prompt e armazene-a na variável idade.

10. Agora, caso a idade seja maior ou igual que 18, exiba um alerta com a mensagem "Pode tirar a habilitação!". */

//1º
function Q1() {
    alert('Boas vindas ao nosso site!')
}

//2º
function Q2() {
    let nome = 'Lua'
    console.log(nome)
}

//3º
function Q3() {
    let idade = 25
console.log(idade)
}

//4º
function Q4() {
    let numeroDeVendas = 50
console.log(numeroDeVendas)
}

//5º
function Q5() {
    let saldoDisponível = 1000
console.log(saldoDisponível)
}

//6º
function Q6() {
    alert('Erro! Preencha todos os campos')
}

//7º
function Q7() {
    let mensagemDeErro = alert('Erro! Preencha todos os campos')
}

//8º
function Q8() {
    nome = prompt('Digite seu nome:')
    console.log(nome)
}

//9º
function Q9() {
    idade = Number(prompt('Digite sua idade:'))
    console.log(idade)
}

//10º
function Q10() {
    if (idade >= 18) {
        alert('Pode tirar a habilitação!')
    }
}