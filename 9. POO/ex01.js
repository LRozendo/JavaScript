
//Antes de falar sobre a progamação orientada a objetos (POO), é importante entender o que são objetos em JavaScript.

/* Um objeto é uma coleção de dados e/ou funcionalidades relacionadas (que geralmente consistem em diversas variáveis e funções — que são chamadas de propriedades e métodos quando estão dentro de objetos).  */

//EXEMPLO: const carro = {marca: "Honda", modelo: "Civic", ano: 2006, buzina: function () { console.log("BIIIIIIIIIIIII") }, completo: function () {console.log( "A marca é " + this.marca + ". O medelo é " + this.modelo + ". O ano é " + this.ano + "." )} }


//ESTRUTURA:
/*  ● carro - É a variavel que guarda o objeto
    ● propriedades - Também chamado de chaves, são os nomes que identificam um dado num objeto.
        ○ marca
        ○ modelo
        ○ ano
    ● metodos -  São propriedades que guardam funções.
        ○ buzina
        ○ completo
    ● valores - São os dados associados a uma chave. Eles podem ser de qualquer tipo: números, strings, booleanos, arrays, outros objetos, funções, etc.
        ○ "Honda"
        ○ "Civic"
        ○ 2016
        ○ function () {...}
        ○ function () {...}
*/

//EXEMPLOS: 

{const pessoa = {
    nome: "João",
    idade: 30,
    profissao: "Engenheiro"
};
console.log(pessoa.idade, pessoa.nome, pessoa.profissao); //Resultado: 30 João Engenheiro 
}

{const carro = {
    marca: "Honda",
    modelo: "Civic",
    ano: 2006,
    buzina: function () { console.log("BIIIIIIIIIIIII") },
    completo: function () {console.log( "A marca é " + this.marca + ". O medelo é " + this.modelo + ". O ano é " + this.ano + "." )} 
} 
carro.buzina() //Resultado: BIIIIIIIIIIIII
carro.completo()// Resultado: A marca é Honda. O modelo é Civic. O ano é 2006.
}


// NOTAÇÃO PONTO

/* Acima, você acessou as propriedades de objetos e métodos usando notação de ponto. O objeto nome (pessoa e carro) atua como namespace (espaço de nomes) — ele deve ser digitado primeiro para que você acesse qualquer valor encapsulada dentro do objeto. Depois você escreve um ponto, então o item que quer acessar — isso pode ser o nome de uma simples propriedade, um item de um array ou a chamada para um dos métodos do objeto */

//EXEMPLO: 

{ const pessoa = {nome: ['Bob', 'Smith']};
console.log(pessoa.nome[0]);// Resultado: Bob
console.log(pessoa.nome[1]);// Resultado: Smith
}

{const pessoa = {nome: { primeiro: 'Bob', ultimo: 'Smith'}};
console.log(pessoa.nome.primeiro);// Resultado: Bob. Aqui, estamos utilizando uma sub-namespace, já que é até possível fazer o valor de um membro de um objeto ser outro objeto.
console.log(pessoa.nome.ultimo);// Resultado: Smith. Aqui, estamos utilizando uma sub-namespace, já que é até possível fazer o valor de um membro de um objeto ser outro objeto.
}


// NOTAÇÃO COLCHETES:

/* Há outra forma de acessar propriedades do objeto — usando notação de colchetes. Fica muito parecido com a maneira que acessamos itens de um array, e, na realidade, segue o mesmo princípio. Só que ao invés de usarmos um número de índice para selecionar um item, usamos o nome associado a cada valor. Não é por menos que objetos às vezes são chamados de arrays associativos — eles mapeiam strings a valores do mesmo modo que arrays mapeiam números a valores */

//EXEMPLO:
{const pessoa = {nome: { primeiro: 'Bob', ultimo: 'Smith'}, idade: 30};
console.log(pessoa["idade"]);// Resultado: 30
console.log(pessoa["nome"]["primeiro"]);// Resultado: Bob.
console.log(pessoa["nome"]["ultimo"]);// Resultado: Smith.
}


// SETANDO MEMBROS DO OBJETOS

/* Até agora nós apenas procuramos receber (ou apanhar) membros de objetos — podemos também setar (atualizar) o valor de membros de objetos simplesmente declarando o membro que queremos setar (usando notação de ponto ou colchete) */

//EXEMPLO:

{const pessoa = {nome: { primeiro: 'Bob', ultimo: 'Smith'} };
pessoa.nome.primeiro = "Zeca";// Podemos atualizar propriedades.
pessoa.nome.ultimo = "Pagodinho";
pessoa["idade"] = 30;// Ou criar novas.
pessoa["despedida"] = function () { return "Tchau, tchau!"}
console.log(pessoa); // { nome: { primeiro: 'Zeca', ultimo: 'Pagodinho' }, idade: 30, despedida: [Function (anonymous)] }
}

/* Um aspecto útil de notação de colchetes é que ela pode ser usadada não apenas para setar valores dinamicamente, mas também nomes de membros. Vamos dizer que queremos que usuários possam armazenar tipos de valores personalizados em seus dados de 'pessoa', digitando o nome e o valor do membro em dois inputs de texto.  */

//EXEMPLO:

