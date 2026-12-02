function interagir(botao) {
    const span = botao.querySelector('.num');
    let valor = parseInt(span.textContent);
    if (botao.classList.contains('active')) {
        botao.classList.remove('active');
        span.textContent = valor - 1;
    } else {
        botao.classList.add('active');
        span.textContent = valor + 1;
    }
}