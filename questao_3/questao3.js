const botaoToggle = document.getElementById('toggle');
const conteudo = document.getElementById('conteudo');

botaoToggle.addEventListener('click', function () {

    conteudo.classList.toggle('invisivel');
});
