const formulario = document.querySelector("form");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const login = document.getElementById("login").value.trim();
    const senha = document.getElementById("senha").value;
    const confirmarSenha = document.getElementById("confirmar-senha").value;
    const data = document.getElementById("data").value;
    const email = document.getElementById("email").value.trim();
    const confirmaremail = document.getElementById("confirmar-email").value.trim();
    
    const apenasLetras = /^[A-Za-z]{6}$/;
    const erroNome = document.getElementById("erroNome");
    const erroLogin = document.getElementById("errologin"); 
    const erroSenha = document.getElementById("errosenha");
    const erroIdade = document.getElementById("erroIdade");
    const emailDivergente = document.getElementById("erroemail");
    
    erroLogin.textContent = "";
    erroSenha.textContent = "";
    erroIdade.textContent = "";

    let valido = true;
   
    // validação do nome 
    const nomeValido = /^[\p{L}  ]{15,60}$/u; 

     if (!nomeValido.test(nome) || !nome.includes(" ")){
        erroNome.textContent = "O nome precisa ter apenas 15 a 60 caracteres, apenas letras e espaços";
        valido = false;
     }

     else{
        erroNome.textContent="";
     }

    // validação do sexo 
     const sexo = document.querySelector('input[name= "sexo"]:checked')
      if(!sexo){
        valido = false;
      }
       
    //validação de email 
    
     if (email !== confirmaremail){
        emailDivergente.textContent = "Os emails precisam ser iguais";
        valido = false;
     }
     else{
        emailDivergente.textContent = " ";
     }

    // validação do login
        if(!apenasLetras.test(login) ) {
        erroLogin.textContent = " O Login deve conter exatamente 6 letras";
        valido = false;
      }
        else{
        erroLogin.textContent = " ";
      }

    //validação da senha 
      if (senha !== confirmarSenha) {
        erroSenha.textContent = "As senhas precisam ser iguais";
        valido = false;
        }

         else{
            erroSenha.textContent= "";
         }

    // validação da data de nascimento ( maiores de 18)

      if (!data) {
        erroIdade.textContent = "Informe sua data de nascimento";
        valido = false;
     } else {
     const hoje = new Date();
     const nascimento = new Date(data + "T00:00:00");

        if (Number.isNaN(nascimento.getTime()) || nascimento > hoje) {
            erroIdade.textContent = "Data de nascimento inválida";
            valido = false;
        } else {
            let idade = hoje.getFullYear() - nascimento.getFullYear();

            const mes = hoje.getMonth() - nascimento.getMonth();

            if (
                mes < 0 ||
                (mes === 0 && hoje.getDate() < nascimento.getDate())
            ) {
                idade--;
            }

            if (idade < 18) {
                erroIdade.textContent = "Você precisa ter pelo menos 18 anos";
                valido = false;
            }
        }
    }

        if (!valido) {
        return;
    }

    // Função para salvar as informações no local storage
    const usuario = { nome: nome, login: login, senha: senha
    };

        localStorage.setItem("usuarioMundoPet", JSON.stringify(usuario));

       const modal = document.getElementById("modalPronto")
        
        modal.style.display = "flex";

        console.log("Usuário Salvo");

    const usuarioSalvo = JSON.parse(
        localStorage.getItem("usuarioMundoPet") );
});


// Função para preencher endereço através da API VIA CEP

function buscarCep() {
    const cep = document.getElementById("cep").value;

    if (cep.length !== 8) {
        if (cep.length > 0) {
            alert("Digite um CEP válido.");
        }
        return;
    }

    function limparCamposEndereco() {
        document.getElementById("cep").value = "";
        document.getElementById("rua").value = "";
        document.getElementById("bairro").value = "";
        document.getElementById("cidade").value = "";
        document.getElementById("estado").value = "";
    }

    const url = `https://viacep.com.br/ws/${cep}/json/`;

    fetch(url)
        .then(resposta => resposta.json())
        .then(dados => {
            if (dados.erro) {
                alert("CEP não encontrado!");
                limparCamposEndereco();
            }   
            else {
                document.getElementById("rua").value = dados.logradouro;
                document.getElementById("bairro").value = dados.bairro;
                document.getElementById("cidade").value = dados.localidade;
                document.getElementById("estado").value = dados.uf;
            }
        });
}

const continuar = document.getElementById("continuar") 

    continuar.addEventListener ("click", function() {
    
    window.location.href = "login.html" ;

});

const campoCpf = document.getElementById("cpf") ;
 
    campoCpf.addEventListener("input", function() {
        let cpf = campoCpf.value;

            cpf = cpf.replace(/\D/g, "");
    
            cpf = cpf.slice(0, 11);
            cpf = cpf.replace(/^(\d{3})(\d)/, "$1.$2");
            cpf = cpf.replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3");
            cpf = cpf.replace(/\.(\d{3})(\d)/, ".$1-$2");

    campoCpf.value = cpf;
});


const mascaraT = document.getElementById("telefone");

    mascaraT.addEventListener("input", function() {
        let telefone = mascaraT.value;

            telefone = telefone.replace(/\D/g, "");

            telefone = telefone.slice(0, 13);
            telefone = telefone.replace(/^(\d{2})(\d{2})(\d{5})(\d{4})/, '(+55) $2 $3-$4');
            

        mascaraT.value = telefone;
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


//
 //const caixaToast = document.getElementById("toast");
// let timerToast;

//function mostrarToast() {
//    caixaToast.classList.add("mostrar");

 //   clearTimeout(timerToast);
 //   timerToast = setTimeout (() => {
 //       caixaToast.classList.remove("mostrar");
 //   }, 5000);
// }

// const botaoConfirmar = document.querySelector(".modal-pago");
// const modalPix = document.getElementById("modal-pix");

// botaoConfirmar.addEventListener("click", (evento) => {
   // evento.preventDefault();
   // modalPix.close();
   // mostrarToast();
// });
