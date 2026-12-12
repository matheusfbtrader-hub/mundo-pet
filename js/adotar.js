

// PARTE DO FILTRO

const filtro = document.getElementById("filtroPets");
const filtroRegiao = document.getElementById("filtroRegiao");

const pets = document.querySelectorAll(".card");

const mensagemVazia = document.getElementById("mensagemVazia");

// Guardar as regiões cadastradas originalmente
const regioesOriginais = [];

for (let i = 1; i < filtroRegiao.options.length; i++) {
    regioesOriginais.push({
        value: filtroRegiao.options[i].value,
        texto: filtroRegiao.options[i].text
    });
}


// ATUALIZAR REGIÕES DE ACORDO COM ANIMAL SELECIONADO

function atualizarRegioes() {

    const categoria = filtro.value;
    const regiaoAnterior = filtroRegiao.value;

    const regioesDisponiveis = [];

    pets.forEach(function (pet) {

        const tipo = pet.getAttribute("data-tipo");
        const regiao = pet.getAttribute("data-regiao");

        if (
            (categoria === "todos" || categoria === tipo) &&
            !regioesDisponiveis.includes(regiao)
        ) {
            regioesDisponiveis.push(regiao);
        }

    });


    // LIMPAR OPÇÕES ANTERIORES

    filtroRegiao.innerHTML = "";

    // ADICIONA A OPÇÃO DE TODAS AS REGIÕES

    const todas = document.createElement("option");

    todas.value = "todas";
    todas.text = "Todas as regiões";

    filtroRegiao.appendChild(todas);


    // ADICIONA SOMENTE AS REGIÕES DISPONÍVEIS DE ACORDO COM CADA ANIMAL

    regioesOriginais.forEach(function (regiao) {

        if (regioesDisponiveis.includes(regiao.value)) {

            const opcao = document.createElement("option");

            opcao.value = regiao.value;
            opcao.text = regiao.texto;

            filtroRegiao.appendChild(opcao);

        }

    });


    // MANTER REGIÃO SELECIONADA SE AINDA ESTIVER DISPONÍVEL

    if (regioesDisponiveis.includes(regiaoAnterior)) {
        filtroRegiao.value = regiaoAnterior;
    } else {
        filtroRegiao.value = "todas";
    }

    filtrarPets();

}


// FILTRA OS ANIMAIS

function filtrarPets() {

    const categoria = filtro.value;
    const regiaoSelecionada = filtroRegiao.value;

    let encontrouPet = false;

    pets.forEach(function (pet) {

        const tipo = pet.getAttribute("data-tipo");
        const regiao = pet.getAttribute("data-regiao");

        const tipoCorresponde =
            categoria === "todos" || categoria === tipo;

        const regiaoCorresponde =
            regiaoSelecionada === "todas" || regiaoSelecionada === regiao;

        if (tipoCorresponde && regiaoCorresponde) {

            pet.style.display = "";
            encontrouPet = true;

        } else {

            pet.style.display = "none";

        }

    });


    // MOSTRA MENSAGEM QUANDO NÃO HÁ RESULTADO

    if (mensagemVazia) {
        mensagemVazia.style.display = encontrouPet ? "none" : "block";
    }

}


// EVENTOS DOS FILTROS

filtro.addEventListener("change", atualizarRegioes);

filtroRegiao.addEventListener("change", filtrarPets);


// ATUALIZAR REGIÕES AO ABRIR PAGINA

atualizarRegioes();

// GUARDAR ANIMAL SELECIONADO

let animalSelecionado = null;

// GUARDAR OS ANIMAIS EM ANÁLISE

let animaisEmAnalise = JSON.parse(localStorage.getItem("animaisEmAnalise")) || [];


// ABRIR O POP-UP DE ADOÇÃO

const botoesInteresse = document.querySelectorAll(".btninteresse");

// RECUPERAR OS ANIMAIS EM ANÁLISE

pets.forEach(function (pet) {

    const nomeAnimal = pet.querySelector(".nome").textContent;

    if (animaisEmAnalise.includes(nomeAnimal)) {

        const botao = pet.querySelector(".btninteresse");

        botao.textContent = "Em análise";
        botao.disabled = true;
        botao.style.background = "#a5b5a9";
        botao.style.cursor = "default";

    }

});

botoesInteresse.forEach(function (botao) {

    botao.addEventListener("click", function () {

        // Identificar o card selecionado
        const card = botao.parentElement;

        animalSelecionado = card;

        // Buscar as informações do animal
        const imagem = card.querySelector("img");
        const nome = card.querySelector(".nome");
        const idade = card.querySelector(".idade");
        const raca = card.querySelector(".raca");
        const casa = card.querySelector(".casa");

        // Colocar as informações no pop-up
        document.getElementById("imagemModal").src = imagem.src;

        document.getElementById("nomeModal").textContent = nome.textContent;

        document.getElementById("idadeModal").textContent = idade.textContent;

        document.getElementById("racaModal").textContent = raca.textContent;

        document.getElementById("regiaoModal").textContent = casa.textContent;

        // Identificar se é gato ou cachorro
        const tipo = card.getAttribute("data-tipo");

        if (tipo === "gato") {
            document.getElementById("tipoModal").textContent = "Gato";
        } else {
            document.getElementById("tipoModal").textContent = "Cachorro";
        }

        // Mostrar o pop-up
        document.getElementById("modalAdocao").hidden = false;

    });

});


