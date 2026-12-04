// Función para inicializar el comportamiento del botón lateral por scroll
function initBotonScroll() {
  const btnSolicitar = document.getElementById('btnSolicitarTarjeta');

  // Si el botón no existe en el DOM, salimos para evitar errores
  if (!btnSolicitar) {
    console.warn('No se encontró el elemento con id="btnSolicitarTarjeta"');
    return;
  }

  // Distancia en píxeles de scroll para que aparezca
  const UMBRAL_SCROLL = 250;

  const toggleBtnScroll = () => {
    if (window.scrollY > UMBRAL_SCROLL) {
      btnSolicitar.classList.add('is-visible');
    } else {
      btnSolicitar.classList.remove('is-visible');
    }
  };

  // Escuchar el evento de scroll de forma pasiva
  window.addEventListener('scroll', toggleBtnScroll, { passive: true });

  // Ejecución inicial por si la página carga con scroll previo
  toggleBtnScroll();
}

// Asegura la ejecución cuando el HTML ya esté parseado
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initBotonScroll);
} else {
  initBotonScroll();
}
