const relogioElemento = document.getElementById('relogio');

function atualizarRelogio() {
    
    const agora = new Date();

    const horas = agora.getHours();
    const minutos = agora.getMinutes();
    const segundos = agora.getSeconds();

    const horasFormatadas = String(horas).padStart(2, '0');
    const minutosFormatados = String(minutos).padStart(2, '0');
    const segundosFormatados = String(segundos).padStart(2, '0');

    const horaAtual = `${horasFormatadas}:${minutosFormatados}:${segundosFormatados}`;

    relogioElemento.textContent = horaAtual;
}

setInterval(atualizarRelogio, 1000);

atualizarRelogio();