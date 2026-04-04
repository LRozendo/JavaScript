/* Exercício 3 — Filtro

Busque: https://jsonplaceholder.typicode.com/posts
Objetivo:
- Mostrar apenas posts do userId === 1

Retornar um novo array apenas com:
- id
- title

Não pode alterar o array original (imutabilidade 👀). */

const buscarPostsDeID1 = async () => {
    try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts')
        const data = await res.json()

        const ID1Posts = data.filter(e => e.userId === 1)

        console.log(ID1Posts)
    } catch(e) {}   
}

buscarPostsDeID1()