/**
 * 101 FINTECH - PIDE TU TARJETA
 * Lógica de formulario, logo dinámico por alianza, cascada geográfica,
 * campos condicionales, carga de documentos, modal legal y confirmación.
 */

/* ==========================================================================
   1. CONFIGURACIÓN DE LOGOS DE ALIANZAS (?alianza=...)
   ========================================================================== */
const LOGOS_ALIANZAS = {
  hospital: {
    src: 'assets/img/alianzas/logo-hospital.svg',
    alt: 'Alianza Hospital - 101 Fintech'
  },
  coopcentral: {
    src: 'assets/img/svg/lgo_coopcentral.svg',
    alt: 'Coopcentral - 101 Fintech'
  },
  tigo: {
    src: 'assets/img/svg/lgo_tigo.svg',
    alt: 'Tigo - 101 Fintech'
  }
};

/* ==========================================================================
   2. DEPARTAMENTOS Y MUNICIPIOS DE COLOMBIA (32 DEPARTAMENTOS + BOGOTÁ D.C.)
   ========================================================================== */
const DEPARTAMENTOS_MUNICIPIOS = {
  'Amazonas': ['Leticia', 'Puerto Nariño'],
  'Antioquia': [
    'Medellín', 'Bello', 'Envigado', 'Itagüí', 'Sabaneta', 'Rionegro',
    'Apartadó', 'La Estrella', 'Caldas', 'Copacabana', 'Girardota',
    'Marinilla', 'El Carmen de Viboral', 'La Ceja', 'Caucasia', 'Turbo'
  ],
  'Arauca': ['Arauca', 'Arauquita', 'Saravena', 'Tame', 'Fortul'],
  'Atlántico': [
    'Barranquilla', 'Soledad', 'Malambo', 'Sabanalarga', 'Puerto Colombia',
    'Galapa', 'Baranoa', 'Santo Tomás'
  ],
  'Bogotá D.C.': ['Bogotá D.C.'],
  'Bolívar': [
    'Cartagena de Indias', 'Magangué', 'Turbaco', 'Arjona',
    'El Carmen de Bolívar', 'Mompós'
  ],
  'Boyacá': [
    'Tunja', 'Duitama', 'Sogamoso', 'Chiquinquirá', 'Paipa',
    'Villa de Leyva', 'Puerto Boyacá', 'Moniquirá'
  ],
  'Caldas': [
    'Manizales', 'Villamaría', 'Chinchiná', 'La Dorada',
    'Riosucio', 'Anserma', 'Neira'
  ],
  'Caquetá': ['Florencia', 'San Vicente del Caguán', 'Puerto Rico', 'El Doncello'],
  'Casanare': ['Yopal', 'Aguazul', 'Villanueva', 'Paz de Ariporo', 'Monterrey'],
  'Cauca': [
    'Popayán', 'Santander de Quilichao', 'Puerto Tejada',
    'Patía', 'Piendamó', 'Miranda'
  ],
  'Cesar': [
    'Valledupar', 'Aguachica', 'Agustín Codazzi', 'Bosconia',
    'La Jagua de Ibirico', 'Curumaní'
  ],
  'Chocó': ['Quibdó', 'Istmina', 'Tadó', 'Condoto', 'Bahía Solano'],
  'Córdoba': [
    'Montería', 'Lorica', 'Sahagún', 'Cereté', 'Montelíbano',
    'Planeta Rica', 'Tierralta'
  ],
  'Cundinamarca': [
    'Soacha', 'Chía', 'Zipaquirá', 'Facatativá', 'Fusagasugá', 'Mosquera',
    'Madrid', 'Funza', 'Cajicá', 'Girardot', 'La Calera', 'Sopó', 'Tocancipá'
  ],
  'Guainía': ['Inírida'],
  'Guaviare': ['San José del Guaviare', 'El Retorno', 'Calamar'],
  'Huila': ['Neiva', 'Pitalito', 'Garzón', 'La Plata', 'Campoalegre', 'Palermo'],
  'La Guajira': ['Riohacha', 'Maicao', 'Uribia', 'San Juan del Cesar', 'Fonseca'],
  'Magdalena': ['Santa Marta', 'Ciénaga', 'Fundación', 'El Banco', 'Plato'],
  'Meta': [
    'Villavicencio', 'Acacías', 'Granada', 'Puerto López',
    'Puerto Gaitán', 'Restrepo'
  ],
  'Nariño': ['Pasto', 'Ipiales', 'Tumaco', 'Túquerres', 'La Unión'],
  'Norte de Santander': [
    'Cúcuta', 'Ocaña', 'Villa del Rosario', 'Los Patios', 'Pamplona', 'Tibú'
  ],
  'Putumayo': ['Mocoa', 'Puerto Asís', 'Orito', 'Valle del Guamuez', 'Sibundoy'],
  'Quindío': [
    'Armenia', 'Calarcá', 'Montenegro', 'La Tebaida', 'Quimbaya', 'Circasia'
  ],
  'Risaralda': [
    'Pereira', 'Dosquebradas', 'Santa Rosa de Cabal', 'La Virginia', 'Belén de Umbría'
  ],
  'San Andrés y Providencia': ['San Andrés', 'Providencia'],
  'Santander': [
    'Bucaramanga', 'Floridablanca', 'Girón', 'Piedecuesta',
    'Barrancabermeja', 'San Gil', 'Socorro'
  ],
  'Sucre': ['Sincelejo', 'Corozal', 'San Marcos', 'Sampués', 'Tolú'],
  'Tolima': [
    'Ibagué', 'Espinal', 'Melgar', 'Mariquita', 'Honda', 'Líbano', 'Chaparral'
  ],
  'Valle del Cauca': [
    'Cali', 'Palmira', 'Buenaventura', 'Tuluá', 'Cartago',
    'Buga', 'Jamundí', 'Yumbo', 'Candelaria'
  ],
  'Vaupés': ['Mitú'],
  'Vichada': ['Puerto Carreño', 'Cumaribo', 'La Primavera']
};

