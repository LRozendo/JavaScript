// Seletores
let minText = document.querySelectorAll(".clock-text")[0]
let secText = document.querySelectorAll(".clock-text")[2]

let spinUps = document.querySelectorAll(".clock-spin-up")

let spinDowns = document.querySelectorAll(".clock-spin-down")

let sButton = document.querySelector("#start")
let rButton = document.querySelector("#reset")

// Tempo
let min = 0
let sec = 0

//Boolean
let active = false

// Intervalo
let interval = null

// Som
const sound = new Audio("./Alarm Sound.wav")

// Funções
const spinUp = e => {
    // Se irá aumentar os minutos ou segundos.
    if (e.target.classList[1].includes("clock-spin-minutes")) {
        console.log("Aumentar minutos!")
        min++
        minText.textContent = min
    } else {
        // Verifica se da maior ou igual a 60.
        if ( Number(secText.textContent) + 1 >= 60) { console.log("Não pode ser maior que sessenta!"); return }
        console.log("Aumentar segundos!")
        sec++
        let s = String(sec).padStart(2, "0")
        secText.textContent = `${s}`
    }
}

const spinDown = e => {
    // Se irá diminuir os minutos ou segundos.
    if (e.target.classList[1].includes("clock-spin-minutes")) {
        // Verifica se da menor que 0.
        if ( Number(minText.textContent) - 1 < 0) { console.log("Não pode ser menor que zero!"); return }

        console.log("Diminuir minutos!")
        min--
        minText.textContent = min
    } else {
        if ( Number(secText.textContent) - 1 < 0) { console.log("Não pode ser menor que zero!"); return }

        console.log("Diminuir segundos!")
        sec--
        let s = String(sec).padStart(2, "0")
        secText.textContent = `${s}`
    }
}

const opacitySpins = () => {
    if (!active) {
        spinUps.forEach(e => { e.classList.remove("clock-spin-active") })
        spinDowns.forEach(e => { e.classList.remove("clock-spin-active") })
    } else {
        spinUps.forEach(e => { e.classList.add("clock-spin-active") })
        spinDowns.forEach(e => { e.classList.add("clock-spin-active") })
    }
}

const startAlarm = () => {
    if (Number(minText.textContent) + Number(secText.textContent) === 0) { console.log("Não pode ser menor que zero!"); return }

    if (!active) {
        active = true
        opacitySpins()
        sButton.textContent = "Parar"
        sButton.classList.add("clock-stopWatch-active")
        rButton.classList.add("clock-stopWatch-active")

        interval = setInterval(runAlarm, 1000)

    } else {
        active = false
        opacitySpins()
        sButton.textContent = "Iniciar"
        sButton.classList.remove("clock-stopWatch-active")
        rButton.classList.remove("clock-stopWatch-active")

        clearInterval(interval)
        interval = null
    }
}

const runAlarm = () => {
    let minNumber = Number(minText.textContent)
    let secNumber = Number(secText.textContent)

    // Verifica se o segundo é igual a 0 e o minuto maior.
    if (minNumber > 0 && secNumber === 0) {
        min--
        sec = 59

        let s = String(sec).padStart(2, "0")

        minText.textContent = min
        secText.textContent = `${s}`
    } else if (secNumber > 0) {
        sec--
        let s = String(sec).padStart(2, "0")

        minText.textContent = min
        secText.textContent = `${s}`
    }
     
    // Quando Tudo chegar a 0. disparar:
    if (minNumber + secNumber === 0 ) {
        sound.play()
        setTimeout(() => { sound.pause() },5000)

        // Desligar
        active = false
        opacitySpins()
        sButton.textContent = "Iniciar"
        sButton.classList.remove("clock-stopWatch-active")
        rButton.classList.remove("clock-stopWatch-active")

        clearInterval(interval)
        interval = null
    }
}

const resetAlarm = () => {
    sec = 0
    min = 0

    minText.textContent = "0"
    secText.textContent = "00"

    active = false
    opacitySpins()
    sButton.textContent = "Iniciar"
    sButton.classList.remove("clock-stopWatch-active")
    rButton.classList.remove("clock-stopWatch-active")


    clearInterval(interval)
    interval = null
}

// Eventos
spinUps.forEach(e => { e.addEventListener("click", spinUp) })
spinDowns.forEach(e => { e.addEventListener("click", spinDown) })

sButton.addEventListener("click", startAlarm)
rButton.addEventListener("click", resetAlarm)