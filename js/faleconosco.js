

function enviarFormulario(event) {
    event.preventDefault();

    const toast = document.getElementById("toast");
    const formulario = event.target;

    toast.textContent = "Mensagem enviada com sucesso!";
    toast.classList.add("mostrar");

    formulario.reset();

    setTimeout(function () {
        toast.classList.remove("mostrar");
    }, 4000);
}