/* ==========================================================================
   3. DOCUMENTOS LEGALES PARA MODAL DE CONSULTA PREVIA
   ========================================================================== */
const DOCUMENTOS_LEGALES = {
  datos: {
    title: 'Autorización para el Tratamiento de Datos Personales',
    html: `
      <h3>1. Responsable del Tratamiento</h3>
      <p>
        En cumplimiento de lo dispuesto en la Ley 1581 de 2012, el Decreto 1377 de 2013 y demás normas concordantes sobre Protección de Datos Personales en Colombia, autorizo de manera libre, previa, expresa, voluntaria e informada a <strong>101 Fintech S.A.S.</strong>, en calidad de Responsable del Tratamiento, para recolectar, almacenar, usar, circular, suprimir, actualizar, transmitir y/o transferir mis datos personales suministrados a través del presente formulario.
      </p>
      <h3>2. Finalidades del Tratamiento</h3>
      <p>Los datos personales recolectados serán tratados para las siguientes finalidades:</p>
      <ul>
        <li>Gestionar, estudiar, evaluar y tramitar la solicitud de la Tarjeta de Crédito 101 Fintech y demás productos o servicios financieros ofrecidos por la compañía o sus aliados estratégicos.</li>
        <li>Verificar la identidad del solicitante, validar los documentos adjuntos y prevenir riesgos de fraude, suplantación o lavado de activos (SARLAFT).</li>
        <li>Contactar al titular por vía telefónica, correo electrónico, mensajes de texto (SMS), WhatsApp o canales digitales sobre el estado de su solicitud, notificaciones transaccionales y gestión de cobranza.</li>
        <li>Cumplir obligaciones legales, contractuales y regulatorias ante autoridades administrativas y judiciales competentes.</li>
      </ul>
      <h3>3. Derechos del Titular</h3>
      <p>
        Como titular de los datos personales, conozco que me asisten los derechos a conocer, actualizar, rectificar y solicitar la supresión de mis datos, así como revocar esta autorización cuando no exista deber legal o contractual de permanecer en la base de datos, comunicándome a través de los canales oficiales de atención de 101 Fintech S.A.S.
      </p>
    `
  },
  centrales: {
    title: 'Autorización de Consulta y Reporte ante Centrales de Riesgo',
    html: `
      <h3>1. Alcance de la Autorización</h3>
      <p>
        De conformidad con la Ley Estatutaria 1266 de 2008 (Habeas Data Financiero), la Ley 2157 de 2021 y demás disposiciones vigentes, autorizo de manera expresa e irrevocable a <strong>101 Fintech S.A.S.</strong>, o a quien represente sus derechos u ostente en el futuro la calidad de acreedor, para consultar, solicitar, suministrar, reportar, procesar y divulgar toda la información referente a mi comportamiento financiero, crediticio, comercial y de servicios.
      </p>
      <h3>2. Operadores de Información</h3>
      <p>
        Esta autorización faculta a 101 Fintech S.A.S. para realizar consultas y reportes ante los operadores de información financiera y centrales de riesgo legalmente constituidos en Colombia, tales como <strong>DataCrédito Experian</strong>, <strong>TransUnion (CIFIN)</strong> y cualquier otra entidad que administre bases de datos con fines crediticios y de evaluación de riesgo.
      </p>
      <h3>3. Finalidad de la Consulta y Reporte</h3>
      <ul>
        <li>Analizar la viabilidad financiera, capacidad de endeudamiento y perfil de riesgo crediticio para la aprobación y otorgamiento de la Tarjeta de Crédito 101 Fintech.</li>
        <li>Realizar actualizaciones periódicas de cupo, seguimiento de cartera y reporte positivo o negativo sobre el cumplimiento oportuno o mora de las obligaciones adquiridas.</li>
        <li>Conservar la información histórica conforme a los términos de permanencia establecidos por la ley colombiana.</li>
      </ul>
      <p>
        Declaro que la información suministrada en esta solicitud es veraz, completa y verificable.
      </p>
    `
  }
};

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_EXTENSIONS = ['pdf', 'jpg', 'jpeg', 'png'];
const ALLOWED_MIME_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];

