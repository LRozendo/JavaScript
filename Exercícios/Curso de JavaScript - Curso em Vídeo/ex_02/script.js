function verificar() {
    let data = new Date()
    let ano = data.getFullYear()
    let fAno = document.getElementById('txtano')
    let res = document.getElementById('res')
    let idade = Math.round(ano - fAno.value)
    

    if (fAno.value < ano - 100 || fAno.value > ano) {
        alert('[ERRO] Verifique seu ano de nascimento e tente novamente')
        
    } else if (typeof(idade) == 'number') {
        let fsex = document.getElementsByName('radiosex')
        let genero = ''
        let cirCor = document.createElement('div')
        cirCor.setAttribute('id', 'cirCor')
        cirCor.style.width = '315px'
        cirCor.style.height = '315px'
        cirCor.style.margin = 'auto'
        cirCor.style.marginTop = '15px'
        cirCor.style.borderRadius = '50%'
        cirCor.style.backgroundColor = 'rgb(30, 47, 122)'

        if (fsex[0].checked) {
            //idoso
            if (idade >= 50) {
                genero = 'um senhor'
                cirCor.style.backgroundColor = '#B0C4DE'
            //adulto
            } else if (idade >= 18) {
                genero = 'um homem';
                cirCor.style.backgroundColor = '#1E3A5F'
            //adolecente
            } else if (idade >= 12) {
                genero = 'um adolescente';
                cirCor.style.backgroundColor = '#4682B4'
            //criança
            } else {
                genero = 'um menino';
                cirCor.style.backgroundColor = '#ADD8E6'
            }
        } else if (fsex[1].checked) {
            //idoso
            if (idade >= 50) {
                genero = 'uma sehora'
                cirCor.style.backgroundColor = '#FFC0CB'
            //adulto
            } else if (idade >= 18) {
                genero = 'uma mulher';
                cirCor.style.backgroundColor = '#C71585'
            //adolecente
            } else if (idade >= 12) {
                genero = 'uma adolescente';
                cirCor.style.backgroundColor = '#FF69B4'
            //criança
            } else {
                genero = 'uma menina';
                cirCor.style.backgroundColor = '#FFB6C1'
            }
        } else {
            alert('[ERRO] Selecione um gênero.');
            return;
        }
        

        res.style.textAlign = 'center'
        res.innerHTML = `Detectamos ${genero} com ${idade} anos.`
        res.appendChild(cirCor)
    }
}