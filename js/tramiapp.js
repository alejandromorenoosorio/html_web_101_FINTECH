/**
 * 101 FINTECH - TRAMIAPP GLOBAL
 * Lógica interactiva del acordeón de Preguntas Frecuentes (#faq).
 */

(function () {
  'use strict';

  function initTramiappFaq() {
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

    function refreshOpenFaqHeight() {
      const openFaq = faqSection.querySelector('.faq-item.is-open');
      if (!openFaq) return;
      const answer = openFaq.querySelector('.faq-answer');
      if (answer) {
        answer.style.maxHeight = (answer.scrollHeight + 24) + 'px';
      }
    }

    window.addEventListener('resize', refreshOpenFaqHeight);
    window.addEventListener('languageChanged', refreshOpenFaqHeight);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initTramiappFaq();
  });
})();
