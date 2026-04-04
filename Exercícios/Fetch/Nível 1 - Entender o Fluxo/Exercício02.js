/* Exercício 2 — Tratamento de erro real

Modifique a URL para algo inválido: https://jsonplaceholder.typicode.com/usuarios

Objetivo:
- Detectar que a resposta não é ok
- Lançar um erro manualmente se response.ok === false

* Aqui você começa a entender que fetch não rejeita automaticamente em erro 404. 
*/

const buscarUsuarios = async () => {
    try {
        const res = await fetch('https://jsonplaceholder.typicode.com/usuarios')
        // Tratamento de erro: resposta do servidor
        if (!res.ok) {throw new Error('Erro de status HTTP', {cause: {status: res.status, url: res.url} })}
    } catch(e) {
        console.log("Erro detectado", e.message)
        console.table(e.cause)
        throw e
    }   
}

buscarUsuarios()