/* ==========================================================================
   4. INICIALIZACIÓN PRINCIPAL
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initDynamicAllianceLogo();
  initGeographicCascade();
  initSelectPlaceholderStyling();
  initOccupationConditionalFields();
  initFileUploads();
  initLegalModal();
  initFormValidationAndSubmit();
});

/* ==========================================================================
   5. LOGO DINÁMICO DE ALIANZAS POR URL (?alianza=...)
   ========================================================================== */
function initDynamicAllianceLogo() {
  const logoImg = document.getElementById('navbar-brand-logo');
  if (!logoImg) return;

  const params = new URLSearchParams(window.location.search);
  const alianzaParam = params.get('alianza');
  if (!alianzaParam) return;

  const key = alianzaParam.trim().toLowerCase();
  const allianceLogo = LOGOS_ALIANZAS[key];

  if (allianceLogo && allianceLogo.src) {
    logoImg.src = allianceLogo.src;
    logoImg.alt = allianceLogo.alt || `Alianza ${key}`;
  }
}

/* ==========================================================================
   6. CASCADA GEOGRÁFICA: 32 DEPARTAMENTOS + BOGOTÁ D.C. -> MUNICIPIOS
   ========================================================================== */
function initGeographicCascade() {
  const deptoSelect = document.getElementById('departamento');
  const muniSelect = document.getElementById('municipio');
  const muniWrapper = document.getElementById('municipio-wrapper');
  if (!deptoSelect || !muniSelect) return;

  // Cargar todos los departamentos en orden alfabético
  const departamentos = Object.keys(DEPARTAMENTOS_MUNICIPIOS).sort((a, b) =>
    a.localeCompare(b, 'es')
  );

  departamentos.forEach((depto) => {
    const option = document.createElement('option');
    option.value = depto;
    option.textContent = depto;
    deptoSelect.appendChild(option);
  });

  deptoSelect.addEventListener('change', () => {
    const selectedDepto = deptoSelect.value;
    muniSelect.innerHTML = '';

    const defaultOpt = document.createElement('option');
    defaultOpt.value = '';
    defaultOpt.textContent = 'Seleccione un municipio';
    defaultOpt.selected = true;
    muniSelect.appendChild(defaultOpt);

    if (selectedDepto && DEPARTAMENTOS_MUNICIPIOS[selectedDepto]) {
      const municipios = [...DEPARTAMENTOS_MUNICIPIOS[selectedDepto]].sort((a, b) =>
        a.localeCompare(b, 'es')
      );

      municipios.forEach((muni) => {
        const opt = document.createElement('option');
        opt.value = muni;
        opt.textContent = muni;
        muniSelect.appendChild(opt);
      });

      muniSelect.disabled = false;
      if (muniWrapper) muniWrapper.classList.remove('is-disabled');
    } else {
      muniSelect.disabled = true;
      if (muniWrapper) muniWrapper.classList.add('is-disabled');
    }

    syncSelectPlaceholderState(muniSelect);
    clearFieldError('municipio');
  });
}

