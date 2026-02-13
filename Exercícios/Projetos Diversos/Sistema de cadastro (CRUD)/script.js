// Variáveis
//  Seletores
const Form = document.querySelector("#SisCad-form")

const nameInput = document.querySelectorAll(".SisCad-input")[0]
const emailInput = document.querySelectorAll(".SisCad-input")[1]
const numberInput = document.querySelectorAll(".SisCad-input")[2]

const readArea = document.querySelector("#SisCad-read-area")

const modal = document.querySelector("#SisCad-modal")
const modalInfos = document.querySelectorAll(".SisCad-medal-info")
const modalRemove = document.querySelector("#x")



//  Array Global
const cadastros = []

// Classe
class Cadastro {
    constructor(id, nome, email, numero) {
        this.id = id
        this.nome = nome
        this.email = email
        this.numero = numero
    }    
}
// Funções
const createElement = (tag, id, textContent, ...classes) => {
    const e = document.createElement(tag)

    /* Adicionar classe(s) */
    if(!!classes) { classes.forEach(c => { e.classList.add(c) }) }
    // id
    if(!!id) { e.id = id }
    // textContet
    if(!!textContent) { e.textContent = textContent }

    return e
}

const updateCad = (Cad, input) => {
    // Por questões de praticidade, não irei fazer verificações
    const id = Cad.id
    const cadIndex = cadastros.findIndex(Cad => Cad.id === id)


    if (input.id === "emailUpdater") {
        Cad.email = input.value;
        cadastros[cadIndex].email = input.value;
    } 
    else if (input.id === "numberUpdater") {
        Cad.numero = input.value;
        cadastros[cadIndex].numero = input.value;
    }

    localStorage.setItem(id, JSON.stringify(cadastros[cadIndex]));
    
    // Fechar modal
    modal.style.display = "none";
}

const upadateSyst = (Cad, infoArea, newArea, newInput, newButton) => {
    /* Create Element */
    newArea.classList.add("SisCad-update-area")

    newInput.type = "text"
    newInput.classList.add("SisCad-input")
    newInput.classList.add("SisCad-edit-input")

    newButton.type = "button"
    newButton.classList.add("SisCad-confirm-edit-button")
    newButton.textContent = "Confirmar"

    // Relações
    newArea.appendChild(newInput)
    newArea.appendChild(newButton)
    infoArea.appendChild(newArea)

    // Lógica de Toggle (Alternância)
    if (newArea.style.display === "block") {
        newArea.style.display = "none";
    } else {
        newArea.style.display = "block";
    }

    // Evento de Update
    newButton.addEventListener("click", () => {
        if(newInput.value.trim() === '') { return }
        console.log("Foi!")
        updateCad(Cad, newInput)
    })
}

const modalSyst = Cad => {
    modal.style.display = "block"
    
    // Adicionar as informações
    const emailInfo = modalInfos[0]
    const numberInfo = modalInfos[1]

    emailInfo.textContent = `E-mail: ${Cad.email}`
    numberInfo.textContent = `Número: ${Cad.numero}`

    /* Atualizar as informações */
    // Encurtar esse código com uma função própria:
    /* 
    const newEditEmail = document.createElement("span")
    newEditEmail.classList.add("SisCad-actions")
    newEditEmail.classList.add("edit")
    newEditEmail.textContent = "🖋️"
    const newEditNumber = document.createElement("span")
    newEditNumber.classList.add("SisCad-actions")
    newEditNumber.classList.add("edit")
    newEditNumber.textContent = "🖋️"

    const newAreaEmail = document.createElement("div")
    const newInputEmail = document.createElement("input")
    newInputEmail.id = "emailUpdater"
    const newButtonEmail = document.createElement("button")

    const newAreaNumber = document.createElement("div")
    const newInputNumber = document.createElement("input")
    newInputNumber.id = "numberUpdater"
    const newButtonNumber = document.createElement("button") 
    */

    // Email
    const newEditEmail = createElement("span", null, "🖋️", "SisCad-actions", "edit")
    const newAreaEmail = createElement("div")
    const newInputEmail = createElement("input", "emailUpdater")
    const newButtonEmail = createElement("button")

    newEditEmail.addEventListener("click", () => { upadateSyst(Cad, emailInfo, newAreaEmail, newInputEmail, newButtonEmail) })

    emailInfo.appendChild(newEditEmail)

    // Numero
    const newEditNumber = createElement("span", null, "🖋️", "SisCad-actions", "edit")
    const newAreaNumber = createElement("div")
    const newInputNumber = createElement("input", "numberUpdater")
    const newButtonNumber = createElement("button")

    newEditNumber.addEventListener("click", () => { upadateSyst(Cad, numberInfo, newAreaNumber, newInputNumber, newButtonNumber) })

    numberInfo.appendChild(newEditNumber)
    
    // Remover o modal
    modal.addEventListener("click", e => { if(e.target === e.currentTarget) { modal.style.display = "none" } })
    modalRemove.addEventListener("click", () => { modal.style.display = "none" })
}

