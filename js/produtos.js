//adicionar ao carrinho
let btnRacao = document.getElementById("btnRacao");
let btnPetisco = document.getElementById("btnPetisco");
let btnBrinquedo = document.getElementById("btnBrinquedo");
let btnShampoo = document.getElementById("btnShampoo");
let btnRacaoGato = document.getElementById("btnRacaoGato");
let btnArranhador = document.getElementById("btnArranhador");
let btnBebedouro = document.getElementById("btnBebedouro");
let btnEscova = document.getElementById("btnEscova");
let btnRemedioPa = document.getElementById("btnRemedioPa");
let btnMisturaPassaros = document.getElementById("btnMisturaPassaros");
let btnMordedor = document.getElementById("btnMordedor");
let btnPomada = document.getElementById("btnPomada");
let btnColeira = document.getElementById("btnColeira");
let btnChalesco = document.getElementById("btnChalesco");
let btnRoupa = document.getElementById("btnRoupa");

let btnCarrinho = document.getElementById("btnCarrinho");
let btnFechar = document.getElementById("btnFechar");
let painel = document.getElementById("carrinho");
let lista = document.getElementById("itens-carrinho");
let total = document.getElementById("total");
let contador = document.getElementById("contador");

let carrinho = 
JSON.parse(localStorage.getItem("carrinho") || '[]')


btnRacao?.addEventListener("click", function() {
    adicionarProduto("Ração Premium para Cães 15kg", 189.90);
});

btnPetisco &&
btnPetisco.addEventListener("click", function() {
    adicionarProduto("Petisco para Cães 500g", 24.90);
});

btnBrinquedo?.addEventListener("click", function() {
    adicionarProduto("Brinquedo para Cachorros", 59.90);
});

btnShampoo.addEventListener("click", function() {
    adicionarProduto("Shampoo Neutro para Cães", 19.90);
});

btnRacaoGato.addEventListener("click", function() {
    adicionarProduto("Ração Pro para Felinos 10Kg", 69.90);
});

btnArranhador.addEventListener("click", function() {
    adicionarProduto("Arranhador para felinos", 256.99);
});

btnBebedouro.addEventListener("click", function() {
    adicionarProduto("Bebedouro para felinos", 39.90);
});

btnEscova.addEventListener("click", function() {
    adicionarProduto("Escova para Felinos", 79.90);
});

btnRemedioPa.addEventListener("click", function() {
    adicionarProduto("Allax 5ml Jofadel", 59.90);
});

btnMisturaPassaros.addEventListener("click", function() {
    adicionarProduto("Mistura Pássaros de Jardim do Vale 5kg", 36.90);
});
btnMordedor.addEventListener("click", function() {
    adicionarProduto("Mordedor de Pelúcia para Cachorro", 19.90);
});

btnPomada.addEventListener("click", function() {
    adicionarProduto("Vetaglos Pomada 20G", 47.90);
}); 

btnColeira.addEventListener("click", function() {
    adicionarProduto("Coleira Toh Cabresto", 38.90);
}); 

btnChalesco.addEventListener("click", function() {
    adicionarProduto("Chalesco Colar Elizabetano para Cães", 12.90);
});

btnRoupa.addEventListener("click", function() {
    adicionarProduto("Roupa de Inverno para Cães", 29.90);
});






//carrinho

btnCarrinho.addEventListener("click", function() {
    painel.classList.add("ativo");
    painel.setAttribute("aria-hidden", "false");
    btnCarrinho.setAttribute("aria-expanded", "true");
});


btnFechar.addEventListener("click", function() {
    painel.classList.remove("ativo");
    painel.setAttribute("aria-hidden", "true");
    btnCarrinho.setAttribute("aria-expanded", "false");
});



function adicionarProduto(nome, preco) {
    carrinho.push({
        nome: nome,
        preco: preco
    });
    
    salvarCarrinho();
    atualizarCarrinho();
    mostrarToast( "Produto adicionado ao carrinho!");
}

function removerProduto(indice) {
    carrinho.splice(indice, 1);
    
    atualizarCarrinho();
}





