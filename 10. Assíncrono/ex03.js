// ● Async e await: A terceira maneira de lidar com códigos assíncronos é usando Async e Await, ambos sendo utilizados no consumo de promises:

// Async - é uma função que retorna uma Promise. Await -é uma palavra-chave que pausa a execução da função até que a Promise seja resolvida:

const promessaDeLogin = (email, senha) => // Vamos utilizar a mesma promise do exemplo anterior.
    new Promise((resolve, reject) => {

        const erro = false;
        if (erro) { return reject(new Error("Erro no login!")); }

        setTimeout(() => {
            console.log("Usuário logado com sucesso!");
            resolve({ email, senha });
        }, 1000);
    })

const displayDoUsuario = async () => {
    try {//try - é uma palavra-chave que tenta executar o código dentro de seu bloco. Se ocorrer um erro, ele é capturado pelo catch.
        const usuario = await promessaDeLogin("Lucas@gmail.com", 123); // await pausa a execução da função assíncrona até que a Promise seja resolvida ou rejeitada. Se resolvida, o valor é armazenado na variável usuario. Se rejeitada, o fluxo vai para o catch.
        console.log(usuario);
    } catch (error) {//catch - é uma palavra-chave que é responsável por lidar com erros gerados dentro do try, evitando que o programa quebre.
        console.log(error);
    }
}

displayDoUsuario()