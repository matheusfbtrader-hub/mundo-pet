function salvarTema(){
let TemaSelecionado = document.querySelector('input[name="tema"]:checked');
   if (TemaSelecionado) {
    localStorage.setItem("Temaescolhido" , TemaSelecionado.value);
   }

   else{
    alert("Selecione um tema ")
   }
}

function limparTema(){
    localStorage.removeItem("Temaescolhido")
    alert("Tema removido com sucesso, atualize a página")
}

window.onload = function() {
    let tema = localStorage.getItem("temaEscolhido");
    if (tema) {
    document.querySelector(`input[value="${tema}"]`).checked = true;
    document.body.style.backgroundColor = tema === "escuro" ? "#333" :
    "#fff";
    document.body.style.color = tema === "escuro" ? "#fff" : "#000";
    }
    };


    //cria a sessão

document.querySelector("form").addEventListener("submit", function (event) {
    event.preventDefault();

    const usuario = document.getElementById("usuario").value.trim();
    const senha = document.getElementById("senha").value;
    const erro = document.getElementById("erroLogin");

   
    const cadastrado = JSON.parse(localStorage.getItem("usuarioMundoPet"));

    
    if (!cadastrado || cadastrado.login !== usuario || cadastrado.senha !== senha) {
        erro.textContent = "Usuário ou senha incorretos.";
        return;
    }

    localStorage.setItem("sessaoMundoPet", JSON.stringify({
        nome: cadastrado.nome,
        login: cadastrado.login
    }));

    window.location.href = "index.html";
});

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



