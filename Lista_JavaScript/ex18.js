const usuario = {
    nome: 'Joana',
    idade: 28,
    email: 'joana@email.com'
};

const usuarioString = JSON.stringify(usuario);

localStorage.setItem('dadosUsuario', usuarioString);

console.log('Objeto salvo no LocalStorage!');

const stringRecuperada = localStorage.getItem('dadosUsuario');

if (stringRecuperada) {
    const objetoRecuperado = JSON.parse(stringRecuperada);

    console.log('Objeto recuperado:');
    console.log(objetoRecuperado);

    console.log('Nome do usuário recuperado:', objetoRecuperado.nome); 
}