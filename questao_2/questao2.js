document.getElementById("remover").addEventListener("click", function () {
    const lista = document.getElementById("lista");
    const ultimoItem = lista.lastElementChild; 

    if (ultimoItem) { 
        lista.removeChild(ultimoItem);
    }
});
