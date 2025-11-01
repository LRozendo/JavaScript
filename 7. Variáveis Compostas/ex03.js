// ● Map():

// 1º Dobrar os valores - Dado um array de números, utilize map para criar um novo array onde cada número seja o dobro do original.

let dobrarValores = [1, 2, 3, 4, 5].map(x => x * 2)
console.log(dobrarValores)


// 2º Converter temperatura - Dado um array de temperaturas em graus Celsius, utilize map para criar um novo array onde cada temperatura seja convertida para Fahrenheit.

let converterTemperatura = [20, 30, 40, 36].map(x => x * 1.8 + 32)
console.log(converterTemperatura)


// 3º Transformar nomes - Dado um array de nomes, utilize map para criar um novo array onde cada nome seja transformado para letras maiúsculas.

let nomesMaiusculos = ['lucas', 'carlos', 'guilherme'].map(x => {
    if (typeof x != 'string') {
        throw new Error(`O elemento ${x} não é uma string`)
    }
    return x.toUpperCase()
})
console.log(nomesMaiusculos)

// ● filter():

// 4º Filtrar números pares - Dado um array de números, utilize filter para criar um novo array contendo apenas os números pares.

let filtarNumerosPares = [0, 2, 3, 5, 8, 12].filter(x => x % 2 == 0)
console.log(filtarNumerosPares)

// 5º Filtrar nomes com mais de 5 letras - Dado um array de nomes, utilize filter para criar um novo array contendo apenas os nomes com mais de 5 letras.

let nomesComMais5Letras = ['Lucas', 'Rodrigo', 'Guilherme', 'Raul', 'Yuri'].filter(x => {
    if (typeof x != 'string') {
        throw new Error(`O elemento ${x} não é uma string`)
    }
    return x.length > 5
})
console.log(nomesComMais5Letras)

// 6º Filtrar produtos caros - Dado um array de produtos com nome e preço, utilize filter para criar um novo array contendo apenas os produtos com preço maior que 100.

let FiltrarProdutosCaros = [{ nome: 'produto1', preco: 25 }, { nome: 'produto2', preco: 50 }, { nome: 'produto3', preco: 45 }, { nome: 'produto4', preco: 31 }, { nome: 'produto5', preco: 27 }, { nome: 'produto6', preco: 100 }, { nome: 'produto7', preco: 237 }].filter(x => x.preco > 100)
console.log(FiltrarProdutosCaros)

// ● Reduce():

// 7º Somar todos os números - Dado um array de números, utilize reduce para criar um novo array contendo apenas os elementos com os valores maior que 100.

let somarTodosOsNumeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].reduce((acumulador, elemento) => acumulador + elemento, 0)
console.log(somarTodosOsNumeros)

// 8º Produto dos elementos - Use reduce para calcular o produto (multiplicação) de todos os números do array.

let produtoDosElementos = [2, 6, 5, 8, 7].reduce((acumulador, elemento) => acumulador * elemento, 1)
console.log(produtoDosElementos)

// 9º Encontrar o maior número - Dado um array de números, utilize reduce para encontrar o maior número.

let maiorNumero = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].reduce((acumulador, elemento) => acumulador > elemento ? acumulador : elemento, 0)
console.log(maiorNumero)

// 10º Contagem de letras - Dado um array de palavras, use reduce para contar o número total de letras em todas as palavras combinadas.

let contagemDeLetras = ['Lucas', 'João', 'William'].reduce((acumulador, elemento) => acumulador + elemento.length, 0)
console.log(contagemDeLetras)   

// ● Desafio Extra (Combinação de map, filter e reduce):

// 11º Cálculo da média dos números pares - Dado um array de números, utilize filter para pegar apenas os pares, map para elevar cada um ao quadrado e reduce para calcular a média desses valores.

let mediaDosQuadradosPares = [1, 2, 5, 8, 6, 5, 7, 1].filter(x => x%2 == 0).map(x => x*x).reduce((acumulador, elemento, indice, array) => acumulador + elemento/ array.length, 0)
console.log(mediaDosQuadradosPares)