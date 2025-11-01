/* 1. Crie um programa que utilize o console.log para exibir uma mensagem de boas-vindas.

2. Crie uma variável chamada "nome" e atribua a ela o seu nome. Em seguida, utilize o console.log para exibir a mensagem "Olá, [seu nome]!" no console do navegador.

3. Crie uma variável chamada "nome" e atribua a ela o seu nome. Em seguida, utilize o alert para exibir a mensagem "Olá, [seu nome]!" .

4. Utilize o prompt e faça a seguinte pergunta: Qual a linguagem de programação que você mais gosta?. Em seguida, armazene a resposta em uma variável e mostre no console do navegador.

5. Crie uma variável chamada "valor1" e outra chamada "valor2", atribuindo a elas valores numéricos de sua escolha. Em seguida, realize a soma desses dois valores e armazene o resultado em uma terceira variável chamada "resultado". Utilize o console.log para mostrar a mensagem "A soma de [valor1] e [valor2] é igual a [resultado]." no console.

6. Crie uma variável chamada "valor1" e outra chamada "valor2", atribuindo a elas valores numéricos de sua escolha. Em seguida, realize a subtração desses dois valores e armazene o resultado em uma terceira variável chamada "resultado". Utilize o console.log para mostrar a mensagem "A diferença entre [valor1] e [valor2] é igual a [resultado]." no console.

7. Peça ao usuário para inserir sua idade com prompt. Com base na idade inserida, utilize um if para verificar se a pessoa é maior ou menor de idade, exibindo uma mensagem apropriada no console.

8. Crie uma variável "numero" e peça um valor com prompt verifique se é positivo, negativo ou zero. Use if-else para imprimir a respectiva mensagem.

9. Use um loop while para imprimir os números de 1 a 10 no console.

10. Crie uma variável "nota" e atribua um valor numérico a ela. Use if-else para determinar se a nota é maior ou igual a 7 e exiba "Aprovado" ou "Reprovado" no console.

11. Use o Math.random para gerar qualquer número aleatório e exiba esse número no console.

12. Use o Math.random para gerar um número inteiro entre 1 e 10 e exiba esse número no console.

13. Use o Math.random para gerar um número inteiro entre 1 e 1000 e exiba esse número no console. */

//1º
function Q1() {
    console.log('Bem vindo!')
}

//2º
function Q2() {
    let nome = 'lucas'
    console.log(`Olá, ${nome}!`)
}

//3º
function Q3() {
    let nome = 'lucas'
    alert(`Olá, ${nome}!`)
}

//4º
function Q4() {
    let a = prompt('Qual a sua linguagem de progamação favorita?')
    console.log(a)
}

//5º
function Q5() {
    let valor1 = 1
    let valor2 = 10
    let resultado = valor1 + valor2
    console.log(`A soma entre ${valor1} e ${valor2} é igual a ${resultado}`);
    
}

//6º
function Q6() {
    let valor1 = 1
    let valor2 = 10
    let resultado = valor1 - valor2
    console.log(`A diferença entre ${valor1} e ${valor2} é igual a ${resultado}`);
}

//7º
function Q7() {
    let idade = Number(prompt('Coloque sua idade'))
    if (idade < 18) {
        console.log('Você é menor de idade!');
    } else {
        console.log('Você é maior de idade!');
    }
}

//8º
function Q8() {
    let n = Number(prompt('Escreva um número'))
    if (n > 0) {
        alert('Seu número é positivo')
    } else if (n < 0) {
        alert('Seu número é negativo')
    } else {
        alert('Seu número é nulo')
    }
}

//9º
function Q9() {
    let x = 1
    while (x <= 10) {
        console.log(x);
        x++
    }
}

//10º
function Q10() {
    let nota = Number(prompt('Escolha uma nota entre 0 e 10'))
    let res = nota >= 7 ? 'APROVADO' : 'REPROVADO'
    alert(res)
}

//11º
function Q11() {
    console.log(Math.random());
}

//12º
function Q12() {
    console.log(parseInt(Math.random() * 10 + 1));
    
}

//13º
function Q13() {
    console.log(parseInt(Math.random() * 1000 + 1));
}