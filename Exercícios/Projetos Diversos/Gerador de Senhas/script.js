//{ VARIAVEIS }
 // [ Seletores ]
let lengthInput = document.querySelector("#length")
let wantNumb = document.querySelector("#numbers")
let wantSym = document.querySelector("#symbols")
let resultP = document.querySelector("#result")
let generateB = document.querySelector("#generate")
 // [ Conjuntos de caracteres ]
let numbs = "0123456789"
let symbs = "$%!@&+º/_#"

// { FUNÇÕES }
let create = () => {
    
    if (!lengthInput.value || lengthInput.value <= 0) { alert("Insira um tamanho válido."); return }
    if (!wantNumb.checked && !wantSym.checked) { alert("Inclua alguma coisa."); return }
    // Código revisado
    let chars = ""
    resultP.textContent = ""

    if (wantNumb.checked) chars += numbs
    if (wantSym.checked) chars += symbs

    let password = ""

    for (let i = 0; i < lengthInput.value; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length)
    password += chars[randomIndex]
    }
    
    // Código antigo
    /* if (wantNumb.checked && wantSym.checked) {
        for (let index = 0; index < length.value; index++) {
            let rNumber = parseInt(Math.random() * 10) // aleatoriedade usada nos valores escolhidos
            result += parseInt(Math.random() * 10) > 5 ? String(numbs[rNumber]) : String(symbs[rNumber]) // aleatoriedade na escolha da ordem de números e símbolos
        }
    } else if (wantNumb.checked) {
        for (let index = 0; index < length.value; index++) {
            let rNumber = parseInt(Math.random() * 10)
            result += String(numbs[rNumber])
        }
    } else if (wantSym.checked) {
        for (let index = 0; index < length.value; index++) {
            let rNumber = parseInt(Math.random() * 10)
            result += String(symbs[rNumber])
        }
    } */

    resultP.innerHTML = `Sua senha é: ${password}`
}

// { Eventos }
generateB.addEventListener("click", create)