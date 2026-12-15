let form = document.getElementById('formulario')
let number = document.getElementById('number')
let box = document.getElementById('conteudo')

form.addEventListener('submit', (event) => {
    event.preventDefault()
    box.innerHTML = ""

    if (number.value.trim() === "") {
        box.textContent = "Digite um número para gerar a tabuada."
        return
    }

    let value = Number(number.value)

    if (!Number.isInteger(value)) {
        box.textContent = "Digite apenas números inteiros."
        return
    }

    let p = document.createElement('p')
    let list = document.createElement('ul')
    list.classList.add('list-group')

    let text1 = document.createTextNode(`Resultado da tabuada de ${value}: `)
    box.appendChild(text1)
    box.appendChild(p)

    for (let i = 1; i < 11; i++) {
        let temp = value * i
        let li = document.createElement('li')
        li.classList.add('list-group-item')
        li.textContent = (`${value} X ${i} = ${temp}`)
        list.appendChild(li)
    }

    box.appendChild(list)
})