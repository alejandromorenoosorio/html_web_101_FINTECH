/**
 * 101 FINTECH - PÁGINA CORPORATIVA "NOSOTROS" (js/nosotros.js)
 * Selector interactivo de equipo directivo con transición suave
 */

function tr(key, fallback) {
  if (window.i18n && typeof window.i18n.t === 'function') {
    const val = window.i18n.t(key);
    if (val !== key) return val;
  }
  return fallback;
}

const TEAM_MEMBERS = [
  {
    name: 'Mauricio Villa Sierra',
    role: 'CEO',
    roleKey: 'about.team0Role',
    image: 'assets/img/img_mauricio.jpg',
    bio: 'Ingeniero de sistemas y fundador de 101 Fintech, con 25 años de experiencia en tecnología y finanzas. Lidera la visión de una entidad ágil, cercana, innovadora y al alcance de todos los colombianos.',
    bioKey: 'about.team0Bio',
    quote: 'Creemos en el poder de la tecnología para transformar vidas.',
    quoteKey: 'about.team0Quote'
  },
  {
    name: 'Carolina Mejía',
    role: 'Directora de Operaciones (COO)',
    roleKey: 'about.team1Role',
    image: 'assets/img/EMPLEADO_5.jpg',
    bio: 'Administradora de empresas con amplia trayectoria en operaciones financieras y optimización de procesos digitales. Asegura que cada producto funcione con eficiencia, seguridad y excelencia en el servicio.',
    bioKey: 'about.team1Bio',
    quote: 'La verdadera innovación se nota cuando cada proceso resulta simple para el usuario.',
    quoteKey: 'about.team1Quote'
  },
  {
    name: 'Natalia Alzate',
    role: 'Directora Comercial',
    roleKey: 'about.team2Role',
    image: 'assets/img/EMPLEADO_6.jpg',
    bio: 'Especialista en desarrollo de negocios, alianzas estratégicas y expansión de soluciones fintech en Colombia. Conecta empresas, instituciones y comercios con herramientas de crédito y pago a la medida.',
    bioKey: 'about.team2Bio',
    quote: 'Crecemos cuando ayudamos a que cada aliado y cliente alcance sus metas.',
    quoteKey: 'about.team2Quote'
  },
  {
    name: 'Daniel Restrepo',
    role: 'Director de Tecnología (CTO)',
    roleKey: 'about.team3Role',
    image: 'assets/img/EMPLEADO_4.jpg',
    bio: 'Ingeniero de software con más de 15 años diseñando arquitecturas escalables, pasarelas de pago y plataformas transaccionales de alta disponibilidad. Impulsa la evolución digital de todo el ecosistema 101 Fintech.',
    bioKey: 'about.team3Bio',
    quote: 'Construimos tecnología robusta y segura para simplificar las finanzas del día a día.',
    quoteKey: 'about.team3Quote'
  },
  {
    name: 'Valentina Ríos',
    role: 'Directora Financiera y de Riesgo',
    roleKey: 'about.team4Role',
    image: 'assets/img/EMPLEADO_2.jpg',
    bio: 'Economista con especialización en finanzas corporativas, modelos de crédito no bancario y gestión integral de riesgo. Garantiza la solidez, sostenibilidad y transparencia de cada línea de financiamiento.',
    bioKey: 'about.team4Bio',
    quote: 'El equilibrio entre análisis riguroso y cercanía nos permite decir sí a más personas.',
    quoteKey: 'about.team4Quote'
  },
  {
    name: 'Andrés Ospina',
    role: 'Director de Producto y Experiencia',
    roleKey: 'about.team5Role',
    image: 'assets/img/EMPLEADO_3.jpg',
    bio: 'Diseñador de productos digitales enfocado en usabilidad, investigación con usuarios y soluciones centradas en las personas. Transforma necesidades financieras complejas en experiencias intuitivas y sin fricciones.',
    bioKey: 'about.team5Bio',
    quote: 'Diseñamos cada interacción pensando en la tranquilidad y el tiempo de quienes confían en nosotros.',
    quoteKey: 'about.team5Quote'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  initTeamSelector();
});

function initTeamSelector() {
  const selectorGrid = document.getElementById('teamSelectorGrid');
  const detailPanel = document.getElementById('teamDetailPanel');
  const detailPhoto = document.getElementById('teamDetailPhoto');
  const detailName = document.getElementById('teamDetailName');
  const detailRole = document.getElementById('teamDetailRole');
  const detailBio = document.getElementById('teamDetailBio');
  const detailQuote = document.getElementById('teamDetailQuote');

  if (!selectorGrid || !detailPanel || !detailPhoto || !detailName || !detailRole || !detailBio || !detailQuote) {
    return;
  }

  const cards = Array.from(selectorGrid.querySelectorAll('.team-card'));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeIndex = 0;
  let transitionTimer = null;

  function applyMemberData(member) {
    const translatedRole = tr(member.roleKey, member.role);
    const translatedBio = tr(member.bioKey, member.bio);
    const translatedQuote = tr(member.quoteKey, member.quote);

    detailPhoto.src = member.image;
    detailPhoto.alt = `${member.name} - ${translatedRole} · 101 Fintech`;
    detailName.textContent = member.name;
    detailRole.textContent = translatedRole;
    detailBio.textContent = translatedBio;
    detailQuote.textContent = translatedQuote;
  }

  function selectMember(index) {
    const member = TEAM_MEMBERS[index];
    if (!member || index === activeIndex) return;

    activeIndex = index;

    cards.forEach((card, i) => {
      const isSelected = i === index;
      card.classList.toggle('is-active', isSelected);
      card.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    });

    if (transitionTimer) {
      clearTimeout(transitionTimer);
      transitionTimer = null;
    }

    if (prefersReducedMotion) {
      applyMemberData(member);
      return;
    }

    detailPanel.classList.add('is-transitioning');
    transitionTimer = setTimeout(() => {
      applyMemberData(member);
      requestAnimationFrame(() => {
        detailPanel.classList.remove('is-transitioning');
      });
    }, 170);
  }

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      const index = Number(card.dataset.memberIndex);
      if (!Number.isNaN(index)) {
        selectMember(index);
      }
    });
  });

  selectorGrid.addEventListener('keydown', (event) => {
    const currentCard = event.target.closest('.team-card');
    if (!currentCard) return;

    const currentIndex = Number(currentCard.dataset.memberIndex);
    let nextIndex = null;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % cards.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (currentIndex - 1 + cards.length) % cards.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = cards.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      cards[nextIndex].focus();
      selectMember(nextIndex);
    }
  });

  // Aplicar traducción del perfil activo al iniciar y ante cambios de idioma
  applyMemberData(TEAM_MEMBERS[activeIndex]);
  window.addEventListener('languageChanged', () => {
    applyMemberData(TEAM_MEMBERS[activeIndex]);
  });
}
