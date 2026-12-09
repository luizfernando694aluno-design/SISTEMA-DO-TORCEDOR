

document.addEventListener("DOMContentLoaded", function () {

    if (document.getElementById("bola-interativa")) return;

    const bola = document.createElement("button");

    bola.id = "bola-interativa";
    bola.className = "bola-interativa";
    bola.type = "button";
    bola.textContent = "⚽";
    bola.title = "Arraste ou clique para chutar!";
    bola.setAttribute("aria-label", "Bola de futebol interativa");

    document.body.appendChild(bola);

    const tamanho = 76;

    let x = 40;
    let y = 180;

    let vx = 0;
    let vy = 0;

    let arrastando = false;
    let moveu = false;
    let ponteiroId = null;

    let inicioX = 0;
    let inicioY = 0;
    let ultimaX = 0;
    let ultimaY = 0;

    let quadro = null;
    let ultimoTempo = 0;
    let ultimaParticula = 0;

    function limitarVelocidade() {
        const velocidadeMaxima = 5;

        vx = Math.max(-velocidadeMaxima, Math.min(vx, velocidadeMaxima));
        vy = Math.max(-velocidadeMaxima, Math.min(vy, velocidadeMaxima));
    }

    function limitarPosicao() {
        x = Math.max(0, Math.min(x, window.innerWidth - tamanho));
        y = Math.max(0, Math.min(y, window.innerHeight - tamanho));
    }

    function desenhar() {
        bola.style.position = "fixed";
        bola.style.zIndex = "99999";

        limitarPosicao();

        bola.style.left = x + "px";
        bola.style.top = y + "px";
    }

    function criarParticula() {
        const particula = document.createElement("span");

        particula.className = "particula-bola";
        particula.style.left = (x + tamanho / 2) + "px";
        particula.style.top = (y + tamanho / 2) + "px";

        document.body.appendChild(particula);

        setTimeout(function () {
            particula.remove();
        }, 600);
    }

    function efeitoImpacto() {
        bola.classList.remove("efeito-impacto");
        void bola.offsetWidth;
        bola.classList.add("efeito-impacto");

        setTimeout(function () {
            bola.classList.remove("efeito-impacto");
        }, 550);
    }

    function animar(tempo) {

        if (!ultimoTempo) ultimoTempo = tempo;

        const delta = Math.min((tempo - ultimoTempo) / 16.67, 2);
        ultimoTempo = tempo;

        if (!arrastando) {

            x += vx * delta;
            y += vy * delta;

            // Desaceleração gradual
            const atrito = Math.pow(0.985, delta);

            vx *= atrito;
            vy *= atrito;

            if (Math.abs(vx) < 0.08) vx = 0;
            if (Math.abs(vy) < 0.08) vy = 0;

            const limiteX = window.innerWidth - tamanho;
            const limiteY = window.innerHeight - tamanho;

            if (x <= 0) {
                x = 0;
                vx = Math.abs(vx) * 0.65;
                efeitoImpacto();
            }

            if (x >= limiteX) {
                x = limiteX;
                vx = -Math.abs(vx) * 0.65;
                efeitoImpacto();
            }

            if (y <= 0) {
                y = 0;
                vy = Math.abs(vy) * 0.65;
                efeitoImpacto();
            }

            if (y >= limiteY) {
                y = limiteY;
                vy = -Math.abs(vy) * 0.65;
                efeitoImpacto();
            }

            // Partículas somente quando a bola está em movimento
            if (Math.abs(vx) + Math.abs(vy) > 1) {
                if (tempo - ultimaParticula > 100) {
                    criarParticula();
                    ultimaParticula = tempo;
                }
            }
        }

        desenhar();

        quadro = requestAnimationFrame(animar);
    }

    bola.addEventListener("pointerdown", function (evento) {

        if (evento.button !== 0 && evento.pointerType === "mouse") return;

        evento.preventDefault();

        arrastando = true;
        moveu = false;
        ponteiroId = evento.pointerId;

        inicioX = ultimaX = evento.clientX;
        inicioY = ultimaY = evento.clientY;

        bola.setPointerCapture(evento.pointerId);
    });

    bola.addEventListener("pointermove", function (evento) {

        if (!arrastando || evento.pointerId !== ponteiroId) return;

        if (
            Math.abs(evento.clientX - inicioX) > 5 ||
            Math.abs(evento.clientY - inicioY) > 5
        ) {
            moveu = true;
        }

        if (moveu) {
            x += evento.clientX - ultimaX;
            y += evento.clientY - ultimaY;
            desenhar();
        }

        ultimaX = evento.clientX;
        ultimaY = evento.clientY;
    });

    bola.addEventListener("pointerup", function (evento) {

        if (!arrastando || evento.pointerId !== ponteiroId) return;

        arrastando = false;
        ponteiroId = null;

        if (moveu) {
            vx = (evento.clientX - inicioX) * 0.025;
            vy = (evento.clientY - inicioY) * 0.025;

            limitarVelocidade();
        }
    });

    bola.addEventListener("pointercancel", function () {
        arrastando = false;
        ponteiroId = null;
        vx = 0;
        vy = 0;
    });

    bola.addEventListener("click", function () {

        if (moveu) {
            moveu = false;
            return;
        }

        vx += (Math.random() - 0.5) * 2;
        vy -= 1.5;

        limitarVelocidade();
        efeitoImpacto();
    });

    bola.addEventListener("dblclick", function (evento) {

        evento.preventDefault();

        x = (window.innerWidth - tamanho) / 2;
        y = (window.innerHeight - tamanho) / 2;

        vx = 0;
        vy = 0;

        desenhar();
        efeitoImpacto();
    });

    window.addEventListener("resize", desenhar);

    desenhar();

    quadro = requestAnimationFrame(animar);

});
