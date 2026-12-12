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