let aNumbs = []
let funcAdDisparada = false
const res = document.getElementById("res")

function adicionar() {
    const numb = Number(document.getElementById("iNumb").value)
    const txtArea = document.getElementById("iTxtArea")

    if (numb >= 1 && 100 >= numb) {
        aNumbs.push(numb)
        txtArea.innerHTML += `Valor ${numb} adicionado  
`
        txtArea.style.height = "auto";
        txtArea.style.height = txtArea.scrollHeight + "px"

        res.innerHTML = ""

        funcAdDisparada = true
    } else {
        alert("Insira o número de forma correta.")
    }
}


function finalizar() {
    if (funcAdDisparada == true && aNumbs.length == 1) {
        funcAdDisparada = false
        aNumbs.sort()

        res.innerHTML += `<p>temos 1 número cadastrado.</p>`
        res.innerHTML += `<p>O valor informado foi ${aNumbs[0]}.</p>`
    } else if (funcAdDisparada == true && aNumbs.length > 1) {
        funcAdDisparada = false
        aNumbs.sort()

        let soma = 0
        for (let index = 0; index < aNumbs.length; index++) {
            soma += aNumbs[index]
        }

        res.innerHTML += `<p>Ao todo, temos ${aNumbs.length} números cadastrados.</p>`
        res.innerHTML += `<p>O maior valor informado foi ${aNumbs[(aNumbs.length - 1)]}.</p>`
        res.innerHTML += `<p>O menor valor informado foi ${aNumbs[0]}.</p>`
        res.innerHTML += `<p>Somando os valores, temos ${soma}.</p>`
        res.innerHTML += `<p>A média dos valores digitados é ${soma/aNumbs.length}.</p>`
        console.log(aNumbs[10]);
        
    }
}