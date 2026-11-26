document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const evento = EVENTOS_DADOS[id];

  const container = document.getElementById('evento-detalhe-container');

  if (!evento) {
    container.innerHTML = `
      <div style="text-align: center; padding: 48px 16px;">
        <h1 class="titulo-destaque">Evento não encontrado</h1>
        <p style="margin-bottom: 24px; color: #555;">Não encontramos os detalhes solicitados.</p>
        <a href="./eventos.html" class="btn-evento-primario">
          <i class="fas fa-arrow-left"></i> Voltar para Eventos
        </a>
      </div>
    `;
    return;
  }

  document.title = `${evento.titulo} | #include<girls>`;
  document.getElementById('breadcrumb-evento').textContent = evento.titulo;
  document.getElementById('detalhe-badge').textContent = evento.badge;
  document.getElementById('detalhe-titulo').textContent = evento.titulo;

  document.getElementById('detalhe-meta').innerHTML = `
    <span><i class="fas fa-calendar-alt"></i> ${evento.data}</span>
    <span><i class="fas fa-laptop-house"></i> ${evento.formato}</span>
    <span><i class="fas fa-map-marker-alt"></i> ${evento.local}</span>
  `;

  const imgCapa = document.getElementById('detalhe-capa');
  imgCapa.src = evento.capa;
  imgCapa.alt = evento.capaAlt;

  const descEl = document.getElementById('detalhe-descricao');
  descEl.innerHTML = evento.descricao.map((p) => `<p>${p}</p>`).join('');

  const listaEl = document.getElementById('detalhe-atividades');
  if (evento.atividades && evento.atividades.length > 0) {
    listaEl.innerHTML = evento.atividades.map((item) => `<li>${item}</li>`).join('');
  } else {
    document.getElementById('secao-atividades').style.display = 'none';
  }

  const linksEl = document.getElementById('detalhe-links');
  if (evento.links && evento.links.length > 0) {
    linksEl.innerHTML = evento.links
      .map((link) => {
        const classe = link.tipo === 'primario' ? 'btn-evento-primario' : 'btn-evento-secundario';
        return `
          <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="${classe}">
            <i class="${link.icone}"></i> ${link.texto}
          </a>
        `;
      })
      .join('');
  }

  const galeriaEl = document.getElementById('detalhe-galeria');
  const modal = document.getElementById('lightbox-modal');
  const modalImg = document.getElementById('lightbox-img');
  const modalLegenda = document.getElementById('lightbox-legenda');
  const btnFechar = document.getElementById('lightbox-fechar');

  if (evento.galeria && evento.galeria.length > 0) {
    galeriaEl.innerHTML = evento.galeria
      .map(
        (foto, index) => `
          <figure class="galeria-item" data-index="${index}">
            <img src="${foto.src}" alt="${foto.legenda}">
            <figcaption>${foto.legenda}</figcaption>
          </figure>
        `
      )
      .join('');

    galeriaEl.querySelectorAll('.galeria-item').forEach((item) => {
      item.addEventListener('click', () => {
        const foto = evento.galeria[item.dataset.index];
        modalImg.src = foto.src;
        modalImg.alt = foto.legenda;
        modalLegenda.textContent = foto.legenda;
        modal.classList.add('ativo');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      });
    });
  } else {
    document.getElementById('secao-galeria').style.display = 'none';
  }

  function fecharLightbox() {
    modal.classList.remove('ativo');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  btnFechar.addEventListener('click', fecharLightbox);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) fecharLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('ativo')) fecharLightbox();
  });
});