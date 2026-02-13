// { Variáveis }
const inputValue = document.querySelector("#conversor-input-value")
const outputValue = document.querySelector("#conversor-output-value")

const coinBaseButton = document.querySelectorAll(".conversor-select-button")[0]
const coinExchangeButton = document.querySelectorAll(".conversor-select-button")[1]

const coinBaseSelector = document.querySelectorAll(".conversor-selector")[0]
const coinExchangeSelector = document.querySelectorAll(".conversor-selector")[1]

let coinBaseBoolean = false
let coinExchangeBoolean = false

const allCoinsType = document.querySelectorAll(".conversor-coin-type")

const switchButton = document.querySelector("#conversor-switch-button")

const convertButton = document.querySelector("#conversor-convert")


// { Funções }

// Abrir o seletor de moedas
const coinBaseButtonAction = () => {
    // Desativação
    if (coinBaseBoolean == true) {
        coinBaseSelector.style.display = "none"
        coinBaseBoolean = false
        return
    }

    // Ativação
    coinBaseSelector.style.display = "block"
    coinBaseBoolean = true
}

const coinExchangeButtonAction = () => {
    // Desativação
    if (coinExchangeBoolean == true) {
        coinExchangeSelector.style.display = "none"
        coinExchangeBoolean = false
        return
    }

    // Ativação
    coinExchangeSelector.style.display = "block"
    coinExchangeBoolean = true
}

// Selecionar as moedas
const coinBaseAction = e => {
    let coinBase = e.target.textContent
    coinBaseButton.textContent = coinBase

    coinBaseSelector.style.display = "none"
    coinBaseBoolean = false
}

const coinExchangeAction = e => {
    let coinExchange = e.target.textContent
    coinExchangeButton.textContent = coinExchange

    coinExchangeSelector.style.display = "none"
    coinExchangeBoolean = false
}

//Botão de troca
const switchAction = () => {
    let coinBase = coinBaseButton.textContent
    let coinExchange = coinExchangeButton.textContent
    

    coinBaseButton.textContent = coinExchange
    coinExchangeButton.textContent = coinBase
}

const convertAction = () => {
    let coinValue = inputValue.value

    let coinBase = coinBaseButton.textContent
    let coinExchange = coinExchangeButton.textContent
    
    const cotation = 
    [
        {
            modeda: "R$ - Real - BRL",
            moedaCotacaoDolar: 0.19 ,
            moedaCotacaoIene: 29.43
        }, 
        {
            modeda: "US$ - Dollar americano - USD",
            moedaCotacaoReais: 5.29,
            moedaCotacaoIene: 156.95
        }, 
        {
            modeda: "¥ - Iene - JPY",
            moedaCotacaoReais: 0.034,
            moedaCotacaoDolar: 0.0064
        }
    ]

    let coinBRL = cotation[0]
    let coinUSD = cotation[1]
    let coinJPY = cotation[2]
    console.log(coinBRL)
    console.log(coinUSD)
    console.log(coinJPY)

    // Verificação da moeda base
    if (coinBase == coinBRL.modeda) {
        if (coinExchange == coinUSD.modeda) { outputValue.textContent = String(coinValue * coinBRL.moedaCotacaoDolar).replace(".", ","); return}
        if (coinExchange == coinJPY.modeda) { outputValue.textContent = String(coinValue * coinBRL.moedaCotacaoIene).replace(".", ","); return}
    }

    if (coinBase == coinUSD.modeda) {
        if (coinExchange == coinBRL.modeda) { outputValue.textContent = String(coinValue * coinUSD.moedaCotacaoReais).replace(".", ","); return}
        if (coinExchange == coinJPY.modeda) { outputValue.textContent = String(coinValue * coinUSD.moedaCotacaoIene).replace(".", ","); return}
    }

    if (coinBase == coinJPY.modeda) {
        if (coinExchange == coinUSD.modeda) { outputValue.textContent = String(coinValue * coinJPY.moedaCotacaoDolar).replace(".", ","); return}
        if (coinExchange == coinBRL.modeda) { outputValue.textContent = String(coinValue * coinJPY.moedaCotacaoReais).replace(".", ","); return}
    }

}

// { Eventos }
coinBaseButton.addEventListener("click", coinBaseButtonAction)
coinExchangeButton.addEventListener("click", coinExchangeButtonAction)

for (let index = 0; index < 3; index++) {
    const element = allCoinsType[index];
    element.addEventListener("click", coinBaseAction)
}

for (let index = 3; index < 6; index++) {
    const element = allCoinsType[index];
    element.addEventListener("click", coinExchangeAction)
}

switchButton.addEventListener("click", switchAction)

convertButton.addEventListener("click", convertAction)
