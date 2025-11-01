function tabuada() {
    let x = 0
    let n = Number(document.getElementById("iN").value)
    const sec = document.getElementById("iSec")
    sec.innerHTML = ""
    console.log(n.length);
    
    
    if (document.getElementById("iN").value.length == 0) {
        alert("[ERRO] Insira um valor válido.")
    } else {
        while (10 > x) {
            sec.innerHTML += `<option>${n} x ${x += 1} = ${n * x}</option>`
        }
    }
}