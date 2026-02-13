// Função
const clockAction = () => {
    // Seletor
    const clockText = document.querySelector("#clock-text")

    // Construtor
    let newDate = new Date()

    // Nova hora
    let newHour = newDate.getHours()

    // Novo minuto
    let newMin = newDate.getMinutes()

    // Quando for menor que 10, colocar um 0 à esquerda
    newHour = newHour < 10 ? `0${newHour}` : newHour
    newMin = newMin < 10 ? `0${newMin}` : newMin
    
    clockText.textContent = `${newHour}:${newMin}`
    console.log("O tempo foi mudado!")
}

setInterval(clockAction, 1000)

clockAction()