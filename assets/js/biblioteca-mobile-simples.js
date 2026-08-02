/*******************************************************
 * BibliotecaMobileSimples
 * Biblioteca local didática para a Aula 5.
 *
 * Ela foi criada para mostrar o conceito de biblioteca:
 * um código pronto que resolve uma tarefa comum.
 * Os alunos NÃO precisam editar este arquivo.
 *******************************************************/
window.BibliotecaMobileSimples = {
  feedbackDeToque: function (seletor, classeAtiva, tempoEmMs) {
    const elementos = document.querySelectorAll(seletor);

    elementos.forEach(function (elemento) {
      elemento.addEventListener("touchstart", function () {
        elemento.classList.add(classeAtiva);

        window.setTimeout(function () {
          elemento.classList.remove(classeAtiva);
        }, tempoEmMs || 250);
      }, { passive: true });
    });
  }
};