/* ==========================================================================
   7. COLOR DE PLACEHOLDER PARA SELECTS
   ========================================================================== */
function syncSelectPlaceholderState(selectEl) {
  if (!selectEl) return;
  if (selectEl.value === '') {
    selectEl.classList.add('is-placeholder');
  } else {
    selectEl.classList.remove('is-placeholder');
  }
}

function initSelectPlaceholderStyling() {
  const selects = document.querySelectorAll('.field-select');
  selects.forEach((selectEl) => {
    syncSelectPlaceholderState(selectEl);
    selectEl.addEventListener('change', () => {
      syncSelectPlaceholderState(selectEl);
    });
  });
}

/* ==========================================================================
   8. CAMPOS CONDICIONALES DE OCUPACIÓN Y DOCUMENTOS
   ========================================================================== */
function initOccupationConditionalFields() {
  const ocupacionSelect = document.getElementById('ocupacion');
  const actividadField = document.getElementById('campo-actividad-economica');
  const actividadSelect = document.getElementById('actividad-economica');
  const bloqueDocs = document.getElementById('bloque-documentos');
  const labelDocSoporte = document.getElementById('label-doc-soporte');
  const textDocSoporte = document.getElementById('text-doc-soporte');
  const inputDocSoporte = document.getElementById('doc-soporte');

  if (!ocupacionSelect || !bloqueDocs) return;

  let currentSupportType = '';

  ocupacionSelect.addEventListener('change', () => {
    const ocupacion = ocupacionSelect.value;

    // Mostrar/ocultar "Ocupación o actividad económica*" únicamente para Independiente u Otro
    const requiresActividad = ocupacion === 'Independiente' || ocupacion === 'Otro';
    if (requiresActividad) {
      actividadField.classList.remove('is-hidden');
      actividadSelect.required = true;
    } else {
      actividadField.classList.add('is-hidden');
      actividadSelect.required = false;
      actividadSelect.value = '';
      syncSelectPlaceholderState(actividadSelect);
      clearFieldError('actividad-economica');
    }

    // Mostrar/ocultar bloque de carga de documentos según la ocupación elegida
    if (!ocupacion) {
      bloqueDocs.classList.add('is-hidden');
      currentSupportType = '';
      resetFileField('doc-cedula');
      resetFileField('doc-soporte');
      clearFieldError('doc-cedula');
      clearFieldError('doc-soporte');
      return;
    }

    bloqueDocs.classList.remove('is-hidden');

    let nextLabelText = 'Adjunta tu certificado de ingresos mensuales';
    let nextSupportType = 'ingresos';

    if (ocupacion === 'Empleado') {
      nextLabelText = 'Adjunta tu certificado laboral';
      nextSupportType = 'laboral';
    } else if (ocupacion === 'Pensionado') {
      nextLabelText = 'Adjunta tu desprendible de pensión';
      nextSupportType = 'pension';
    }

    // Si cambia el tipo de soporte exigido, limpiamos el segundo archivo previo
    if (currentSupportType && currentSupportType !== nextSupportType) {
      resetFileField('doc-soporte');
      clearFieldError('doc-soporte');
    }
    currentSupportType = nextSupportType;

    labelDocSoporte.innerHTML = `${nextLabelText}<span class="required-mark">*</span>`;
    inputDocSoporte.dataset.placeholder = nextLabelText;

    if (!inputDocSoporte.files || inputDocSoporte.files.length === 0) {
      textDocSoporte.textContent = nextLabelText;
      textDocSoporte.classList.add('is-placeholder');
      textDocSoporte.classList.remove('is-filename');
    }
  });
}

/* ==========================================================================
   9. CARGA DE ARCHIVOS (.pdf, .jpg, .jpeg, .png / MÁXIMO 5 MB)
   ========================================================================== */
function initFileUploads() {
  setupFileField('doc-cedula', 'Adjunta tu cédula de ciudadanía');
  setupFileField('doc-soporte', 'Adjunta tu certificado laboral');
}

