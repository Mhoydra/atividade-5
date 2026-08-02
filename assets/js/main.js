/*******************************************************
 * Aula 5 — JavaScript front-end para mobile
 * Projeto: Portal VerdeViva
 *
 * Complete os TODOs durante as práticas.
 * Dica: faça uma parte por vez, salve e teste no navegador.
 *******************************************************/

// TODO A1: escreva uma mensagem simples no console para confirmar que o JS carregou.
// Exemplo do tipo de teste: uma frase curta indicando que o arquivo foi lido pelo navegador.

// TODO A2: adicione uma classe no documento para indicar que o JavaScript está ativo.
// Essa classe será usada pelo CSS para transformar o menu em menu abre/fecha.

// TODO A2: selecione os elementos principais que serão usados na aula:
// - botão do menu
// - lista do menu
// - links do menu
// - formulário
// - campos nome, email e mensagem
// - áreas de erro e mensagem final

// <--o-- PAREI --o-->

// TODO A3: programe o clique do botão do menu.
// A ideia é alternar uma classe no menu para abrir e fechar.

// <--o-- PAREI --o-->

// TODO A4: atualize o atributo aria-expanded do botão quando o menu abrir ou fechar.
// Também atualize o texto do botão para indicar a ação atual.

// TODO A5: feche o menu quando o usuário clicar em um link da navegação.

// TODO A6: crie a validação simples do formulário.
// Regras da aula:
// - nome não pode ficar vazio;
// - e-mail não pode ficar vazio;
// - e-mail precisa conter @;
// - mensagem não pode ficar vazia;
// - se houver erro, mostre mensagens perto dos campos;
// - se estiver tudo certo, mostre mensagem de sucesso e simule o envio.

// TODO A7: aplique feedback visual nos campos com erro.
// Dica: o CSS já possui a classe campo-invalido.

// TODO A8: use a biblioteca local BibliotecaMobileSimples para adicionar feedback de toque nos cards.
// Antes de usar, confira no index.html se a biblioteca foi carregada antes do main.js.

console.log("esse é um arquivo de main.js");

const btnRevelator = document.getElementById("btnRevelator");
const idListaMenu = document.getElementById("idListaMenu");

const formulario = document.getElementById("form-contato");

const idName = document.getElementById("nome");
const idEmail = document.getElementById("email");
const idMensagem = document.getElementById("mensagem");

const erroNome = document.getElementById("erro-nome");
const erroEmail = document.getElementById("erro-email");
const erroMensagem = document.getElementById("erro-mensagem");

const mensagemFormulario = document.getElementById("mensagem-formulario");

function ClickBtnRevelator() {
    idListaMenu.classList.toggle("ativo");
}

btnRevelator.addEventListener("click", ClickBtnRevelator);

formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    erroNome.textContent = "";
    erroEmail.textContent = "";
    erroMensagem.textContent = "";
    mensagemFormulario.textContent = "";

    idName.classList.remove("campo-invalido");
    idEmail.classList.remove("campo-invalido");
    idMensagem.classList.remove("campo-invalido");

    let valido = true;

    if (idName.value.trim() === "") {
        erroNome.textContent = "O nome é obrigatório.";
        idName.classList.add("campo-invalido");
        valido = false;
    }

    if (idEmail.value.trim() === "") {
        erroEmail.textContent = "O e-mail é obrigatório.";
        idEmail.classList.add("campo-invalido");
        valido = false;
    } else if (!idEmail.value.includes("@")) {
        erroEmail.textContent = "O e-mail deve conter @.";
        idEmail.classList.add("campo-invalido");
        valido = false;
    }

    if (idMensagem.value.trim() === "") {
        erroMensagem.textContent = "A mensagem é obrigatória.";
        idMensagem.classList.add("campo-invalido");
        valido = false;
    }

    if (!valido) {
        return;
    }

    mensagemFormulario.textContent = "Formulário enviado com sucesso!";

    formulario.reset();
});