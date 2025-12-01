let contador = 1;

document.getElementById("botao").addEventListener("click", function () {
    contador++;  

    let novoItem = document.createElement("li");
    novoItem.textContent = "Item " + contador;

    document.getElementById("lista").appendChild(novoItem);
});
