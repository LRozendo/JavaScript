// Seletor
const quizCounter = document.querySelector("#quiz-counter")

const quizBox = document.querySelector("#quiz-box")
// Contador das perguntas
let counter = 0

//Quizes
class Quiz {
    constructor(src, alt, pergunta, respostas) {
        this.info = { 
            imagem: { src, alt }, 
            texto: pergunta 
        },
        this.respostas = respostas
    }
}

const quiz1 = new Quiz(
    "assets/Images/Guilherme Com cara de cu.jpeg", 
    "Guilherme com cara de cu", 
    "Qual o nome dele?", 
    [
        { texto: "Guilherme", certa: true },
        { texto: "Chico", certa: false },
        { texto: "Gavião", certa: false },
        { texto: "Chiquinho", certa: false },
        { texto: "Chiquinho Gavião", certa: false }
    ]
)

const quiz2 = new Quiz(
    "assets/Images/Questão ENEM.png", 
    "Questão do ENEM", 
    "Qual a resposta?", 
    [
        { texto: "2", certa: false },
        { texto: "6", certa: false },
        { texto: "12", certa: false },
        { texto: "24", certa: false },
        { texto: "Teu cu kk", certa: true }
    ]
)

const quiz3 = new Quiz(
    "assets/Images/Eu mulher.jpeg", 
    "Eu mulher", 
    "Comia?", 
    [
        { texto: "Sim", certa: false },
        { texto: "Afirmativo", certa: false },
        { texto: "Positivo", certa: false },
        { texto: "Óbvio", certa: false },
        { texto: "Irmão?", certa: true }
    ]
)

const quiz4 = new Quiz(
    "assets/Images/Thiaga dedo.jpeg", 
    "Dedo Thiago", 
    "Considerando esse dedo, num x1, quem vence?", 
    [
        { texto: "Ele", certa: false },
        { texto: "Carlos", certa: false },
        { texto: "Thiago", certa: true },
        { texto: "Efigênio", certa: false },
        { texto: "Rozendo", certa: false }
    ]
)

const quiz5 = new Quiz(
    "assets/Images/Carlos Tubão.jpeg", 
    "Carlos com um tubo", 
    "Esse homem dá o botão?", 
    [
        { texto: "Já tá sujo", certa: false },
        { texto: "Chega tá melado", certa: false },
        { texto: "Pra mim aparenta da limpo", certa: false },
        { texto: "Ele queima", certa: false },
        { texto: "Ele é", certa: true }
    ]
)

const quizes = [quiz1, quiz2, quiz3, quiz4, quiz5]


// Função
const quizAleatorio = () => {
    if (quizes.length > 0) {
        let indexAleatorio = Math.floor(Math.random() * quizes.length);
        
        // Remove 1 rAleatoria na posição sorteada (mesmo que seja 0)
        const quizSorteado = quizes.splice(indexAleatorio, 1)[0]; 
        
        return quizSorteado;
    }
}

const quizSystem = () => {
    const q = quizAleatorio()
    
    // Create Element
    const createElementId = (tag, id) => {
        let e = document.createElement(tag)
        if (!!id) { e.id = id }
        return e
    }

    const createElementClass = (tag, name) => {
        let e = document.createElement(tag)
        if (!!name) { e.classList.add(name) }
        return e
    }

    const newQuestion = createElementId("div", "quiz-question-container")
    const newImage = createElementId("img", "quiz-question-image")
    const newText = createElementId("p", "quiz-question-text")

    const newAnswerContainer = createElementId("div", "quiz-answers-container")

    if (counter < 5) {
        counter++
        quizCounter.textContent = `${counter}/5`

        // Adicionar as informações das perguntas
        newImage.src = q.info.imagem.src
        newImage.alt = q.info.imagem.alt

        newText.textContent = q.info.texto

        // Adicionar a pergunta no container
        newQuestion.appendChild(newImage)
        newQuestion.appendChild(newText)


        // Adicionar respostas
        // Pra cada resposta que tem:
        while (q.respostas.length > 0) {
            const randomIndex = Math.floor(Math.random() * q.respostas.length);
            const rAleatoria = q.respostas.splice(randomIndex, 1)[0];
            console.log(rAleatoria);

            const newAnswerText = createElementClass("div", "quiz-answers-text")
            let text = rAleatoria.texto
            
            const newAnswers = createElementClass("div", "quiz-answers-card")
            newAnswerText.textContent = text
            newAnswers.addEventListener("click", () => {
                if (rAleatoria.certa && counter < 5) {
                    quizBox.removeChild(newQuestion)
                    quizBox.removeChild(newAnswerContainer)

                    quizSystem()
                    return
                }

                if (rAleatoria.certa && counter == 5) {
                    document.body.removeChild(quizBox)
                    document.body.id = "quiz-trolling-Background"

                    const trollImg = createElementId("img", "quiz-troll-img")
                    trollImg.src = "assets/Images/Efigenio diablo.jpeg"
                    trollImg.alt = "Efigenio diablo"

                    const trollAudio = new Audio("assets/Audios/Tudo.mpeg")
                    trollAudio.play()

                    document.body.appendChild(trollImg)


                    return
                }

                if (rAleatoria.texto == "24" && counter < 5) {
                    alert("Você acertou a questão, mas errou a resposta. Em resumo, tu é otário demais kk.")
                    location.reload()
                    return
                }

                alert("Resposta erradaaa, deixa de ser besta.")
                location.reload()
            })


            newAnswers.appendChild(newAnswerText)

            newAnswerContainer.appendChild(newAnswers)
        }

        quizBox.appendChild(newQuestion)
        quizBox.appendChild(newAnswerContainer)

        console.log(newQuestion)
        console.log(newAnswerContainer)
    }
}

quizSystem()