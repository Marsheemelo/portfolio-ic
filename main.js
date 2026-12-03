const botoesLink = document.querySelectorAll('.botao-link');

if (botoesLink.length >0){
    botoesLink.forEach((botao) => {
        botao.addEventListener('click', () => {
            window.location.href = botao.dataset.destino;
        });
    });
};

const botaoVoltar = document.getElementById("botao_voltar");

if (botaoVoltar){
    botaoVoltar.addEventListener('click', () => {
        window.location.href = "index.html";
    });
};