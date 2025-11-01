//1. Soma dos elementos
function somaArray(array) {
    if (Array.isArray(array)) {
        array.reduce((acumulador, elemento) => acumulador + elemento, 0)
    }
}

let a = [1, 2, 3]
console.log(somaArray(a));

//2. Maior e Menor elemento
const maiorMenor = array => {
    if (Array.isArray(array)) {
        let maiorMenor = {}
        array.sort()
        maiorMenor["Menor"] = array[0]
        maiorMenor["Maior"] = array[array.length - 1]
        return maiorMenor
    }
}

let b = [5, 1, 2, 0, 3]
console.log(maiorMenor(b));

//3. Pares e impares
function parImpar(array) {
    let parImpar = { Pares: [], Impares: []}
    if (Array.isArray(array)) {
        for(let elemento of array) {
            if(elemento % 2 === 0) {
                parImpar.Pares.push(elemento)
            } else {
                parImpar.Impares.push(elemento)
            }
        }
        return parImpar
    }
}

let c = [1, 2, 3 ,4]
console.log(parImpar(c));

//4. Inverter
function Inverter(array) {
    if (Array.isArray(array)) {
        let invertido = []
        for(let i in array) {
            invertido.push(array[(array.length - 1) - i])
        }
        return invertido
    }
}

let d = [2, 3, 1, 4]
console.log(Inverter(d));

//5. Elementos repetidos
function eRepetidos(array) {
    if (Array.isArray(array)) {
        let contarElementos = {};

        for (let index = 0; index < array.length; index++) {
            const elemento = array[index];
            if (contarElementos[elemento]) {
                contarElementos[elemento]++;
            } else {
                contarElementos[elemento] = 1;
            }
        }

        return contarElementos;
    }
}

let e = [1, 1, 2, 2, 3, 4]
console.log(eRepetidos(e))

//6. Remover duplicados
function removeDuplicados(array) {//[1, 1, 2]
    if (Array.isArray(array)) {
        array.sort()
        for (let index = 0; index < array.length; index++) {
            const elemento = array[index];
            if (elemento == array[index++]) {
                array.splice(index++, 1)
            }
        }
        return array
    }
}