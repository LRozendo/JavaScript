let msg = document.getElementById('msg')
let foto = document.getElementById('foto')
let body = document.body
let data = new Date()
let hora = 

msg.innerText = `Agora são ${hora} horas.` 

function indicadorDeTempo() {
    if (hora >= 6 && hora < 12) {
        foto.style.backgroundColor = 'rgb(254, 254, 91)'
        body.style.backgroundColor = 'rgb(70, 142, 236)'
    } else {
        if (hora >= 12 && hora < 18) {
            foto.style.backgroundColor = 'rgb(254, 164, 91)'
            body.style.backgroundColor = 'rgb(217, 72, 72)'
        } else {
            if (hora >= 18 && hora >= 0 && hora < 6) {
                foto.style.backgroundColor  = 'rgb(30, 47, 122)'
                body.style.backgroundColor = 'rgb(55, 50, 78)'
            }
        }
    }
}
