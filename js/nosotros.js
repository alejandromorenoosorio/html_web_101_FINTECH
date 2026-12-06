/**
 * 101 FINTECH - PÁGINA CORPORATIVA "NOSOTROS" (js/nosotros.js)
 * Selector interactivo de equipo directivo con transición suave
 */

const TEAM_MEMBERS = [
  {
    name: 'Mauricio Villa Sierra',
    role: 'CEO',
    image: 'assets/img/img_mauricio.jpg',
    bio: 'Ingeniero de sistemas y fundador de 101 Fintech, con 25 años de experiencia en tecnología y finanzas. Lidera la visión de una entidad ágil, cercana, innovadora y al alcance de todos los colombianos.',
    quote: 'Creemos en el poder de la tecnología para transformar vidas.'
  },
  {
    name: 'Carolina Mejía',
    role: 'Directora de Operaciones (COO)',
    image: 'assets/img/EMPLEADO_5.jpg',
    bio: 'Administradora de empresas con amplia trayectoria en operaciones financieras y optimización de procesos digitales. Asegura que cada producto funcione con eficiencia, seguridad y excelencia en el servicio.',
    quote: 'La verdadera innovación se nota cuando cada proceso resulta simple para el usuario.'
  },
  {
    name: 'Natalia Alzate',
    role: 'Directora Comercial',
    image: 'assets/img/EMPLEADO_6.jpg',
    bio: 'Especialista en desarrollo de negocios, alianzas estratégicas y expansión de soluciones fintech en Colombia. Conecta empresas, instituciones y comercios con herramientas de crédito y pago a la medida.',
    quote: 'Crecemos cuando ayudamos a que cada aliado y cliente alcance sus metas.'
  },
  {
    name: 'Daniel Restrepo',
    role: 'Director de Tecnología (CTO)',
    image: 'assets/img/EMPLEADO_4.jpg',
    bio: 'Ingeniero de software con más de 15 años diseñando arquitecturas escalables, pasarelas de pago y plataformas transaccionales de alta disponibilidad. Impulsa la evolución digital de todo el ecosistema 101 Fintech.',
    quote: 'Construimos tecnología robusta y segura para simplificar las finanzas del día a día.'
  },
  {
    name: 'Valentina Ríos',
    role: 'Directora Financiera y de Riesgo',
    image: 'assets/img/EMPLEADO_2.jpg',
    bio: 'Economista con especialización en finanzas corporativas, modelos de crédito no bancario y gestión integral de riesgo. Garantiza la solidez, sostenibilidad y transparencia de cada línea de financiamiento.',
    quote: 'El equilibrio entre análisis riguroso y cercanía nos permite decir sí a más personas.'
  },
  {
    name: 'Andrés Ospina',
    role: 'Director de Producto y Experiencia',
    image: 'assets/img/EMPLEADO_3.jpg',
    bio: 'Diseñador de productos digitales enfocado en usabilidad, investigación con usuarios y soluciones centradas en las personas. Transforma necesidades financieras complejas en experiencias intuitivas y sin fricciones.',
    quote: 'Diseñamos cada interacción pensando en la tranquilidad y el tiempo de quienes confían en nosotros.'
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
    detailPhoto.src = member.image;
    detailPhoto.alt = `${member.name} - ${member.role} de 101 Fintech`;
    detailName.textContent = member.name;
    detailRole.textContent = member.role;
    detailBio.textContent = member.bio;
    detailQuote.textContent = member.quote;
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
}
