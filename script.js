const campo = document.getElementById("campo")  
const botao = document.getElementById("botao")
const lista = document.getElementById("lista")


function aoClicar() { 
    const texto = campo.value

     if (texto === "") {
    return
  }


    const item = document.createElement("li")
   
    const caixa = document.createElement("input")
    caixa.type = "checkbox"

    const span = document.createElement("span")
    span.textContent = texto

    const lixeira = document.createElement("button")
    lixeira.textContent = "🗑️"


    function marcar() {
        span.classList.toggle("concluida")
    }

    function excluir() {
        item.remove()
    }


    caixa.addEventListener("change", marcar)
    lixeira.addEventListener("click", excluir)
  

    item.appendChild(caixa)
    item.appendChild(span)
    item.appendChild(lixeira)
    lista.appendChild(item)
    campo.value = ""
}

function aoApertarTecla(evento) {
  if (evento.key === "Enter") {
    aoClicar()
  }
}



botao.addEventListener("click", aoClicar)
campo.addEventListener("keydown", aoApertarTecla)


