// Seletores
const startButton = document.querySelector("#start")
const resetButton = document.querySelector("#reset")

const clockText = document.querySelector("#clock-text")

// Booleano
let active = false

// Tempo
let mili = 0
let seg = 0
let min = 0

let interval = null

// Funções
const runClock = () => {
     mili++

    if (mili === 100) {
        mili = 0
        seg++
    }

    if (seg === 60) {
        seg = 0
        min++
    }

    const m = String(min).padStart(2, "0")
    const s = String(seg).padStart(2, "0")
    const ms = String(mili).padStart(2, "0")

    clockText.textContent = `${m}:${s}.${ms}`
}

const StopWatch = () => {
    // código revisado
    if (!active) {
        // INICIAR
        active = true
        startButton.textContent = "Parar"
        startButton.classList.add("clock-stopWatch-active")
        resetButton.classList.add("clock-stopWatch-active")

        interval = setInterval(runClock, 10)

    } else {
        // PARAR
        active = false
        startButton.textContent = "Iniciar"
        startButton.classList.remove("clock-stopWatch-active")
        resetButton.classList.remove("clock-stopWatch-active")

        clearInterval(interval)
        interval = null
    }
}

const resetClock = () => {
    mili = 0
    seg = 0
    min = 0

    clockText.textContent = `0:00.00`
}

// Evento
startButton.addEventListener("click", StopWatch)
resetButton.addEventListener("click", resetClock)


// Código antigo de stopWatch
/* // Botões
    if (active === false) {
        console.log("Ativo!");
        active = true

        startButton.textContent = "Parar"
        startButton.classList.add("clock-stopWatch-active")
        startButton.removeEventListener("click", StopWatch)

        resetButton.classList.add("clock-stopWatch-active")
    } else {
        console.log("Inativo!");
        active = false
        startButton.textContent = "Iniciar"
        startButton.classList.remove("clock-stopWatch-active")

        resetButton.classList.remove("clock-stopWatch-active")
    }
    
    // Cronômetro
    const interval = setInterval(
        () => {
            mili++
            if (mili < 10 && seg == 0) { clockText.textContent = `${min}:0${seg}.0${mili}` }
            if (mili >= 10 && seg == 0) { clockText.textContent = `${min}:0${seg}.${mili}` }
            if (mili == 100) { seg++; mili = 0; clockText.textContent = `${min}:0${seg}.0${mili}` }

            if (seg < 10 && mili < 10) { clockText.textContent = `${min}:0${seg}.0${mili}` }
            if (seg < 10 && mili >= 10  && min == 0) { clockText.textContent = `${min}:0${seg}.${mili}` }
            if (seg >= 10 && mili < 10 && min == 0) { clockText.textContent = `${min}:${seg}.0${mili}` }
            if (seg >= 10 && mili >= 10  && min == 0) { clockText.textContent = `${min}:${seg}.${mili}` }
            if (seg == 60) { min++; seg = 0;clockText.textContent = `${min}:0${seg}.0${mili}`}

            if (min > 0 && seg < 10 && mili < 10) { clockText.textContent = `${min}:0${seg}.0${mili}` }
            if (min > 0 && seg < 10 && mili >= 10) { clockText.textContent = `${min}:0${seg}.${mili}` }
            if (min > 0 && seg >= 10 && mili < 10) { clockText.textContent = `${min}:${seg}.0${mili}` }
            if (min > 0 && seg >= 10 && mili >= 10) { clockText.textContent = `${min}:${seg}.${mili}` }
        }, 10
    )

    // Parar cronômetro
    if (active == true) {
        const stopButton = startButton
        stopButton.addEventListener("click", () => {
            clearInterval(interval)
            startButton.addEventListener("click", StopWatch)
        })
    } */