{const pessoa = {nome: { primeiro: 'Bob', ultimo: 'Smith'} };
var myDataName = "altura"; // Aqui, temos um dado de exemplo, mas que poderia "ser um nameInput.value" (Nome do campo vindo de um input HTML)
var myDataValue = 1.75; // Aqui, temos um dado de exemplo, mas que poderia ser um "nameValue.value" (Valor do campo vindo de outro input HTML)
pessoa[myDataName] = myDataValue;
console.log(pessoa.altura); // Resultado: 1.75
}


// O QUE É O "THIS"?

// Você pode ter reparado algo levemente estranho em nossos métodos. Olhe um trecho de código do exemplo "carro" mostrado logo no inicio:

//... completo: function () {console.log( "A marca é " + this.marca + ". O medelo é " + this.modelo + ". O ano é " + this.ano + "." )

/* Você deve estar se perguntando o que é o "this". A palavra-chave "this" se refere ao objeto atual em que o código está sendo escrito — nesse caso o "this" se refere a "carro". Então por que simplesmente não escrever "carro"? Porque "this" sempre lhe assegurará que os valores corretos estão sendo usados quando o contexto de um membro muda. */

//EXEMPLO:

{const pessoa1 = {
    nome: "Chris",
    saudacao: function () {
      alert("Oi! Meu nome é " + this.nome + ".");// Aqui, o this é usado para se referir à propriedade "nome" do própio objeto "pessoa1".
    } };
  
const pessoa2 = {
    nome: "Brian",
    saudacao: function () {
      alert("Oi! Meu nome é " + this.nome + ".");// Aqui, o this é usado para se referir à propriedade "nome" do própio objeto "pessoa2".
    } };  
}


//JSON

/* JavaScript Object Notation (JSON) é um formato de dados baseado em texto seguindo a sintaxe do objeto JavaScript. Mesmo que se assemelhe à sintaxe literal do objeto JavaScript, ele pode ser usado independentemente do JavaScript, e muitos ambientes de programação possuem a capacidade de ler (analisar) e gerar JSON. O JSON existe como uma string — quando você usa JSON para transmitir ou armazenar dados (por exemplo, entre o navegador e um servidor), ele é enviado como uma string de texto, não como um objeto. Ele precisa ser convertido em um objeto JavaScript nativo quando você quiser acessar os dados. Isso não é um grande problema — o JavaScript fornece um objeto JSON global que possui métodos disponíveis para conversão entre os dois. */

//EXEMPLO: {"nome": "João","idade": 25,"ativo": true, "telefones": ["123-4567", "987-6543"],"habilidades": [{"linguagem": "JavaScript","nivel": "Avançado"},{"linguagem": "Python","nivel": "Intermediário"}]}

//ESTRUTURA JSON:

/* A estrutura de um JSON (JavaScript Object Notation) é baseada em pares de chave e valor e segue uma sintaxe semelhante a um objeto JavaScript, mas é sempre escrita como texto (string). É usada para representar dados de forma hierárquica e organizada:

● Objeto JSON
    ○ Representado por chaves {}.
    ○ Contém um ou mais pares de chave e valor separados por vírgulas.
    ○ A chave é sempre uma string (entre aspas duplas ") e o valor pode ser de vários tipos.
● Chaves
    ○ Sempre entre aspas duplas ("). 
    ○ Exemplo válido: "nome": "João". 
    ○ Exemplo inválido: nome: "João" (sem aspas).
● Tipos de Dados
    ○ Strings: Sempre entre aspas duplas ("). Aspas simples (') não são permitidas.
    ○ Arrays: Representados por colchetes. Os valores são separados por vírgulas. Os valores podem ser objetos, arrays ou tipos simples.
    ○ Objetos: Eles seguem a mesma sintaxe do JSON
    ○ Números 
    ○ Booleanos e null não têm aspas.
● Separadores
    ○ Pares de chave e valor são separados por dois-pontos ":".
    ○ Itens são separados por vírgulas ",".
*/

//CONVERSÃO ENTRE OBJETOS E TEXTO

/* Como já foi falado, o JSON pode ser usado independentemente do JavaScript, e muitos ambientes de programação possuem a capacidade de ler (analisar), gerar, enviar e receber ele. Mas às vezes não temos muita sorte — às vezes recebemos uma string JSON bruta e precisaremos convertê-la em um objeto por conta própria. E quando queremos enviar um objeto JavaScript pela rede, precisamos convertê-lo em JSON (uma string) antes de enviá-lo. Felizmente, esses dois problemas são tão comuns no desenvolvimento da Web que um objeto JSON interno está disponível nos navegadores, o que contém os dois métodos a seguir:

● parse(): Aceita uma string JSON como um parâmetro e retorna o objeto JavaScript correspondente.

● stringify(): Aceita um objeto como um parâmetro e retorna o formato equivalente de string JSON.
*/

//EXEMPLOS:

{let meuJSONString = '{"nome":"Chris","idade":"38"}';
console.log(meuJSONString);
let meuObjeto = JSON.parse(meuJSONString)
console.log(meuObjeto);
}


{let meuJSON = { nome: "Chris", idade: "38" };
console.log(meuJSON); //Resultado: { nome: 'Chris', idade: '38' }
let minhaString = JSON.stringify(meuJSON);
console.log(minhaString); } //Resultado: {"nome":"Chris","idade":"38"}