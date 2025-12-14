const lista = document.getElementById('lista');
const botaoAdicionar = document.getElementById('adicionar');

botaoAdicionar.addEventListener('click', function () {

    const quantidadeItens = lista.children.length;
    const novoNumero = quantidadeItens + 1;

    const novoItem = document.createElement('li');

    novoItem.textContent = `Item ${novoNumero}`;

    lista.appendChild(novoItem);
});
