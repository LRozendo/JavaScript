/* Sendo direto, a Programação Funcional é um paradigma de programação que trata a computação como a avaliação de funções matemáticas e evita mudar o estado e dados mutáveis. É baseada em princípios da matemática e da teoria das funções, promovendo um estilo de codificação declarativo e imutável. */

/* Mas calma lá, vamos por partes. Primeiramente, nós temos que manter a ideia na cabeça de que, na programação funcional, as funções não depedem nem alteram nenhum dado externo e por isso elas não tem um efeito colatral/secundário. Nesse caso, existem três regras para verificar se uma função é pura: */

// 1. A função deve ter pelo menos um argumento.
function dobrar(x) { // Função que recebe um argumento e retorna o dobro do valor
    return x * 2;
}

console.log(dobrar(5)); // Saída: 10

// 2. A função deve retornar algo.
function somar(a, b) {// Função que soma dois números e retorna o resultado
    return a + b;
}

console.log(somar(3, 4)); // Saída: 7

// 3. As funções não devem conter loops.
function fatorial(n) { // Função que calcula o fatorial de um número usando recursão
    if (n === 0 && n === 1) {
        return 1;
    } else {
        return n * fatorial(n - 1);
    }
}

console.log(fatorial(5)); // Saída: 120