function setupFileField(inputId, defaultPlaceholder) {
  const input = document.getElementById(inputId);
  const wrapper = document.getElementById(`wrapper-${inputId}`);
  const dropBox = wrapper ? wrapper.querySelector('.file-drop-box') : null;
  const displayText = document.getElementById(`text-${inputId}`);
  const removeBtn = document.getElementById(`remove-${inputId}`);
  const statusEl = document.getElementById(`status-${inputId}`);

  if (!input || !wrapper || !dropBox || !displayText || !removeBtn || !statusEl) return;

  input.dataset.placeholder = defaultPlaceholder;

  dropBox.addEventListener('click', (event) => {
    if (event.target.closest('.file-remove-btn')) return;
    input.click();
  });

  dropBox.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      input.click();
    }
  });

  removeBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    resetFileField(inputId);
    clearFieldError(inputId);
  });

  input.addEventListener('change', () => {
    clearFieldError(inputId);
    const file = input.files && input.files[0];
    if (!file) {
      resetFileField(inputId);
      return;
    }

    const validationError = validateUploadedFile(file);
    if (validationError) {
      resetFileField(inputId);
      setFieldError(inputId, validationError);
      return;
    }

    const sizeInMb = (file.size / (1024 * 1024)).toFixed(1);
    wrapper.classList.add('is-loaded');
    displayText.textContent = file.name;
    displayText.classList.remove('is-placeholder');
    displayText.classList.add('is-filename');
    removeBtn.classList.remove('is-hidden');

    statusEl.innerHTML = `
      <span class="file-status-success">
        <img src="assets/svg/ico_chek_attach.svg" alt="" width="15" height="15">
        <span>Archivo cargado correctamente (${sizeInMb} MB)</span>
      </span>
    `;
  });
}

function validateUploadedFile(file) {
  const fileName = file.name || '';
  const extension = fileName.includes('.')
    ? fileName.split('.').pop().toLowerCase()
    : '';

  const isExtensionValid = ALLOWED_EXTENSIONS.includes(extension);
  const isMimeValid = !file.type || ALLOWED_MIME_TYPES.includes(file.type);

  if (!isExtensionValid || !isMimeValid || file.size > MAX_FILE_SIZE_BYTES) {
    return 'Formato o peso no válido. Usa PDF, JPG o PNG de máximo 5 MB.';
  }

  return '';
}

function resetFileField(inputId) {
  const input = document.getElementById(inputId);
  const wrapper = document.getElementById(`wrapper-${inputId}`);
  const displayText = document.getElementById(`text-${inputId}`);
  const removeBtn = document.getElementById(`remove-${inputId}`);
  const statusEl = document.getElementById(`status-${inputId}`);

  if (!input || !wrapper || !displayText || !removeBtn || !statusEl) return;

  input.value = '';
  wrapper.classList.remove('is-loaded');
  displayText.textContent = input.dataset.placeholder || 'Adjunta tu archivo';
  displayText.classList.add('is-placeholder');
  displayText.classList.remove('is-filename');
  removeBtn.classList.add('is-hidden');
  statusEl.innerHTML = '<span class="file-status-empty">Ningún archivo seleccionado</span>';
}

/* ==========================================================================
   10. MODAL DE CONSULTA PREVIA DE DOCUMENTOS LEGALES
   ========================================================================== */
function initLegalModal() {
  const modal = document.getElementById('modal-legal');
  const modalTitle = document.getElementById('modal-legal-title');
  const modalBody = document.getElementById('modal-legal-body');
  const closeXBtn = document.getElementById('modal-legal-close-x');
  const closeBtn = document.getElementById('modal-legal-cerrar');
  const acceptBtn = document.getElementById('modal-legal-aceptar');
  const docLinks = document.querySelectorAll('.legal-doc-link');

  if (!modal || !modalTitle || !modalBody) return;

  let activeDocKey = null;
  let lastFocusedEl = null;

  const docCheckboxMap = {
    datos: document.getElementById('check-datos'),
    centrales: document.getElementById('check-centrales')
  };

  function openModal(docKey) {
    const docData = DOCUMENTOS_LEGALES[docKey];
    if (!docData) return;

    activeDocKey = docKey;
    lastFocusedEl = document.activeElement;
    modalTitle.textContent = docData.title;
    modalBody.innerHTML = docData.html;
    modalBody.scrollTop = 0;

    modal.classList.remove('is-hidden');
    document.body.style.overflow = 'hidden';
    if (acceptBtn) acceptBtn.focus();
  }

  function closeModal() {
    modal.classList.add('is-hidden');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
    activeDocKey = null;
  }

  docLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      const docKey = link.getAttribute('data-doc');
      openModal(docKey);
    });
  });

  if (closeXBtn) closeXBtn.addEventListener('click', closeModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  if (acceptBtn) {
    acceptBtn.addEventListener('click', () => {
      if (activeDocKey && docCheckboxMap[activeDocKey]) {
        const targetCheckbox = docCheckboxMap[activeDocKey];
        targetCheckbox.checked = true;
        clearCheckboxError(targetCheckbox.id);
      }
      closeModal();
    });
  }

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.classList.contains('is-hidden')) {
      closeModal();
    }
  });
}

