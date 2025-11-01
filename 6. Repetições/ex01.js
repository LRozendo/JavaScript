/* As estruturas de repetição, também chamadas de laços ou iterações, são essenciais em programação para automatizar tarefas repetitivas e evitar a duplicação de código, tornando os programas mais eficientes e fáceis de ler. Essas estruturas permitem executar um bloco de código repetidamente enquanto uma determinada condição for verdadeira. Em JavaScript, os comandos "for", "for...in", "for...of", "while" e "do...while" são utilizados para construir estruturas de repetição. 

While - Verifica uma condição antes de executar o bloco de código. Se a condição for verdadeira, o bloco é executado. Após a execução, a condição é verificada novamente:

while (condição) { Bloco de código a ser repetido }

Do..While - Verifica a condição após a execução do bloco de código:

do { Bloco de código a ser repetido } while (condição);

For - Ele é usado quando você sabe exatamente quantas vezes deseja repetir um bloco de código:

for (inicialização; condição; incremento) { Bloco de código a ser repetido }

For...of - Ele permite que você percorra cada elemento de uma coleção sem a necessidade de se preocupar com índices, tornando o código mais conciso e legível.

for (const elemento of arrayOuObjetoIteravel) { // Código a ser executado para cada elemento }

For...in - Ele é usado para iterar sobre as **propriedades enumeráveis** de um objeto ou sobre os **índices** de um array. É particularmente útil para objetos, onde você quer acessar tanto as chaves quanto os valores.

for (const chave in objetoOuArray) { 
    // Código a ser executado para cada chave (ou índice, no caso de arrays)
}
*/

// Exemplos de cada estrutura de repetição:

// Exemplo de While
let a = 0;
while (a < 10) { // Enquanto a condição for verdadeira, executa o bloco
    a++;
    console.log(a); // Exibe os valores de 1 a 10
}

// Exemplo de Do...While
let b = 0;
do { // Executa o bloco ao menos uma vez antes de verificar a condição
    console.log(b);
    b++;
} while (b < 10); // Exibe os valores de 0 a 9

// Exemplo de For
for (let c = 0; c < 10; c++) { // Estrutura compacta para loops com contador
    console.log(c); // Exibe os valores de 0 a 9
}

// Exemplo de For...of
const numeros = [10, 20, 30];
for (const numero of numeros) { // Itera diretamente sobre os valores do array
    console.log(numero); // Exibe os valores 10, 20, 30
}

// Exemplo de For...in
const objeto = { a: 1, b: 2, c: 3 };
for (const chave in objeto) { // Itera sobre as chaves do objeto
    console.log(`Chave: ${chave}, Valor: ${objeto[chave]}`); // Exibe as chaves e valores
}

const array = [10, 20, 30];
for (const indice in array) { // Itera sobre os índices do array
    console.log(`Índice: ${indice}, Valor: ${array[indice]}`); // Exibe os índices e valores
}


/* As linguagens de programação dispõem de dois comandos especiais para serem utilizados nas estruturas de repetição. São eles: "break" e "continue". */

{for (let i = 0; i < 5; i++) {
    if (i === 2) {
        continue; // O comando continue faz com que a condição seja novamente testada.
    }
    console.log(i); // Resultado: 1 3 4. 
} }

{let n = 0

while (true) { // O progama sempre se repete.
    n++
    if (n < 5) {
        console.log(n)
    } else {
        break //O comando break faz o programa sair do laço de repetição. Se houver comandos após o laço, eles serão executados.
    } } 
}