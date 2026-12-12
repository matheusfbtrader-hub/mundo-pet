const CHAVE_SESSAO = "sessaoMundoPet";

function obterSessao() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE_SESSAO));
    } catch (e) {
        return null;
    }
}


function sair() {
    localStorage.removeItem(CHAVE_SESSAO);
    window.location.reload();
}


function montarMenuConta() {
    const botaoLogin = document.querySelector("header .login");
    const sessao = obterSessao();

    if (!botaoLogin || !sessao) return;

    const primeiroNome = (sessao.nome || sessao.login).split(" ")[0];

    
    
    const conta = document.createElement("div");
    conta.className = "conta";
    conta.innerHTML = `
        
        <button type="button" class="conta-botao" aria-haspopup="true" aria-expanded="false">
            <span class="conta-avatar"></span>
            <span class="conta-primeiro-nome"></span>
            <span class="conta-seta">▼</span>
        </button>
        <div class="conta-painel">
            <div class="conta-nome"></div>
            <div class="conta-login"></div>
            <button type="button" class="conta-sair">Sair da conta</button>
        </div>
    `;

    

    conta.querySelector(".conta-avatar").textContent = primeiroNome.charAt(0).toUpperCase();
    conta.querySelector(".conta-primeiro-nome").textContent = primeiroNome;
    conta.querySelector(".conta-nome").textContent = sessao.nome || sessao.login;
    conta.querySelector(".conta-login").textContent = "@" + sessao.login;



    const botao = conta.querySelector(".conta-botao");

    botao.addEventListener("click", function (e) {
        e.stopPropagation();
        const aberto = conta.classList.toggle("aberto");
        botao.setAttribute("aria-expanded", aberto);
    });

    document.addEventListener("click", function (e) {
        if (!conta.contains(e.target)) {
            conta.classList.remove("aberto");
            botao.setAttribute("aria-expanded", "false");
        }
    });

    conta.querySelector(".conta-sair").addEventListener("click", sair);

    botaoLogin.replaceWith(conta);
}

const botaoTema = document.getElementById("botao-tema");


botaoTema.addEventListener("click", function () {
    document.body.classList.toggle("claro");

    if (document.body.classList.contains("claro")) {
        localStorage.setItem("Temaescolhido", "claro");
    } else {
        localStorage.removeItem("Temaescolhido");
    }
});

if (localStorage.getItem("Temaescolhido") === "claro") {
    document.body.classList.add("claro");
}


montarMenuConta();