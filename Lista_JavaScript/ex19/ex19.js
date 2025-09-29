const formulario = document.getElementById('meuFormulario');
const campoNome = document.getElementById('campoNome');

formulario.addEventListener('submit', function(event) {

    event.preventDefault();

    const nome = campoNome.value.trim();

    if (nome === '') {
        alert('Por favor, preencha o campo de nome.');
    } else {
        alert('Formulário enviado com sucesso! Olá, ' + nome + '!');
    }
});