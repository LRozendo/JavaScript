// Seletor
let body = document.querySelector("body")
let genereteBtn = document.querySelectorAll(".game-btn")[0]

//Número aleatório
let generateNumber = 0

// Funções
let gerenerete = () => {
    genereteBtn.textContent = "Número gerado com sucesso! Agora, tente advinha-lo."
    // Tornar o botão inativo
    genereteBtn.classList.add("inative-mode")

    // CreateElement
    let createElement = (tag, id) => {
        const el = document.createElement(tag)
        if (!!id) { el.id = id }
        return el
    }

    // <div id="guess-form">
    let newForm = createElement("div", "guess-form")
    console.log(newForm)

    //<input type="text" id="guess-input" maxlength="3">
    let newInput = createElement("input", "guess-input")
    newInput.type = "text"
    newInput.maxlength = "3"
    console.log(newInput)

    //<button type="button" class="game-btn" id="submit-btn">Envie sua resposta!</button>
    let newSubmitBtn = createElement("button", "submit-btn")
    newSubmitBtn.type = "button"
    newSubmitBtn.textContent = "Envie sua resposta!"
    newSubmitBtn.classList.add("game-btn")
    let verification = () => {
        let value = newInput.value

        //vericações
        //Vazio
        if (!value.trim()) { alert("Insira um valor."); return }
        //Se não for um número
        if (value.match(/(?!-\d)[^0-9]/g)) { alert("Insira um valor numérico."); newInput.value = ""; return }
        //Se for maior que 100 ou menor que 1
        if (Number(value) > 100 || Number(value) < 1) { alert("Insira um valor de 1 a 100."); newInput.value = ""; return }

        //código principal
        if (Number(value) != generateNumber) {
            if (Number(value) > generateNumber) { alert("Tente um número menor."); newInput.value = ""; return }
            if (Number(value) < generateNumber) { alert("Tente um número maior."); newInput.value = ""; return }
        }

        newInput.value = "Parabéns, você acertou!"
        newInput.classList.add("inative-mode")
        newSubmitBtn.classList.add("inative-mode")
        
        //Tentar denovo
        let tryAgainBtn = document.createElement("button")
        tryAgainBtn.type = "button"
        tryAgainBtn.classList.add("game-btn")
        tryAgainBtn.textContent = "Se quiser, tente novamente!"
        tryAgainBtn.addEventListener("click", () => { window.location.reload() })
        console.log(tryAgainBtn)
        
        body.appendChild(tryAgainBtn)
    }
    newSubmitBtn.addEventListener("click", verification)
    console.log(newSubmitBtn)


    newForm.appendChild(newInput)
    newForm.appendChild(newSubmitBtn)

    //Inserção
    body.appendChild(newForm)

    
    generateNumber = Math.floor(Math.random() * 100)
    console.log(generateNumber)
}

// Eventos
genereteBtn.addEventListener("click", gerenerete)