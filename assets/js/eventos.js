document.addEventListener('DOMContentLoaded', () => {
  const botoesFiltro = document.querySelectorAll('.btn-filtro');
  const cards = document.querySelectorAll('.card-evento');

  botoesFiltro.forEach((botao) => {
    botao.addEventListener('click', () => {
      const anoSelecionado = botao.getAttribute('data-filtro');

      botoesFiltro.forEach((btn) => {
        btn.classList.remove('ativo');
        btn.setAttribute('aria-pressed', 'false');
      });

      botao.classList.add('ativo');
      botao.setAttribute('aria-pressed', 'true');

      cards.forEach((card) => {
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