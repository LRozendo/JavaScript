/* Exercício 1 — GET simples
Use: https://jsonplaceholder.typicode.com/users
Objetivo:

- Buscar os usuários.

- Converter para JSON.

Mostrar no console apenas:

- nome e email

Regras:

- Usar async/await

- Usar try/catch

- Não usar .then() */

const buscarUsuarios = async () => {
    try {
        // Resposta do servidor
        const res = await fetch('https://jsonplaceholder.typicode.com/users')
        // Capturar os dados
        const data = await res.json()

        let nomesEemail = data.map(({name, email}) => ({nome: name, email: email}))

        console.log(nomesEemail)
    } catch(e) {

    }   
}

buscarUsuarios()