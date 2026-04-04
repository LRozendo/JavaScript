/* A POO (Programação Orientada a Objetos) é um paradigma de programação baseado no conceito de objetos, utilizando atributos e métodos, com o objetivo de unificar dados/processos e reutilizar/agrupar códigos. SENDO DIRETO: É usado pra organizar melhor o código e também facilita a manutenção, extensibilidade e reutilização de código. Vou dar um exemplo: */

/* Tu tá fazendo um carro em código, mas daí você percebe que teu código tá ficando muito confuso. Tipo, tem tanta função, nome e um moí de coisa que tu fica sem saber o que é o que. Por isso, tu decide fazer um código mais conciso: */

class Carro { // Neste ponto, com a classe, você está criando um molde para objetos. Nesse caso, um carro. Até porque, tu não vai fazer um carro só, né?
    constructor(marca, modelo, ano) { //Já neste momento, tu tá criando um método construtor, que vai ser chamado toda vez que tu criar um objeto carro. Ele vai receber os parâmetros marca, modelo e ano e colocar como atributos. 
        this.marca = marca //Esse "this" é uma referência ao objeto que está sendo criado. Ou seja, às propriedades do objeto criado.
        this.modelo = modelo
        this.ano = ano
    }

    detalhes() {
        return `A marca é ${this.marca}. O modelo é ${this.modelo}. O ano é ${this.ano}.`; //Aqui, tu vai tá criando um método chamado "detalhes", que vai ser chamado toda vez que tu chamar o método "detalhes" de um objeto carro. É bom lembrar que métodos de instância, criados dentro do escopo (corpo) da classe, são compartilhados entre todas as instâncias da classe. Ou seja, se tu criar um objeto carro1 e um carro2, ambos vão ter o método Detalhes.
    }

    static dirigir() {
        return console.log("Vrum vrum");//Neste trecho, é criado um método estatico chamado dirigir. Em resumo, métodos estáticos são funções que pertencem à própria classe, e não a instâncias individuais da classe. Métodos estáticos são úteis para operações que não dependem de dados específicos de uma instância, como utilitários ou funções helper.
    }

};

let carro1 = new Carro("Fiat", "Uno", 2000); //Agora, você tá criando um objeto carro1, que vai ser um carro da marca Fiat, modelo Uno e ano 2000. O "new" ele é um operador que cria um novo objeto (instância) a partir de uma função construtora ou uma classe.

console.log(carro1.detalhes());
Carro.dirigir();//Como o método "dirigir" é estatico, ele deve ser chamado diretamente da classe, e não de um objeto. Por conta disso, você não consegue tirar dados de um objeto, já que ele não foi instânciado.


/* Bom, agora vamos ver um dos conceitos mais importantes pra POO: a herança. No caso da OO (Orientação a Objetos), uma classe (filha ou derivada) consegue herdar propriedades e métodos de outra classe (pai ou base).  */

//Exemplo:

class Animal {
    constructor(nome, idade) {
        this.nome = nome
        this.idade = idade
    }

    som() {
        return "Som de animal"
    }
}

class Cachorro extends Animal {// Tamo dizendo que a classe "Cachorro" é derivada da classe Animal. Ou seja, ela vai herdar os atributos e métodos da classe
    constructor(nome, idade, raca) {
        super(nome, idade) //O "super" é uma palavra-chave usado para acessar a superclasse (classe pai) de uma classe. Nesse caso, como o super é utilizado dentro do escopo de um construtor, ele chama o construtor da classe pai. Também é importante lembrar que o super deve ser chamado antes de usar a palavra-chave "this", se não dá erro.
        this.raca = raca
    }

    som() { // Isso é um exemplo de polimorfismo, um dos pilares da OO, que permite que métodos com o mesmo nome sejam usados em diferentes classes, mas com comportamentos específicos a cada uma.
        return "Au au"
    }
}

class Gato extends Animal {
    constructor(nome, idade, cor) {
        super(nome, idade)
        this.cor = cor
    }

    som() {
        return "Miau"
    }
}

let meuCachorro = new Cachorro("Bob", 5, "Vira-lata")

let meuGato = new Gato("Cabeção", 3, "Branco")

console.log(`Eu tenho dois animais: meu cachorro ${meuCachorro.nome} de ${meuCachorro.idade} anos e meu gato ${meuGato.nome} de ${meuGato.idade}. O cachorro faz ${meuCachorro.som()} e o gato faz ${meuGato.som()}.`) //O resultado seria: "Eu tenho dois animais, meu cachorro Bob e meu gato Cabeção. O cachorro faz Au au e o gato faz Miau."


/* Outro pilar muito importante no contexto da OO é o encapsulamento. "Encapsulamento" significa esconder detalhes internos de uma classe e fornecer uma interface pública controlada para o uso de seus dados e comportamentos. "Como assim? Ainda não entendi!". Calma, vamos por partes: */

/* Quando falamos de "esconder detalhes internos", queremos dizer que certas partes de uma classe (como atributos ou métodos) não devem ser acessadas diretamente de fora. Tipo, você não quer que seu nome, idade ou outros dados seus sejam vazados facilmente né? No JavaScript moderno, isso é feito com propriedades privadas.*/

class Pessoa {
    #nome
    #idade
    #senha

    constructor(nome, idade, senha) {
        this.#nome = nome
        this.#idade = idade
        this.#senha = senha
    }

    getNome() {
        return this.#nome
    }

    getIdade() {
        return this.#idade
    }

    setIdade(senha, idade) {
        if (senha !== this.#senha) {
            return "Senha incorreta"
        }
        this.#idade = idade
    }
}

const Pessoa1 = new Pessoa("João", 25, 123)

console.log(Pessoa1.getNome()) // Resultado: joão.
//Você pode estar se perguntando, "por que eu não acessei o valor do nome diretamente, com 'Pessoa1.#nome'?". A resposta é simples: porque ele é privado. Ou seja, ele não pode ser acessado diretamente de fora da classe. Por isso, você precisa de um método para acessá-lo de forma controlada. Tipo, tu pode colocar uma senha pra acessar o nome, como no exemplo acima.
console.log(Pessoa1.getIdade()) // Resultado: 25.
Pessoa1.setIdade(123, 30)
console.log(Pessoa1.getIdade()) // Resultado: 30.

/* Agora, quando falamos de Fornecer uma Interface Pública Controlada, nós estamos se referindo aos métodos que mostramos ao mundo externo para que o usuário interaja com o objeto. Os métodos "getNome", "getIdade" e "setIdade" são um exemplo disso. */

/* Além dos pilares já mencionados (herança, polimorfismo e encapsulamento), a POO também se baseia na abstração e na composição. A abstração permite que você modele objetos do mundo real de forma simplificada, focando apenas nos detalhes essenciais. Já a composição permite que você crie objetos complexos a partir de objetos mais simples, promovendo a reutilização de código. */