const deleteCad = (Cad, Read) => {
    const id = Cad.id
    const cadIndex = cadastros.findIndex(Cad => Cad.id === id)
    
    /* Remover do localStorage */
    localStorage.removeItem(id)
    /* Remover de cadastros */
    cadastros.splice(cadIndex, 1)
    /* Remover o read */
    Read.remove()
}

const addRead = (Cad) => {
    /* Create Element */
    const newRead = createElement("div", null, Cad.nome, "SisCad-read")
    /* const newRead = document.createElement("div")
    newRead.classList.add("SisCad-read")
    newRead.textContent = Cad.nome */

    /* Deletar o Cad */
    const newDelete = createElement("span", "delete", "❌", "SisCad-actions")
    /* const newDelete = document.createElement("span")
    newDelete.textContent = "❌"
    newDelete.classList.add("SisCad-actions")
    newDelete.id = "delete" */

    newDelete.addEventListener("click", e => { e.stopPropagation(); deleteCad(Cad, newRead) })
    newRead.appendChild(newDelete)

    /* Sistema do modal */
    newRead.addEventListener("click", () => { modalSyst(Cad) })

    // Adiconar ao readArea
    readArea.appendChild(newRead)
}

const refreshPage = () => {
    if (!localStorage.length) { return }

    // Adicionar os cadastros ao array
    for (let index = 0; index < localStorage.length; index++) {
        cadastros.push(JSON.parse(localStorage.getItem(`cadastro${index}`)))

        console.log(cadastros)
    }

    // Adicionar ao Read
    cadastros.forEach(e => {
        addRead(e)
    })
}

const createCad = e => {
    /* Cancelar o reload da página */
    e.preventDefault()

    const name = Form.name.value
    const email = Form.email.value
    const number = Form.number.value

    /* // Adicionar localStorage
    localStorage.setItem(`cadastro${localStorage.length}`, JSON.stringify(new Cadastro(`cadastro${localStorage.length}`, name, email, number)))

    // Adicionar para a leitura
    const newCad = JSON.parse(localStorage.getItem(`cadastro${localStorage.length - 1}`))
    console.log(newCad)
    addRead(newCad)

    // Adicionar o novo cadastro ao array
    cadastros.push(JSON.parse(newCad)) */

    /* Código revisado */
    // Novo cadastro
    const newCad = new Cadastro(
        crypto.randomUUID(),
         name,
         email,
         number
    )
    console.log(newCad)

    // Adicionar localStorage
    localStorage.setItem(String(newCad.id), JSON.stringify(newCad))
    // Adicionar o novo cadastro ao array
    cadastros.push(newCad)
    // Adicionar para a leitura
    addRead(newCad)


    /* Apagar os inputs */
    nameInput.value = ""
    emailInput.value = ""
    numberInput.value = ""
}

// Eventos
window.addEventListener("DOMContentLoaded", refreshPage)
Form.addEventListener("submit", createCad)