/* ==========================================================================
   11. VALIDACIÓN DEL FORMULARIO, FILTRADO EN TIEMPO REAL Y CONFIRMACIÓN
   ========================================================================== */
const FIELD_VALIDATORS = {
  nombres: (val) =>
    val.trim().length >= 2
      ? ''
      : 'Ingresa un nombre válido (solo letras, mínimo 2 caracteres).',
  apellidos: (val) =>
    val.trim().length >= 2
      ? ''
      : 'Ingresa un apellido válido (solo letras, mínimo 2 caracteres).',
  identificacion: (val) =>
    /^\d{6,10}$/.test(val.trim())
      ? ''
      : 'Ingresa un número de identificación válido (entre 6 y 10 dígitos).',
  telefono: (val) =>
    /^3\d{9}$/.test(val.trim())
      ? ''
      : 'Ingresa un número de celular válido de 10 dígitos (ej: 3001234567).',
  correo: (val) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim())
      ? ''
      : 'Ingresa un correo electrónico válido (ej: nombre@correo.com).',
  direccion: (val) =>
    val.trim().length >= 8
      ? ''
      : 'Ingresa una dirección completa válida (mínimo 8 caracteres).',
  departamento: (val) => (val !== '' ? '' : 'Selecciona un departamento.'),
  municipio: (val) => (val !== '' ? '' : 'Selecciona un municipio.'),
  barrio: (val) =>
    val.trim().length >= 3 ? '' : 'Ingresa un nombre de barrio válido.',
  'como-enteraste': (val) =>
    val !== '' ? '' : 'Selecciona cómo te enteraste de nosotros.',
  ocupacion: (val) => (val !== '' ? '' : 'Selecciona tu ocupación.'),
  'actividad-economica': (val) =>
    val !== '' ? '' : 'Selecciona tu actividad económica.'
};

function getFieldVisualTarget(fieldId) {
  if (fieldId === 'doc-cedula' || fieldId === 'doc-soporte') {
    return document.querySelector(`#wrapper-${fieldId} .custom-file-box`);
  }
  return document.getElementById(fieldId);
}

function setFieldError(fieldId, message) {
  const errorEl = document.getElementById(`error-${fieldId}`);
  const visualTarget = getFieldVisualTarget(fieldId);

  if (errorEl) {
    errorEl.textContent = message;
    errorEl.classList.add('visible');
  }
  if (visualTarget) visualTarget.classList.add('is-invalid');
}

function clearFieldError(fieldId) {
  const errorEl = document.getElementById(`error-${fieldId}`);
  const visualTarget = getFieldVisualTarget(fieldId);

  if (errorEl) {
    errorEl.textContent = '';
    errorEl.classList.remove('visible');
  }
  if (visualTarget) visualTarget.classList.remove('is-invalid');
  refreshGlobalAlertIfResolved();
}

function setCheckboxError(checkboxId, message) {
  const errorEl = document.getElementById(`error-${checkboxId}`);
  const checkboxEl = document.getElementById(checkboxId);
  const legalItem = checkboxEl ? checkboxEl.closest('.legal-item') : null;

  if (errorEl) {
    errorEl.textContent = message;
    errorEl.classList.add('visible');
  }
  if (legalItem) legalItem.classList.add('is-invalid');
}

function clearCheckboxError(checkboxId) {
  const errorEl = document.getElementById(`error-${checkboxId}`);
  const checkboxEl = document.getElementById(checkboxId);
  const legalItem = checkboxEl ? checkboxEl.closest('.legal-item') : null;

  if (errorEl) {
    errorEl.textContent = '';
    errorEl.classList.remove('visible');
  }
  if (legalItem) legalItem.classList.remove('is-invalid');
  refreshGlobalAlertIfResolved();
}

