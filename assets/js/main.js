//MENU LATERAL (JS)
document.addEventListener('DOMContentLoaded', () => {
  // 1. Controle do Menu Lateral
  const btnAbrirMenu = document.getElementById('btn-abrir-menu');
  const btnFecharMenu = document.getElementById('btn-fechar-menu');
  const menuScrim = document.getElementById('menu-scrim');
  const menuLateral = document.getElementById('main-navigation');

  function abrirMenu() {
    if (menuLateral) {
      menuLateral.classList.add('active');
      menuLateral.setAttribute('aria-hidden', 'false');
    }
    if (btnAbrirMenu) {
      btnAbrirMenu.setAttribute('aria-expanded', 'true');
    }
    document.body.style.overflow = 'hidden';
  }

  function fecharMenu() {
    if (menuLateral) {
      menuLateral.classList.remove('active');
      menuLateral.setAttribute('aria-hidden', 'true');
    }
    if (btnAbrirMenu) {
      btnAbrirMenu.setAttribute('aria-expanded', 'false');
    }
    document.body.style.overflow = '';
  }

  if (btnAbrirMenu) btnAbrirMenu.addEventListener('click', abrirMenu);
  if (btnFecharMenu) btnFecharMenu.addEventListener('click', fecharMenu);
  if (menuScrim) menuScrim.addEventListener('click', fecharMenu);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuLateral && menuLateral.classList.contains('active')) {
      fecharMenu();
    }
  });
});
