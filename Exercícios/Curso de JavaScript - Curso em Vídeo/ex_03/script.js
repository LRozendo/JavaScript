function fContador() {
    let nInicio = Number(document.getElementById("iInicio").value)
    let nFim = Number(document.getElementById("iFim").value)
    const nPasso = Number(document.getElementById("iPasso").value)
    const contador = document.getElementById("contador")

    if (nInicio == nFim ||nPasso == 0) {
        alert("[ERRO] Preencha todos os dados de maneira certa.")
    } else if (nInicio < nFim){
        contador.innerHTML = "Conta: <br>"
        for (nInicio; nInicio < nFim; nInicio += nPasso) {
            contador.innerHTML += `${nInicio} 👉 `
        }
        contador.innerHTML += `🏁`
    } else if (nInicio > nFim) {
        contador.innerHTML = "Conta: <br>"
        for (nInicio; nFim < nInicio; nInicio -= nPasso) {
            contador.innerHTML += `${nInicio} 👉 `
        }
        contador.innerHTML += `🏁`
    }
}