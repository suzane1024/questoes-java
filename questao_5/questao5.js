const botaoNovaFoto = document.getElementById('nova-foto');
const imagem = document.getElementById('foto');

botaoNovaFoto.addEventListener('click', function () {

    fetch('https://dog.ceo/api/breeds/image/random')
        .then(response => response.json())
        .then(dados => {
            imagem.src = dados.message;
        });

});
