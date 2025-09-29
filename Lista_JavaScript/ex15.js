const produtos = [
    { nome: 'Notebook', preco: 1200 },
    { nome: 'Mouse', preco: 45 },
    { nome: 'Teclado', preco: 80 },
    { nome: 'Monitor', preco: 400 }
];

const ProdutoAcima50 = produtos.find(function(produto){
    if(produto.preco > 50) {
        return true;
    }
})

console.log(ProdutoAcima50)