function showGlobalAlert(message) {
  const alertEl = document.getElementById('form-global-alert');
  if (!alertEl) return;

  alertEl.innerHTML = '';
  const icon = document.createElement('img');
  icon.src = 'assets/svg/ico_attencion.svg';
  icon.alt = '';
  icon.className = 'form-global-alert-icon';
  icon.width = 18;
  icon.height = 18;

  const textSpan = document.createElement('span');
  textSpan.textContent = message;

  alertEl.appendChild(icon);
  alertEl.appendChild(textSpan);
  alertEl.hidden = false;
}

function hideGlobalAlert() {
  const alertEl = document.getElementById('form-global-alert');
  if (!alertEl) return;
  alertEl.hidden = true;
  alertEl.innerHTML = '';
}

function refreshGlobalAlertIfResolved() {
  const alertEl = document.getElementById('form-global-alert');
  const form = document.getElementById('form-solicitud-tarjeta');
  if (!alertEl || alertEl.hidden || !form) return;

  if (!form.querySelector('.is-invalid')) {
    hideGlobalAlert();
  }
}

function validateSingleField(fieldId) {
  const validator = FIELD_VALIDATORS[fieldId];
  const el = document.getElementById(fieldId);
  if (!validator || !el) return true;

  const errorMessage = validator(el.value);
  if (errorMessage) {
    setFieldError(fieldId, errorMessage);
    return false;
  }

  clearFieldError(fieldId);
  return true;
}

function initInputFilters() {
  ['nombres', 'apellidos'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => {
      const cleaned = el.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]/g, '');
      if (el.value !== cleaned) el.value = cleaned;
    });
  });

  ['identificacion', 'telefono'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => {
      const cleaned = el.value.replace(/\D/g, '').slice(0, 10);
      if (el.value !== cleaned) el.value = cleaned;
    });
  });
}

