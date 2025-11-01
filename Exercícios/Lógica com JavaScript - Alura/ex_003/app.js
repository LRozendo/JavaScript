/* 1. Pergunte ao usuário qual é o dia da semana. Se a resposta for "Sábado" ou "Domingo", mostre "Bom fim de semana!". Caso contrário, mostre "Boa semana!".

2. Verifique se um número digitado pelo usuário é positivo ou negativo. Mostre um alerta informando.

3. Crie um sistema de pontuação para um jogo. Se a pontuação for maior ou igual a 100, mostre "Parabéns, você venceu!". Caso contrário, mostre "Tente novamente para ganhar.".

4. Crie uma mensagem que informa o usuário sobre o saldo da conta, usando uma template string para incluir o valor do saldo.

5. Peça ao usuário para inserir seu nome usando prompt. Em seguida, mostre um alerta de boas-vindas usando esse nome. */

//1º
function Q1() {
    let diaDaSemana = prompt('Qual dia da semana é hoje?');

    if (
        diaDaSemana == 'Sábado' || diaDaSemana == 'Sabado' || diaDaSemana == 'sabado' || diaDaSemana == 'Domingo' || diaDaSemana == 'domingo'
    ) {
        alert('Bom fim de semana!');
        console.log(diaDaSemana);
    } else {
        alert('Boa semana!');
        console.log(diaDaSemana);
    }
}

//2º
function Q2(params) {
    let n = Number(prompt('Digite um número para verificar se ele é positivo ou negativo:'))

    if (n > 0) {
        alert('Número positivo!')
    } else {
        if (n == 0) {
            alert('Número nulo!')
        } else {
            alert('Número negativo!')
        }
    }
}

//3º
function Q3() {
    let pontuação = Number(prompt('Digite uma pontuação aleatória:'))

    if (pontuação >= 100) {
        alert('Parabéns, você venceu!')
    } else {
        while (pontuação < 100) {
            alert('Tente novamente para ganhar.')
            pontuação = Number(prompt('Digite uma pontuação aleatória:'))
        }

        if (pontuação >= 100) {
            alert('Parabéns, você venceu!')
        }
    }
}

//4º
function Q4() {
    let saldoDaConta = 1500
    alert(`O saldo atual da sua conta é de R$${saldoDaConta}`)
}

//5º
function Q5() {
    let nomeDoUsuario = prompt('Por favor, insira seu nome:')
    alert(`Bem vindo, ${nomeDoUsuario}!`) 
}