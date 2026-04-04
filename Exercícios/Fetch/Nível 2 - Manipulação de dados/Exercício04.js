/* Exercício 4 — Encadeamento real

Faça duas requisições encadeadas:
- Buscar usuário por ID
- Buscar posts desse usuário

Fluxo:
- Primeiro: /users/1
- Depois: /posts?userId=1

* Mas o segundo deve usar o id vindo do primeiro. 
*/

const buscarApartirDeID = async id => {
    try {
        // Primeiro, pegar o Usuario
        const resUsers = await fetch('https://jsonplaceholder.typicode.com/users')
        if (!resUsers.ok) { throw new Error('Erro na conexão com os dados do usuário.')}
        const dataUsers = await resUsers.json()
    
        let dataUser = dataUsers.filter( user => user.id === id)
    
        console.log(dataUser)
    
        // Agora, pegar os Posts dele
        const resPosts = await fetch('https://jsonplaceholder.typicode.com/posts')
        if (!resPosts.ok) { throw new Error('Erro na conexão com as postagens do usuário.') }
        const dataPosts = await resPosts.json()
    
        const [{ id: userId }] = dataUser
        let dataUserPost = dataPosts.filter( post => post.userId === userId)
    
        console.log(dataUserPost)
    } catch(e) {
        console.log(e.message)
        throw e
    }
}

buscarApartirDeID(2)