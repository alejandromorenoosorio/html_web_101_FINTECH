/**
 * Modal Pop-up Informativo Reconocimiento 101 Fintech
 * Reconocimiento Partner del Año Google Workspace - Cloudverse 2026
 *
 * Características principales:
 * 1. Aparición automática a los 2 segundos (2000ms) de cargar la página.
 * 2. Transición suave de entrada (fade-in + ligero scale-up).
 * 3. Uso de sessionStorage para limitarlo a 1 visualización por sesión.
 * 4. Tres métodos de cierre:
 *    - Clic en botón "X" superior derecho.
 *    - Clic fuera de la tarjeta (overlay semitransparente).
 *    - Presión de la tecla Escape.
 * 5. Bloqueo del scroll del body (overflow: hidden) mientras esté abierto y restauración limpia al cerrar.
 * 6. Sin dependencias externas y con estilos encapsulados bajo el prefijo .popup-premio-*.
 */

(function () {
  'use strict';

  // Opciones de configuración
  const CONFIG = {
    delayMs: 2000, // 2000ms exactamente según requerimiento
    storageKey: 'popup_premio_101fintech_2026_shown',
    overlayId: 'popupPremioModal',
    closeBtnId: 'popupPremioClose',
    cardSelector: '.popup-premio-card',
    visibleClass: 'popup-premio-visible',
    noScrollClass: 'popup-premio-no-scroll'
  };

  let overlay = null;
  let closeBtn = null;
  let card = null;
  let isOpen = false;
  let timerId = null;
  let lastFocusedElement = null;

  /**
   * Bloquea el scroll del body
   */
  function lockScroll() {
    document.body.classList.add(CONFIG.noScrollClass);
  }

  /**
   * Restaura el scroll del body
   */
  function unlockScroll() {
    document.body.classList.remove(CONFIG.noScrollClass);
  }

  /**
   * Verifica si el pop-up ya se mostró en la sesión actual
   */
  function hasBeenShownThisSession() {
    try {
      return sessionStorage.getItem(CONFIG.storageKey) === 'true';
    } catch (e) {
      return false;
    }
  }

  /**
   * Marca el pop-up como mostrado en la sesión actual
   */
  function markAsShownInSession() {
    try {
      sessionStorage.setItem(CONFIG.storageKey, 'true');
    } catch (e) {
      // Manejo silencioso en entornos con cookies/storage deshabilitado
    }
  }

  /**
   * Abre el modal con transición suave
   */
  function showModal() {
    if (!overlay || isOpen) return;

    // Verificar si ya fue mostrado en esta sesión
    if (hasBeenShownThisSession()) {
      return;
    }

    lastFocusedElement = document.activeElement;
    isOpen = true;

    // Bloquear el scroll del body
    lockScroll();

    // Activar clase para iniciar fade-in y scale-up
    overlay.classList.add(CONFIG.visibleClass);

    // Guardar en sessionStorage para que no vuelva a salir en la sesión
    markAsShownInSession();

    // Enviar foco al botón de cerrar para accesibilidad (WCAG)
    if (closeBtn) {
      setTimeout(function () {
        closeBtn.focus();
      }, 150);
    }

    // Disparar evento para posible integración de analítica o tracking
    window.dispatchEvent(new CustomEvent('popupPremio:open'));
  }

  /**
   * Cierra el modal con animación fluida y restaura el estado
   */
  function hideModal() {
    if (!overlay || !isOpen) return;

    isOpen = false;

    // Registrar en sessionStorage
    markAsShownInSession();

    // Quitar clase visible para transición de salida
    overlay.classList.remove(CONFIG.visibleClass);

    // Restaurar el scroll del body
    unlockScroll();

    // Restaurar foco al elemento que lo tenía previamente
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }

    // Disparar evento de cierre
    window.dispatchEvent(new CustomEvent('popupPremio:close'));
  }

  /**
   * Inicializa los listeners y el temporizador
   */
  function init() {
    overlay = document.getElementById(CONFIG.overlayId);
    if (!overlay) return;

    closeBtn = document.getElementById(CONFIG.closeBtnId);
    card = overlay.querySelector(CONFIG.cardSelector);

    // 1. Cierre mediante botón "X"
    if (closeBtn) {
      closeBtn.addEventListener('click', function (e) {
        e.preventDefault();
        hideModal();
      });
    }

    // 2. Cierre haciendo clic fuera de la tarjeta (sobre el overlay)
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) {
        hideModal();
      }
    });

    // 3. Cierre presionando la tecla "Escape"
    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Escape' || e.key === 'Esc' || e.keyCode === 27) && isOpen) {
        hideModal();
      }
    });

    // Programar la apertura exactamente a los 2 segundos (2000ms)
    if (!hasBeenShownThisSession()) {
      timerId = setTimeout(function () {
        showModal();
      }, CONFIG.delayMs);
    }
  }

  // API pública disponible en window para depuración o invocación manual
  window.PopupPremio = {
    open: showModal,
    close: hideModal,
    resetSession: function () {
      try {
        sessionStorage.removeItem(CONFIG.storageKey);
        console.info('[PopupPremio] sessionStorage reseteado. El pop-up volverá a salir en 2s.');
      } catch (e) {}
    },
    isShown: hasBeenShownThisSession
  };

  // Inicialización al cargar el documento
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
