const mensagem = document.getElementById("clique");
const inicio = document.getElementById("inicio");
const pedido = document.getElementById("pedido");
const musicaTriste = document.getElementById("musicaTriste");

mensagem.addEventListener("click", () => {

    mensagem.classList.add("fade-out");

    criarCoracoes();

    setTimeout(() => {

        inicio.style.display = "none";

        pedido.classList.remove("oculto");

    }, 800);

});


function criarCoracoes() {

    for (let i = 0; i < 40; i++) {

        const coracao = document.createElement("div");

        coracao.innerHTML = "❤️";

        coracao.className = "coracao";

        coracao.style.left = Math.random() * 100 + "vw";

        coracao.style.animationDelay = Math.random() * 2 + "s";

        coracao.style.fontSize = (20 + Math.random() * 25) + "px";

        document.body.appendChild(coracao);

        setTimeout(() => {
            coracao.remove();
        }, 5000);

    }

}


const botaoSim = document.getElementById("sim");
const botaoNao = document.getElementById("nao");
const resultado = document.getElementById("resultado");


botaoSim.addEventListener("click", () => {

    pedido.style.display = "none";

    resultado.innerHTML = `
    <div class="resultado-sim">

        <h1>❤️ Eu te amo ❤️</h1>

        <h2>Felizes para sempre! ✨</h2>

        <p>
            Obrigado por aceitar viver essa linda história ao meu lado. 💖
        </p>

    </div>
    `;

    criarFogos();

});


botaoNao.addEventListener("click", () => {

    pedido.style.display = "none";

    resultado.innerHTML = `
        <div class="chorando">
            😭
        </div>

        <h1>Que pena...</h1>

        <h2>Talvez um dia você mude de ideia 💔</h2>
    `;

    musicaTriste.play();

});


function criarFogos() {

    for (let i = 0; i < 20; i++) {

        const fogo = document.createElement("div");

        fogo.className = "fogo";

        fogo.style.left = Math.random() * window.innerWidth + "px";

        fogo.style.top = Math.random() * window.innerHeight + "px";

        document.body.appendChild(fogo);

        setTimeout(() => {
            fogo.remove();
        }, 1200);

    }

}