function initFormValidationAndSubmit() {
  const form = document.getElementById('form-solicitud-tarjeta');
  const formSection = document.getElementById('vista-formulario');
  const confirmSection = document.getElementById('vista-confirmacion');
  const summaryEl = document.getElementById('confirmation-summary');
  const newRequestBtn = document.getElementById('btn-nueva-solicitud');

  if (!form || !formSection || !confirmSection) return;

  initInputFilters();

  const watchedFieldIds = [
    'nombres',
    'apellidos',
    'identificacion',
    'telefono',
    'correo',
    'direccion',
    'departamento',
    'municipio',
    'barrio',
    'como-enteraste',
    'ocupacion',
    'actividad-economica'
  ];

  watchedFieldIds.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;

    const isSelect = el.tagName === 'SELECT';
    const fixEvent = isSelect ? 'change' : 'input';

    el.addEventListener(fixEvent, () => {
      if (el.classList.contains('is-invalid') && FIELD_VALIDATORS[id](el.value) === '') {
        clearFieldError(id);
      }
    });

    el.addEventListener('blur', () => {
      if (el.disabled) return;
      if (id === 'actividad-economica') {
        const actividadField = document.getElementById('campo-actividad-economica');
        if (actividadField && actividadField.classList.contains('is-hidden')) return;
      }
      validateSingleField(id);
    });
  });

  ['check-datos', 'check-centrales'].forEach((id) => {
    const cb = document.getElementById(id);
    if (cb) {
      cb.addEventListener('change', () => {
        if (cb.checked) clearCheckboxError(id);
      });
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    let firstInvalidEl = null;
    let isValid = true;

    const markInvalid = (el) => {
      isValid = false;
      if (!firstInvalidEl && el) firstInvalidEl = el;
    };

    const getVal = (id) => {
      const el = document.getElementById(id);
      return el ? el.value.trim() : '';
    };

    // Validación de campos base visibles
    const baseFieldIds = [
      'nombres',
      'apellidos',
      'identificacion',
      'telefono',
      'correo',
      'direccion',
      'departamento',
      'municipio',
      'barrio',
      'como-enteraste',
      'ocupacion'
    ];

    baseFieldIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (!validateSingleField(id)) {
        markInvalid(el);
      }
    });

    // Campo condicional: Ocupación o actividad económica*
    const ocupacion = getVal('ocupacion');
    const actividadField = document.getElementById('campo-actividad-economica');
    const isActividadVisible = actividadField && !actividadField.classList.contains('is-hidden');

    if (isActividadVisible) {
      if (!validateSingleField('actividad-economica')) {
        markInvalid(document.getElementById('actividad-economica'));
      }
    } else {
      clearFieldError('actividad-economica');
    }

    // Validación de carga de documentos condicionales (solo si bloque visible)
    const bloqueDocs = document.getElementById('bloque-documentos');
    const isDocsVisible = bloqueDocs && !bloqueDocs.classList.contains('is-hidden');

    if (isDocsVisible) {
      ['doc-cedula', 'doc-soporte'].forEach((docId) => {
        const docInput = document.getElementById(docId);
        const docBox = getFieldVisualTarget(docId);
        if (!docInput) return;

        if (!docInput.files || docInput.files.length === 0) {
          setFieldError(docId, 'Adjunta este documento obligatorio (PDF, JPG o PNG, máx. 5 MB).');
          markInvalid(docBox);
        } else {
          const fileErr = validateUploadedFile(docInput.files[0]);
          if (fileErr) {
            setFieldError(docId, fileErr);
            markInvalid(docBox);
          } else {
            clearFieldError(docId);
          }
        }
      });
    } else {
      clearFieldError('doc-cedula');
      clearFieldError('doc-soporte');
    }

    // Validación de ambas casillas legales independientes
    ['check-datos', 'check-centrales'].forEach((cbId) => {
      const cb = document.getElementById(cbId);
      if (!cb) return;
      if (!cb.checked) {
        setCheckboxError(cbId, 'Debes aceptar esta autorización para continuar.');
        markInvalid(cb);
      } else {
        clearCheckboxError(cbId);
      }
    });

    if (!isValid) {
      showGlobalAlert(
        'Por favor revisa y corrige los campos marcados en rojo antes de enviar tu solicitud.'
      );
      if (firstInvalidEl) {
        firstInvalidEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (typeof firstInvalidEl.focus === 'function') {
          firstInvalidEl.focus({ preventScroll: true });
        }
      }
      return;
    }

    hideGlobalAlert();

    // Todo válido: mostrar vista de confirmación elegante
    const radicado = `101-${Date.now().toString().slice(-6)}`;
    const nombreCompleto = `${getVal('nombres')} ${getVal('apellidos')}`;
    const identificacion = getVal('identificacion');
    const correo = getVal('correo');
    const ubicacion = `${getVal('municipio')}, ${getVal('departamento')}`;
    const actividad = getVal('actividad-economica');
    const ocupacionResumen = actividad ? `${ocupacion} (${actividad})` : ocupacion;

    if (summaryEl) {
      summaryEl.innerHTML = '';
      const summaryItems = [
        { label: 'Número de radicado', value: radicado },
        { label: 'Solicitante', value: nombreCompleto },
        { label: 'Identificación', value: identificacion },
        { label: 'Correo electrónico', value: correo },
        { label: 'Ubicación', value: ubicacion },
        { label: 'Ocupación', value: ocupacionResumen }
      ];

      summaryItems.forEach((item) => {
        const div = document.createElement('div');
        const labelSpan = document.createElement('span');
        labelSpan.className = 'summary-item-label';
        labelSpan.textContent = item.label;

        const valSpan = document.createElement('span');
        valSpan.className = 'summary-item-value';
        valSpan.textContent = item.value;

        div.appendChild(labelSpan);
        div.appendChild(valSpan);
        summaryEl.appendChild(div);
      });
    }

    formSection.classList.add('is-hidden');
    confirmSection.classList.remove('is-hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  if (newRequestBtn) {
    newRequestBtn.addEventListener('click', () => {
      form.reset();
      hideGlobalAlert();
      resetFileField('doc-cedula');
      resetFileField('doc-soporte');

      document.getElementById('bloque-documentos').classList.add('is-hidden');
      document.getElementById('campo-actividad-economica').classList.add('is-hidden');
      document.getElementById('actividad-economica').required = false;

      const muniSelect = document.getElementById('municipio');
      const muniWrapper = document.getElementById('municipio-wrapper');
      muniSelect.innerHTML = '<option value="" selected>Seleccione un municipio</option>';
      muniSelect.disabled = true;
      if (muniWrapper) muniWrapper.classList.add('is-disabled');

      document.querySelectorAll('.field-select').forEach(syncSelectPlaceholderState);
      watchedFieldIds.forEach(clearFieldError);
      clearFieldError('doc-cedula');
      clearFieldError('doc-soporte');
      clearCheckboxError('check-datos');
      clearCheckboxError('check-centrales');

      confirmSection.classList.add('is-hidden');
      formSection.classList.remove('is-hidden');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}
