const botaoCarregar = document.getElementById('carregar');
const listaUsuarios = document.getElementById('usuarios');

botaoCarregar.addEventListener('click', function () {

    fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => response.json())
        .then(usuarios => {

            usuarios.forEach(usuario => {

                const item = document.createElement('li');
                item.textContent = `${usuario.name} - ${usuario.email}`;

                listaUsuarios.appendChild(item);
            });
        })
        .catch(error => {
            console.error("Erro ao carregar usuários:", error);
        });

});
