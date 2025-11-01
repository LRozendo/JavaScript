/* Os vetores, também conhecidos como arrays, permitem armazenar múltiplos valores em uma única variável, organizados por um índice. Um array é basicamente uma lista ordenada de elementos, onde cada elemento pode ser de qualquer tipo de dado, como números, strings, booleanos, objetos e até mesmo outros arrays. */

//EXEMPLO: let meuArray = [10, "Olá", true, { nome: "João" }, [1-3], ];

/* ESTRUTURA:

● meuArray: Este é o nome da variável que armazena o array.
● []: Os colchetes indicam que estamos criando um array.
● Elementos: Os elementos dentro dos colchetes, separados por vírgulas, representam pares que agrupam um espaço da memória, o valor colocado dentro dele e um indice:
    ○ 10: Um número inteiro.
    ○ "Olá": Uma string de caracteres.
    ○ true: Um valor booleano.
    ○ { nome: "João" }: Um objeto com uma propriedade "nome".
    ○ []: Outro array contendo os números 1, 2 e 3.
    ○   : Nenhum valor.

Cada elemento no array possui um índice/chave que identifica sua posição na lista. O primeiro elemento tem índice 0, o segundo tem índice 1, e assim por diante.
*/

//EXEMPLOS:

{let num = []
console.log(num)}//Resultado: [].

{let num = []
console.log(`${num}`)}//Resultado:  . Aqui, o array vazio "num" é convertido para uma string porque os template literals (${}) acionam automaticamente a conversão para string.

{let num = [2, 3, 1] 
console.log(num[0])}//Resultado: 2.

{let num = [1, 2, 3] 
num[3] = 4 //Aqui, o JavaScript cria automaticamente mais um elemento, pro array "num", que vai guardar o valor 4.
console.log(num[3])}//Resultado: 4.

{let num = [] 
num[3] = 6 
console.log(num[0])}//Resultado: undefined (indefinido). Aqui, por mais que o elemento de indice "0" seja criado, ele não guarda nenhum valor.


//ALGUNS METODOS E ATRIBUTOS:

    //● push() - sempre acrescenta um elemento, com valor do argumento, no final de um array automaticamente.
    {let num = [1, 2, 3, 4] 
    num.push(5)
    console.log(num[4])}//Resultado: 5.

    //● shift() - remove o primeiro elemento de um array.
    {let num = [1, 2, 3, 4]
    num.shift()
    console.log(num)}//Resultado: [2, 3, 4].

    //● unshift() - adiciona um elemento no início de um array.
    {let num = [1, 2, 3, 4]
    num.unshift(0)
    console.log(num)}//Resultado: [0, 1, 2, 3, 4].

    //● length - A propriedade "length" mostra o comprimento de um array (número de elementos).
    {let num = [3, 1, 4, 2] 
    console.log(num.length)}//Resultado: 4.

    //● sort() - sempre organiza os valores de um array em ordem crescente/alfabética.
    {let num = [4, 2, 1, 3]
    num.sort()
    console.log(num)}//Resultado: [1, 2, 3, 4].

    //● indexOf()
    {let num = [1, 2, 3, 4]
    console.log(num.indexOf(3))}//Resultado: 2. O metodo "indexOf" retorna o indice do valor inserido como argumento. Caso o valor não exista, o indice retornado será -1.

    //● splice() - remove elementos de um array a partir de um indice e de quantos elementos serão removidos.
    {let num = [1, 2, 3, 4]
    num.splice(2, 1)//Nesse caso, remove 1 elemento a partir do índice 2
    console.log(num)}//Resultado: [1, 2, 4].


    {let num = [1, 2, 3, 4]
    num.splice(1, 2, 7, 8)//Ele também pode adicionar elementos a partir dos elementos removidos só colocando os novos após o segundo argumento. Nesse exemplo, remove 2 elementos a partir do índice 1 e adiciona 7 e 8.
    console.log(num)}//Resultado: [1, 7, 8, 4].

    
    //● pop() - remove o último elemento de um array
    {let num = [1, 2, 3, 4]
    num.pop()//O método "pop" remove o último elemento de um array.
    console.log(num)}//Resultado: [1, 2, 3].

    //● map() - executa uma função para cada elemento do array original e retorna um novo array com o valor retornado por cada execução.
    {let num = [1, 2, 3, 4]
    let numMultiplicadoPorDois = num.map(elemento => elemento * 2)
    console.log(numMultiplicadoPorDois)}//Resultado: [2, 4, 6, 8].

    //● filter() - Vai filtrar os elementos de um array e retornar um novo array com os elementos que passam na condição.
    {let idades = [2, 13, 27, 30, 22]
    let idadesPares = idades.filter(elemento => elemento % 2 == 0)
    console.log(idadesPares)}//Resultado: [2, 30, 22].

    //● reduce() - Vai reduzir o array a um único valor.
    {let num = [1, 2, 3, 4]
    let soma = num.reduce((acumulador, elemento) => acumulador + elemento, 0)// Pra enteder melhor, vamos ver em partes o que cada argumento/parâmetro faz: acumulador é o valor que vai ser acumulado, elemento é o valor de cada elemento do array que vai ser somado a cada iteração e 0 é o valor inicial do acumulador.
    console.log(soma)}//Resultado: 10.


//UTILIZANDO LAÇOS:

{let num = [2, 1, 5, 3, 4]
for (let i = 0; i < num.length; i++) { console.log(num[i]) } }// Inicia um loop que percorre o array 'num' do índice 0 até o último índice. O nome de dessa ação pode ser chamada de iteração.

{let num = [1, 2, 3, 4, 5]
for (let i in num) { console.log(num[i]) } }//Tem a mesma finalidade do "for". Se lê parecido com: "Pra cada 'indice' em 'num' faça:...".

{let num = [1, 2, 3, 4, 5]
for (let element of num) { console.log(element) } }// Exibe cada elemento do array 'num'. Resultado: 1, 2, 3, 4, 5.



