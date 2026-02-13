// { Variáveis }
let displayInput = document.querySelector("#calculator-display-input")
let keys = document.querySelectorAll(".calculator-key")

const equalKey = document.querySelector("#equal-key")

// { Função }
let equal = () => {
    const sentence = displayInput.value
    // Regexp
    const endsWithOperator = /[+\-]$|[+\-]{2,}/

    // Verifica se está vazio
    if (!sentence) { alert("Insira uma sentença matemática."); displayInput.value = ""; return }
    // Verifica se a sentença termina com "+" ou "-"
    if (endsWithOperator.test(sentence)) { alert("Expressão matemática inválida"); displayInput.value = ""; return }


   
    try {
        displayInput.value = eval(sentence)
    } catch {
        alert("Expressão matemática inválida")
        displayInput.value = ""
    }
}

// { Eventos }
for (let index = 0; index < (keys.length - 1); index++) {
    const key = keys[index];
    key.addEventListener("click", (e) => {
        let value = e.target.textContent
        console.log(value)

        displayInput.value += value }
        )
}

equalKey.addEventListener("click", equal)