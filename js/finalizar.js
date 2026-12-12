const valorSalvo = localStorage.getItem("totalCarrinho");
const numeroTotal = valorSalvo ? parseFloat(valorSalvo) : 0;

const elementoFinal = document.getElementById("valor-total-final");

if (elementoFinal) {
  elementoFinal.textContent = "R$ " + numeroTotal.toFixed(2).replace(".", ",");
}

const openButtons = document.querySelectorAll(".pagar-pix");

openButtons.forEach(button => {
    button.addEventListener("click", () => {
        const modalId = button.getAttribute("data-modal");
        const modal = document.getElementById(modalId);

        modal.showModal();

    });

});

const closeButtons = document.querySelectorAll(".modal-pago");

closeButtons.forEach(button => {
    button.addEventListener("click", () => {
        const modalId = button.getAttribute("data-modal");
        const modal = document.getElementById(modalId);

            modal.close();

        });

    });


const caixaToast = document.getElementById("toast");
let timerToast;

function mostrarToast() {
    caixaToast.classList.add("mostrar");

    clearTimeout(timerToast);
    timerToast = setTimeout (() => {
        caixaToast.classList.remove("mostrar");
    }, 5000);
}

const botaoConfirmar = document.querySelector(".modal-pago");
const modalPix = document.getElementById("modal-pix");

botaoConfirmar.addEventListener("click", (evento) => {
    evento.preventDefault();
    modalPix.close();
    mostrarToast();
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

