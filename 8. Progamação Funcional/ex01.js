/* Funções em JavaScript são blocos de código reutilizáveis que executam uma tarefa específica. Elas são definidas com a palavra-chave function, seguida de um nome, parênteses para receber parâmetros, e chaves para delimitar o corpo da função. */

//EXEMPLO: function somar(numero1, numero2) { let resultado = numero1 + numero2; return resultado; } somar(1, 2)

//ESTRUTURA:

/* 
    palavra-chave (Palavra que é usada quando queremos declarar uma função): "function"

    Nome (Identifica a função): "somar".

    Parâmetro/Parâmetro formal (Valores de entrada que a função pode receber): "numero1"; "numero2". OBS: Não é sempre que uma função deverá ter parâmetros.

    Corpo (Código que é executado quando a função é chamada): "{ ... }".

    Retorno (Valor que a função pode devolver após sua execução): "resultado". OBS: Não é sempre que uma função deverá ter um retorno

    Chamada (É quando invocamos/executamos uma função): "somar()"

    argumento/parâmetro real (São os valores colocados como parâmetros após a função ser chamada): "1, 2"
*/

//EXEMPLOS

function acao(n1, n2) { let res = n1 + n2; return res };
console.log(acao(5, 1));//Resultado: 6.
console.log(acao(5));//Resultado: NaN. Aqui, como não tem nenhum valor para o parâmetro n2, ele o considera como indefinido.      


function parimpar(n1) { if (n1 % 2 == 0) { console.log("Seu número é par"); } else { console.log("Seu número é impar"); }; };
parimpar(1) /* resultado: "Seu número é impar" */; parimpar(2) /* resultado: "Seu número é par" */;


let quadrado = function (x) { return x * 2 }; console.log(quadrado(2));//Resultado: 4. OBS: Como o JavaScript também é uma linguagem funcional, nós podemos atribuir uma função como valor de uma variável.

//CONCEITOS:

//CHAMADA DA FUNÇÃO:

/* Como já vimos, a definição de uma função não a executa. Definir a função é simplesmente nomear a função e especificar o que fazer quando a função é chamada. Chamar a função executa realmente as ações especificadas com os parâmetros indicados.*/

//EXEMPLOS

function somar(n1, n2) { let resultado = n1 + n2; return resultado; };
console.log(somar(5, 2));//Resultado: 7.

function fatorial(n) {
  if (n == 0 || n == 1) return 1;
  else return n * fatorial(n - 1);// Uma função pode chamar a si mesma:
}
console.log(fatorial(5));//Resultado 120.


//ESCOPO DE UMA FUNÇÃO:

/* Escopo é um conceito fundamental em programação que define a área ou contexto onde uma variável, função ou objeto é acessível/"visível". Com isso, as variáveis definidas no interior de uma função não podem ser acessadas de nenhum lugar fora da função, porque a variável está definida apenas no escopo da função. No entanto, uma função pode acessar todas variáveis e funções definidas fora do escopo onde ela está definida. Em outras palavras, a função definida no escopo global pode acessar todas as variáveis definidas no escopo global. */

//EXEMPLOS

// As seguintes variáveis são definidas no escopo global
var num1 = 20, num2 = 3, nome = "Chamahk";

// Esta função é definida no escopo global
function multiplica() {
  return num1 * num2;
}

multiplica(); // Retorna 60

// Um exemplo de função aninhada
function pegarScore() {
  var num1 = 2,
    num2 = 3;

  function adicionar() {
    return nome + " fez " + (num1 + num2) + " pontos";
  }

  return adicionar();
}

pegarScore(); // Retorna "Chamahk fez 5 pontos"


//TIPOS DE FUNÇÕES E TECNICAS:

//FUNÇÕES ANÔNIMAS:

/* Uma função anônima é uma função sem nome. Normalmente, é atribuída a uma variável ou usada como argumento em outra função. */

let saudacao = function (nome) {
  return "Olá, " + nome;
};
console.log(saudacao("Maria")); // Resultado: "Olá, Maria"


//FUNÇÕES FLECHA:

/* As funções flecha (arrow functions) introduzidas no ES6 são uma forma mais curta de escrever funções. Vou dar um exemplo: */

function multiplicar(a,b) {return a * b};// Aqui temos uma função normal que retorna a multiplicação de dois números.

function antecessor(a) {return a - 1};// Temos uma função normal que retorna o antecessor de um número.

function diaDoMes() {return new Date().getDate()};// Temos uma função normal que retorna o dia do mês.

function superFuncao(a,b) {let subtracao = a - b; subtracao -= 2; let diaDoMes = new Date().getDate; return diaDoMes;}// Temos uma função normal que faz várias operações e retorna o dia do mês.;

// Agora, vamos reescrever essas funções usando arrow functions:

const multiplicarFlecha = (a, b) => a * b; // Quando temos uma função flecha que executa apenas um retorno, podemos omitir as chaves e o return.