function atualizarCarrinho() {
    lista.innerHTML = "";
    let soma = 0;

    if (carrinho.length === 0) {
        lista.innerHTML = '<p class="carrinho-vazio">Seu carrinho está vazio.</p>';
    }

    carrinho.forEach(function(produto, indice) {
        soma += produto.preco;

        lista.innerHTML += `
            <div class="item-carrinho">
                <p>${produto.nome}</p>
                <p>R$ ${produto.preco.toFixed(2).replace(".", ",")}</p>
                <button type="button" id="remover-${indice}">Remover</button>
            </div>
        `;

    });

    carrinho.forEach(function(produto, indice) {
        let btnRemover = document.getElementById("remover-" + indice);
        btnRemover.addEventListener("click", function() {
            removerProduto(indice);
        });
    });



    //localStorage

    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    localStorage.setItem("totalCarrinho", soma.toFixed(2));

    total.textContent = soma.toFixed(2).replace(".", ",");
    contador.textContent = carrinho.length;
   
}

//toasts

function mostrarToast(mensagem) {  
    let toast = document.getElementById("toast");
    toast.textContent = mensagem;
    toast.classList.add("mostrar");


    setTimeout(function() {
        toast.classList.remove("mostrar");
    }, 3000);
}

function adicionarProduto(nome, preco) {
    carrinho.push({
        nome: nome,
        preco: preco
    });
    
    atualizarCarrinho();
    mostrarToast( "Produto adicionado ao carrinho!");
}



//finalizar compra

let btnFinalizar = document.getElementById("btnFinalizar");

btnFinalizar.addEventListener("click", function() {
    if (carrinho.length === 0) {

        mostrarToast("Seu carrinho está vazio!");

    } else {
        let soma = 0;

        carrinho.forEach(function(produto) {
            soma += produto.preco;
        });

        mostrarToast("Você será direcionado para o pagamento." 
            
        );
    }
});



//filtros no canto e busca

let menuCategorias = document.getElementById("menuCategorias");
let gradeProdutos = document.getElementById("gradeProdutos");
let linksCategorias = menuCategorias.querySelectorAll("a[data-filtro]");
let cardsProdutos = gradeProdutos.querySelectorAll(".card");
let campoBusca = document.getElementById("buscarProdutos");
let selectOrdenar = document.getElementById("ordenarProdutos");

let filtroAtual = "todos";



function aplicarFiltros() {
    let termo = normalizar(campoBusca.value.trim());

    cardsProdutos.forEach(function(card) {
        let categorias = card.dataset.categorias.split(" ");
        let nome = normalizar(card.querySelector("h3").textContent);

        let mostrar = (filtroAtual === "todos" || categorias.includes(filtroAtual))
                      && nome.includes(termo);

        if (mostrar) {
            card.style.display = "flex";
        }
        else {
            card.style.display = "none";
        }
    });
}


linksCategorias.forEach(function(link) {
    link.addEventListener("click", function(evento) {
        evento.preventDefault(); 

        filtroAtual = link.dataset.filtro;

        linksCategorias.forEach(function(outroLink) {
            outroLink.classList.remove("selecionado");
        });
        link.classList.add("selecionado");

        aplicarFiltros();
    });
});



//busca e filtros extras

function normalizar(texto) {

    return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

campoBusca.addEventListener("input", aplicarFiltros);



function lerPreco(card) {


    let texto = card.querySelector(".preco").textContent;
    texto = texto.replace("R$", "").trim().replace(/\./g, "").replace(",", ".");
    return parseFloat(texto);
}



function ordenarProdutos() {
    let criterio = selectOrdenar.value;
    let cards = Array.from(cardsProdutos);

    cards.sort(function(a, b) {


        if (criterio === "menor-preco") {
            return lerPreco(a) - lerPreco(b);
        }
        if (criterio === "maior-preco") {
            return lerPreco(b) - lerPreco(a);
        }
        return Number(b.dataset.vendidos) - Number(a.dataset.vendidos);


    });

    cards.forEach(function(card) {
        gradeProdutos.appendChild(card);
    });
}



selectOrdenar.addEventListener("change", ordenarProdutos);



ordenarProdutos();

atualizarCarrinho();




