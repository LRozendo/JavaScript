// { Seletores }
let todoTextArea = document.querySelector("#todo-textarea")
let taskItem = document.querySelector(".task-item")
let todoDisplay = document.querySelector("#todo-list-display")
let btnAddTask = document.querySelector("#btn-add-task")


// { Função Principal }
let addTask = () => {
    // { Create element }
    let createElement = (tag, className) => {
        const el = document.createElement(tag)
        if (!!className) { el.classList.add(className) }
        return el
    }

    let newTask = createElement("div", "task-item")
    
    let newLabel = createElement("label", "task-label")
    
    let newInput = createElement("input", "task-checkbox")
    newInput.type = "checkbox"
    
    let newSpan = createElement("span", "task-text")
    
    newLabel.appendChild(newInput)
    newLabel.appendChild(newSpan)
    
    let newBtn = createElement("button", "btn-delete")
    newBtn.innerText = "❌"
    newBtn.type = "button"
    let deleteTask = () => {
        newTask.remove()
    }
    newBtn.addEventListener("click", deleteTask)
    
    newTask.appendChild(newLabel)
    newTask.appendChild(newBtn)

    // { Código principal }
    let value = todoTextArea.value
    if (value.trim() == "") { alert("Insira um valor."); return }
    todoTextArea.value = ""

    newSpan.innerText = value

    todoDisplay.appendChild(newTask)
    console.log(newTask)
}

// { Eventos }
btnAddTask.addEventListener("click", addTask)