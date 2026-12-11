/**
 * 101 FINTECH - MOTOR CENTRAL DE INTERNACIONALIZACIÓN (i18n)
 * Idiomas soportados: Español ('es', por defecto) e Inglés ('en').
 * Persistencia en localStorage bajo la clave '101fintech_lang'.
 */
(function () {
  'use strict';

  const STORAGE_KEY = '101fintech_lang';
  const DEFAULT_LANG = 'es';
  const SUPPORTED_LANGS = ['es', 'en'];

  const FLAG_MAP = {
    es: { code: 'ES', flag: 'assets/img/svg/icon_bandera_col.svg', alt: 'Colombia' },
    en: { code: 'EN', flag: 'assets/img/svg/icon_bandera_usa.svg', alt: 'USA' }
  };

  const translations = {
    es: {
      pageTitle: {
        home: '101 Fintech | La tarjeta de crédito sin cuota de manejo',
        creditCard: 'Tarjeta de Crédito | 101 Fintech - Más que una tarjeta',
        paymentGateway: 'Pasarela de Pago | 101 Fintech - Cobra en línea 24/7',
        tramiApp: 'TramiApp Global | 101 Fintech - Corresponsal Digital y Medios de Pago',
        about: 'Nosotros | 101 Fintech - Simplificamos tu mundo financiero',
        blog: 'Cultura Fintech | 101 Fintech - Finanzas digitales explicadas en simple',
        article1: '¿Qué es una Fintech y en qué se diferencia de un banco tradicional? | Cultura Fintech - 101 Fintech',
        article2: '¿Cómo funciona una tarjeta de crédito y cómo usarla a tu favor? | Cultura Fintech - 101 Fintech',
        article3: 'Fecha de corte vs. fecha límite de pago: la clave para organizar tu tarjeta | Cultura Fintech - 101 Fintech',
        article4: '¿Qué es Bre-B y cómo cambiará tus transferencias en Colombia? | Cultura Fintech - 101 Fintech',
        applyForm: 'Pide tu tarjeta | 101 Fintech'
      },

      nav: {
        home: 'Inicio',
        products: 'Productos',
        about: 'Nosotros',
        culture: 'Cultura Fintech',
        contact: 'Contáctenos',
        simulate: 'Simula tu cuota',
        orderCard: 'Pide tu tarjeta 101',
        login: 'Ingresar',
        changeLangAria: 'Cambiar idioma',
        openMenuAria: 'Abrir menú de navegación',
        mainNavAria: 'Navegación principal'
      },

      dropdown: {
        cardTitle: 'Tarjeta de Crédito 101',
        cardDesc: '$0 cuota de manejo de por vida, contactless y beneficios Visa.',
        gatewayTitle: 'Pasarela de Pago',
        gatewayDesc: 'Cobra en línea 24/7 con PSE y tarjetas de forma ágil y segura.',
        tramiappTitle: 'TramiApp Global',
        tramiappDesc: 'Convierte tu comercio en punto de recaudo de impuestos, multas y servicios.',
        simulatorTitle: 'Simulador de Tarjeta',
        simulatorDesc: 'Calcula tus cuotas para compras o avances con tarjeta, sin cobros ocultos.',
        personalPortalTitle: 'Portal Personas',
        personalPortalDesc: 'Gestiona tu tarjeta y créditos',
        businessPortalTitle: 'Portal Empresas',
        businessPortalDesc: 'Nómina y transferencias corporativas',
        notClientPrompt: '¿No eres cliente? <a href="#solicitar">Regístrate</a>',
        notClientPrefix: '¿No eres cliente?',
        registerLink: 'Regístrate'
      },

      widgets: {
        payCard: 'Paga tu Tarjeta',
        payCardAria: 'Paga tu Tarjeta',
        requestCardHtml: 'Pide aquí<br>tu Tarjeta',
        requestCardAria: 'Pide aquí tu Tarjeta',
        scrollTopAria: 'Volver arriba',
        whatsappAria: 'Chatear por WhatsApp'
      },

      modalApp: {
        closeAria: 'Cerrar ventana',
        tagline: 'App oficial disponible para iOS y Android.',
        heading: 'Tu plata a un toque',
        description: 'Acceso rápido, seguro y con la tranquilidad de tener tu dinero siempre disponible.',
        ctaTitle: 'Descárgala ahora'
      },

      popupPremio: {
        closeAria: 'Cerrar modal',
        tag: 'RECONOCIMIENTO 2026',
        titleHtml: '¡Somos Partner del Año<br class="popup-premio-br-desktop"> en Google Workspace!',
        descriptionHtml: 'Fuimos galardonados en <strong>Cloudverse&nbsp;2026</strong> por impulsar la transformación digital de nuestros clientes.',
        grantorTag: 'Otorgado por:',
        footerText: '¡Gracias por ser parte de este logro!'
      },

      homeHero: {
        slide1TitleHtml: '<span class="title-block">La tarjeta</span><span class="title-block">de crédito</span>',
        slide1Subtitle: 'Tu pase libre a lo que quieres,',
        slide1HighlightHtml: '<strong>$0 cuota de manejo</strong>',
        slide1Cta: 'Quiero mi tarjeta',

        slide4TitleHtml: '<span class="title-block">Control total</span><span class="title-block">en tu celular</span>',
        slide4Subtitle: 'Notificaciones en vivo, bloqueo y desbloqueo,',
        slide4HighlightHtml: '<strong>Seguridad biométrica de última generación</strong>',
        slide4Cta: 'Descubrir la App',

        slide6Title: 'Todos los medios de pago en un solo lugar.',
        slide6Subtitle: 'Acepta tarjetas, códigos QR y el nuevo estándar Bre-B. Haz crecer tu negocio con una sola app.',
        slide6Cta: 'Descubre TramiApp',

        slide7TitleHtml: '<span class="title-block">Pasarela</span><span class="title-block">de Pago</span>',
        slide7Subtitle: 'Integra nuestra pasarela en minutos. Pagos rápidos y seguros para que tus clientes compren al instante',
        slide7Cta: 'Integra la Pasarela',

        slide8Eyebrow: 'RECONOCIMIENTO 2026',
        slide8TitleHtml: '¡Somos Partner del Año<br>en Google Workspace!',
        slide8DescHtml: 'Fuimos galardonados en <strong>Cloudverse 2026</strong> por impulsar la transformación digital de nuestros clientes.',
        slide8GrantedBy: 'Otorgado por:',
        slide8Thanks: '¡Gracias por ser parte de este logro!',

        prevAria: 'Banner anterior',
        nextAria: 'Siguiente banner',
        pauseAria: 'Pausar reproducción automática',
        playAria: 'Reanudar reproducción automática'
      },

      homeCards: {
        badge: 'Soluciones 101',
        title: 'Finanzas diseñadas para tu libertad',
        description: 'Olvídate de las letras pequeñas y las filas bancarias. Accede a herramientas transparentes para alcanzar lo que sueñas.',

        card1Title: 'Tarjeta de crédito',
        card1Desc: 'Tu tarjeta de crédito física y virtual con tecnología contactless internacional y $0 cuota de manejo.',
        card1Feat1: 'Sin comisiones ocultas',
        card1Feat2: 'Compras internacionales sin recargos',
        card1Feat3: 'Control total desde tu smartphone',
        card1Cta: 'Pedir tarjeta',

        card2Title: 'TramiApp Global',
        card2Desc: 'Envía, recibe y gestiona tu dinero a nivel internacional de forma rápida, segura y con tasas transparentes.',
        card2Feat1: 'Transferencias globales al instante',
        card2Feat2: 'Tasa de cambio real y sin sorpresas',
        card2Feat3: 'Recibe pagos en múltiples monedas',
        card2Cta: 'Explorar TramiApp',

        card3Title: 'Pasarela de Pago',
        card3Desc: 'Recibe pagos en línea en tu negocio con múltiples métodos, liquidación ágil y máxima seguridad antifraude.',
        card3Feat1: 'Integración rápida en web y apps',
        card3Feat2: 'Acepta tarjetas, PSE y billeteras',
        card3Feat3: 'Links de pago sin necesidad de web',
        card3Cta: 'Conoce más'
      },

      homeEditorial: {
        tcTitle: 'Tarjeta de crédito',
        tcSubtitleHtml: 'La única tarjeta que te da<br class="tc-br-desktop"> y no te quita',
        tcBen1Title: 'Tasas justas',
        tcBen1Desc: 'Una de las tasas de interés más bajas del mercado.',
        tcBen2Title: 'Aceptación mundial',
        tcBen2Desc: 'Compra por internet o en tiendas físicas en Colombia y el mundo.',
        tcBen3Title: 'Pagos rápidos por PSE',
        tcBen3Desc: 'Realiza pagos y compras por PSE.',
        tcBen4Title: 'Control y seguridad',
        tcBen4Desc: 'Congela y bloquea tu tarjeta desde la app.',
        tcCta: 'Conoce más',

        tramiLead: 'Ahora, cualquier comercio puede ser un agente de recaudo para procesar pagos de impuestos, multas de tránsito y servicios públicos.',
        tramiDesc: 'Miles de establecimientos ya aceptan estas transacciones directamente desde un datáfono o celular.',
        tramiCta: 'Conoce TramiApp',

        pasarelaTitleHtml: 'Pasarela de Pago<br>101 Fintech',
        pasarelaDesc: 'Fácil de implementar y usar, integra los principales medios de pago electrónicos del mercado. Además, te ofrece información valiosa sobre el comportamiento de tus clientes para analizar oportunidades de negocio y optimizar tus decisiones.',
        pasarelaHighlight: 'Ofrecemos opciones de recaudo por PSE y tarjetas de crédito.',
        pasarelaMethodCardsHtml: 'Tarjetas de<br>crédito',
        pasarelaCta: 'Conoce más',

        alliesTitle: 'Nuestros aliados',
        alliesDesc: 'Operamos con el respaldo de marcas líderes a nivel mundial para garantizar que cada una de tus transacciones sea 100% segura.',

        faqEyebrow: 'Preguntas frecuentes',
        faqTitle: 'Todo lo que necesitas saber sobre 101 Fintech.',
        faq1Q: '1. ¿Qué es una Fintech?',
        faq1A: 'Es una empresa de tecnología financiera que utiliza innovación digital para ofrecer servicios financieros más ágiles, accesibles, transparentes y seguros que la banca tradicional, adaptados a las necesidades reales de personas y comercios.',
        faq2Q: '2. ¿Qué tipo de soluciones ofrece 101 Fintech?',
        faq2A: 'Ofrecemos un ecosistema financiero integral que incluye nuestra Tarjeta de Crédito Visa sin cuota de manejo, Pasarela de Pago para recaudos electrónicos con PSE y tarjetas, y TramiApp Global, nuestra red que convierte cualquier comercio en corresponsal para el pago de impuestos, multas y servicios públicos.',
        faq3Q: '3. ¿Necesito una empresa grande para usar la pasarela?',
        faq3A: 'No. Nuestra pasarela de pagos está diseñada para adaptarse tanto a emprendedores y comercios en crecimiento como a grandes empresas, con una integración rápida, sencilla y sin requisitos complejos para empezar a recibir pagos en línea.',
        faq4Q: '4. ¿La Tarjeta de Crédito 101 Fintech tiene cuota de manejo?',
        faq4A: 'Así es, $0 de cuota de manejo siempre y sin condiciones ocultas. Además, cuentas con una de las tasas de interés más bajas del mercado, aceptación mundial en comercios físicos y digitales, y control total para congelar o gestionar tu tarjeta desde la app.',
        faq5Q: '5. ¿Es seguro realizar transacciones con ustedes?',
        faq5A: 'Totalmente seguro. Operamos bajo estrictos estándares internacionales de cifrado y protección de datos, con el respaldo directo de aliados líderes en el sector financiero y tecnológico como Visa, Credibanco, Banco Cooperativo Coopcentral y Tigo Une.',
        faq6Q: '6. ¿Cómo puedo recibir asesoría personalizada?',
        faq6A: 'Puedes escribirnos directamente a través de nuestro formulario de contacto al final de esta página o comunicarte por nuestros canales digitales de atención. Uno de nuestros especialistas te guiará paso a paso según el producto o solución que necesites.'
      },

      simulator: {
        badge: 'Transparencia Total',
        title: 'Simulador de tarjeta de crédito',
        subtitle: 'Ajusta el monto y plazo que necesitas para compras o avances con tu tarjeta de crédito. Sin compromiso y sin afectar tu historial crediticio.',
        transactionTypeLabel: 'Tipo de Transacción',
        transactionTypeAria: 'Tipo de Transacción',
        optionPlaceholder: 'Selecciona una opción',
        optionNational: 'Compra Nacional',
        optionInternational: 'Compra Internacional',
        optionAdvance: 'Avance',
        amountLabel: '¿Cuánto dinero necesitas?',
        amountAria: 'Monto exacto',
        amountSliderAria: 'Selector deslizante de monto',
        termLabel: '¿En cuántos meses deseas pagar?',
        termMin: '1 mes',
        termMax: '60 meses',
        monthSingular: 'mes',
        monthPlural: 'meses',
        calculateBtn: 'Calcular cuota',
        disclaimer: '* Valores aproximados con fines ilustrativos. Tasa fija 19,9% E.A. con seguro de vida deudor ($780/mes por cada millón).',

        cardMonthlyLabel: 'CUOTA MENSUAL TOTAL',
        cardMonthlySub: 'Capital + Interés + Seguro',
        cardTotalLabel: 'TOTAL A PAGAR',
        cardTotalSub: 'Durante todo el plazo',
        cardInterestLabel: 'TOTAL INTERESES',
        cardInterestSub: 'Intereses proyectados',
        cardInsuranceLabel: 'TOTAL SEGURO',
        cardInsuranceSub: '$ 3.900 / mes (Vida Deudor)',
        cardAtmLabel: 'COMISIÓN CAJERO (POR CADA USO)',
        cardAtmSub: 'Sin costo por uso',
        cardAnnualRateLabel: 'TASA EFECTIVA ANUAL',
        cardAnnualRateSuffix: 'EA',
        cardMonthlyRatePrefix: 'TEM',
        cardMonthlyRateSuffix: 'M.V.',
        cardHandlingLabel: 'CUOTA DE MANEJO',
        cardHandlingSub: 'Gratis de por vida',

        amortTitle: 'Tabla de Amortización',
        amortBadgeSingular: 'Cuota proyectada',
        amortBadgePlural: 'Cuotas proyectadas',
        colQuota: '# Cuota',
        colPayment: 'Valor Cuota',
        colInterest: 'Interés',
        colPrincipal: 'Abono Capital',
        colHandling: 'Cuota Manejo',
        colInsurance: 'Seguro',
        colBalance: 'Saldo',
        scrollHint: 'Desliza la tabla',
        scrollLeftAria: 'Deslizar tabla a la izquierda',
        scrollRightAria: 'Deslizar tabla a la derecha',
        showAllPrefix: 'Mostrar todas las cuotas',
        showLess: 'Mostrar menos cuotas',
        applyCta: 'Solicitar este crédito →'
      },

      contact: {
        eyebrow: 'Estamos a un clic de distancia',
        title: 'Contáctanos',
        subtitle: 'Ya sea para solicitar soporte o iniciar un nuevo proyecto con nosotros, estamos aquí para escucharte.',
        emailTitle: 'Escríbenos',
        emailText: 'Envíanos un correo a:',
        chatTitle: 'Chatea',
        chatText: 'Escríbenos por WhatsApp:',
        callTitle: 'Llámanos',
        callText: 'Nuestras líneas de atención:',
        followTitle: 'Síguenos',
        followText: 'Conéctate en nuestras redes:'
      },

      footer: {
        contactTitle: 'Contáctenos',
        customerService: 'Atención al cliente',
        phoneLabel: 'Tel. (604) 5606111',
        mobileLabel: 'Móvil +57 301 776 7542',
        scheduleHtml: 'Horario: Lunes a Viernes:<br>8.00 a.m. a 5.30 p.m.',
        followTitle: 'Síguenos',

        companyTitle: 'Empresa',
        aboutUs: '¿Quiénes somos?',
        faq: 'Preguntas frecuentes',
        merchants: 'Comercios',

        productsTitle: 'Productos',
        creditCard: 'Tarjeta de crédito',
        tramiapp: 'TramiApp Global',
        paymentGateway: 'Pasarela de pago',

        transparencyTitle: 'Transparencia',
        dataPolicyCard: 'Política de datos Tarjeta de crédito',
        dataPolicyGateway: 'Política de datos Pasarela de pagos',
        dataClaims: 'Consultas y reclamos de datos',
        termsOfUse: 'Condiciones de uso',
        privacyNotice: 'Aviso de privacidad',
        rates: 'Tarifas',
        sarlaftHtml: 'Política SARLAFT<br><span class="footer-sarlaft-date">(Fecha de Publicación: 14/07/2026)</span>',

        downloadApp: 'Descarga la app',
        copyright: '© 2026 101 Fintech S.A.S. Todos los derechos reservados.'
      },

      creditCard: {
        subnavAria: 'Navegación interna de la tarjeta de crédito',
        subnavBenefits: 'Beneficios 101 Fintech',
        subnavRequirements: 'Requisitos',
        subnavApp: 'Descarga la App',
        subnavVisa: 'Beneficios Visa',
        subnavTravel: 'Memo Viajero',

        heroTitleHtml: '<span class="title-line">Más que</span><span class="title-line">una tarjeta</span>',
        heroSubtitle: 'El control total de tus compras, a tu ritmo y sin costos ocultos.',
        heroCta: 'Quiero mi tarjeta',

        benefitsEyebrow: 'Beneficios 101 Fintech',
        benefitsTitleHtml: '<span class="title-block">Cero enredos, cero costos ocultos.</span><span class="title-block">Tú tienes el poder.</span>',
        benefitsSubtitle: 'La Tarjeta de crédito 101 Fintech tiene un montón de beneficios súper atractivos, que hacen que sea una tarjeta de crédito única en el mercado. Acá te contamos cuáles son:',

        ben1Value: 'Tasa baja',
        ben1Tag: 'INTERÉS PREFERENCIAL',
        ben1Desc: 'Una de las tasas más bajas de todo el mercado financiero.',
        ben2Value: '100% Digital',
        ben2Tag: 'SIN PAPELES NI FILAS',
        ben2Desc: 'Solicítala en minutos desde tu celular y úsala al instante.',
        ben3Value: 'VISA',
        ben3Tag: 'RESPALDO GLOBAL',
        ben3Desc: 'Aceptada en millones de comercios físicos y digitales en el mundo.',
        ben4Value: '$0 Emisión',
        ben4Tag: 'ENVÍO SIN COSTO',
        ben4Desc: 'No te cobramos por emitir ni entregar tu tarjeta física.',
        ben5Value: '24/7',
        ben5Tag: 'ASESORÍA WHATSAPP',
        ben5Desc: 'Atención personalizada y humana a un clic de distancia.',

        featuredTitleHtml: '<span class="title-block">0 cuota de</span><span class="title-block">manejo siempre.</span>',
        featuredDesc: 'Sin límite de tiempo o requisitos de consumos mínimos.',

        reqEyebrow: 'Requisitos',
        reqTitle: 'Cero enredos, así funciona',
        reqCard1TitleHtml: '<span class="title-block">Requisitos</span><span class="title-block">mínimos</span>',
        reqCard1Tag: 'Lo básico para aplicar',
        reqCard1Item1: 'Ser colombiano y mayor de edad.',
        reqCard1Item2: 'Sin reportes negativos en centrales de riesgo.',
        reqCard1Cta: 'Conoce más',
        reqCard1CtaAria: 'Conoce más sobre los requisitos',
        reqCard2TitleHtml: '<span class="title-block">Pídela en</span><span class="title-block">5 pasos</span>',
        reqCard2Desc: 'Un proceso de solicitud 100% digital, rápido y sin papeleos.',
        reqCard2Cta: 'Solicita tu tarjeta',
        reqCard2CtaAria: 'Solicita tu tarjeta de crédito',
        reqPrevAria: 'Tarjeta anterior',
        reqNextAria: 'Siguiente tarjeta',

        appEyebrow: 'Nuestra App',
        appTitleHtml: 'Tus compras,<br>tus condiciones.',
        appText1: 'Maneja todo desde la app y elige cómo pagar, hasta en 60 cuotas.',
        appText2: 'Ingresa al instante con tu huella. Hacemos que manejar tu plata sea seguro y sin complicaciones.',
        appStoresTitle: 'Descarga la app',

        visaTitleHtml: '<span class="title-regular">Respaldada por la </span><strong class="title-bold">red Visa en todo el mundo</strong>',
        visaSubtitle: 'Tu tarjeta 101 Fintech cuenta con categoría Platinum internacional, brindándote asistencia y seguros premium vayas donde vayas.',
        visa1Title: 'Rappi Prime',
        visa1Line1: 'Envíos flash y full entretenimiento',
        visa1Line2: '2 meses gratis.',
        visa2Title: 'Disney+',
        visa2Line1: 'Tus series favoritas a un clic.',
        visa2Line2: '2 meses gratis.',
        visa3TitleHtml: 'Asistencia<br>Médica',
        visa3Desc: 'Cobertura y asistencia médica para ti y tu familia en cada viaje al exterior.',
        visa4TitleHtml: 'Protección<br>de Compras',
        visa4Desc: 'Protección contra daño accidental o robo en tus compras con tu tarjeta Visa Platinum.',
        visaPortalLabel: 'Descubre el catálogo completo en',
        visaContactHtml: '¿Tienes dudas sobre tu tarjeta de crédito? <a href="index.html#contacto" class="beneficios-visa-contact-link">Contáctanos</a> y un asesor resolverá todas tus inquietudes al instante.',

        faqEyebrow: 'Preguntas frecuentes',
        faqTitleHtml: '<span class="faq-title-regular">Todo sobre</span><br><span class="faq-title-regular">tu </span><strong class="faq-title-bold">tarjeta</strong><br><strong class="faq-title-bold">101 Fintech.</strong>',
        faq1Q: '1. ¿Cómo saco mi Tarjeta 101 Fintech?',
        faq1A: 'El proceso es 100% digital y sin papeleos. Solo debes diligenciar el formulario de solicitud en línea, adjuntar tus soportes y, una vez aprobada, validar tu identidad y firmar el pagaré digital por WhatsApp.',
        faq2Q: '2. ¿Dónde y cómo pago las cuotas de mi tarjeta?',
        faq2A: 'Puedes pagar tus cuotas de forma rápida y segura desde la App 101 Fintech o ingresando a nuestra Sucursal Virtual en la web mediante PSE o transferencia bancaria.',
        faq3Q: '3. ¿Dónde reviso los movimientos de mis compras?',
        faq3A: 'Puedes consultar tu saldo, cupo disponible, extractos y el detalle de cada compra en tiempo real desde la App 101 Fintech o en la Sucursal Virtual.',
        faq4Q: '4. ¿Cómo hago para que me aumenten el cupo?',
        faq4A: 'Tu cupo inicial se asigna según tu capacidad de pago. Podrás solicitar un aumento de cupo después de 6 meses de uso continuo manteniendo un buen comportamiento de pago.',
        faq5Q: '5. ¿En cuánto tiempo llega la tarjeta a mi casa?',
        faq5A: 'Una vez solicites la expedición del plástico en la Sucursal Virtual, el tiempo estimado de entrega es de 8 a 10 días hábiles sin costo de envío, dependiendo de tu ciudad.',
        faq6Q: '6. ¿Puedo congelar mi tarjeta?',
        faq6A: 'Sí. Puedes congelar o desbloquear tu tarjeta al instante desde la App 101 Fintech en caso de pérdida temporal o por seguridad, o escribirnos a nuestra línea de atención 24/7 por WhatsApp.',
        faq7Q: '7. ¿Qué ventajas tiene que mi tarjeta sea Visa?',
        faq7A: 'Cuentas con respaldo internacional en millones de comercios físicos y digitales en todo el mundo, además de beneficios de categoría Visa Platinum como asistencia médica en viajes al exterior, protección de compras y 2 meses gratis en Rappi Prime y Disney+.',

        contactEyebrow: '¿Listo para tenerla en tus manos?',
        contactTitle: 'Hablemos',
        contactSubtitle: 'Escríbenos y saca tu tarjeta hoy mismo.'
      },

      paymentGateway: {
        subnavAria: 'Navegación interna de la pasarela de pago',
        subnavBenefits: 'Beneficios',
        subnavRates: 'Tarifas',
        subnavSolutions: 'Soluciones',

        heroTitleHtml: 'Pasarela de Pago<br>101 Fintech',
        heroSubtitle: 'Tu negocio abierto 24/7. Cobra en línea de forma ágil y segura.',
        heroDesc: 'Conecta los principales medios de pago en minutos y monitorea cada transacción en tiempo real.',
        heroCta: 'Quiero integrar la pasarela',

        methodsTitle: 'Conecta tus medios de pago',
        methodsSubtitle: 'Acepta pagos con las opciones que tus clientes ya conocen',
        methodsHighlightHtml: 'Una sola integración. <strong class="text-teal">Múltiples formas de pago.</strong>',

        benefitsEyebrow: 'Beneficios',
        benefitsTitleHtml: 'Vende y cobra por internet<br><span class="titulo-light">con tranquilidad, de forma ágil y segura.</span>',
        ben1TitleHtml: 'Protección<br>Total',
        ben1Sub: 'Transacciones 100% blindadas.',
        ben1Desc: 'Cumplimos con los más estrictos estándares de seguridad para proteger los datos financieros en cada compra.',
        ben2TitleHtml: 'Liquidez<br>Inmediata',
        ben2Sub: 'Optimiza el flujo de caja de tu empresa.',
        ben2Desc: 'Disfruta de abonos diarios directamente a tu cuenta bancaria registrada.',
        ben3TitleHtml: 'Pagos a la<br>Medida',
        ben3Sub: 'Facilítale la vida a tus clientes.',
        ben3Desc: 'Integra pagos vía PSE y las principales franquicias internacionales (Visa, Mastercard, American Express).',
        ben4TitleHtml: 'Analítica<br>Inteligente',
        ben4Sub: 'Toma decisiones basadas en datos.',
        ben4Desc: 'Monitorea tus transacciones en tiempo real y analiza el comportamiento de compra de tus clientes.',

        pillar1Title: 'Seguro',
        pillar1Desc: 'Protegemos cada transacción.',
        pillar2Title: 'Fácil',
        pillar2Desc: 'Integración rápida y sencilla.',
        pillar3Title: 'Rápido',
        pillar3Desc: 'Liquidez en el menor tiempo posible.',
        pillar4Title: '24/7',
        pillar4Desc: 'Disponible siempre que lo necesites.',
        benefitsCtaLineHtml: '¿Tienes dudas? <a href="#contacto" class="link-teal">Contáctanos</a> y un asesor te ayudará a elegir la mejor opción para tu negocio.',

        ratesTitleHtml: 'Planes y tarifas<br>a tu medida',
        ratesSubtitle: 'Recibe pagos con PSE y tarjetas Visa y Mastercard en tus ventas físicas o digitales, con tarifas transparentes y sin costos ocultos.',
        ratesCheck1Html: '<strong>Sin mensualidades:</strong> Paga únicamente por cada transacción exitosa.',
        ratesCheck2Html: '<strong>Activación ágil:</strong> Empieza a recaudar sin trámites largos ni papeleo.',
        ratesCheck3Html: '<strong>Control total:</strong> Consulta tus ventas y movimientos en tiempo real.',
        ratesMethodCardsHtml: 'Tarjetas<br>de crédito',
        ratesBridge: 'Selecciona el medio de pago y elige el modelo que mejor se adapte a tu flujo de caja.',
        toggleAria: 'Seleccionar medio de pago',
        tabCards: 'Tarjetas de Crédito',
        tabPse: 'Recaudo por PSE',

        planAggregatorTitle: 'Plan Agregador',
        planGatewayTitle: 'Plan Gateway',
        planRecommended: 'Recomendado',
        planHowTitle: '¿Cómo funciona?',

        tarjetasNote: 'Visa y MasterCard (Sujeto al monto).',
        tarjetasAggRateValue: 'Comisión Base',
        tarjetasAggRateLabel: '',
        tarjetasAggDesc: 'Recaudo centralizado. El dinero ingresa a tu cuenta bancaria en los tiempos estándar de compensación.',
        tarjetasAggCta: 'Elegir plan Agregador',
        tarjetasGwRateValue: 'Base + 0,3%',
        tarjetasGwRateLabel: 'Comisión',
        tarjetasGwDesc: 'Liquidez inmediata. Recibe el dinero de tus ventas con tarjetas de forma instantánea.',
        tarjetasGwCta: 'Elegir plan Gateway',

        pseNote: 'Pagos directos desde cuentas bancarias vía PSE (Sujeto al monto).',
        pseAggRateValue: 'Tarifa Base',
        pseAggRateLabel: 'Por transacción aprobada',
        pseAggDesc: 'Recaudo centralizado por PSE. El dinero ingresa a tu cuenta bancaria en los tiempos estándar de compensación.',
        pseAggCta: 'Elegir plan Agregador',
        pseGwRateValue: 'Base + 0,3%',
        pseGwRateLabel: 'Por transacción aprobada',
        pseGwDesc: 'Liquidez inmediata. Recibe el dinero de tus ventas por PSE directamente en tu cuenta.',
        pseGwCta: 'Elegir plan Gateway',

        solutionsTitleHtml: 'Soluciones tecnológicas<br>diseñadas para escalar<br>tu negocio.',
        sol1Title: 'Seguridad Antifraude:',
        sol1Desc: 'Reduce el riesgo de fraude gracias a la conexión inmediata con entidades bancarias.',
        sol2Title: 'Mayor Conversión:',
        sol2Desc: 'Atrae nuevos segmentos y aumenta tus ventas al ofrecer múltiples opciones de pago.',
        sol3Title: 'Experiencia Ágil:',
        sol3Desc: 'Simplifica el proceso en línea para garantizar un pago rápido y sencillo.',
        sol4Title: 'Flexibilidad Total:',
        sol4Desc: 'Permite a tus clientes completar sus transacciones desde cualquier lugar y en cualquier momento.',
        solutionsCta: 'Crea tu cuenta',

        faqEyebrow: 'Preguntas frecuentes',
        faqHeadingHtml: 'Todo lo que necesitas saber para <strong>empezar a cobrar.</strong>',
        faq1Q: '¿Qué medios de pago podré aceptar en mi sitio web?',
        faq1A: 'Podrás recibir pagos a través de PSE y las principales franquicias de tarjetas de crédito y débito internacionales: Visa, Mastercard y American Express, todo desde una sola integración.',
        faq2Q: '¿Cuánto tiempo tarda en reflejarse el dinero de mis ventas?',
        faq2A: 'Depende del plan que elijas. Con el Plan Agregador el dinero ingresa a tu cuenta bancaria en los tiempos estándar de compensación; con el Plan Gateway cuentas con liquidez inmediata y los fondos se abonan al instante.',
        faq3Q: '¿Cómo funciona el botón de pagos para ventas online?',
        faq3A: 'Es una solución rápida que integras en tu sitio web o compartes con tus clientes para que seleccionen su medio de pago favorito y completen la compra de forma segura en pocos pasos, sin complicaciones.',
        faq4Q: '¿Qué tan seguros están los datos de mis clientes?',
        faq4A: 'Totalmente protegidos. Operamos bajo los más altos estándares de seguridad de la industria, con encriptación de datos, conexión directa con entidades bancarias y validación antifraude en tiempo real en cada transacción.',
        faq5Q: '¿Cómo es el proceso para implementarlo en mi página web?',
        faq5A: 'Es ágil y acompañado. Una vez activas tu cuenta con nuestro equipo, te entregamos la documentación y credenciales de integración para conectar la pasarela a tu tienda o plataforma en minutos, con soporte técnico disponible.',
        faq6Q: '¿Por qué elegir la Pasarela de Pago 101 Fintech?',
        faq6A: 'Porque combinas tarifas transparentes sin mensualidades, múltiples medios de pago en una sola integración, monitoreo en tiempo real y el respaldo de un equipo cercano disponible 24/7 para impulsar el crecimiento de tu negocio.',

        contactEyebrow: '¿Listo para transformar tu recaudo?',
        contactSubtitle: 'Nuestro equipo de expertos está disponible para ayudarte a integrar la solución de pagos perfecta para tu comercio.'
      },

      tramiApp: {
        subnavAria: 'Navegación interna de TramiApp Global',
        subnavInPerson: 'Venta Presencial',
        subnavOnline: 'Venta Online',
        subnavBreB: 'Bre-B',

        heroDesc: 'Haz de tu negocio un corresponsal digital y empieza a recibir todos los medios de pago.',
        heroMethodsTitle: 'Medios de Pago TramiApp',
        heroMethodQr: 'QR BRE-B',
        heroMethodCard: 'TARJETA',
        heroMethodCash: 'EFECTIVO',
        heroCta: 'Únete como comercio',

        highlightTitle: 'Tu recaudo, donde estés.',
        highlightDescHtml: 'Tecnología financiera ágil, segura y sin fricciones<br>para que nunca pierdas una venta.',

        inPersonTitleHtml: 'Venta presencial:<br>Datáfonos inteligentes',
        inPersonDescHtml: '<strong>Una solución portátil que combina la usabilidad de un smartphone con la seguridad de un datáfono.</strong> Moderniza tu negocio, facilita el recaudo y acepta pagos en cualquier momento y lugar.',
        inPersonBenefitsTitle: 'Beneficios',
        inPersonBen1: 'Dispositivos versátiles para recaudo en puntos físicos o a domicilio.',
        inPersonBen2: 'Transacciones blindadas bajo certificación de seguridad PCI – DSS.',
        inPersonBen3: 'Recibe pagos con todas las tarjetas (débito y crédito).',
        inPersonCta: 'Quiero mi datáfono',

        onlineTitleHtml: 'Ventas online:<br>Botón de pagos',
        onlineDesc: 'Implementa nuestro botón de pagos en tu sitio web y recauda el valor de tus ventas en línea. Una integración fácil y segura para que tus clientes paguen al instante.',
        onlineBenefitsTitle: 'Beneficios',
        onlineBen1: 'Abonos diarios a tu cuenta.',
        onlineBen2: 'Continúas con la misma comisión actual de tu banco.',
        onlineMethodsTitle: 'Medios de pago',
        onlineFranchisesTitle: 'Franquicias',
        onlineCta: 'Quiero mi botón de pagos',

        brandSlogan: 'Tu recaudo, donde estés.',
        brandCtaLineHtml: '¿Tienes dudas? <a href="#contacto" class="link-teal">Contáctanos</a> y un asesor resolverá todas tus inquietudes al instante.',

        brebSubtitle: 'Estándar de pagos inmediatos',
        brebDesc: 'Conecta a tu negocio con el ecosistema financiero nacional a través de transferencias instantáneas, seguras y sin fricciones.',
        breb1Title: 'Interoperabilidad Total',
        breb1Desc: 'Un único código QR permite recibir pagos desde cualquier banco o billetera digital.',
        breb2Title: 'Inclusión Financiera',
        breb2Desc: 'Facilita el pago de impuestos y servicios a los ciudadanos.',
        breb3Title: 'Liquidez Inmediata',
        breb3Desc: 'Los fondos y la conciliación se reflejan en tiempo real.',
        breb4Title: 'Integración Transversal',
        breb4Desc: 'Solución habilitada para operar de forma nativa en Datáfonos, TramiApp y Kioscos.',
        brebCta: 'Activa Bre-B',

        faqEyebrow: 'Preguntas frecuentes',
        faqHeadingHtml: 'Resuelve<br>tus <strong>dudas<br>sobre Bre-B.</strong>',
        faq1Q: '¿Qué es TramiApp Global y qué métodos de pago soporta?',
        faq1A: 'Es la solución integral que convierte tu negocio en un corresponsal digital. Te permite recaudar de forma ágil y segura mediante código QR Bre-B, tarjetas débito y crédito, y efectivo desde una sola plataforma.',
        faq2Q: '¿Qué ventajas ofrecen los datáfonos inteligentes para la venta presencial?',
        faq2A: 'Combinan la usabilidad de un smartphone con la seguridad de un datáfono certificado bajo estándares PCI-DSS. Son portátiles para cobrar en puntos físicos o a domicilio y aceptan todas las tarjetas débito y crédito.',
        faq3Q: '¿Cómo funciona el botón de pagos para ventas online?',
        faq3A: 'Se integra de manera rápida y segura en tu sitio web para que tus clientes paguen en línea al instante. Recibes abonos diarios directamente en tu cuenta y continúas con la misma comisión actual de tu banco.',
        faq4Q: '¿Qué plataformas y franquicias soporta el botón de pagos web?',
        faq4A: 'Soporta pagos a través de PSE y código QR, además de las principales franquicias internacionales: Visa, Mastercard, American Express y Diners Club.',
        faq5Q: '¿Qué es el estándar Bre-B?',
        faq5A: 'Es el sistema de pagos inmediatos impulsado por el Banco de la República que permite recibir transferencias instantáneas 24/7 desde cualquier banco o billetera digital usando un único código QR, con fondos y conciliación en tiempo real.',
        faq6Q: '¿Cuáles son los canales y horarios de atención al cliente de 101 Fintech?',
        faq6A: 'Contamos con atención cercana a través de nuestros canales digitales, WhatsApp, correo electrónico y líneas de soporte ubicadas en la sección de Contáctanos, disponibles para acompañarte en la activación y operación diaria de tu negocio.',
        faq7Q: '¿Cómo puedo activar Bre-B y los medios de pago en mi negocio?',
        faq7A: 'Solo debes comunicarte con nosotros a través de la sección de Contáctanos. Un asesor te guiará paso a paso para vincular tu comercio y habilitar Bre-B, datáfonos inteligentes o el botón de pagos sin trámites complejos.',

        contactEyebrow: '¿Listo para llevar tu recaudo al siguiente nivel?',
        contactSubtitle: 'Nuestro equipo está disponible para ayudarte a activar TramiApp Global, datáfonos inteligentes y Bre-B en tu comercio.'
      },

      about: {
        historyEyebrow: 'Nuestra historia',
        historyTitle: 'Simplificamos tu mundo financiero. Descubre soluciones de crédito, recaudo y pagos ágiles, seguras y sin fricciones.',
        historyDesc: 'Con más de 20 años de experiencia desarrollando tecnología, en 2019 creamos 101 Fintech para derrumbar las barreras del sistema tradicional. Diseñamos soluciones financieras innovadoras y sostenibles a través de alternativas de crédito no bancario, pensadas a la medida de cada persona y comercio.',

        endorsementTitle: 'Ofrecemos un servicio ágil, seguro y confiable para que avances a tu ritmo.',
        endorsementSubtitle: 'Con el respaldo del Banco Cooperativo Coopcentral, la franquicia VISA y nuestra autorización como agregadores de Credibanco.',

        metricsTitle: 'Nacimos de la tecnología para democratizar el crédito.',
        metricsListAria: 'Cifras clave de 101 Fintech',
        metricClientsLabel: 'Clientes',
        metricMerchantsLabel: 'Comercios',
        metricTransactionsLabel: 'Transacciones',

        teamIntroTitle: 'Nuestro equipo',
        teamIntroDesc: 'Somos un equipo multidisciplinario que combina experiencia tecnológica, rigor financiero y cercanía para crear soluciones simples que impulsan a personas y comercios.',
        teamTablistAria: 'Equipo directivo de 101 Fintech',

        team0Role: 'CEO',
        team0Bio: 'Ingeniero de sistemas y fundador de 101 Fintech, con 25 años de experiencia en tecnología y finanzas. Lidera la visión de una entidad ágil, cercana, innovadora y al alcance de todos los colombianos.',
        team0Quote: 'Creemos en el poder de la tecnología para transformar vidas.',

        team1Role: 'Directora de Operaciones (COO)',
        team1Bio: 'Administradora de empresas con amplia trayectoria en operaciones financieras y optimización de procesos digitales. Asegura que cada producto funcione con eficiencia, seguridad y excelencia en el servicio.',
        team1Quote: 'La verdadera innovación se nota cuando cada proceso resulta simple para el usuario.',

        team2Role: 'Directora Comercial',
        team2Bio: 'Especialista en desarrollo de negocios, alianzas estratégicas y expansión de soluciones fintech en Colombia. Conecta empresas, instituciones y comercios con herramientas de crédito y pago a la medida.',
        team2Quote: 'Crecemos cuando ayudamos a que cada aliado y cliente alcance sus metas.',

        team3Role: 'Director de Tecnología (CTO)',
        team3Bio: 'Ingeniero de software con más de 15 años diseñando arquitecturas escalables, pasarelas de pago y plataformas transaccionales de alta disponibilidad. Impulsa la evolución digital de todo el ecosistema 101 Fintech.',
        team3Quote: 'Construimos tecnología robusta y segura para simplificar las finanzas del día a día.',

        team4Role: 'Directora Financiera y de Riesgo',
        team4Bio: 'Economista con especialización en finanzas corporativas, modelos de crédito no bancario y gestión integral de riesgo. Garantiza la solidez, sostenibilidad y transparencia de cada línea de financiamiento.',
        team4Quote: 'El equilibrio entre análisis riguroso y cercanía nos permite decir sí a más personas.',

        team5Role: 'Director de Producto y Experiencia',
        team5Bio: 'Diseñador de productos digitales enfocado en usabilidad, investigación con usuarios y soluciones centradas en las personas. Transforma necesidades financieras complejas en experiencias intuitivas y sin fricciones.',
        team5Quote: 'Diseñamos cada interacción pensando en la tranquilidad y el tiempo de quienes confían en nosotros.',

        dnaTitle: 'Nuestro ADN: Pilares y Creencias',
        dna1Html: '<strong class="dna-lead">Somos transparentes.</strong> Te hablamos en un idioma simple y sin complicaciones y sobre todo SIN letra pequeña para ser claros contigo.',
        dna2Html: '<strong class="dna-lead">Somos tecnología.</strong> Revolucionamos la tecnología para que el dinero no te quite los pequeños momentos y placeres de la vida.',
        dna3Html: '<strong class="dna-lead">Somos creadores de realidades.</strong> Personas con un mismo propósito Co-crear un futuro juntos.',

        missionTitle: 'Misión',
        missionText: 'Facilitar el acceso a servicios financieros de manera ágil, transparente y segura a través de la tecnología, impulsando el progreso de las personas y el desarrollo económico de Colombia.',
        visionTitle: 'Visión 2028',
        visionText: 'Para el año 2028, ser reconocidos a nivel nacional como una Compañía de Financiamiento sólida y consolidada, referente por nuestra excelencia en crédito, atención cercana y educación financiera.',

        valuesTitle: 'Nuestros valores',
        value1: 'Innovación',
        value2: 'Integridad',
        value3: 'Enfoque en el cliente',
        value4: 'Respeto',
        value5: 'Compromiso',

        contactEyebrow: '¿Quieres conocer más sobre nosotros o ser nuestro aliado?',
        contactTitle: 'Hablemos',
        contactSubtitle: 'Escríbenos y construyamos juntos nuevas oportunidades.'
      },

      blog: {
        breadcrumbAria: 'Ruta de navegación',
        breadcrumbArticle: 'Artículo',
        backToBlog: '← Volver a Cultura Fintech',
        backNavAria: 'Volver al blog',
        sectionAria: 'Artículos de Cultura Fintech',

        art1Title: '¿Qué es una Fintech y en qué se diferencia de un banco tradicional?',
        art1Subtitle: 'Finanzas digitales explicadas en simple: menos papeleo, respuestas en minutos y cero letra pequeña.',
        art1Lead1: 'Si alguna vez pagaste un café desde tu celular, dividiste una cuenta con amigos en segundos o pediste un crédito sin hacer fila en una oficina, ya usaste una Fintech.',
        art1Lead2: 'Aunque la palabra suena técnica, su significado y la forma en que mejora tu relación con el dinero son mucho más simples de lo que parecen.',
        art1Meta: 'Conceptos clave · 2 min de lectura',
        art1H2_1: 'El significado en palabras simples',
        art1P1: 'La palabra Fintech viene de unir dos términos en inglés: Finance (finanzas) y Technology (tecnología). En pocas palabras, es una empresa que usa herramientas digitales para ofrecer servicios financieros de forma más rápida, transparente y económica que las entidades de toda la vida.',
        art1P2: 'No se trata solo de \'tener una app\'. Una verdadera Fintech nace en el mundo digital para eliminar el papeleo innecesario y poner el control de tu dinero directamente en tus manos, desde donde estés y a la hora que lo necesites.',
        art1H2_2: 'Fintech vs. Modelo Tradicional: las diferencias clave',
        art1P3: 'Para entender por qué cada vez más personas prefieren este modelo, basta con comparar cómo funciona cada uno en el día a día:',
        art1Th1: 'Aspecto',
        art1Th2: 'Modelo Tradicional',
        art1Th3: 'Modelo Fintech',
        art1Row1Col1: 'Atención y trámites',
        art1Row1Col2: 'Filas en sucursales, horarios limitados y formularios en papel.',
        art1Row1Col3: '100 % digital, disponible 24/7 desde tu celular o computador.',
        art1Row2Col1: 'Tiempos de respuesta',
        art1Row2Col2: 'Días o semanas para aprobar un producto o validar documentos.',
        art1Row2Col3: 'Minutos para abrir una cuenta, solicitar una tarjeta o simular un crédito.',
        art1Row3Col1: 'Costos ocultos',
        art1Row3Col2: 'Cuotas de manejo elevadas, cobros por transferencias y letra pequeña.',
        art1Row3Col3: 'Tarifas claras desde el inicio y muchos servicios sin costo de mantenimiento.',
        art1Row4Col1: 'Experiencia de uso',
        art1Row4Col2: 'Procesos rígidos pensados desde el banco hacia el cliente.',
        art1Row4Col3: 'Interfaces simples e intuitivas diseñadas alrededor de lo que realmente necesitas.',
        art1Row5Col1: 'Acceso',
        art1Row5Col2: 'Exige historiales largos y múltiples requisitos presenciales.',
        art1Row5Col3: 'Evalúa datos de forma inteligente para dar acceso rápido a más personas.',
        art1H2_3: 'Tres ventajas que notas desde el primer día',
        art1Li1Html: '<strong>Cero fricción:</strong> Olvídate de imprimir extractos, llevar fotocopias de tu cédula o pedir permiso en el trabajo para ir a una oficina. Todo ocurre en pocos pasos desde tu pantalla.',
        art1Li2Html: '<strong>Claridad total:</strong> Sabes exactamente cuánto pagas, qué tasa aplicas y cuál es el estado de tus movimientos en tiempo real, sin sorpresas al final del mes.',
        art1Li3Html: '<strong>Flexibilidad real:</strong> Tú decides cómo gestionar tus productos: activar o pausar tu tarjeta con un toque, elegir a cuántas cuotas diferir una compra o consultar tu cupo disponible al instante.',
        art1H2_4: 'El futuro financiero ya está en tu bolsillo',
        art1P4: 'Las Fintech no llegaron para complicar las finanzas, sino para quitarles el miedo y la burocracia.',
        art1Close1: 'En 101 Fintech creemos que manejar tu dinero debe ser tan natural como enviar un mensaje:',
        art1Close2: 'ágil, seguro y adaptado a tu ritmo de vida.',

        art2Title: '¿Cómo funciona una tarjeta de crédito y cómo usarla a tu favor?',
        art2Excerpt: 'Entiende de forma sencilla cómo se calcula tu cupo, qué significan las fechas de corte y pago, y cómo sacarle el máximo provecho a tu tarjeta física y compras en línea desde un solo lugar.',
        art2Lead1: 'Tener una tarjeta de crédito no significa tener dinero extra gratis, sino contar con un respaldo financiero flexible que te permite comprar hoy y organizar tus pagos según tu flujo de caja.',
        art2Lead2: 'Cuando entiendes las reglas básicas del juego, pasa de ser un dolor de cabeza a convertirse en tu mejor aliada para construir historial crediticio y manejar imprevistos.',
        art2Meta: 'Guías prácticas · 3 min de lectura',
        art2H2_1: 'Los 4 conceptos que debes dominar',
        art2P1: 'Para usar tu tarjeta con total tranquilidad, solo necesitas tener claros cuatro elementos que ves cada mes en tu aplicación o Sucursal Virtual:',
        art2Li1Html: '<strong>Cupo asignado:</strong> Es el monto máximo que tienes disponible para gastar. A medida que haces compras, ese cupo disminuye; cuando pagas tu estado de cuenta, el cupo vuelve a liberarse.',
        art2Li2Html: '<strong>Fecha de corte:</strong> Es el día del mes en que se cierra el registro de tus compras recientes para generar tu extracto. Todo lo que compres después de esa fecha pasará al cobro del siguiente mes.',
        art2Li3Html: '<strong>Fecha límite de pago:</strong> Es el plazo máximo que tienes para pagar la cuota del mes sin generar intereses de mora ni afectar tu historial.',
        art2Li4Html: '<strong>Número de cuotas:</strong> Al comprar en un comercio o por internet, tú eliges en cuántos meses quieres dividir el pago.',
        art2H2_2: 'Compras físicas y por internet: control total desde tu celular',
        art2P2: 'Hoy no necesitas hacer filas ni llamar a una línea telefónica para saber qué pasa con tu tarjeta. Aunque pagues con tu tarjeta física en establecimientos o ingreses los datos de tu Visa en tiendas en línea y suscripciones, toda la gestión ocurre en tiempo real desde tu cuenta digital:',
        art2Th1: 'Aspecto',
        art2Th2: 'Cómo funciona en 101 Fintech',
        art2Row1Col1: 'Compras presenciales',
        art2Row1Col2: 'Pagas con tu tarjeta física en millones de comercios dentro y fuera del país.',
        art2Row2Col1: 'Compras en línea',
        art2Row2Col2: 'Usas los datos de tu tarjeta para pagar plataformas, domicilios, tiquetes y suscripciones digitales.',
        art2Row3Col1: 'Seguridad al instante',
        art2Row3Col2: 'Si la pierdes o no la estás usando, puedes congelarla o activarla con un toque desde la plataforma.',
        art2Row4Col1: 'Movimientos en vivo',
        art2Row4Col2: 'Cada compra se refleja al momento para que siempre sepas cuánto llevas gastado y cuánto cupo te queda.',
        art2H2_3: 'Tres hábitos para usarla de forma inteligente',
        art2Ol1Html: '<span><strong>Aprovecha las compras a una cuota:</strong> Si difieres tus compras del día a día a 1 cuota y pagas el total antes de la fecha límite, financias tus gastos sin pagar intereses corrientes.</span>',
        art2Ol2Html: '<span><strong>Usa los avances solo para emergencias:</strong> Retirar efectivo con tu tarjeta de crédito suele generar intereses desde el primer día. Resérvalo únicamente para imprevistos reales.</span>',
        art2Ol3Html: '<span><strong>Revisa tus movimientos cada semana:</strong> Entrar un minuto a consultar tus consumos te ayuda a mantener el control de tu presupuesto y detectar cualquier cobro que no reconozcas.</span>',
        art2CloseTitle: 'El control está en tus manos',
        art2CloseText: 'Una buena tarjeta de crédito se adapta a tu ritmo: te da respaldo cuando lo necesitas, claridad en cada cobro y herramientas digitales para que tú decidas cómo y cuándo usarla.',

        art3Title: 'Fecha de corte vs. fecha límite de pago: la clave para organizar tu tarjeta',
        art3Excerpt: 'Aprende a diferenciar estas dos fechas con un ejemplo real y descubre cómo planear tus compras para tener más días de respiro antes de pagar tu extracto.',
        art3Lead1: 'Aprende a diferenciar estas dos fechas con un ejemplo real y descubre cómo planear tus compras para tener más días de respiro antes de pagar tu extracto.',
        art3Meta: 'Guías prácticas · 2 min de lectura',
        art3Intro: 'Cuando empiezas a usar una tarjeta de crédito, es muy común confundir la fecha de corte con la fecha límite de pago. Sin embargo, entender cómo se conectan estas dos fechas en el calendario te permite organizar mucho mejor tu presupuesto mensual y evitar recargos innecesarios.',
        art3H2_1: '¿Qué significa cada fecha?',
        art3Th1: 'Fecha',
        art3Th2: '¿Qué ocurre ese día?',
        art3Th3: '¿Qué debes hacer tú?',
        art3Row1Col1: 'Fecha de corte',
        art3Row1Col2: 'Se cierra el ciclo de compras del mes y se genera tu extracto (estado de cuenta).',
        art3Row1Col3: 'Nada ese día. Solo ten presente que lo que compres después de esta fecha pasará al cobro del mes siguiente.',
        art3Row2Col1: 'Fecha límite de pago',
        art3Row2Col2: 'Vence el plazo para pagar la cuota del extracto generado en el corte anterior.',
        art3Row2Col3: 'Realizar tu pago a tiempo desde la Sucursal Virtual o app para mantener tu historial impecable y evitar intereses de mora.',
        art3H2_2: 'Ejemplo práctico en el calendario',
        art3P1: 'Imagina que tu tarjeta de crédito tiene estas dos fechas fijas cada mes:',
        art3Li1Html: '<strong>Fecha de corte:</strong> día 15 de cada mes.',
        art3Li2Html: '<strong>Fecha límite de pago:</strong> día 5 del mes siguiente.',
        art3P2: 'Así se comportan dos compras hechas con solo dos días de diferencia:',
        art3ScenATitle: 'Escenario A — Compras el 14 de marzo (antes del corte):',
        art3ScenAText: 'Esa compra entra en el extracto que cierra el 15 de marzo. Deberás pagarla a más tardar el 5 de abril. Tienes unos 22 días entre la compra y el pago.',
        art3ScenBTitle: 'Escenario B — Compras el 16 de marzo (un día después del corte):',
        art3ScenBText: 'Como el ciclo de marzo ya cerró, esta compra entra en el siguiente extracto (el que cierra el 15 de abril) y la pagarás hasta el 5 de mayo. Tienes hasta 50 días para pagarla sin intereses si la diferiste a una cuota.',
        art3TipTitle: 'El truco de oro para aprovechar tu ciclo',
        art3TipHtml: '<strong>Compra justo después de tu fecha de corte:</strong> Si planeas hacer una compra grande —como un electrodoméstico, tiquetes o el mercado del mes— y esperas un par de días a que pase tu fecha de corte, ganas casi un mes adicional de plazo antes de tener que desembolsar el dinero.',
        art3CloseTitle: 'Ten tus fechas siempre a la vista',
        art3CloseText: 'En 101 Fintech puedes consultar tu fecha de corte, tu fecha límite de pago y el valor exacto de tu cuota en cualquier momento desde tu plataforma digital, para que siempre tengas el control de tu dinero sin sorpresas.',

        art4Title: '¿Qué es Bre-B y cómo cambiará tus transferencias en Colombia?',
        art4Excerpt: 'Conoce el sistema de pagos inmediatos del Banco de la República que permite enviar y recibir dinero entre cualquier entidad en segundos, usando solo tu celular, correo o cédula.',
        art4Lead1: 'Conoce el sistema de pagos inmediatos del Banco de la República que permite enviar y recibir dinero entre cualquier entidad en segundos, usando solo tu celular, correo o cédula.',
        art4Meta: 'Tendencias y pagos · 2 min de lectura',
        art4Intro1: 'Hasta hace poco, enviar dinero entre diferentes bancos o billeteras en Colombia significaba esperar horas, hacer transferencias solo en días hábiles o pedir números de cuenta largos y difíciles de recordar.',
        art4Intro2: 'Con Bre-B, el sistema de pagos inmediatos impulsado por el Banco de la República, mover tu dinero es tan rápido y sencillo como enviar un mensaje de texto, sin importar en qué entidad financiera esté cada persona.',
        art4H2_1: '¿Cómo funciona en palabras simples?',
        art4P1: 'Bre-B conecta a bancos, cooperativas y Fintech en una misma autopista digital para que las transferencias ocurran en tiempo real (24/7), incluidos fines de semana y festivos.',
        art4P2: 'En lugar de compartir el número de cuenta y el tipo de producto, solo necesitas registrar y usar una Llave: un dato fácil de recordar que vinculas a tu cuenta para recibir dinero al instante.',
        art4H2_2: '¿Qué datos puedes usar como Llave?',
        art4P3: 'Tú eliges cuál dato quieres asociar a tu cuenta para que te envíen dinero sin complicaciones:',
        art4Li1Html: '<strong>Número de celular:</strong> Ideal para recibir pagos de amigos, familiares o clientes en segundos.',
        art4Li2Html: '<strong>Número de cédula:</strong> Práctico para pagos formales o transferencias recurrentes.',
        art4Li3Html: '<strong>Correo electrónico:</strong> Útil si prefieres no compartir tu teléfono personal.',
        art4Li4Html: '<strong>Llave alfanumérica:</strong> Un código corto generado por tu entidad si buscas mayor privacidad.',
        art4H2_3: 'Antes vs. Con Bre-B: lo que cambia en tu día a día',
        art4Th1: 'Aspecto',
        art4Th2: 'Transferencias tradicionales',
        art4Th3: 'Pagos con Bre-B',
        art4Row1Col1: 'Tiempo de llegada',
        art4Row1Col2: 'Horas o hasta el siguiente día hábil entre entidades distintas.',
        art4Row1Col3: 'Segundos, las 24 horas del día, todos los días del año.',
        art4Row2Col1: 'Datos necesarios',
        art4Row2Col2: 'Nombre completo, cédula, entidad, tipo y número de cuenta.',
        art4Row2Col3: 'Solo una Llave (celular, cédula, correo o código) o escanear un QR.',
        art4Row3Col1: 'Comercios y pagos',
        art4Row3Col2: 'Uso de efectivo o datáfonos con procesos más lentos.',
        art4Row3Col3: 'Pagos inmediatos desde el celular mediante código QR interoperable.',
        art4Row4Col1: 'Experiencia',
        art4Row4Col2: 'Cada aplicación funciona de forma aislada.',
        art4Row4Col3: 'Todas las entidades hablan el mismo idioma financiero.',
        art4H2_4: 'Tres claves de seguridad para usarlo con tranquilidad',
        art4Ol1Html: '<span><strong>Verifica el nombre antes de confirmar:</strong> Al ingresar una Llave o escanear un QR, la plataforma siempre te mostrará las iniciales o el nombre del destinatario antes de enviar el dinero.</span>',
        art4Ol2Html: '<span><strong>Una misma Llave no se repite:</strong> Cada Llave se vincula a una sola cuenta a la vez, aunque puedes cambiarla de entidad cuando lo necesites desde tu aplicación.</span>',
        art4Ol3Html: '<span><strong>Nunca compartas claves ni códigos:</strong> Para recibir dinero por Bre-B, nadie necesita tu contraseña ni códigos de verificación; solo tu Llave pública.</span>',
        art4CloseTitle: 'Un ecosistema más ágil y conectado',
        art4CloseText: 'La llegada de Bre-B marca un antes y un después en la forma en que los colombianos pagamos y transferimos dinero: menos efectivo en la calle, cero esperas innecesarias y total libertad para mover tu plata desde un solo lugar.'
      },

      applyForm: {
        brandLinkAria: '101 Fintech - Inicio',
        breadcrumbAria: 'Ruta de navegación',
        breadcrumbCurrent: 'Pide tu tarjeta',
        pageTitle: 'Tu tarjeta, a un paso.',
        pageSubtitle: 'Completa tus datos y solicita tu tarjeta 101 Fintech en minutos.',

        labelFirstName: 'Nombres completos',
        placeholderFirstName: '(ej: María Camila)',
        labelLastName: 'Apellidos completos',
        placeholderLastName: '(ej: Pérez Gómez)',
        labelId: 'Identificación',
        placeholderId: '(ej: 72.888.970)',
        labelPhone: 'Teléfono',
        placeholderPhone: '(ej: 300 123 4567)',
        labelEmail: 'Correo',
        placeholderEmail: '(ej: nombre@correo.com)',
        labelAddress: 'Dirección Completa',
        placeholderAddress: '(ej: Cra 64 # 25A Sur-48. Edificio Mirador, Piso 4...)',
        labelDepartment: 'Departamento',
        selectDepartmentPlaceholder: 'Seleccione un departamento',
        labelMunicipality: 'Municipio',
        selectMunicipalityPlaceholder: 'Seleccione un municipio',
        labelNeighborhood: 'Barrio',
        placeholderNeighborhood: '(ej: Conquistadores)',

        labelHeardFrom: '¿Cómo te enteraste?',
        selectOptionPlaceholder: 'Seleccione una opción',
        optFamily: 'Un familiar.',
        optAcquaintance: 'Un conocido.',
        optSocialMedia: 'Redes sociales.',
        optWebsite: 'Portal web 101 Fintech.',
        optOther: 'Otro.',

        labelOccupation: 'Ocupación',
        optEmployee: 'Empleado',
        optSelfEmployed: 'Independiente',

        labelEconomicActivity: 'Ocupación o actividad económica',
        optMerchant: 'Comerciante',
        optFreelancer: 'Profesional independiente / Prestación de servicios',
        optDriver: 'Transportador',
        optAgriculture: 'Agropecuario',
        optInvestor: 'Rentista de capital',
        optOtherActivity: 'Otra actividad',

        docsGuide: 'Subir los documentos solicitados según la ocupación seleccionada',
        docIdLabel: 'Adjunta tu cédula de ciudadanía',
        docIdRemoveAria: 'Quitar archivo de cédula de ciudadanía',
        docLaborLabel: 'Adjunta tu certificado laboral',
        docIncomeLabel: 'Adjunta tu certificado de ingresos mensuales',
        docSupportAria: 'Adjunta el documento soporte requerido',
        docSupportRemoveAria: 'Quitar archivo soporte',
        fileFallbackPlaceholder: 'Adjunta tu archivo',
        fileStatusEmpty: 'Ningún archivo seleccionado',
        fileStatusLoaded: 'Archivo cargado correctamente',

        labelComments: 'Comentarios (Opcional)',
        placeholderComments: 'Escribe aquí cualquier observación o comentario adicional sobre tu solicitud...',

        legalGuide: 'Puedes hacer clic en cada documento para consultarlo antes de aceptarlo.',
        legalReadAcceptPrefix: 'He leído y acepto la',
        legalDataLink: 'Autorización para el tratamiento de datos personales',
        legalDataSuffix: 'de 101 Fintech S.A.S.',
        legalBureausLink: 'Autorización de consulta y reporte ante centrales de riesgo.',

        legalModalDefaultTitle: 'Documento Legal',
        legalModalCloseAria: 'Cerrar ventana',
        legalModalClose: 'Cerrar',
        legalModalAccept: 'He leído y acepto',

        legalModalDataTitle: 'Autorización para el Tratamiento de Datos Personales',
        legalModalDataHtml: '<h3>1. Responsable del Tratamiento</h3><p>En cumplimiento de lo dispuesto en la Ley 1581 de 2012, el Decreto 1377 de 2013 y demás normas concordantes sobre Protección de Datos Personales en Colombia, autorizo de manera libre, previa, expresa, voluntaria e informada a <strong>101 Fintech S.A.S.</strong>, en calidad de Responsable del Tratamiento, para recolectar, almacenar, usar, circular, suprimir, actualizar, transmitir y/o transferir mis datos personales suministrados a través del presente formulario.</p><h3>2. Finalidades del Tratamiento</h3><p>Los datos personales recolectados serán tratados para las siguientes finalidades:</p><ul><li>Gestionar, estudiar, evaluar y tramitar la solicitud de la Tarjeta de Crédito 101 Fintech y demás productos o servicios financieros ofrecidos por la compañía o sus aliados estratégicos.</li><li>Verificar la identidad del solicitante, validar los documentos adjuntos y prevenir riesgos de fraude, suplantación o lavado de activos (SARLAFT).</li><li>Contactar al titular por vía telefónica, correo electrónico, mensajes de texto (SMS), WhatsApp o canales digitales sobre el estado de su solicitud, notificaciones transaccionales y gestión de cobranza.</li><li>Cumplir obligaciones legales, contractuales y regulatorias ante autoridades administrativas y judiciales competentes.</li></ul><h3>3. Derechos del Titular</h3><p>Como titular de los datos personales, conozco que me asisten los derechos a conocer, actualizar, rectificar y solicitar la supresión de mis datos, así como revocar esta autorización cuando no exista deber legal o contractual de permanecer en la base de datos, comunicándome a través de los canales oficiales de atención de 101 Fintech S.A.S.</p>',

        legalModalBureausTitle: 'Autorización de Consulta y Reporte ante Centrales de Riesgo',
        legalModalBureausHtml: '<h3>1. Alcance de la Autorización</h3><p>De conformidad con la Ley Estatutaria 1266 de 2008 (Habeas Data Financiero), la Ley 2157 de 2021 y demás disposiciones vigentes, autorizo de manera expresa e irrevocable a <strong>101 Fintech S.A.S.</strong>, o a quien represente sus derechos u ostente en el futuro la calidad de acreedor, para consultar, solicitar, suministrar, reportar, procesar y divulgar toda la información referente a mi comportamiento financiero, crediticio, comercial y de servicios.</p><h3>2. Operadores de Información</h3><p>Esta autorización faculta a 101 Fintech S.A.S. para realizar consultas y reportes ante los operadores de información financiera y centrales de riesgo legalmente constituidos en Colombia, tales como <strong>DataCrédito Experian</strong>, <strong>TransUnion (CIFIN)</strong> y cualquier otra entidad que administre bases de datos con fines crediticios y de evaluación de riesgo.</p><h3>3. Finalidad de la Consulta y Reporte</h3><ul><li>Analizar la viabilidad financiera, capacidad de endeudamiento y perfil de riesgo crediticio para la aprobación y otorgamiento de la Tarjeta de Crédito 101 Fintech.</li><li>Realizar actualizaciones periódicas de cupo, seguimiento de cartera y reporte positivo o negativo sobre el cumplimiento oportuno o mora de las obligaciones adquiridas.</li><li>Conservar la información histórica conforme a los términos de permanencia establecidos por la ley colombiana.</li></ul><p>Declaro que la información suministrada en esta solicitud es veraz, completa y verificable.</p>',

        submitBtn: 'Enviar Solicitud',
        confirmTitle: '¡Solicitud recibida con éxito!',
        confirmSubtitleHtml: 'Gracias por confiar en <strong>101 Fintech</strong>. Hemos registrado tus datos y documentos correctamente. Nuestro equipo validará tu información y se comunicará contigo muy pronto.',
        confirmBackHome: 'Volver al inicio',
        confirmNewRequest: 'Realizar otra solicitud',

        summaryFilingNumber: 'Número de radicado',
        summaryApplicant: 'Solicitante',
        summaryId: 'Identificación',
        summaryEmail: 'Correo electrónico',
        summaryLocation: 'Ubicación',
        summaryOccupation: 'Ocupación',

        errFirstName: 'Ingresa un nombre válido (solo letras, mínimo 2 caracteres).',
        errLastName: 'Ingresa un apellido válido (solo letras, mínimo 2 caracteres).',
        errId: 'Ingresa un número de identificación válido (entre 6 y 10 dígitos).',
        errPhone: 'Ingresa un número de celular válido de 10 dígitos (ej: 3001234567).',
        errEmail: 'Ingresa un correo electrónico válido (ej: nombre@correo.com).',
        errAddress: 'Ingresa una dirección completa válida (mínimo 8 caracteres).',
        errDepartment: 'Selecciona un departamento.',
        errMunicipality: 'Selecciona un municipio.',
        errNeighborhood: 'Ingresa un nombre de barrio válido.',
        errHeardFrom: 'Selecciona cómo te enteraste de nosotros.',
        errOccupation: 'Selecciona tu ocupación.',
        errEconomicActivity: 'Selecciona tu actividad económica.',
        errFileInvalid: 'Formato o peso no válido. Usa PDF, JPG o PNG de máximo 5 MB.',
        errFileRequired: 'Adjunta este documento obligatorio (PDF, JPG o PNG, máx. 5 MB).',
        errCheckboxRequired: 'Debes aceptar esta autorización para continuar.',
        errGlobalAlert: 'Por favor revisa y corrige los campos marcados en rojo antes de enviar tu solicitud.'
      }
    },

    en: {
      pageTitle: {
        home: '101 Fintech | The Credit Card with $0 Annual Fee',
        creditCard: 'Credit Card | 101 Fintech - More Than a Card',
        paymentGateway: 'Payment Gateway | 101 Fintech - Accept Online Payments 24/7',
        tramiApp: 'TramiApp Global | 101 Fintech - Digital Correspondent & Payment Methods',
        about: 'About Us | 101 Fintech - Simplifying Your Financial World',
        blog: 'Fintech Culture | 101 Fintech - Digital Finance Made Simple',
        article1: 'What Is a Fintech and How Does It Differ from a Traditional Bank? | Fintech Culture - 101 Fintech',
        article2: 'How Does a Credit Card Work and How Can You Use It to Your Advantage? | Fintech Culture - 101 Fintech',
        article3: 'Statement Closing Date vs. Payment Due Date: The Key to Managing Your Card | Fintech Culture - 101 Fintech',
        article4: 'What Is Bre-B and How Will It Transform Your Transfers in Colombia? | Fintech Culture - 101 Fintech',
        applyForm: 'Apply for Your Card | 101 Fintech'
      },

      nav: {
        home: 'Home',
        products: 'Products',
        about: 'About Us',
        culture: 'Fintech Culture',
        contact: 'Contact Us',
        simulate: 'Simulate Payment',
        orderCard: 'Apply for 101 Card',
        login: 'Sign In',
        changeLangAria: 'Change language',
        openMenuAria: 'Open navigation menu',
        mainNavAria: 'Main navigation'
      },

      dropdown: {
        cardTitle: '101 Credit Card',
        cardDesc: '$0 annual fee for life, contactless payments, and Visa benefits.',
        gatewayTitle: 'Payment Gateway',
        gatewayDesc: 'Accept online payments 24/7 with PSE and cards, fast and secure.',
        tramiappTitle: 'TramiApp Global',
        tramiappDesc: 'Turn your business into a collection point for taxes, fines, and utilities.',
        simulatorTitle: 'Card Simulator',
        simulatorDesc: 'Calculate installments for purchases or cash advances with no hidden fees.',
        personalPortalTitle: 'Personal Portal',
        personalPortalDesc: 'Manage your card and loans',
        businessPortalTitle: 'Business Portal',
        businessPortalDesc: 'Payroll and corporate transfers',
        notClientPrompt: 'Not a customer yet? <a href="#solicitar">Sign up</a>',
        notClientPrefix: 'Not a customer yet?',
        registerLink: 'Sign up'
      },

      widgets: {
        payCard: 'Pay Your Card',
        payCardAria: 'Pay Your Card',
        requestCardHtml: 'Apply for<br>Your Card',
        requestCardAria: 'Apply for Your Card',
        scrollTopAria: 'Back to top',
        whatsappAria: 'Chat on WhatsApp'
      },

      modalApp: {
        closeAria: 'Close window',
        tagline: 'Official app available for iOS and Android.',
        heading: 'Your money in one tap',
        description: 'Fast, secure access with the peace of mind of having your money always available.',
        ctaTitle: 'Download it now'
      },

      popupPremio: {
        closeAria: 'Close modal',
        tag: '2026 RECOGNITION',
        titleHtml: 'We are Google Workspace<br class="popup-premio-br-desktop"> Partner of the Year!',
        descriptionHtml: 'Awarded at <strong>Cloudverse&nbsp;2026</strong> for driving the digital transformation of our clients.',
        grantorTag: 'Awarded by:',
        footerText: 'Thank you for being part of this achievement!'
      },

      homeHero: {
        slide1TitleHtml: '<span class="title-block">The credit</span><span class="title-block">card</span>',
        slide1Subtitle: 'Your free pass to everything you want,',
        slide1HighlightHtml: '<strong>$0 annual fee</strong>',
        slide1Cta: 'Apply now',

        slide4TitleHtml: '<span class="title-block">Total control</span><span class="title-block">on your phone</span>',
        slide4Subtitle: 'Real-time alerts, instant freeze and unfreeze,',
        slide4HighlightHtml: '<strong>Next-generation biometric security</strong>',
        slide4Cta: 'Discover the App',

        slide6Title: 'Every payment method in one place.',
        slide6Subtitle: 'Accept cards, QR codes, and the new Bre-B standard. Grow your business with a single app.',
        slide6Cta: 'Discover TramiApp',

        slide7TitleHtml: '<span class="title-block">Payment</span><span class="title-block">Gateway</span>',
        slide7Subtitle: 'Integrate our gateway in minutes. Fast, secure checkout so your customers can pay instantly.',
        slide7Cta: 'Integrate Gateway',

        slide8Eyebrow: '2026 RECOGNITION',
        slide8TitleHtml: 'We are Google Workspace<br>Partner of the Year!',
        slide8DescHtml: 'Awarded at <strong>Cloudverse 2026</strong> for driving the digital transformation of our clients.',
        slide8GrantedBy: 'Awarded by:',
        slide8Thanks: 'Thank you for being part of this achievement!',

        prevAria: 'Previous banner',
        nextAria: 'Next banner',
        pauseAria: 'Pause autoplay',
        playAria: 'Resume autoplay'
      },

      homeCards: {
        badge: '101 Solutions',
        title: 'Finance designed for your freedom',
        description: 'Forget fine print and bank lines. Access transparent tools built to help you reach your goals.',

        card1Title: 'Credit Card',
        card1Desc: 'Your physical and virtual credit card with international contactless technology and $0 annual fee.',
        card1Feat1: 'No hidden fees',
        card1Feat2: 'International purchases with no surcharges',
        card1Feat3: 'Total control from your smartphone',
        card1Cta: 'Apply now',

        card2Title: 'TramiApp Global',
        card2Desc: 'Send, receive, and manage money internationally with speed, security, and transparent rates.',
        card2Feat1: 'Instant global transfers',
        card2Feat2: 'Real exchange rates with no surprises',
        card2Feat3: 'Accept payments in multiple currencies',
        card2Cta: 'Explore TramiApp',

        card3Title: 'Payment Gateway',
        card3Desc: 'Accept online payments in your business with multiple methods, fast settlement, and top anti-fraud protection.',
        card3Feat1: 'Fast integration on web and apps',
        card3Feat2: 'Accepts cards, PSE, and digital wallets',
        card3Feat3: 'Payment links with no website required',
        card3Cta: 'Learn more'
      },

      homeEditorial: {
        tcTitle: 'Credit Card',
        tcSubtitleHtml: 'The only card that gives you more<br class="tc-br-desktop"> and never takes away',
        tcBen1Title: 'Fair rates',
        tcBen1Desc: 'One of the lowest interest rates on the market.',
        tcBen2Title: 'Worldwide acceptance',
        tcBen2Desc: 'Shop online or in physical stores across Colombia and worldwide.',
        tcBen3Title: 'Fast PSE payments',
        tcBen3Desc: 'Make payments and purchases seamlessly via PSE.',
        tcBen4Title: 'Control and security',
        tcBen4Desc: 'Freeze and lock your card anytime from the app.',
        tcCta: 'Learn more',

        tramiLead: 'Now any business can become a collection agent to process tax payments, traffic fines, and utility bills.',
        tramiDesc: 'Thousands of merchants already accept these transactions directly from a POS terminal or smartphone.',
        tramiCta: 'Discover TramiApp',

        pasarelaTitleHtml: '101 Fintech<br>Payment Gateway',
        pasarelaDesc: 'Easy to implement and use, integrating the leading electronic payment methods on the market. Plus, gain valuable customer insights to spot business opportunities and optimize decisions.',
        pasarelaHighlight: 'We offer payment collection via PSE and credit cards.',
        pasarelaMethodCardsHtml: 'Credit<br>cards',
        pasarelaCta: 'Learn more',

        alliesTitle: 'Our Partners',
        alliesDesc: 'We operate with the backing of world-leading brands to ensure every single transaction is 100% secure.',

        faqEyebrow: 'Frequently Asked Questions',
        faqTitle: 'Everything you need to know about 101 Fintech.',
        faq1Q: '1. What is a Fintech?',
        faq1A: 'It is a financial technology company that uses digital innovation to deliver faster, more accessible, transparent, and secure financial services than traditional banks, tailored to real people and businesses.',
        faq2Q: '2. What solutions does 101 Fintech offer?',
        faq2A: 'We offer a complete financial ecosystem including our $0-annual-fee Visa Credit Card, our Payment Gateway for online collection via PSE and cards, and TramiApp Global, which turns any store into a payment point for taxes, fines, and utilities.',
        faq3Q: '3. Do I need a large company to use the Payment Gateway?',
        faq3A: 'No. Our payment gateway is designed to fit both growing entrepreneurs and large enterprises, with quick, simple integration and no complex requirements to start accepting online payments.',
        faq4Q: '4. Does the 101 Fintech Credit Card have an annual fee?',
        faq4A: 'No—it has a $0 annual fee forever with no hidden conditions. You also get one of the lowest interest rates on the market, worldwide acceptance online and in-store, and full card control from the app.',
        faq5Q: '5. Is it safe to make transactions with you?',
        faq5A: 'Completely safe. We operate under strict international encryption and data protection standards, backed directly by leading financial and technology partners including Visa, Credibanco, Banco Cooperativo Coopcentral, and Tigo Une.',
        faq6Q: '6. How can I get personalized assistance?',
        faq6A: 'You can reach out to us via our contact channels at the bottom of this page or message us digitally. One of our specialists will guide you step by step based on the product or solution you need.'
      },

      simulator: {
        badge: 'Full Transparency',
        title: 'Credit Card Simulator',
        subtitle: 'Adjust the amount and term you need for credit card purchases or cash advances. No commitment and no impact on your credit score.',
        transactionTypeLabel: 'Transaction Type',
        transactionTypeAria: 'Transaction Type',
        optionPlaceholder: 'Select an option',
        optionNational: 'Domestic Purchase',
        optionInternational: 'International Purchase',
        optionAdvance: 'Cash Advance',
        amountLabel: 'How much do you need?',
        amountAria: 'Exact amount',
        amountSliderAria: 'Amount slider',
        termLabel: 'How many months to repay?',
        termMin: '1 month',
        termMax: '60 months',
        monthSingular: 'month',
        monthPlural: 'months',
        calculateBtn: 'Calculate payment',
        disclaimer: '* Approximate values for illustrative purposes. Fixed 19.9% EAR rate with debtor life insurance ($780/month per million COP).',

        cardMonthlyLabel: 'TOTAL MONTHLY PAYMENT',
        cardMonthlySub: 'Principal + Interest + Insurance',
        cardTotalLabel: 'TOTAL TO PAY',
        cardTotalSub: 'Over the full term',
        cardInterestLabel: 'TOTAL INTEREST',
        cardInterestSub: 'Projected interest',
        cardInsuranceLabel: 'TOTAL INSURANCE',
        cardInsuranceSub: '$ 3.900 / month (Debtor Life)',
        cardAtmLabel: 'ATM FEE (PER WITHDRAWAL)',
        cardAtmSub: 'No usage fee',
        cardAnnualRateLabel: 'EFFECTIVE ANNUAL RATE',
        cardAnnualRateSuffix: 'EAR',
        cardMonthlyRatePrefix: 'Monthly Rate',
        cardMonthlyRateSuffix: '',
        cardHandlingLabel: 'ANNUAL FEE',
        cardHandlingSub: 'Free for life',

        amortTitle: 'Amortization Schedule',
        amortBadgeSingular: 'Projected installment',
        amortBadgePlural: 'Projected installments',
        colQuota: '# Inst.',
        colPayment: 'Payment',
        colInterest: 'Interest',
        colPrincipal: 'Principal',
        colHandling: 'Annual Fee',
        colInsurance: 'Insurance',
        colBalance: 'Balance',
        scrollHint: 'Swipe table',
        scrollLeftAria: 'Scroll table left',
        scrollRightAria: 'Scroll table right',
        showAllPrefix: 'Show all installments',
        showLess: 'Show fewer installments',
        applyCta: 'Apply for this credit →'
      },

      contact: {
        eyebrow: 'We are one click away',
        title: 'Contact Us',
        subtitle: 'Whether you need support or want to start a new project with us, we are here to listen.',
        emailTitle: 'Email Us',
        emailText: 'Send us an email at:',
        chatTitle: 'Chat With Us',
        chatText: 'Message us on WhatsApp:',
        callTitle: 'Call Us',
        callText: 'Our support lines:',
        followTitle: 'Follow Us',
        followText: 'Connect with us on social media:'
      },

      footer: {
        contactTitle: 'Contact Us',
        customerService: 'Customer Support',
        phoneLabel: 'Phone (604) 5606111',
        mobileLabel: 'Mobile +57 301 776 7542',
        scheduleHtml: 'Hours: Monday to Friday:<br>8:00 a.m. to 5:30 p.m.',
        followTitle: 'Follow Us',

        companyTitle: 'Company',
        aboutUs: 'About Us',
        faq: 'Frequently Asked Questions',
        merchants: 'Merchants',

        productsTitle: 'Products',
        creditCard: 'Credit Card',
        tramiapp: 'TramiApp Global',
        paymentGateway: 'Payment Gateway',

        transparencyTitle: 'Transparency',
        dataPolicyCard: 'Credit Card Data Policy',
        dataPolicyGateway: 'Payment Gateway Data Policy',
        dataClaims: 'Data Inquiries & Claims',
        termsOfUse: 'Terms of Use',
        privacyNotice: 'Privacy Notice',
        rates: 'Rates & Fees',
        sarlaftHtml: 'SARLAFT Policy<br><span class="footer-sarlaft-date">(Published: 07/14/2026)</span>',

        downloadApp: 'Download the App',
        copyright: '© 2026 101 Fintech S.A.S. All rights reserved.'
      },

      creditCard: {
        subnavAria: 'Credit card internal navigation',
        subnavBenefits: '101 Fintech Benefits',
        subnavRequirements: 'Requirements',
        subnavApp: 'Download the App',
        subnavVisa: 'Visa Benefits',
        subnavTravel: 'Travel Notice',

        heroTitleHtml: '<span class="title-line">More than</span><span class="title-line">a card</span>',
        heroSubtitle: 'Full control over your purchases, at your own pace and with no hidden fees.',
        heroCta: 'Apply now',

        benefitsEyebrow: '101 Fintech Benefits',
        benefitsTitleHtml: '<span class="title-block">No hassle, no hidden costs.</span><span class="title-block">You are in control.</span>',
        benefitsSubtitle: 'The 101 Fintech Credit Card packs standout benefits that make it truly unique in the market. Here is what you get:',

        ben1Value: 'Low Rate',
        ben1Tag: 'PREFERENTIAL INTEREST',
        ben1Desc: 'One of the lowest interest rates across the entire financial market.',
        ben2Value: '100% Digital',
        ben2Tag: 'NO PAPERWORK OR LINES',
        ben2Desc: 'Apply in minutes from your phone and start using it right away.',
        ben3Value: 'VISA',
        ben3Tag: 'GLOBAL ACCEPTANCE',
        ben3Desc: 'Accepted at millions of physical and online stores worldwide.',
        ben4Value: '$0 Issuance',
        ben4Tag: 'FREE DELIVERY',
        ben4Desc: 'We never charge to issue or ship your physical card.',
        ben5Value: '24/7',
        ben5Tag: 'WHATSAPP SUPPORT',
        ben5Desc: 'Personalized human assistance just one click away.',

        featuredTitleHtml: '<span class="title-block">$0 annual fee,</span><span class="title-block">forever.</span>',
        featuredDesc: 'No time limits and no minimum spending requirements.',

        reqEyebrow: 'Requirements',
        reqTitle: 'Zero hassle, here is how it works',
        reqCard1TitleHtml: '<span class="title-block">Minimum</span><span class="title-block">requirements</span>',
        reqCard1Tag: 'The essentials to apply',
        reqCard1Item1: 'Be a Colombian citizen of legal age.',
        reqCard1Item2: 'Have no negative reports in credit bureaus.',
        reqCard1Cta: 'Learn more',
        reqCard1CtaAria: 'Learn more about requirements',
        reqCard2TitleHtml: '<span class="title-block">Apply in</span><span class="title-block">5 steps</span>',
        reqCard2Desc: 'A 100% digital, fast, and paperless application process.',
        reqCard2Cta: 'Apply for your card',
        reqCard2CtaAria: 'Apply for your credit card',
        reqPrevAria: 'Previous card',
        reqNextAria: 'Next card',

        appEyebrow: 'Our App',
        appTitleHtml: 'Your purchases,<br>your terms.',
        appText1: 'Manage everything from the app and choose how to pay, in up to 60 installments.',
        appText2: 'Sign in instantly with your fingerprint. We make managing your money safe and effortless.',
        appStoresTitle: 'Download the App',

        visaTitleHtml: '<span class="title-regular">Backed by the </span><strong class="title-bold">Visa network worldwide</strong>',
        visaSubtitle: 'Your 101 Fintech card carries international Platinum status, giving you premium assistance and insurance wherever you go.',
        visa1Title: 'Rappi Prime',
        visa1Line1: 'Express deliveries and full entertainment',
        visa1Line2: '2 months free.',
        visa2Title: 'Disney+',
        visa2Line1: 'Your favorite series in one click.',
        visa2Line2: '2 months free.',
        visa3TitleHtml: 'Medical<br>Assistance',
        visa3Desc: 'Medical coverage and assistance for you and your family on every international trip.',
        visa4TitleHtml: 'Purchase<br>Protection',
        visa4Desc: 'Protection against accidental damage or theft on purchases made with your Visa Platinum card.',
        visaPortalLabel: 'Explore the full catalog at',
        visaContactHtml: 'Have questions about your credit card? <a href="index.html#contacto" class="beneficios-visa-contact-link">Contact us</a> and an advisor will answer them right away.',

        faqEyebrow: 'Frequently Asked Questions',
        faqTitleHtml: '<span class="faq-title-regular">Everything about</span><br><span class="faq-title-regular">your </span><strong class="faq-title-bold">101 Fintech</strong><br><strong class="faq-title-bold">credit card.</strong>',
        faq1Q: '1. How do I apply for my 101 Fintech Card?',
        faq1A: 'The process is 100% digital and paperless. Simply fill out the online application form, upload your supporting documents, and once approved, verify your identity and sign the digital promissory note via WhatsApp.',
        faq2Q: '2. Where and how do I pay my card installments?',
        faq2A: 'You can pay your installments quickly and securely from the 101 Fintech App or through our Online Portal via PSE or bank transfer.',
        faq3Q: '3. Where can I check my purchase activity?',
        faq3A: 'You can review your balance, available credit limit, statements, and every purchase in real time from the 101 Fintech App or the Online Portal.',
        faq4Q: '4. How can I request a credit limit increase?',
        faq4A: 'Your initial limit is assigned based on your repayment capacity. You can request a credit limit increase after 6 months of continuous use with a strong payment history.',
        faq5Q: '5. How long does it take for the card to arrive?',
        faq5A: 'Once you request card issuance in the Online Portal, estimated delivery is 8 to 10 business days with free shipping, depending on your city.',
        faq6Q: '6. Can I freeze my card?',
        faq6A: 'Yes. You can freeze or unfreeze your card instantly from the 101 Fintech App in case of temporary loss or for added security, or message our 24/7 WhatsApp support line.',
        faq7Q: '7. What are the advantages of having a Visa card?',
        faq7A: 'You get international acceptance at millions of physical and online stores worldwide, plus Visa Platinum benefits including international travel medical assistance, purchase protection, and 2 free months of Rappi Prime and Disney+.',

        contactEyebrow: 'Ready to hold it in your hands?',
        contactTitle: 'Let’s Talk',
        contactSubtitle: 'Reach out to us and get your card today.'
      },

      paymentGateway: {
        subnavAria: 'Payment gateway internal navigation',
        subnavBenefits: 'Benefits',
        subnavRates: 'Pricing',
        subnavSolutions: 'Solutions',

        heroTitleHtml: '101 Fintech<br>Payment Gateway',
        heroSubtitle: 'Your business open 24/7. Accept online payments quickly and securely.',
        heroDesc: 'Connect the leading payment methods in minutes and monitor every transaction in real time.',
        heroCta: 'Integrate the gateway',

        methodsTitle: 'Connect your payment methods',
        methodsSubtitle: 'Accept payments with the options your customers already trust',
        methodsHighlightHtml: 'One single integration. <strong class="text-teal">Multiple ways to pay.</strong>',

        benefitsEyebrow: 'Benefits',
        benefitsTitleHtml: 'Sell and get paid online<br><span class="titulo-light">with peace of mind, speed, and security.</span>',
        ben1TitleHtml: 'Total<br>Protection',
        ben1Sub: '100% shielded transactions.',
        ben1Desc: 'We meet the strictest security standards to protect financial data on every single purchase.',
        ben2TitleHtml: 'Immediate<br>Liquidity',
        ben2Sub: 'Optimize your company’s cash flow.',
        ben2Desc: 'Enjoy daily settlements deposited directly into your registered bank account.',
        ben3TitleHtml: 'Tailored<br>Payments',
        ben3Sub: 'Make checkout effortless for your customers.',
        ben3Desc: 'Integrate PSE payments alongside leading international card networks (Visa, Mastercard, American Express).',
        ben4TitleHtml: 'Smart<br>Analytics',
        ben4Sub: 'Make data-driven business decisions.',
        ben4Desc: 'Monitor transactions in real time and analyze your customers’ purchasing behavior.',

        pillar1Title: 'Secure',
        pillar1Desc: 'We protect every transaction.',
        pillar2Title: 'Simple',
        pillar2Desc: 'Fast and effortless integration.',
        pillar3Title: 'Fast',
        pillar3Desc: 'Liquidity in the shortest time possible.',
        pillar4Title: '24/7',
        pillar4Desc: 'Always available whenever you need it.',
        benefitsCtaLineHtml: 'Have questions? <a href="#contacto" class="link-teal">Contact us</a> and an advisor will help you choose the best option for your business.',

        ratesTitleHtml: 'Plans and pricing<br>tailored to you',
        ratesSubtitle: 'Accept PSE, Visa, and Mastercard payments across your physical or online sales with transparent rates and zero hidden fees.',
        ratesCheck1Html: '<strong>No monthly fees:</strong> Pay only for each successful transaction.',
        ratesCheck2Html: '<strong>Fast activation:</strong> Start collecting payments without lengthy procedures or paperwork.',
        ratesCheck3Html: '<strong>Full control:</strong> Track your sales and activity in real time.',
        ratesMethodCardsHtml: 'Credit<br>cards',
        ratesBridge: 'Select the payment method and choose the model that best fits your cash flow.',
        toggleAria: 'Select payment method',
        tabCards: 'Credit Cards',
        tabPse: 'PSE Collection',

        planAggregatorTitle: 'Aggregator Plan',
        planGatewayTitle: 'Gateway Plan',
        planRecommended: 'Recommended',
        planHowTitle: 'How does it work?',

        tarjetasNote: 'Visa and MasterCard (Subject to transaction volume).',
        tarjetasAggRateValue: 'Base Rate',
        tarjetasAggRateLabel: '',
        tarjetasAggDesc: 'Centralized collection. Funds are settled to your bank account within standard clearing times.',
        tarjetasAggCta: 'Choose Aggregator Plan',
        tarjetasGwRateValue: 'Base + 0.3%',
        tarjetasGwRateLabel: 'Fee',
        tarjetasGwDesc: 'Immediate liquidity. Receive proceeds from your card sales instantaneously.',
        tarjetasGwCta: 'Choose Gateway Plan',

        pseNote: 'Direct bank account payments via PSE (Subject to transaction volume).',
        pseAggRateValue: 'Base Fee',
        pseAggRateLabel: 'Per approved transaction',
        pseAggDesc: 'Centralized PSE collection. Funds are settled to your bank account within standard clearing times.',
        pseAggCta: 'Choose Aggregator Plan',
        pseGwRateValue: 'Base + 0.3%',
        pseGwRateLabel: 'Per approved transaction',
        pseGwDesc: 'Immediate liquidity. Receive your PSE sales proceeds directly in your account.',
        pseGwCta: 'Choose Gateway Plan',

        solutionsTitleHtml: 'Technology solutions<br>built to scale<br>your business.',
        sol1Title: 'Anti-Fraud Security:',
        sol1Desc: 'Reduce fraud risk through direct, real-time connections with banking institutions.',
        sol2Title: 'Higher Conversion:',
        sol2Desc: 'Reach new customer segments and grow sales by offering multiple payment options.',
        sol3Title: 'Seamless Experience:',
        sol3Desc: 'Simplify online checkout to ensure fast and frictionless payments.',
        sol4Title: 'Total Flexibility:',
        sol4Desc: 'Allow your customers to complete transactions from anywhere, at any time.',
        solutionsCta: 'Create your account',

        faqEyebrow: 'Frequently Asked Questions',
        faqHeadingHtml: 'Everything you need to know to <strong>start getting paid.</strong>',
        faq1Q: 'What payment methods can I accept on my website?',
        faq1A: 'You can accept payments via PSE as well as major international credit and debit card networks—Visa, Mastercard, and American Express—all through one single integration.',
        faq2Q: 'How long does it take for sales funds to settle?',
        faq2A: 'It depends on your chosen plan. With the Aggregator Plan, funds are deposited into your bank account within standard clearing times; with the Gateway Plan, you enjoy immediate liquidity with instant settlement.',
        faq3Q: 'How does the payment button work for online sales?',
        faq3A: 'It is a quick solution you embed on your website or share with customers so they can pick their preferred payment method and complete checkout securely in just a few steps.',
        faq4Q: 'How secure is my customers’ data?',
        faq4A: 'Fully protected. We operate under the highest industry security standards, featuring data encryption, direct banking connections, and real-time anti-fraud validation on every transaction.',
        faq5Q: 'What is the process to integrate it into my website?',
        faq5A: 'It is fast and fully guided. Once you activate your account with our team, we provide integration documentation and credentials to connect the gateway to your store or platform in minutes, backed by technical support.',
        faq6Q: 'Why choose the 101 Fintech Payment Gateway?',
        faq6A: 'Because you combine transparent pricing with zero monthly fees, multiple payment methods in one integration, real-time monitoring, and dedicated 24/7 support to power your business growth.',

        contactEyebrow: 'Ready to transform your payment collection?',
        contactSubtitle: 'Our team of experts is ready to help you integrate the ideal payment solution for your business.'
      },

      tramiApp: {
        subnavAria: 'TramiApp Global internal navigation',
        subnavInPerson: 'In-Person Sales',
        subnavOnline: 'Online Sales',
        subnavBreB: 'Bre-B',

        heroDesc: 'Turn your business into a digital correspondent and start accepting every payment method.',
        heroMethodsTitle: 'TramiApp Payment Methods',
        heroMethodQr: 'BRE-B QR',
        heroMethodCard: 'CARD',
        heroMethodCash: 'CASH',
        heroCta: 'Join as a merchant',

        highlightTitle: 'Collect payments, wherever you are.',
        highlightDescHtml: 'Fast, secure, frictionless financial technology<br>so you never miss a sale.',

        inPersonTitleHtml: 'In-person sales:<br>Smart POS terminals',
        inPersonDescHtml: '<strong>A portable solution combining the ease of a smartphone with the security of a POS terminal.</strong> Modernize your business, simplify collection, and accept payments anytime, anywhere.',
        inPersonBenefitsTitle: 'Benefits',
        inPersonBen1: 'Versatile devices for in-store or doorstep payment collection.',
        inPersonBen2: 'Transactions safeguarded under PCI-DSS security certification.',
        inPersonBen3: 'Accept payments from all debit and credit cards.',
        inPersonCta: 'Get my smart POS',

        onlineTitleHtml: 'Online sales:<br>Payment button',
        onlineDesc: 'Add our payment button to your website and collect online sales effortlessly. An easy, secure integration so your customers can pay instantly.',
        onlineBenefitsTitle: 'Benefits',
        onlineBen1: 'Daily settlements straight to your account.',
        onlineBen2: 'Keep your current bank processing rate.',
        onlineMethodsTitle: 'Payment methods',
        onlineFranchisesTitle: 'Card networks',
        onlineCta: 'Get my payment button',

        brandSlogan: 'Collect payments, wherever you are.',
        brandCtaLineHtml: 'Have questions? <a href="#contacto" class="link-teal">Contact us</a> and an advisor will answer every inquiry right away.',

        brebSubtitle: 'Instant payment standard',
        brebDesc: 'Connect your business to Colombia’s national financial ecosystem with instant, secure, and frictionless transfers.',
        breb1Title: 'Full Interoperability',
        breb1Desc: 'A single QR code lets you accept payments from any bank or digital wallet.',
        breb2Title: 'Financial Inclusion',
        breb2Desc: 'Makes paying taxes and utility bills easier for every citizen.',
        breb3Title: 'Immediate Liquidity',
        breb3Desc: 'Funds and reconciliation update in real time.',
        breb4Title: 'Cross-Channel Integration',
        breb4Desc: 'Ready to operate natively across Smart POS terminals, TramiApp, and self-service kiosks.',
        brebCta: 'Activate Bre-B',

        faqEyebrow: 'Frequently Asked Questions',
        faqHeadingHtml: 'Clear up<br>your <strong>questions<br>about Bre-B.</strong>',
        faq1Q: 'What is TramiApp Global and which payment methods does it support?',
        faq1A: 'It is our all-in-one solution that turns your business into a digital correspondent. It lets you accept payments quickly and securely via Bre-B QR codes, debit and credit cards, and cash from a single platform.',
        faq2Q: 'What advantages do smart POS terminals offer for in-person sales?',
        faq2A: 'They combine smartphone usability with PCI-DSS certified POS security. They are portable for in-store or delivery collections and accept all debit and credit cards.',
        faq3Q: 'How does the payment button work for online sales?',
        faq3A: 'It integrates quickly and securely into your website so your customers can pay online instantly. You receive daily deposits directly into your account while keeping your current bank fee.',
        faq4Q: 'Which platforms and card networks does the web payment button support?',
        faq4A: 'It supports PSE and QR code payments, along with major international card networks: Visa, Mastercard, American Express, and Diners Club.',
        faq5Q: 'What is the Bre-B standard?',
        faq5A: 'It is the instant payment system backed by Banco de la República that enables 24/7 immediate transfers from any bank or digital wallet through a single QR code, with real-time settlement and reconciliation.',
        faq6Q: 'What are 101 Fintech’s customer support channels and hours?',
        faq6A: 'We offer dedicated support through our digital channels, WhatsApp, email, and phone lines listed in the Contact Us section, ready to assist you with merchant onboarding and day-to-day operations.',
        faq7Q: 'How can I activate Bre-B and payment methods in my business?',
        faq7A: 'Simply reach out through our Contact Us section. An advisor will guide you step by step through merchant onboarding to activate Bre-B, smart POS terminals, or the payment button with no complex paperwork.',

        contactEyebrow: 'Ready to take your collections to the next level?',
        contactSubtitle: 'Our team is ready to help you activate TramiApp Global, smart POS terminals, and Bre-B for your business.'
      },

      about: {
        historyEyebrow: 'Our Story',
        historyTitle: 'We simplify your financial world. Discover agile, secure, and frictionless credit, collection, and payment solutions.',
        historyDesc: 'Backed by over 20 years of technology development experience, we founded 101 Fintech in 2019 to break down the barriers of traditional banking. We design innovative, sustainable financial solutions through non-bank credit alternatives tailored to every individual and business.',

        endorsementTitle: 'We deliver fast, secure, and reliable service so you can move forward at your own pace.',
        endorsementSubtitle: 'Backed by Banco Cooperativo Coopcentral, the VISA network, and our authorization as a Credibanco aggregator.',

        metricsTitle: 'Born from technology to democratize access to credit.',
        metricsListAria: 'Key figures for 101 Fintech',
        metricClientsLabel: 'Customers',
        metricMerchantsLabel: 'Merchants',
        metricTransactionsLabel: 'Transactions',

        teamIntroTitle: 'Our Team',
        teamIntroDesc: 'We are a multidisciplinary team combining technological expertise, financial rigor, and human closeness to build simple solutions that empower people and businesses.',
        teamTablistAria: '101 Fintech Leadership Team',

        team0Role: 'CEO',
        team0Bio: 'Systems engineer and founder of 101 Fintech, with 25 years of experience in technology and finance. He leads the vision of an agile, approachable, innovative institution within reach of every Colombian.',
        team0Quote: 'We believe in the power of technology to transform lives.',

        team1Role: 'Chief Operating Officer (COO)',
        team1Bio: 'Business administrator with extensive experience in financial operations and digital process optimization. She ensures every product runs with efficiency, security, and service excellence.',
        team1Quote: 'True innovation shows when every process feels effortless for the user.',

        team2Role: 'Commercial Director',
        team2Bio: 'Specialist in business development, strategic alliances, and scaling fintech solutions across Colombia. She connects companies, institutions, and merchants with tailored credit and payment tools.',
        team2Quote: 'We grow when we help every partner and customer achieve their goals.',

        team3Role: 'Chief Technology Officer (CTO)',
        team3Bio: 'Software engineer with over 15 years architecting scalable platforms, payment gateways, and high-availability transactional systems. He drives digital evolution across the entire 101 Fintech ecosystem.',
        team3Quote: 'We build robust, secure technology to simplify everyday finances.',

        team4Role: 'Finance & Risk Director',
        team4Bio: 'Economist specializing in corporate finance, non-bank credit modeling, and comprehensive risk management. She ensures the strength, sustainability, and transparency of every credit line.',
        team4Quote: 'Balancing rigorous analysis with closeness allows us to say yes to more people.',

        team5Role: 'Product & Experience Director',
        team5Bio: 'Digital product designer focused on usability, user research, and human-centered solutions. He turns complex financial needs into intuitive, frictionless experiences.',
        team5Quote: 'We design every interaction with the peace of mind and time of those who trust us in mind.',

        dnaTitle: 'Our DNA: Pillars & Beliefs',
        dna1Html: '<strong class="dna-lead">We are transparent.</strong> We speak in plain, straightforward language—with ZERO fine print—so everything is crystal clear for you.',
        dna2Html: '<strong class="dna-lead">We are technology.</strong> We reimagine financial technology so managing money never steals life’s everyday moments and joys.',
        dna3Html: '<strong class="dna-lead">We are reality builders.</strong> People united by one purpose: co-creating a better financial future together.',

        missionTitle: 'Mission',
        missionText: 'To make financial services agile, transparent, and accessible through technology, driving personal progress and Colombia’s economic growth.',
        visionTitle: 'Vision 2028',
        visionText: 'By 2028, to be recognized nationwide as a solid, consolidated Financing Company, standing out for credit excellence, approachable service, and financial education.',

        valuesTitle: 'Our Values',
        value1: 'Innovation',
        value2: 'Integrity',
        value3: 'Customer Focus',
        value4: 'Respect',
        value5: 'Commitment',

        contactEyebrow: 'Want to learn more about us or become our partner?',
        contactTitle: 'Let’s Talk',
        contactSubtitle: 'Write to us and let’s build new opportunities together.'
      },

      blog: {
        breadcrumbAria: 'Breadcrumb',
        breadcrumbArticle: 'Article',
        backToBlog: '← Back to Fintech Culture',
        backNavAria: 'Back to blog',
        sectionAria: 'Fintech Culture Articles',

        art1Title: 'What Is a Fintech and How Does It Differ from a Traditional Bank?',
        art1Subtitle: 'Digital finance made simple: less paperwork, answers in minutes, and zero fine print.',
        art1Lead1: 'If you have ever paid for coffee from your phone, split a bill with friends in seconds, or applied for credit without standing in line at a branch, you have already used a Fintech.',
        art1Lead2: 'Even though the word sounds technical, what it means—and how it improves your relationship with money—is much simpler than it looks.',
        art1Meta: 'Key Concepts · 2 min read',
        art1H2_1: 'The meaning in plain words',
        art1P1: 'The word Fintech combines two terms: Finance and Technology. Put simply, it is a company that uses digital tools to deliver financial services faster, more transparently, and more affordably than legacy institutions.',
        art1P2: 'It is not just about “having an app.” A true Fintech is born digital to eliminate unnecessary paperwork and put control of your money directly in your hands, wherever you are and whenever you need it.',
        art1H2_2: 'Fintech vs. Traditional Banking: Key Differences',
        art1P3: 'To see why more and more people prefer this model, let’s compare how both work day to day:',
        art1Th1: 'Aspect',
        art1Th2: 'Traditional Model',
        art1Th3: 'Fintech Model',
        art1Row1Col1: 'Service & procedures',
        art1Row1Col2: 'Branch queues, limited hours, and paper forms.',
        art1Row1Col3: '100% digital, available 24/7 from your phone or computer.',
        art1Row2Col1: 'Response times',
        art1Row2Col2: 'Days or weeks to approve a product or review documents.',
        art1Row2Col3: 'Minutes to open an account, apply for a card, or simulate credit.',
        art1Row3Col1: 'Hidden fees',
        art1Row3Col2: 'High annual fees, transfer charges, and fine print.',
        art1Row3Col3: 'Clear pricing from day one and many services with $0 maintenance fees.',
        art1Row4Col1: 'User experience',
        art1Row4Col2: 'Rigid processes built from the bank’s perspective rather than the customer’s.',
        art1Row4Col3: 'Simple, intuitive interfaces designed around what you actually need.',
        art1Row5Col1: 'Access',
        art1Row5Col2: 'Requires lengthy credit histories and multiple in-person documents.',
        art1Row5Col3: 'Evaluates data intelligently to unlock faster access for more people.',
        art1H2_3: 'Three advantages you notice from day one',
        art1Li1Html: '<strong>Zero friction:</strong> Forget printing bank statements, carrying ID photocopies, or taking time off work to visit a branch. Everything happens in a few taps on your screen.',
        art1Li2Html: '<strong>Total clarity:</strong> You always know exactly how much you pay, what rate applies, and your real-time transaction status—with no end-of-month surprises.',
        art1Li3Html: '<strong>Real flexibility:</strong> You decide how to manage your products: freeze or unfreeze your card with one tap, choose how many installments to split a purchase into, or check your available limit instantly.',
        art1H2_4: 'The future of finance is already in your pocket',
        art1P4: 'Fintechs did not arrive to make finance complicated, but to take away the fear and red tape.',
        art1Close1: 'At 101 Fintech, we believe managing your money should feel as natural as sending a text message:',
        art1Close2: 'fast, secure, and built around your pace of life.',

        art2Title: 'How Does a Credit Card Work and How Can You Use It to Your Advantage?',
        art2Excerpt: 'Understand how your credit limit is calculated, what statement closing and due dates mean, and how to make the most of your physical card and online purchases from one place.',
        art2Lead1: 'Having a credit card does not mean free extra cash—it means having flexible financial backing that lets you buy today and organize payments around your cash flow.',
        art2Lead2: 'Once you understand the ground rules, it shifts from a headache into your best ally for building credit history and handling unexpected expenses.',
        art2Meta: 'Practical Guides · 3 min read',
        art2H2_1: 'The 4 concepts you should master',
        art2P1: 'To use your card with complete peace of mind, you only need to keep track of four elements shown every month in your app or Online Portal:',
        art2Li1Html: '<strong>Assigned credit limit:</strong> The maximum amount available to spend. As you make purchases, that limit decreases; once you pay your statement, the limit becomes available again.',
        art2Li2Html: '<strong>Statement closing date:</strong> The day of the month when your recent purchase cycle closes to generate your statement. Anything you buy after that date moves to next month’s bill.',
        art2Li3Html: '<strong>Payment due date:</strong> The deadline to pay your monthly installment without triggering late-payment interest or hurting your credit score.',
        art2Li4Html: '<strong>Number of installments:</strong> When paying in-store or online, you choose how many months to split your purchase across.',
        art2H2_2: 'In-store & online shopping: full control from your phone',
        art2P2: 'Today you do not need to wait in line or call a hotline to check on your card. Whether you tap your physical card at stores or enter your Visa details on websites and subscriptions, everything is managed in real time from your digital account:',
        art2Th1: 'Feature',
        art2Th2: 'How it works at 101 Fintech',
        art2Row1Col1: 'In-person purchases',
        art2Row1Col2: 'Pay with your physical card at millions of merchants locally and abroad.',
        art2Row2Col1: 'Online purchases',
        art2Row2Col2: 'Use your card details to pay for platforms, delivery, travel tickets, and digital subscriptions.',
        art2Row3Col1: 'Instant security',
        art2Row3Col2: 'If you misplace your card or are not using it, freeze or unfreeze it in one tap from the platform.',
        art2Row4Col1: 'Real-time activity',
        art2Row4Col2: 'Every transaction appears immediately so you always know how much you have spent and your remaining limit.',
        art2H2_3: 'Three habits to use it smartly',
        art2Ol1Html: '<span><strong>Take advantage of single-installment purchases:</strong> When you put everyday spending on 1 installment and pay the full balance before the due date, you finance purchases without paying regular interest.</span>',
        art2Ol2Html: '<span><strong>Save cash advances for emergencies:</strong> Withdrawing cash on a credit card usually accrues interest from day one. Reserve it strictly for real urgencies.</span>',
        art2Ol3Html: '<span><strong>Check your activity weekly:</strong> Taking one minute to review transactions helps you stay on budget and spot any unfamiliar charge right away.</span>',
        art2CloseTitle: 'Control is in your hands',
        art2CloseText: 'A great credit card adapts to your rhythm: it backs you up when needed, keeps every charge clear, and gives you digital tools so you decide how and when to use it.',

        art3Title: 'Statement Closing Date vs. Payment Due Date: The Key to Managing Your Card',
        art3Excerpt: 'Learn how to tell these two dates apart with a real example and discover how to time your purchases for extra breathing room before paying your bill.',
        art3Lead1: 'Learn how to tell these two dates apart with a real example and discover how to time your purchases for extra breathing room before paying your bill.',
        art3Meta: 'Practical Guides · 2 min read',
        art3Intro: 'When you start using a credit card, it is easy to mix up your statement closing date with your payment due date. Understanding how those two dates connect on the calendar lets you organize your monthly budget far better and avoid unnecessary fees.',
        art3H2_1: 'What does each date mean?',
        art3Th1: 'Date',
        art3Th2: 'What happens that day?',
        art3Th3: 'What should you do?',
        art3Row1Col1: 'Statement closing date',
        art3Row1Col2: 'Your monthly purchase cycle closes and your statement is generated.',
        art3Row1Col3: 'Nothing that day—just keep in mind that purchases made after this date roll into next month’s bill.',
        art3Row2Col1: 'Payment due date',
        art3Row2Col2: 'The deadline arrives to pay the installment from the previous statement.',
        art3Row2Col3: 'Submit your payment on time via the Online Portal or app to keep your credit record spotless and avoid late interest.',
        art3H2_2: 'A practical calendar example',
        art3P1: 'Imagine your credit card has these two fixed monthly dates:',
        art3Li1Html: '<strong>Statement closing date:</strong> the 15th of each month.',
        art3Li2Html: '<strong>Payment due date:</strong> the 5th of the following month.',
        art3P2: 'Here is how two purchases made just two days apart behave:',
        art3ScenATitle: 'Scenario A — You buy on March 14 (before closing):',
        art3ScenAText: 'That purchase enters the statement closing on March 15. You will need to pay it no later than April 5—giving you roughly 22 days between purchase and payment.',
        art3ScenBTitle: 'Scenario B — You buy on March 16 (one day after closing):',
        art3ScenBText: 'Because the March cycle has closed, this purchase enters the next statement (closing April 15) and is due on May 5—giving you up to 50 days interest-free if billed to 1 installment.',
        art3TipTitle: 'The golden trick to maximize your cycle',
        art3TipHtml: '<strong>Shop right after your statement closing date:</strong> If you plan a major purchase—like an appliance, flights, or monthly groceries—and wait a couple of days until after your closing date, you gain nearly an extra month before paying.',
        art3CloseTitle: 'Keep your dates in sight at all times',
        art3CloseText: 'At 101 Fintech you can check your closing date, payment due date, and exact installment amount anytime from your digital platform—so you always stay in control with zero surprises.',

        art4Title: 'What Is Bre-B and How Will It Transform Your Transfers in Colombia?',
        art4Excerpt: 'Meet the Banco de la República instant payment system that lets you send and receive money between any institution in seconds using just your mobile number, email, or national ID.',
        art4Lead1: 'Meet the Banco de la República instant payment system that lets you send and receive money between any institution in seconds using just your mobile number, email, or national ID.',
        art4Meta: 'Trends & Payments · 2 min read',
        art4Intro1: 'Until recently, sending money between different banks or digital wallets in Colombia meant waiting hours, transferring only on business days, or typing long, hard-to-remember account numbers.',
        art4Intro2: 'With Bre-B, the instant payment system backed by Banco de la República, moving money is as fast and easy as sending a text message—no matter which financial institution each person uses.',
        art4H2_1: 'How does it work in plain terms?',
        art4P1: 'Bre-B connects banks, cooperatives, and Fintechs on one shared digital rail so transfers settle in real time (24/7), including weekends and public holidays.',
        art4P2: 'Instead of sharing your account number and account type, you simply register and use a Key (“Llave”): an easy-to-remember identifier linked to your account to receive money instantly.',
        art4H2_2: 'What details can you use as a Key?',
        art4P3: 'You choose which detail to link to your account so anyone can pay you effortlessly:',
        art4Li1Html: '<strong>Mobile phone number:</strong> Ideal for receiving money from friends, family, or customers in seconds.',
        art4Li2Html: '<strong>National ID number:</strong> Convenient for formal payments or recurring transfers.',
        art4Li3Html: '<strong>Email address:</strong> Useful if you prefer not to share your personal phone number.',
        art4Li4Html: '<strong>Alphanumeric Key:</strong> A short code generated by your institution if you want extra privacy.',
        art4H2_3: 'Before vs. With Bre-B: What changes day to day',
        art4Th1: 'Aspect',
        art4Th2: 'Traditional transfers',
        art4Th3: 'Payments with Bre-B',
        art4Row1Col1: 'Arrival time',
        art4Row1Col2: 'Hours or the next business day between different institutions.',
        art4Row1Col3: 'Seconds, 24 hours a day, every day of the year.',
        art4Row2Col1: 'Required details',
        art4Row2Col2: 'Full name, ID number, bank, account type, and account number.',
        art4Row2Col3: 'Just one Key (phone, ID, email, or code) or a quick QR scan.',
        art4Row3Col1: 'Merchants & checkout',
        art4Row3Col2: 'Cash handling or slower card-terminal steps.',
        art4Row3Col3: 'Instant smartphone payments via an interoperable QR code.',
        art4Row4Col1: 'Experience',
        art4Row4Col2: 'Each app operates in an isolated silo.',
        art4Row4Col3: 'Every institution speaks the same financial language.',
        art4H2_4: 'Three security keys for total peace of mind',
        art4Ol1Html: '<span><strong>Check the recipient’s name before confirming:</strong> After entering a Key or scanning a QR code, the platform always shows the recipient’s name or initials before sending funds.</span>',
        art4Ol2Html: '<span><strong>Each Key stays unique:</strong> One Key can only link to one account at a time, though you can move it to another institution whenever you wish inside your app.</span>',
        art4Ol3Html: '<span><strong>Never share passwords or verification codes:</strong> To receive money via Bre-B, nobody needs your password or OTP codes—only your public Key.</span>',
        art4CloseTitle: 'A faster, connected financial ecosystem',
        art4CloseText: 'Bre-B marks a turning point in how Colombians pay and transfer money: less cash on the street, zero unnecessary waits, and full freedom to move your money from one place.'
      },

      applyForm: {
        brandLinkAria: '101 Fintech - Home',
        breadcrumbAria: 'Breadcrumb',
        breadcrumbCurrent: 'Apply for Your Card',
        pageTitle: 'Your card, one step away.',
        pageSubtitle: 'Fill in your details and apply for your 101 Fintech card in minutes.',

        labelFirstName: 'First & Middle Names',
        placeholderFirstName: '(e.g. María Camila)',
        labelLastName: 'Last Names',
        placeholderLastName: '(e.g. Pérez Gómez)',
        labelId: 'ID Number',
        placeholderId: '(e.g. 72.888.970)',
        labelPhone: 'Mobile Phone',
        placeholderPhone: '(e.g. 300 123 4567)',
        labelEmail: 'Email Address',
        placeholderEmail: '(e.g. name@email.com)',
        labelAddress: 'Full Street Address',
        placeholderAddress: '(e.g. Cra 64 # 25A Sur-48. Mirador Bldg, Apt 4...)',
        labelDepartment: 'Department',
        selectDepartmentPlaceholder: 'Select a department',
        labelMunicipality: 'Municipality / City',
        selectMunicipalityPlaceholder: 'Select a municipality',
        labelNeighborhood: 'Neighborhood',
        placeholderNeighborhood: '(e.g. Conquistadores)',

        labelHeardFrom: 'How did you hear about us?',
        selectOptionPlaceholder: 'Select an option',
        optFamily: 'A family member.',
        optAcquaintance: 'A friend or acquaintance.',
        optSocialMedia: 'Social media.',
        optWebsite: '101 Fintech website.',
        optOther: 'Other.',

        labelOccupation: 'Occupation',
        optEmployee: 'Employed',
        optSelfEmployed: 'Self-Employed',

        labelEconomicActivity: 'Occupation or economic activity',
        optMerchant: 'Merchant / Retailer',
        optFreelancer: 'Independent professional / Service provider',
        optDriver: 'Transport operator',
        optAgriculture: 'Agriculture / Agribusiness',
        optInvestor: 'Capital / Investment income',
        optOtherActivity: 'Other activity',

        docsGuide: 'Upload the required documents based on your selected occupation',
        docIdLabel: 'Attach your National ID card',
        docIdRemoveAria: 'Remove National ID file',
        docLaborLabel: 'Attach your employment verification letter',
        docIncomeLabel: 'Attach your monthly income certificate',
        docSupportAria: 'Attach the required supporting document',
        docSupportRemoveAria: 'Remove supporting document',
        fileFallbackPlaceholder: 'Attach your file',
        fileStatusEmpty: 'No file selected',
        fileStatusLoaded: 'File uploaded successfully',

        labelComments: 'Comments (Optional)',
        placeholderComments: 'Write any additional notes or comments about your application here...',

        legalGuide: 'You can click on each document to review it before accepting.',
        legalReadAcceptPrefix: 'I have read and accept the',
        legalDataLink: 'Personal Data Processing Authorization',
        legalDataSuffix: 'of 101 Fintech S.A.S.',
        legalBureausLink: 'Credit Bureau Inquiry and Reporting Authorization.',

        legalModalDefaultTitle: 'Legal Document',
        legalModalCloseAria: 'Close window',
        legalModalClose: 'Close',
        legalModalAccept: 'I Have Read and Accept',

        legalModalDataTitle: 'Personal Data Processing Authorization',
        legalModalDataHtml: '<h3>1. Data Controller</h3><p>Pursuant to Colombian Law 1581 of 2012, Decree 1377 of 2013, and related Personal Data Protection regulations, I freely, expressly, voluntarily, and knowingly authorize <strong>101 Fintech S.A.S.</strong>, acting as Data Controller, to collect, store, use, circulate, delete, update, transmit, and/or transfer the personal data provided through this form.</p><h3>2. Purposes of Processing</h3><p>Collected personal data will be processed for the following purposes:</p><ul><li>To manage, evaluate, and process your application for the 101 Fintech Credit Card and other financial products or services offered by the company or its strategic partners.</li><li>To verify applicant identity, validate attached documents, and prevent fraud, identity theft, or money laundering risks (SARLAFT).</li><li>To contact the data subject via phone, email, SMS, WhatsApp, or digital channels regarding application status, transactional notices, and collection management.</li><li>To fulfill legal, contractual, and regulatory obligations before competent administrative and judicial authorities.</li></ul><h3>3. Data Subject Rights</h3><p>As the personal data owner, I acknowledge my rights to access, update, rectify, and request deletion of my data, as well as to revoke this authorization where no legal or contractual duty requires retention, by contacting 101 Fintech S.A.S. through its official support channels.</p>',

        legalModalBureausTitle: 'Credit Bureau Inquiry and Reporting Authorization',
        legalModalBureausHtml: '<h3>1. Scope of Authorization</h3><p>In accordance with Colombian Statutory Law 1266 of 2008 (Financial Habeas Data), Law 2157 of 2021, and applicable regulations, I expressly and irrevocably authorize <strong>101 Fintech S.A.S.</strong>, or anyone representing its rights or acting as creditor in the future, to inquire, request, supply, report, process, and disclose information regarding my financial, credit, commercial, and service history.</p><h3>2. Credit Information Operators</h3><p>This authorization empowers 101 Fintech S.A.S. to query and report before legally established financial information operators and credit bureaus in Colombia, including <strong>DataCrédito Experian</strong>, <strong>TransUnion (CIFIN)</strong>, and any other entity managing credit and risk-assessment databases.</p><h3>3. Purpose of Inquiry and Reporting</h3><ul><li>To assess financial viability, borrowing capacity, and credit risk profile for approving and issuing the 101 Fintech Credit Card.</li><li>To perform periodic credit-limit reviews, portfolio monitoring, and positive or negative reporting regarding timely payment or delinquency on acquired obligations.</li><li>To retain historical information in accordance with retention periods established under Colombian law.</li></ul><p>I declare that all information provided in this application is truthful, complete, and verifiable.</p>',

        submitBtn: 'Submit Application',
        confirmTitle: 'Application received successfully!',
        confirmSubtitleHtml: 'Thank you for trusting <strong>101 Fintech</strong>. We have successfully recorded your details and documents. Our team will verify your information and contact you shortly.',
        confirmBackHome: 'Back to Home',
        confirmNewRequest: 'Submit Another Application',

        summaryFilingNumber: 'Reference number',
        summaryApplicant: 'Applicant',
        summaryId: 'ID Number',
        summaryEmail: 'Email address',
        summaryLocation: 'Location',
        summaryOccupation: 'Occupation',

        errFirstName: 'Enter a valid first name (letters only, at least 2 characters).',
        errLastName: 'Enter a valid last name (letters only, at least 2 characters).',
        errId: 'Enter a valid ID number (between 6 and 10 digits).',
        errPhone: 'Enter a valid 10-digit mobile number (e.g. 3001234567).',
        errEmail: 'Enter a valid email address (e.g. name@email.com).',
        errAddress: 'Enter a valid full address (at least 8 characters).',
        errDepartment: 'Select a department.',
        errMunicipality: 'Select a municipality.',
        errNeighborhood: 'Enter a valid neighborhood name.',
        errHeardFrom: 'Select how you heard about us.',
        errOccupation: 'Select your occupation.',
        errEconomicActivity: 'Select your economic activity.',
        errFileInvalid: 'Invalid format or file size. Use PDF, JPG, or PNG up to 5 MB.',
        errFileRequired: 'Attach this required document (PDF, JPG, or PNG, max 5 MB).',
        errCheckboxRequired: 'You must accept this authorization to continue.',
        errGlobalAlert: 'Please review and correct the fields highlighted in red before submitting your application.'
      }
    }
  };

  let currentLang = DEFAULT_LANG;

  function normalizeLang(lang) {
    const clean = String(lang || '').trim().toLowerCase();
    return SUPPORTED_LANGS.includes(clean) ? clean : DEFAULT_LANG;
  }

  function readSavedLang() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return normalizeLang(saved || DEFAULT_LANG);
    } catch (e) {
      return DEFAULT_LANG;
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      // Silencioso si localStorage no está disponible
    }
  }

  function lookupKey(lang, key) {
    if (!key) return undefined;
    const dict = translations[lang];
    if (!dict) return undefined;
    return key.split('.').reduce((acc, part) => {
      return acc && Object.prototype.hasOwnProperty.call(acc, part) ? acc[part] : undefined;
    }, dict);
  }

  function t(key, langOverride) {
    const lang = langOverride ? normalizeLang(langOverride) : currentLang;
    const val = lookupKey(lang, key);
    if (typeof val === 'string') return val;
    const fallback = lookupKey(DEFAULT_LANG, key);
    return typeof fallback === 'string' ? fallback : key;
  }

  function syncLanguageSelectors(lang) {
    const data = FLAG_MAP[lang] || FLAG_MAP[DEFAULT_LANG];
    const selectors = document.querySelectorAll('#langSelector, .lang-selector');

    selectors.forEach((selector) => {
      const currentFlag = selector.querySelector('.current-flag');
      const currentCode = selector.querySelector('.current-lang-code');
      const options = selector.querySelectorAll('.lang-option');

      if (currentFlag) {
        currentFlag.setAttribute('src', data.flag);
        currentFlag.setAttribute('alt', data.alt);
      }
      if (currentCode) {
        currentCode.textContent = data.code;
      }

      options.forEach((opt) => {
        const optLang = normalizeLang(opt.getAttribute('data-lang'));
        const isCurrent = optLang === lang;
        opt.classList.toggle('active', isCurrent);
        opt.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
      });
    });
  }

  function applyTranslations(lang) {
    document.documentElement.setAttribute('lang', lang);
    window.currentLanguage = lang;

    // Título de la página (<title data-i18n="...">)
    const titleEl = document.querySelector('title[data-i18n]');
    if (titleEl) {
      const titleKey = titleEl.getAttribute('data-i18n');
      const translatedTitle = lookupKey(lang, titleKey);
      if (typeof translatedTitle === 'string') {
        document.title = translatedTitle;
      }
    }

    // Textos planos (textContent)
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      if (el.tagName === 'TITLE') return;
      const key = el.getAttribute('data-i18n');
      const value = lookupKey(lang, key);
      if (typeof value === 'string') {
        el.textContent = value;
      }
    });

    // Textos enriquecidos con HTML (<br>, <strong>, <span>, <a>)
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      const value = lookupKey(lang, key);
      if (typeof value === 'string') {
        el.innerHTML = value;
      }
    });

    // Placeholders de inputs
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const value = lookupKey(lang, key);
      if (typeof value === 'string') {
        el.setAttribute('placeholder', value);
      }
    });

    // Atributos aria-label
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      const value = lookupKey(lang, key);
      if (typeof value === 'string') {
        el.setAttribute('aria-label', value);
      }
    });

    syncLanguageSelectors(lang);
  }

  function setLanguage(lang, options = {}) {
    const { persist = true, notify = true } = options;
    const nextLang = normalizeLang(lang);
    currentLang = nextLang;

    if (persist) {
      saveLang(nextLang);
    }

    if (document.readyState !== 'loading') {
      applyTranslations(nextLang);
    }

    if (notify) {
      window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang: nextLang } }));
    }

    return nextLang;
  }

  function getLanguage() {
    return currentLang;
  }

  // Inicializar idioma guardado desde localStorage
  currentLang = readSavedLang();
  document.documentElement.setAttribute('lang', currentLang);
  window.currentLanguage = currentLang;

  // Exponer API global
  window.i18n = {
    setLanguage,
    getLanguage,
    t
  };

  document.addEventListener('DOMContentLoaded', () => {
    currentLang = readSavedLang();
    applyTranslations(currentLang);
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang: currentLang } }));
  });
})();