const antecessorFlecha = a => a - 1; // Já aqui, além de excecutar apenas um retorno, podemos também omitir os parênteses, caso tenha APENAS um parâmetro.

const diaDoMesFlecha = () => new Date().getDate(); // Nesse é mesma coisa do primeiro exemplo, mas diferentemente do segundo tempos que colocar os parenteses, já que não temos parâmetros.

const superFuncaoFlecha = (a, b) => {let subtracao = a - b; subtracao -= 2; let diaDoMes = new Date().getDate; return diaDoMes;}// Aqui, como temos mais de um retorno, temos que colocar as chaves e o return.

console.log(multiplicarFlecha(2, 3)); // Resultado: 6

console.log(antecessorFlecha(5)); // Resultado: 4

console.log(diaDoMesFlecha()); // Resultado: Dia do mês atual

console.log(superFuncao(10, 5)); // Resultado: Dia do mês atual



//PARÂMETROS PADRÃO:

/* Você pode definir valores padrão para os parâmetros de uma função. Isso evita valores indefinidos caso a função seja chamada sem argumentos. */

function cumprimentar(nome = "Visitante") {
  return `Bem-vindo, ${nome}!`;
}
console.log(cumprimentar()); // Resultado: "Bem-vindo, Visitante!"
console.log(cumprimentar("Ana")); // Resultado: "Bem-vindo, Ana!"


// FUNÇÕES COMO OBJETOS DE PRIMEIRA CLASSE:

/* Em JavaScript, funções são objetos de primeira classe, o que significa que podem ser atribuídas a variáveis, passadas como argumentos para outras funções e retornadas por outras funções. */

function executar(funcao) {
  funcao();
}

executar(function () {
  console.log("Função passada como argumento!");
}); // Resultado: "Função passada como argumento!"


// FUNÇÕES DE ORDEM SUPERIOR:

/* Funções de ordem superior são funções que podem receber outras funções como argumentos ou retorná-las. */

function aplicarOperacao(a, b, operacao) {
  return operacao(a, b);
}

const soma = (x, y) => x + y;
const produto = (x, y) => x * y;

console.log(aplicarOperacao(5, 3, soma)); // Resultado: 8
console.log(aplicarOperacao(5, 3, produto)); // Resultado: 15


// RECURSÃO:

/* Recursão é uma técnica onde uma função chama a si mesma para resolver um problema. */

function contarAteZero(numero) {
  if (numero <= 0) {
    return;
  }
  console.log(numero);
  contarAteZero(numero - 1);
}

contarAteZero(5); // Resultado: 5, 4, 3, 2, 1

//CALLBACKS:

/* Um callback é uma função que é passada como argumento para outra função. Ela é executada após a conclusão de uma operação específica. */

function exibirMensagem(callback) {
  callback();
}

function saudacao() {
  console.log("Olá, mundo!");
}

exibirMensagem(saudacao); // Resultado: "Olá, mundo!"

// LAZY EVALUATION:

/* Lazy evaluation é uma estratégia de avaliação onde uma expressão não é avaliada até que seu valor seja necessário. Em JavaScript, isso pode ser implementado usando funções. */

function valorPreguicoso(valor) {
  return function () {
    return valor;
  };
}

const valor = valorPreguicoso(10);
console.log(valor()); // Resultado: 10

//FUNÇÕES PURAS:

/* Funções puras são funções que não alteram o estado de nenhum objeto ou variável fora de seu escopo. Elas dependem apenas dos argumentos passados e retornam um valor sem efeitos colaterais. */

function duplicarNumeros(...numeros) {
  return numeros.map(numero => numero * 2);
}

console.log(duplicarNumeros(1, 2, 3, 4)); // Resultado: [2, 4, 6, 8]


//FUNÇÕES DE RETORNO:

/* Funções de retorno são funções que retornam outras funções. */

function multiplicarPor(valor) {
  return function (n) {
    return n * valor;
  };
}

const multiplicarPor5 = multiplicarPor(5);
console.log(multiplicarPor5(4)); // Resultado: 20

//CLOSURES:

/* Closure é uma função que tem acesso ao seu escopo léxico, mesmo quando é chamada fora de seu escopo. */

function saudacao(nome) {
  const mensagem = `Olá, ${nome}!`;

  return () => {
    console.log(mensagem);
  };
}

const saudacaoAna = saudacao("Ana");
saudacaoAna(); // Resultado: "Olá, Ana!"


//MÉTODOS:

/* Quando uma função é propriedade de um objeto, ela é chamada de método. */

const pessoa = {
  nome: "Carlos",
  idade: 25,
  apresentar() {
    return `Meu nome é ${this.nome} e tenho ${this.idade} anos.`;
  }
};
console.log(pessoa.apresentar()); // Resultado: "Meu nome é Carlos e tenho 25 anos.");