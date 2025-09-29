const numeros = [10, 20, 30, 40];

const somaTotal = numeros.reduce(function(acumulador, valorAtual){
    return valorAtual += acumulador
}, 0)

console.log(somaTotal)