// FECHAR O POP-UP DE ADOÇÃO

const fecharModal = document.getElementById("fecharModal");

fecharModal.addEventListener("click", function () {

    document.getElementById("modalAdocao").hidden = true;

});


// CONFIRMAR A ADOÇÃO

const confirmarAdocao = document.getElementById("confirmarAdocao");

confirmarAdocao.addEventListener("click", function () {

    // Fechar a janela de informações
    document.getElementById("modalAdocao").hidden = true;

    // Mostrar a mensagem de confirmação
    document.getElementById("modalConfirmacao").hidden = false;

    // Alterar o botão para Em análise

    const botao = animalSelecionado.querySelector(".btninteresse");

    botao.textContent = "Em análise";

    botao.disabled = true;

    botao.style.background = "#a5b5a9";
    botao.style.cursor = "default";

    // SALVAR O ANIMAL NO LOCAL STORAGE

    const nomeAnimal = animalSelecionado.querySelector(".nome").textContent;

    animaisEmAnalise.push(nomeAnimal);

    localStorage.setItem("animaisEmAnalise", JSON.stringify(animaisEmAnalise));

});


// FECHAR CONFIRMAÇÃO

const fecharConfirmacao = document.getElementById("fecharConfirmacao");

fecharConfirmacao.addEventListener("click", function () {

    document.getElementById("modalConfirmacao").hidden = true;

});


// ABRIR A JANELA DE CADASTRO

const abrirCadastro = document.getElementById("abrirCadastro");
const modalCadastro = document.getElementById("modalCadastro");

abrirCadastro.addEventListener("click", function () {
    modalCadastro.hidden = false;
});

// FECHAR A JANELA DE CADASTRO

const fecharCadastro = document.getElementById("fecharCadastro");

fecharCadastro.addEventListener("click", function () {
    modalCadastro.hidden = true;
});


// (APÓS CONFIRMAR)GUARDAR AS RESPOSTAS DO CADASTRO

let relatorioCadastro = null;

const formCadastro = document.getElementById("formCadastro");

formCadastro.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nome = document.getElementById("nomeCadastro").value;
    const tipo = document.getElementById("tipoCadastro").value;
    const filhote = document.querySelector('input[name="filhote"]:checked').value;
    const sexo = document.querySelector('input[name="sexo"]:checked').value;
    const convivencia = document.querySelector('input[name="convivencia"]:checked').value;
    const veterinario = document.querySelector('input[name="veterinario"]:checked').value;
    const condicao = document.querySelector('input[name="condicao"]:checked').value;
    const descricao = document.getElementById("descricaoCadastro").value;

    relatorioCadastro = {
        nome: nome,
        tipo: tipo,
        filhote: filhote,
        sexo: sexo,
        convivencia: convivencia,
        veterinario: veterinario,
        condicao: condicao,
        descricao: descricao
    };

    // LOCAL STORAGE

    localStorage.setItem("cadastroAnimal", JSON.stringify(relatorioCadastro));

    modalCadastro.hidden = true;

    // DESATIVAR O BOTÃO DE CADASTRO
    abrirCadastro.disabled = true;
    abrirCadastro.textContent = "Cadastro realizado";

    // MOSTRAR O BOTÃO DO RELATÓRIO
    document.getElementById("olharRelatorio").hidden = false;


});




// ABRIR O RELATÓRIO

const olharRelatorio = document.getElementById("olharRelatorio");
const modalRelatorio = document.getElementById("modalRelatorio");

olharRelatorio.addEventListener("click", function () {

    document.getElementById("relatorioNome").textContent = relatorioCadastro.nome;
    document.getElementById("relatorioTipo").textContent = relatorioCadastro.tipo;
    document.getElementById("relatorioFilhote").textContent = relatorioCadastro.filhote;
    document.getElementById("relatorioSexo").textContent = relatorioCadastro.sexo;
    document.getElementById("relatorioConvivencia").textContent = relatorioCadastro.convivencia;
    document.getElementById("relatorioVeterinario").textContent = relatorioCadastro.veterinario;
    document.getElementById("relatorioCondicao").textContent = relatorioCadastro.condicao;
    document.getElementById("relatorioDescricao").textContent = relatorioCadastro.descricao;

    modalRelatorio.hidden = false;
});

// FECHAR O RELATÓRIO

const fecharRelatorio = document.getElementById("fecharRelatorio");

fecharRelatorio.addEventListener("click", function () {
    modalRelatorio.hidden = true;
});

// RECUPERAR O CADASTRO SALVO

const cadastroSalvo = localStorage.getItem("cadastroAnimal");

if (cadastroSalvo) {

    relatorioCadastro = JSON.parse(cadastroSalvo);

    abrirCadastro.disabled = true;
    abrirCadastro.textContent = "Cadastro realizado";

    olharRelatorio.hidden = false;
}


