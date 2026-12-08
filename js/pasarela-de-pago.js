/**
 * 101 FINTECH - PASARELA DE PAGO
 * Control de pestañas interactivas en la sección "Planes y tarifas" (#tarifas).
 */

(function () {
  'use strict';

  const PLANES_DATA = {
    tarjetas: {
      tabId: 'tabTarjetas',
      note: 'Visa y MasterCard (Sujeto al monto).',
      agregador: {
        rateValue: 'Comisión Base',
        rateLabel: '',
        desc: 'Recaudo centralizado. El dinero ingresa a tu cuenta bancaria en los tiempos estándar de compensación.',
        cta: 'Elegir plan Agregador'
      },
      gateway: {
        rateValue: 'Base + 0,3%',
        rateLabel: 'Comisión',
        desc: 'Liquidez inmediata. Recibe el dinero de tus ventas con tarjetas de forma instantánea.',
        cta: 'Elegir plan Gateway'
      }
    },
    pse: {
      tabId: 'tabPse',
      note: 'Pagos directos desde cuentas bancarias vía PSE (Sujeto al monto).',
      agregador: {
        rateValue: 'Tarifa Base',
        rateLabel: 'Por transacción aprobada',
        desc: 'Recaudo centralizado por PSE. El dinero ingresa a tu cuenta bancaria en los tiempos estándar de compensación.',
        cta: 'Elegir plan Agregador'
      },
      gateway: {
        rateValue: 'Base + 0,3%',
        rateLabel: 'Por transacción aprobada',
        desc: 'Liquidez inmediata. Recibe el dinero de tus ventas por PSE directamente en tu cuenta.',
        cta: 'Elegir plan Gateway'
      }
    }
  };

  function initTarifasTabs() {
    const tabButtons = document.querySelectorAll('.tarifas-toggle .toggle-btn[data-plan-tab]');
    const panel = document.getElementById('tarifasPanel');
    const noteEl = document.getElementById('tarifasNote');
    const gridEl = document.getElementById('tarifasCardsGrid');

    const agregadorRateValue = document.getElementById('agregadorRateValue');
    const agregadorRateLabel = document.getElementById('agregadorRateLabel');
    const agregadorDesc = document.getElementById('agregadorDesc');
    const agregadorCtaText = document.getElementById('agregadorCtaText');

    const gatewayRateValue = document.getElementById('gatewayRateValue');
    const gatewayRateLabel = document.getElementById('gatewayRateLabel');
    const gatewayDesc = document.getElementById('gatewayDesc');
    const gatewayCtaText = document.getElementById('gatewayCtaText');

    if (!tabButtons.length || !noteEl || !gridEl) return;

    let activeKey = 'tarjetas';
    let switchTimer = null;

    function applyPlanData(key) {
      const data = PLANES_DATA[key];
      if (!data) return;

      noteEl.textContent = data.note;

      if (agregadorRateValue) agregadorRateValue.textContent = data.agregador.rateValue;
      if (agregadorRateLabel) agregadorRateLabel.textContent = data.agregador.rateLabel;
      if (agregadorDesc) agregadorDesc.textContent = data.agregador.desc;
      if (agregadorCtaText) agregadorCtaText.textContent = data.agregador.cta;

      if (gatewayRateValue) gatewayRateValue.textContent = data.gateway.rateValue;
      if (gatewayRateLabel) gatewayRateLabel.textContent = data.gateway.rateLabel;
      if (gatewayDesc) gatewayDesc.textContent = data.gateway.desc;
      if (gatewayCtaText) gatewayCtaText.textContent = data.gateway.cta;

      if (panel) {
        panel.setAttribute('aria-labelledby', data.tabId);
      }
    }

    function switchTab(nextKey) {
      if (!PLANES_DATA[nextKey] || nextKey === activeKey) return;
      activeKey = nextKey;

      tabButtons.forEach(function (btn) {
        const isSelected = btn.getAttribute('data-plan-tab') === nextKey;
        btn.classList.toggle('is-active', isSelected);
        btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      });

      if (switchTimer) {
        window.clearTimeout(switchTimer);
      }

      noteEl.classList.add('is-switching');
      gridEl.classList.add('is-switching');

      switchTimer = window.setTimeout(function () {
        applyPlanData(nextKey);
        noteEl.classList.remove('is-switching');
        gridEl.classList.remove('is-switching');
        switchTimer = null;
      }, 180);
    }

    tabButtons.forEach(function (btn, index) {
      btn.addEventListener('click', function () {
        const key = btn.getAttribute('data-plan-tab');
        switchTab(key);
      });

      btn.addEventListener('keydown', function (event) {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
        event.preventDefault();
        const nextIndex = event.key === 'ArrowRight'
          ? (index + 1) % tabButtons.length
          : (index - 1 + tabButtons.length) % tabButtons.length;
        const targetBtn = tabButtons[nextIndex];
        targetBtn.focus();
        switchTab(targetBtn.getAttribute('data-plan-tab'));
      });
    });
  }

  function initPasarelaFaq() {
    const faqSection = document.getElementById('faq');
    if (!faqSection) return;

    const faqItems = faqSection.querySelectorAll('.faq-item');
    if (!faqItems.length) return;

    function closeItem(item) {
      const trigger = item.querySelector('.faq-trigger');
      const answer = item.querySelector('.faq-answer');
      item.classList.remove('is-open');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
      if (answer) answer.style.maxHeight = '';
    }

    function openItem(item) {
      const trigger = item.querySelector('.faq-trigger');
      const answer = item.querySelector('.faq-answer');
      item.classList.add('is-open');
      if (trigger) trigger.setAttribute('aria-expanded', 'true');
      if (answer) {
        answer.style.maxHeight = (answer.scrollHeight + 24) + 'px';
      }
    }

    faqItems.forEach(function (item) {
      const trigger = item.querySelector('.faq-trigger');
      if (!trigger) return;

      trigger.addEventListener('click', function () {
        const isOpen = item.classList.contains('is-open');

        faqItems.forEach(function (otherItem) {
          if (otherItem !== item && otherItem.classList.contains('is-open')) {
            closeItem(otherItem);
          }
        });

        if (isOpen) {
          closeItem(item);
        } else {
          openItem(item);
        }
      });
    });

    window.addEventListener('resize', function () {
      const openFaq = faqSection.querySelector('.faq-item.is-open');
      if (!openFaq) return;
      const answer = openFaq.querySelector('.faq-answer');
      if (answer) {
        answer.style.maxHeight = (answer.scrollHeight + 24) + 'px';
      }
    });
  }

  function initSubnavScrollSpy() {
    const subnavLinks = document.querySelectorAll('#subnavPasarela .subnav-link');
    if (!subnavLinks.length) return;

    const sections = [];
    subnavLinks.forEach(function (link) {
      const targetId = link.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        const el = document.querySelector(targetId);
        if (el) sections.push({ link: link, el: el });
      }
    });

    if (!sections.length) return;

    function onScroll() {
      const scrollPos = window.scrollY + 160;
      let activeFound = false;

      for (let i = sections.length - 1; i >= 0; i--) {
        const item = sections[i];
        if (item.el.offsetTop <= scrollPos) {
          subnavLinks.forEach(function (l) { l.classList.remove('active'); });
          item.link.classList.add('active');
          activeFound = true;
          break;
        }
      }

      if (!activeFound && window.scrollY < 200) {
        subnavLinks.forEach(function (l) { l.classList.remove('active'); });
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initSubnavScrollSpy();
    initTarifasTabs();
    initPasarelaFaq();
  });
})();
