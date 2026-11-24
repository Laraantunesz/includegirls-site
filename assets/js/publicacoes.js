//permite fazer as seleções por ano e esconder os dos demais anos
document.addEventListener('DOMContentLoaded', () => {
  const botoesFiltro = document.querySelectorAll('.btn-filtro');
  const cardsPublicacao = document.querySelectorAll('.card-publicacao');

  botoesFiltro.forEach((botao) => {
    botao.addEventListener('click', () => {
      // Atualiza o estilo e a acessibilidade do botão ativo
      botoesFiltro.forEach((btn) => {
        btn.classList.remove('ativo');
        btn.setAttribute('aria-pressed', 'false');
      });
      botao.classList.add('ativo');
      botao.setAttribute('aria-pressed', 'true');

      const anoSelecionado = botao.getAttribute('data-filtro');

      // Mostra ou oculta cada card conforme o ano selecionado
      cardsPublicacao.forEach((card) => {
        const anoCard = card.getAttribute('data-ano');

        if (anoSelecionado === 'todos' || anoCard === anoSelecionado) {
          card.classList.remove('oculto');
        } else {
          card.classList.add('oculto');
        }
      });
    });
  });
});