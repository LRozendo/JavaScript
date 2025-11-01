// ● Promisses: A segunda maneira de lidar com códigos assíncronos é usando Promisses, que é um objeto que representa a eventual conclusão ou falha de uma operação assíncrona. Uma promessa é um objeto retornado para o qual você adiciona callbacks, em vez de passar callbacks para uma função. 

//Vamos utilizar o mesmo exemplo anterior, mas agora com Promisses:

/* const loginDeUsuario = (email, senha, callback) => {

    setTimeout(() => {

        let error = false; 
        if (error) { return console.log(new Error("Erro no login!")); }

        console.log("Usuário logado com sucesso!");

        callback({ email, senha });
    }, 1500);

    const getVideosDoUsuario = (email, callback) => { setTimeout(() => { callback(["video1", "video2"]) }, 2000) }

}; */

const promessaDeLogin = (email, senha) => {
    return new Promise((resolve, reject) => {// A ideia é a mesma. Mas agora, estamos retornando a instância de uma Promessa, que recebe uma função com dois parâmetros: resolve e reject.

        const erro = false; // Define uma variável para simular se há um erro ou não.
        if (erro) { reject(new Error("Erro no login!")); } // Se houver um erro, é executado o reject. Rejeitando a promessa com uma mensagem de erro.

        console.log("Usuário logado com sucesso!");// Exibe uma mensagem no console indicando que o login foi bem-sucedido.
        resolve({ email, senha });// Executa o resolve.
    })}

const getVideosDoUsuario = new Promise((resolve, reject) => { setTimeout(() => { resolve(["Vídeo1", "video2"]) }, 1000) }) //Outros exemplos de promises 

const getDetalhesDosVideos = new Promise((resolve, reject) => { setTimeout(() => { resolve() }, 1500) })

    promessaDeLogin("Lucas@gmail.com", 123)
        .then((usuario) => { // Quando a promessa é resolvida, executa esta função.
            let infoDoUsuario = usuario;
            console.log(infoDoUsuario);
            getVideosDoUsuario
        .then((videosDoUsuario) => {
            let videos = videosDoUsuario
            console.log(videos);
            getDetalhesDosVideos
        .then(() => {
            let detalhesDosVideos = []
            for (let index = 0; index < videos.length; index++) {
                detalhesDosVideos.push({emailDoUsuario: infoDoUsuario.email, video: videos[index], titulo: `VídeoLegal${index + 1}`})
            }
            console.log(detalhesDosVideos);
        })
        })
        })
        .catch((error) => { console.log(error); }) // Se houver um erro, é executado o reject.

// No fim, o código fica mais limpo e fácil de entender, sem a necessidade de callbacks aninhados.


// Agora, vou dar um exemplo de um método estático das promises: promise.all()

const yt = new Promise((resolve) => {// Quando não precisar receber nenhum parametro, pode utilizar o promisse dessa maniera
    setTimeout(() => {
        resolve("Vídeos do Youtube")
    }, 2000);
})

const fb = new Promise((resolve) => {
    setTimeout(() => {
        resolve("Vídeos do Facebook")
    }, 2500);
})

Promise.all([yt, fb]).then((result) => {console.log(result);})// o método "Promise.all(promises, função a ser executada em todas)" executa uma função em todas as as promises colocadas como primeiro argumento. É importante dizer que a função só vai ser executada quando todas as promises estiverem prontas. Tipo, no caso acima ela vai esperar 2,5s pra executar.

                           let a = 1;
