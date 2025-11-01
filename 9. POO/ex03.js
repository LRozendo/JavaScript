/* 

6. Projeto de Desafio: Sistema de Livros e Biblioteca
Crie um sistema para gerenciar livros em uma biblioteca:

Classe Livro:

Atributos: titulo, autor, ano
Método detalhes(): Exibe as informações do livro.
Classe Biblioteca:

Atributos: nome, livros (um array de objetos Livro)
Métodos:
adicionarLivro(livro): Adiciona um novo livro à coleção.
mostrarLivros(): Exibe todos os livros na biblioteca.
Tarefa:

Crie uma biblioteca, adicione livros e liste todos os livros. */



/* 1. Exercício de Nível Básico: Criando uma Classe de Pessoa
Crie uma classe chamada Pessoa com os seguintes atributos:

nome (string)
idade (número)
A classe deve ter um método cumprimentar() que retorna uma mensagem como:
"Olá, meu nome é [nome] e eu tenho [idade] anos." */

class Pessoa {
    constructor(nome, idade) {
        this.nome = nome
        this.idade = idade
    }

    cumprimentar() {
        console.log(`Olá meu nome é ${this.nome} e eu tenho ${this.idade}`)
    }
}

// Tarefa: Crie um objeto da classe Pessoa e chame o método cumprimentar().

const Pessoa1 = new Pessoa("Lucas", 15)
Pessoa1.cumprimentar()



/* 2. Exercício de Nível Intermediário: Sistema de Funcionários
Crie uma classe chamada Funcionario com os seguintes atributos:

nome
salario
A classe deve ter:

Um método exibirDetalhes() que imprime: "Nome: [nome], Salário: [salario]".
Um método aumentarSalario(percentual) que aumenta o salário do funcionário com base no percentual fornecido. */

class Funcionario {
    constructor(nome, salario) {
        this.nome = nome
        this.salario = salario
    }

    exibirDetalhes() {
        console.log(`Nome: ${this.nome}; Salário: ${this.salario}`)
    }

    aumentarSalario(percentual) {
        this.salario += (this.salario * (percentual / 100))
    }
}

// Tarefa: Crie um objeto e aplique o método aumentarSalario() para atualizar o salário.

const Funcionario1 = new Funcionario("Guilherme", 100)
Funcionario1.exibirDetalhes()
Funcionario1.aumentarSalario(50)
Funcionario1.exibirDetalhes()


/* 3. Exercício de Herança: Veículos
Crie uma classe Veiculo com:

marca
modelo
ano
A classe deve ter um método detalhes() que imprime as informações do veículo.

Agora, crie duas classes derivadas:

Carro (com o atributo adicional tipoCombustivel)
Moto (com o atributo adicional cilindradas)
Ambas as classes devem herdar de Veiculo e reimplementar o método detalhes() para incluir os novos atributos. */

class Veiculo {
    constructor(marca, modelo, ano) {
        this.marca = marca
        this.modelo = modelo
        this.ano = ano
    }

    detalhes() {
        console.log(`Marca: ${this.marca}; Modelo: ${this.modelo}; Ano: ${this.ano}`)
    }
}

class Carro extends Veiculo {
    constructor(marca, modelo, ano, tipoCombustivel) {
        super(marca, modelo, ano)
        this.tipoCombustivel = tipoCombustivel
    }

    detalhes() {
        console.log(`Marca: ${this.marca}; Modelo: ${this.modelo}; Ano: ${this.ano}; Tipo de combustível: ${this.tipoCombustivel}`)
    }
}

class Moto extends Veiculo {
    constructor(marca, modelo, ano, cilindradas) {
        super(marca, modelo, ano)
        this.cilindradas = cilindradas
    }

    detalhes() {
        console.log(`Marca: ${this.marca}; Modelo: ${this.modelo}; Ano: ${this.ano}; Tipo de combustível: ${this.cilindradas}`)
    }
}

// Tarefa: Crie objetos de Carro e Moto e use o método detalhes().

