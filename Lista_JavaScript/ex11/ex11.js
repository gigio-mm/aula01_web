const meuParagrafo = document.getElementById('meuParagrafo');
const meuBotao = document.getElementById('meuBotao');

meuBotao.addEventListener('click', function() {
    meuParagrafo.textContent = "O texto foi alterado.";
});