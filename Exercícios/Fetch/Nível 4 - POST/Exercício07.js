/* Exercício 7 — Criar um post

Enviar um POST para:
- https://jsonplaceholder.typicode.com/posts

Com body:
{
  "title": "Meu Post",
  "body": "Conteúdo",
  "userId": 1
}

Regras:

Usar headers

Converter body com JSON.stringify

Mostrar resposta no console */

// Só pra deixar preparado
const body = { title: "Meu Post", body: "Conteúdo", userId: 1 }
const headers = { "Content-Type": 'application/json', Accept: 'application/json' }

const fazerPost = async () => {
    try {
        // Fazer o post
        const res = await fetch('https://jsonplaceholder.typicode.com/posts', { method: "POST", body: JSON.stringify(body), headers: headers })
        console.log(res.status)

        // Pegando meu Post
        const data = await res.json()
        console.log(data)
    }

    catch (e) {}
}

fazerPost()