const Carro1 = new Carro("Honda", "Civic", 2016, "Ethanol")
const Moto1 = new Moto("Yamaha", "MT-07", 2020, "Gasolina")
Carro1.detalhes()
Moto1.detalhes()


/* 4. Exercício de Encapsulamento: Banco
Crie uma classe ContaBancaria com:

#saldo (propriedade privada)
titular (nome do titular)
A classe deve ter métodos:

depositar(valor) — Adiciona ao saldo.
sacar(valor) — Subtrai do saldo, mas só se houver saldo suficiente.
exibirSaldo() — Mostra o saldo atual. */

class ContaBancaria {
    #saldo

    constructor(titular, saldo) {
        this.titular = titular
        this.#saldo = saldo
    }

    depositar(valor) {
        this.#saldo += valor
    }

    sacar(valor) {
        if (this.#saldo - valor < 0) {
            throw new Error("O valor do Saque é indisponível")
        }

        this.#saldo -= valor
    }

    exibirSaldo() {
        console.log(this.#saldo)
    }
}
// Tarefa: Crie uma conta, realize depósitos e saques, e exiba o saldo.

const ContaBancaria1 = new ContaBancaria("Carlos", 2000)
ContaBancaria1.exibirSaldo()
ContaBancaria1.depositar(1000)
ContaBancaria1.exibirSaldo()
ContaBancaria1.sacar(3000)
ContaBancaria1.exibirSaldo()


/* 5. Exercício de Polimorfismo: Animais
Crie uma classe Animal com um método fazerSom(). Depois, crie duas subclasses:

Cachorro — O método fazerSom() deve retornar "Au au!"
Gato — O método fazerSom() deve retornar "Miau!" */

class Animal {
    fazerSom() {
    }
}

class Cachorro extends Animal {
    fazerSom() {
        console.log("Au, au!")
    }
}

class Gato extends Animal {
    fazerSom() {
        console.log("Miau!")
    }
}

// Tarefa: Crie uma lista de animais contendo objetos de Cachorro e Gato. Percorra a lista e chame o método fazerSom() para cada animal.

const Cachorro1 = new Cachorro
const Gato1 = new Gato

const listaDeAnimais = [Gato1, Cachorro1]

listaDeAnimais[0].fazerSom()
listaDeAnimais[1].fazerSom()


/* 6. Projeto de Desafio: Sistema de Livros e Biblioteca
Crie um sistema para gerenciar livros em uma biblioteca:

Classe Livro:

Atributos: titulo, autor, ano
Método detalhes(): Exibe as informações do livro.
Classe Biblioteca:

Atributos: nome, livros (um array de objetos Livro)
Métodos:
adicionarLivro(livro): Adiciona um novo livro à coleção.
mostrarLivros(): Exibe todos os livros na biblioteca. */


class Livro {
    constructor(titulo, autor, ano) {
        this.titulo = titulo
        this.autor = autor
        this.ano = ano
    }

    detalhes() {
        console.log(`Titulo: ${this.titulo}; Autor: ${this.autor}; Ano: ${this.ano}`)
    }
}


class Biblioteca {
    constructor() {
        this.livros = []
    }
    
    adicionarLivros(...livro) {
        for (let index = 0; index < livro.length; index++) {
            if (livro[index] instanceof Livro) {
                this.livros.push(livro[index])
            }
        }
    }
    
    mostrarLivros() {
        console.log(this.livros)
    }
}

// Tarefa: Crie uma biblioteca, adicione livros e liste todos os livros.

const Livro1 = new Livro("1984", "George Orwell", 1949);
const Livro2 = new Livro("Dom Casmurro", "Machado de Assis", 1899);
const Livro3 = new Livro("O Senhor dos Anéis", "J.R.R. Tolkien", 1954);

const Biblioteca1 = new Biblioteca

Biblioteca1.adicionarLivros(Livro1, Livro2, Livro3)
Biblioteca1.mostrarLivros()
