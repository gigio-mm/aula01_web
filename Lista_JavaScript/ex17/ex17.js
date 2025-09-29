const apiUrl = 'https://jsonplaceholder.typicode.com/users/1';

const nomeUsuarioElemento = document.getElementById('nome-usuario');

fetch(apiUrl)
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        const nome = data.name;
        
        nomeUsuarioElemento.textContent = nome;
    })
    .catch(function(error) {
        console.error('Ocorreu um erro:', error);
        nomeUsuarioElemento.textContent = 'Não foi possível carregar o nome.';
    });