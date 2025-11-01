// O que é ser assíncrono? Um código assincrono é um código leva um tempo até ser executado, podendo ser bem sucedido ou não. Vou dar alguns exemplos: 

/* ● Na hora de chamar APIs leva um tempo até o código ser executado totalmente, seja pedindo dados, mandando e etc. Podendo acontecer algum erro ou não.

● Em interações com ban
co de dados, que também leva um tempo até ser executado. Podendo ter sucesso ou não.

● E até mesmo na leitura de arquivos, que adivinha? Leva um tempo para ser executado. E pode dar errado ou não.
*/

/* Por conta da preocupação com esses atrasos e taxa de sucesso, vamos mostar três maneiras de lidar em arquivos de exercicios diferentes. O primeiro sendo Callbacks: */

// ●
//  Callbacks - Uma função que é passada como argumento para outra função, e é executada após a execução de um evento assíncrono:

const loginDeUsuario = (email, senha, callback) => { // Imaginemos que essa função é para um login de usuário.
    setTimeout(() => { // Essa função vai simular um tempo de espera de 1,5 segundos.
        let error = false // Aqui estamos simulando um erro, para mostrar que o código assíncrono pode dar errado.
        if (error) {
            return console.log(new Error("Erro no login!"));// Se o erro for verdadeiro, essa mensagem será exibida.
        }
        console.log("Usuário logado com sucesso!");// Quando passar o tempo de espera, essa mensagem será exibida e a função callback abaixo será chamada.

        callback({ email, senha }); // Aqui estamos chamando a função callback, passando o email e senha do usuário.
    }, 1500);
}

const getVideosDoUsuario = (email, callback) => { setTimeout(() => { callback(["video1", "video2"]) }, 2000) }

let usuario = loginDeUsuario("Lucas@gmail.com", 123, (usuario) => {
    console.log(usuario);
    getVideosDoUsuario(usuario.email, (videos) => { console.log(videos); })
}) // Aqui estamos chamando a função loginDeUsuario, passando o email, senha e uma função callback que vai ser executada após o setTimeout.

// Dito tudo isso, é importante lembrar que existe um problema em usar callbacks para lidar com código assíncrono, que é o callback hell, que é quando temos muitos callbacks aninhados, o que torna o código muito difícil de ler e manter.