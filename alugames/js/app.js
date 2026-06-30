function alterarStatus(id) {
  let gameClicado = document.getElementById(`game-${id}`);
  let botao = gameClicado.querySelector(".dashboard__item__button");
  let imagem = gameClicado.querySelector(".dashboard__item__img");
  let nomeJogo = gameClicado.querySelector(".dashboard__item__name");

  if (botao.classList.contains("dashboard__item__button--return")) {
    botao.textContent = "Alugar";
    botao.classList.remove("dashboard__item__button--return");
    imagem.classList.remove("dashboard__item__img--rented");
    nomeJogo.classList.remove("dashboard__item__name--rented");
  } else {
    let jogoAlugado = document.querySelector(
      ".dashboard__item__button--return",
    );

    if (jogoAlugado) {
      return;
    } else {
      botao.textContent = "Devolver";
      botao.classList.add("dashboard__item__button--return");
      imagem.classList.add("dashboard__item__img--rented");
      nomeJogo.classList.add("dashboard__item__name--rented");
    }
  }
}
