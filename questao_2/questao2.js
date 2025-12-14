const lista = document.getElementById('lista');
const botaoRemover = document.getElementById('remover');

botaoRemover.addEventListener('click', function () {

    const ultimoItem = lista.lastElementChild;

    if (ultimoItem) {
        lista.removeChild(ultimoItem);
    }
});

