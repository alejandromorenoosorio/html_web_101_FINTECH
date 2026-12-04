/* -------------------------------------------
   Pop-up Modal "Descárgala ahora" (#modalApp)
-------------------------------------------- */
(function () {
  'use strict';

  const MODAL_ENABLED = false; // Cambiar a true para reactivar el pop-up
  const STORAGE_KEY = 'modalApp_101fintech_shown';
  const DELAY_MS = 2000;

  function hasBeenShownThisSession() {
    try {
      return sessionStorage.getItem(STORAGE_KEY) === 'true';
    } catch (e) {
      return false;
    }
  }

  function markAsShownInSession() {
    try {
      sessionStorage.setItem(STORAGE_KEY, 'true');
    } catch (e) {
      // Silencioso si sessionStorage no está disponible
    }
  }

  function initModalApp() {
    const modal = document.getElementById('modalApp');
    const closeBtn = document.getElementById('modalCloseBtn');

    if (!modal) return;

    if (!MODAL_ENABLED) {
      modal.classList.remove('is-active');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
      return;
    }

    const closeModal = () => {
      modal.classList.remove('is-active');
      document.body.classList.remove('modal-open');
    };

    const openModal = () => {
      modal.classList.add('is-active');
      document.body.classList.add('modal-open');
      markAsShownInSession();
    };

    // 1. Clic directo en el botón X
    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        closeModal();
      });
    }

    // 2. Clic fuera de .modal-outer-frame (backdrop exterior oscuro)
    modal.addEventListener('click', (e) => {
      if (!e.target.closest('.modal-outer-frame')) {
        closeModal();
      }
    });

    // 3. Tecla Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-active')) {
        closeModal();
      }
    });

    // Apertura automática una vez por sesión tras el temporizador inicial
    if (!hasBeenShownThisSession()) {
      setTimeout(() => {
        if (!hasBeenShownThisSession()) {
          openModal();
        }
      }, DELAY_MS);
    }

    // Funciones disponibles en consola/global
    window.closeAppModal = closeModal;
    window.openAppModal = openModal;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initModalApp);
  } else {
    initModalApp();
  }
})();
