/** Site copy in Spanish. en.js has the same shape. */
const es = {
  lang: 'es',
  htmlLang: 'es-CO',
  ogLocale: 'es_CO',
  path: '/',

  meta: {
    title: 'Melissa Fonnegra | Ingeniera de Software · Desarrolladora web',
    description:
      'Melissa Fonnegra Zapata, Ingeniera de Software y desarrolladora web con más de 6 años de experiencia: frontend con React y Next.js, Drupal headless, despliegues en AWS, accesibilidad WCAG y SEO técnico.',
    ogDescription:
      'Desarrolladora web en Dentsu: sitios accesibles con React y Next.js sobre Drupal, para marcas de banca, salud, retail y consumo masivo.',
    twitterTitle: 'Melissa Fonnegra | Desarrolladora web',
    jobTitle: 'Ingeniera de Software · Desarrolladora web frontend y Drupal',
    keywords: [
      'Melissa Fonnegra',
      'Melissa Fonnegra Zapata',
      'Ingeniera de Software',
      'Frontend Developer',
      'Desarrolladora web',
      'Drupal headless',
      'Drupal 11',
      'React',
      'Next.js',
      'AWS',
      'Accesibilidad WCAG',
      'SEO técnico',
      'Medellín',
      'Colombia',
    ],
    ogTagline: 'Ingeniera de Software y desarrolladora web en Dentsu. Del diseño en Figma al sitio en producción.',
    knowsAbout: ['Accesibilidad web (WCAG)', 'SEO técnico', 'Drupal', 'Amazon Web Services'],
  },

  ids: {
    home: 'inicio',
    content: 'contenido',
    about: 'sobre-mi',
    strengths: 'como-trabajo',
    skills: 'habilidades',
    projects: 'proyectos',
    experience: 'trayectoria',
    contact: 'contacto',
  },

  ui: {
    skip: 'Saltar al contenido',
    mainNav: 'Principal',
    logo: 'Melissa Fonnegra, ir al inicio',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    dark: 'Modo oscuro',
    contrast: 'Alto contraste',
    inspect: 'Inspeccionar',
    inspectOn:
      'Modo inspección activado. Pasa el mouse o navega con Tab para ver cada componente. Pulsa Escape para salir.',
    switchLang: { short: 'EN', label: 'English version', href: '/en', lang: 'en' },
    contact: 'Contacto',
    preferences: 'Preferencias de visualización',
    caseStudy: {
      outcome: 'Resultado',
      toc: 'En esta página',
      top: 'Volver arriba',
      pager: 'Más proyectos',
      next: 'Siguiente: {title}',
    },
  },

  nav: [
    { id: 'about', label: 'Sobre mí' },
    { id: 'projects', label: 'Proyectos' },
    { id: 'skills', label: 'Habilidades' },
    { id: 'experience', label: 'Trayectoria' },
  ],

  hero: {
    lead: 'Ingeniera de Software y desarrolladora web en Dentsu. Llevo diseños de Figma a sitios accesibles con React y Next.js, y también me encargo de lo que hay detrás: Drupal, migraciones y despliegues en AWS.',
    primary: 'Ver proyectos',
    secondary: 'Escríbeme',
    photoAlt:
      'Melissa Fonnegra Zapata, con gafas y camiseta, de brazos cruzados frente a un fondo gris.',
    hint: 'Activa Inspeccionar para ver cómo está hecha cada parte.',
  },

  about: {
    title: 'Sobre mí',
    paragraphs: [
      'Soy Ingeniera de Software con más de 6 años de experiencia en desarrollo web. Desde 2020 trabajo en Dentsu, donde construyo y mantengo portales corporativos y landing pages para marcas de banca, salud, retail y consumo masivo, lidero proyectos y trabajo de la mano con los clientes.',
      'Mi fuerte es llevar prototipos de Figma a código: interfaces responsivas, accesibles y fieles al diseño, organizadas con Atomic Design. Trabajo con HTML semántico, SASS, Bootstrap 5, JavaScript moderno, React y Next.js, y con Drupal como CMS desacoplado (headless), donde también desarrollo módulos, migro contenido entre entornos y doy soporte a los despliegues en AWS.',
      'También cuido lo que no siempre se ve: accesibilidad WCAG, SEO técnico y planes de taggeo para medir resultados. Uso herramientas de IA para maquetar, refactorizar y resolver incidencias más rápido, sin perder calidad.',
    ],
    facts: [
      {
        term: 'Experiencia',
        detail: 'Más de 6 años, en Dentsu desde 2020.',
      },
      {
        term: 'Ubicación',
        detail: 'Bello, Antioquia (Colombia).',
      },
      {
        term: 'Formación',
        detail:
          'Ingeniería de Software en el Politécnico Grancolombiano; Tecnología ADSI y Técnico en Programación de Software en el SENA.',
      },
      {
        term: 'Idiomas',
        detail: 'Español nativo. Inglés intermedio en lectura y escritura; en conversación estoy mejorando para comunicarme cada vez mejor.',
      },
    ],
  },

  strengths: {
    title: 'Cómo trabajo',
    values: 'Me definen la honestidad, el respeto y la responsabilidad.',
    items: [
      {
        title: 'Liderazgo de proyectos y equipos',
        text: 'Lidero proyectos y equipos: planeo el trabajo, tomo decisiones y me hago cargo de que cada entrega salga bien.',
      },
      {
        title: 'Acompañamiento a personas nuevas',
        text: 'Guío a quienes llegan al equipo: les explico cómo trabajamos y los acompaño mientras se adaptan.',
      },
      {
        title: 'Comunicación con clientes',
        text: 'Hablo directamente con los clientes: entiendo lo que necesitan y les explico las soluciones técnicas en palabras sencillas.',
      },
      {
        title: 'Compromiso e iniciativa',
        text: 'Cumplo lo que acuerdo, propongo mejoras y analizo cada problema antes de resolverlo.',
      },
    ],
  },

  skills: {
    title: 'Con qué trabajo',
    lead: 'Las herramientas de mi día a día: desde la maquetación y el código hasta el CMS, la nube y la medición de resultados.',
    sets: [
      {
        name: 'Frontend y maquetación UI',
        skills: [
          'HTML5 semántico',
          'CSS3 y SASS',
          'Bootstrap 5',
          'Atomic Design',
          'Figma (Handoff / Dev Mode)',
          'Responsive Design',
          'Accesibilidad WCAG / a11y',
        ],
      },
      {
        name: 'JavaScript y frameworks',
        skills: [
          'JavaScript ES6+',
          'React.js',
          'Next.js',
          'jQuery',
          'APIs REST',
          'PWA',
        ],
      },
      {
        name: 'Backend y CMS',
        skills: [
          'Drupal 8 a 11',
          'Drupal desacoplado / Headless CMS',
          'PHP y módulos de Drupal',
          'Migración de contenido y configuración',
          'PostgreSQL y Supabase',
          'SSO con SAML / Azure Entra',
        ],
      },
      {
        name: 'Nube, calidad y analítica',
        skills: [
          'AWS: despliegues y soporte',
          'Git, GitHub y Bitbucket',
          'DDEV',
          'Pruebas con Vitest',
          'SEO técnico',
          'Plan de taggeo y analítica',
          'Desarrollo asistido por IA',
        ],
      },
    ],
  },

  projects: {
    title: 'Proyectos',
    lead: 'Mis proyectos personales y los portales que he desarrollado para clientes de Dentsu.',
    personalTitle: 'Personales',
    workTitle: 'En Dentsu',
    stackLabel: 'Tecnologías en Dentsu',
    filterLabel: 'Filtrar por sector',
    showAll: 'Ver {n} marcas más',
    hideAll: 'Ocultar marcas',
    countOne: '1 proyecto',
    countMany: '{n} proyectos',
    nudge: { name: 'Tú', chat: 'Prueba un filtro' },
    carousel: {
      role: 'carrusel',
      label: 'Proyectos en Dentsu',
      slide: 'página',
      slideLabel: '{n} de {total}',
      prev: 'Página anterior',
      next: 'Página siguiente',
      goTo: 'Ir a la página {n}',
    },
    card: {
      site: 'Ver sitio',
      siteSr: ' de {title} (se abre en una pestaña nueva)',
      code: 'Ver código',
      codeSr: ' de {title} en GitHub (se abre en una pestaña nueva)',
      tags: 'Tecnologías de {title}',
      caseStudy: 'Ver caso de estudio',
      caseStudySr: ' de {title}',
      gallery: {
        label: 'Capturas de {title}',
        open: ': ampliar captura',
        close: 'Cerrar capturas',
        prev: 'Captura anterior',
        next: 'Captura siguiente',
        count: '{n} de {total}',
        range: '{from}–{to} de {total}',
        hint: 'Usa las flechas izquierda y derecha para recorrer las capturas y Enter para ampliarlas.',
      },
    },
    personal: [
      {
        slug: 'melibar',
        caseStudy: '/proyectos/melibar',
        title: 'Melibar',
        description:
          'App web que diseñé y desarrollé para llevar mi emprendimiento de licores, en reemplazo de un Excel con errores. Registro una venta en segundos desde el celular; el stock, el costo promedio y la ganancia se calculan solos, y la app sugiere precios por categoría. Una compra se registra con la foto de la factura, que lee la IA de Gemini y yo reviso. También lleva clientes y domicilios, encargos de varios productos, una lista de compras que se arma sola, fiados, métricas por mes y respaldo en Excel. Como tiene login, estas capturas usan datos de ejemplo.',
        tags: ['Next.js', 'React', 'Supabase', 'PostgreSQL', 'Gemini API', 'PWA', 'SASS', 'Vitest'],
        github: null,
        demo: null,
        status: null,
        screens: [
          {
            src: '/projects/melibar/v3/login.webp',
            caption: 'Inicio de sesión',
            alt: 'Pantalla de inicio de sesión de Melibar con el sello de la marca, campos de correo y contraseña y el botón Entrar.',
          },
          {
            src: '/projects/melibar/v3/home.webp',
            caption: 'Inicio',
            alt: 'Inicio con botones de venta y compra, ventas del mes, ganancia y una lista de lo que requiere atención: encargos próximos, la lista de compras y productos agotados o con poco stock.',
          },
          {
            src: '/projects/melibar/v3/sale.webp',
            caption: 'Nueva venta',
            alt: 'Formulario de nueva venta: fecha resumida como Hoy, un tequila elegido con el buscador, su stock, cantidad, el precio mínimo seleccionado entre mínimo, recomendado y máximo, Nequi como medio de pago, y abajo una barra fija con el total y el botón Guardar venta.',
          },
          {
            src: '/projects/melibar/v3/invoice-read.webp',
            caption: 'Compra con factura',
            alt: 'Nueva compra después de leer la foto de la factura: proveedor, fecha y medio de pago llenos, y cada línea del tiquete, como AGUARD SIERRA 750, emparejada con un producto del catálogo, su cantidad y su costo.',
          },
          {
            src: '/projects/melibar/v3/invoice.webp',
            caption: 'Factura guardada',
            alt: 'Factura guardada con la foto del tiquete, el proveedor, la fecha y los tres productos comprados con su costo por unidad y su total.',
          },
          {
            src: '/projects/melibar/v3/products.webp',
            caption: 'Productos',
            alt: 'Lista de productos con pestañas En stock y Por encargo, filtros por categoría, costo promedio, precio mínimo y recomendado y una etiqueta de stock en verde, amarillo o rojo.',
          },
          {
            src: '/projects/melibar/v3/new-product.webp',
            caption: 'Nuevo producto',
            alt: 'Formulario de nuevo producto: al escribir el costo, la app sugiere el precio mínimo, recomendado y máximo según la categoría. Tiene una casilla para marcarlo como solo por encargo.',
          },
          {
            src: '/projects/melibar/v3/movements.webp',
            caption: 'Movimientos',
            alt: 'Historial de movimientos con totales de fiados, clientes y encargos, filtros por tipo, mes y producto, y compras y ventas con su cliente y domicilio.',
          },
          {
            src: '/projects/melibar/v3/customers.webp',
            caption: 'Clientes',
            alt: 'Lista de clientes ordenada por recurrencia, con cuántas compras lleva cada uno, cuánto ha comprado y la fecha de su última compra.',
          },
          {
            src: '/projects/melibar/v3/customer.webp',
            caption: 'Ficha de cliente',
            alt: 'Ficha de una clienta con total comprado, cada cuánto compra y qué compra más, y su historial con la dirección de entrega y botones para enviar al domiciliario y abrir en Maps.',
          },
          {
            src: '/projects/melibar/v3/debts.webp',
            caption: 'Fiados',
            alt: 'Fiados: total por cobrar y lista de clientes con lo que deben, desde cuándo y un botón para marcar pagado.',
          },
          {
            src: '/projects/melibar/v3/orders.webp',
            caption: 'Encargos',
            alt: 'Encargos activos por cliente, cada uno con varios productos, fecha de entrega, total y anticipo, un solo botón con el siguiente paso, Conseguido o Entregar, y un menú con las demás acciones.',
          },
          {
            src: '/projects/melibar/v3/shopping-list.webp',
            caption: 'Lista de compras',
            alt: 'Lista de compras armada sola con lo que falta para los encargos y lo agotado, con la clienta que lo pidió, cantidades editables y botones para compartirla y guardar la compra.',
          },
          {
            src: '/projects/melibar/v3/metrics.webp',
            caption: 'Métricas',
            alt: 'Métricas del mes: ventas, costo de lo vendido, domicilios, ganancia y margen, unidades, pérdidas y anticipos recibidos, y una gráfica de ventas por mes.',
          },
        ],
      },
      {
        slug: 'portfolio',
        caseStudy: null,
        title: 'Portfolio',
        description:
          'Mi portafolio, diseñado y desarrollado por mí con Next.js, SASS y Atomic Design. Bilingüe, accesible y con SEO técnico. Con el modo “Inspeccionar” puedes ver cómo está construido cada componente.',
        tags: ['Next.js', 'React', 'SASS', 'Atomic Design', 'DDEV', 'Vercel'],
        github: 'https://github.com/melissafonnegra5/portfolio',
        demo: null,
        status: null,
      },
      {
        slug: 'retazos-negros',
        caseStudy: null,
        title: 'Retazos Negros',
        description:
          'Mi blog personal bilingüe (español e inglés), con rutas por idioma, SEO técnico, datos estructurados, RSS y suscripción al newsletter.',
        tags: ['Astro', 'i18n', 'SEO', 'JSON-LD', 'RSS'],
        github: null,
        demo: null,
        status: 'En construcción',
      },
    ],
    stack: ['JavaScript ES6+', 'React', 'Next.js', 'HTML / CSS', 'SASS', 'Bootstrap 5', 'Drupal 8 a 11', 'PHP', 'AWS'],

    sectors: [
      { key: 'all', label: 'Todos' },
      { key: 'salud', label: 'Salud' },
      { key: 'finanzas', label: 'Banca y finanzas' },
      { key: 'consumo', label: 'Retail y consumo' },
      { key: 'corporativo', label: 'Corporativo y tecnología' },
    ],
    brands: [
      { name: 'Famisanar', type: 'Portal web', sector: 'salud' },
      { name: 'Nueva EPS', type: 'Portal web', sector: 'salud', url: 'https://nuevaeps.com.co/', featured: true },
      { name: 'Colsubsidio Salud', type: 'Portal web', sector: 'salud', url: 'https://salud.colsubsidio.com/' },
      { name: 'Banesco Panamá', type: 'Portal web', sector: 'finanzas' },
      { name: 'Ban100', type: 'Portal web', sector: 'finanzas', url: 'https://www.ban100.com.co/' },
      { name: 'Credivalores', type: 'Portal web', sector: 'finanzas' },
      { name: 'Mastercard', type: 'Campañas de fidelización', sector: 'finanzas', featured: true },
      { name: 'Diageo', type: 'Landings promocionales', sector: 'consumo', featured: true },
      { name: 'FLA', type: 'Landing Barú', sector: 'consumo' },
      { name: 'Haceb Servicio', type: 'Portal web', sector: 'consumo' },
      { name: 'Haceb Blog', type: 'Portal web', sector: 'consumo' },
      { name: 'Línea Directa', type: 'Aplicación web', sector: 'consumo' },
      { name: 'Colsubsidio.com', type: 'Portal web', sector: 'corporativo', url: 'https://www.colsubsidio.com/', featured: true },
      { name: 'Colsubsidio Teatro', type: 'Portal web', sector: 'corporativo', url: 'https://www.teatrocolsubsidio.com/' },
      { name: 'Constructora Bolívar', type: 'Portal web', sector: 'corporativo' },
      { name: 'Londoño Gómez', type: 'Portal web', sector: 'corporativo', url: 'https://londonogomez.com/' },
      { name: 'Grupo UMA', type: 'Portal web', sector: 'corporativo' },
      { name: 'Rappi', type: 'Portal web (About)', sector: 'corporativo' },
      { name: 'Navegg', type: 'Portal web', sector: 'corporativo', url: 'https://www.navegg.com/br' },
    ],
  },

  caseStudies: {
    melibar: {
      path: '/proyectos/melibar',
      meta: {
        title: 'Melibar · Caso de estudio | Melissa Fonnegra',
        description:
          'Cómo diseñé y construí Melibar, la app con la que llevo el inventario, las ventas, los encargos y los clientes de mi emprendimiento de licores: de un Excel con errores a una PWA con Next.js, Supabase y lectura de facturas con IA.',
      },
      back: 'Volver a proyectos',
      eyebrow: 'Caso de estudio · Proyecto personal',
      title: 'Melibar',
      lead:
        'La app web con la que llevo mi emprendimiento de licores. Reemplazó un Excel que ya daba números equivocados, y hoy la uso todos los días desde el celular para registrar ventas, encargos y domicilios, y para cargar las compras con solo tomarle una foto a la factura.',
      outcome: [
        'En uso diario, instalada como app en mi iPhone.',
        'Una venta se registra en segundos, y una compra, con la foto de la factura que lee la IA y yo reviso.',
        '449 pruebas automatizadas y $0 en servicios.',
      ],
      factsLabel: 'Datos del proyecto',
      facts: [
        {
          term: 'Mi rol',
          detail: 'Producto, diseño y desarrollo, de principio a fin.',
        },
        {
          term: 'Tiempo',
          detail: 'Un mes, entre noviembre y diciembre de 2026, y sigue creciendo con el uso.',
        },
        {
          term: 'Stack',
          detail: 'Next.js, React, SASS, Supabase (PostgreSQL), la API de Gemini y Vercel.',
        },
        {
          term: 'Estado',
          detail: 'En uso diario, instalada como app en mi iPhone.',
        },
      ],
      cover: [
        {
          src: '/projects/melibar/v3/home-dark.webp',
          alt:
            'Inicio de Melibar en tema oscuro: botones de venta y compra, ventas del mes y alertas de encargos y stock.',
        },
        {
          src: '/projects/melibar/v3/home.webp',
          alt: 'La misma pantalla de inicio en tema claro, en tono crema.',
        },
      ],
      sections: [
        {
          key: 'problem',
          id: 'problema',
          title: 'El problema',
          type: 'text',
          paragraphs: [
            'Llevaba el inventario en un Excel con hojas de inventario, movimientos, compras y un resumen. Funcionaba, pero con el tiempo los errores empezaron a distorsionar los números:',
          ],
          list: [
            'Las ventas totales se sumaban dos veces en una celda.',
            'El valor del inventario ignoraba los productos agregados después.',
            'Agregar un producto obligaba a tocar tres hojas y copiar fórmulas.',
            'Sin listas desplegables, se colaban variantes como “Transferencia ” con un espacio de más.',
            'No había forma de ver quién me debía plata.',
          ],
        },
        {
          key: 'goals',
          id: 'objetivos',
          title: 'Qué debía lograr',
          type: 'compare',
          columns: [
            {
              title: 'Objetivos',
              items: [
                'Registrar una venta en menos de 15 segundos desde el celular.',
                'Crear un producto en una sola pantalla, con precios sugeridos.',
                'Stock, costo promedio y ganancia siempre calculados y siempre correctos.',
                'Métricas por mes que se puedan comparar.',
                'Ver y saldar los fiados.',
                'Registrar una compra completa a partir de la foto de la factura.',
                'Organizar los encargos y los domicilios por cliente.',
              ],
            },
            {
              title: 'Sería un fracaso si…',
              items: [
                'Registrar una venta fuera más lento que escribir una fila en el Excel.',
                'Los números no cuadraran con lo que sé que tengo.',
                'Se perdieran datos.',
                'Alguien más pudiera ver mis datos.',
                'La IA guardara algo que yo no revisé.',
              ],
            },
          ],
        },
        {
          key: 'decisions',
          id: 'decisiones',
          title: 'Decisiones clave',
          type: 'notes',
          lead:
            'Para cada decisión comparé opciones y me quedé con la más simple que cumpliera los objetivos.',
          featured: 3,
          items: [
            {
              title: 'Calcular, no guardar',
              text:
                'El stock, el costo y la ganancia nunca se guardan: se calculan a partir de los movimientos. Si corrijo una compra vieja, las ganancias de las ventas posteriores se corrigen solas.',
            },
            {
              title: 'La IA propone, yo decido',
              text:
                'Gemini lee la foto de la factura con una respuesta en JSON que sigue un esquema, y el servidor valida cada línea contra mi catálogo antes de mostrarla. El resultado es un borrador: nada se guarda hasta que lo reviso. La clave de la API vive solo en el servidor.',
            },
            {
              title: 'Seguridad por fila',
              text:
                'Cada tabla tiene políticas de Row Level Security: la base de datos solo entrega y acepta los datos de quien inició sesión.',
            },
            {
              title: 'Next.js y Supabase',
              text:
                'Comparé Firebase y una app sobre Google Sheets. Elegí Supabase porque una base de datos relacional hace naturales las sumas por mes y el costo promedio, y su plan gratuito alcanza.',
            },
            {
              title: 'Ventas cortas, encargos y compras completos',
              text:
                'Una venta sigue siendo de un solo producto, para que el formulario sea corto y rápido. Los encargos y las compras sí llevan varios: un encargo agrupa lo que pide un cliente, y una compra es la factura entera.',
            },
            {
              title: 'Precios sugeridos',
              text:
                'Cada categoría tiene un recargo mínimo, recomendado y máximo. Al escribir el costo, la app propone los tres precios redondeados a miles, y los puedo editar.',
            },
            {
              title: 'Nunca borrar datos',
              text:
                'Los cambios a la base de datos solo agregan tablas y columnas. Antes de publicar uno, hago una copia de los datos reales y después comparo los conteos para confirmar que no se perdió nada.',
            },
            {
              title: 'Rápida en el celular',
              text:
                'La sesión se verifica con la firma del token, sin preguntarle al servidor de autenticación; la navegación dentro de la app no pasa por el servidor, y después de guardar hay una sola recarga en segundo plano.',
            },
            {
              title: 'App instalable, no de tienda',
              text:
                'Es una PWA: se instala en la pantalla de inicio del iPhone sin pasar por la App Store y se actualiza con cada despliegue.',
            },
          ],
        },
        {
          key: 'brand',
          id: 'marca',
          title: 'Una interfaz con identidad',
          type: 'phones',
          paragraphs: [
            'Quería que la app se sintiera mía y no como un inventario genérico. Partí del logo de la marca, un sello minimalista en blanco y negro, para definir la paleta, la tipografía y el ícono.',
            'El tema oscuro, “Reserva oculta”, es el principal, y el claro, en tono crema, sigue la configuración del iPhone. Lo apliqué cambiando los tokens de diseño, sin rediseñar las pantallas, para no cambiar la forma de usarla.',
          ],
          images: [
            {
              src: '/projects/melibar/v3/login-dark.webp',
              alt:
                'Inicio de sesión en tema oscuro, con el sello de la marca en crema sobre fondo casi negro.',
            },
            {
              src: '/projects/melibar/v3/sale-dark.webp',
              alt:
                'Formulario de nueva venta en tema oscuro, con el precio recomendado y el medio de pago seleccionados.',
            },
          ],
        },
        {
          key: 'process',
          id: 'proceso',
          title: 'Cómo lo construí',
          type: 'timeline',
          lead:
            'Trabajé con Claude Code, un asistente de programación con IA. Yo definí el problema, tomé las decisiones y revisé cada entrega; la IA me ayudó a escribir especificaciones, planes y código, siempre con pruebas.',
          items: [
            {
              period: '24 de noviembre',
              role: 'Especificación y plan',
              summary:
                'Escribí qué debía hacer la app, qué no y cómo saber si funcionaba. De ahí salió un plan de 17 pasos.',
            },
            {
              period: 'Noviembre – diciembre',
              role: 'Construcción guiada por pruebas',
              summary:
                'Cada regla de cálculo se escribió primero como prueba. Un script cargó los datos del Excel y la app tuvo que reproducir sus mismos totales de control.',
            },
            {
              period: '7 de diciembre',
              role: 'Estilo de marca',
              summary:
                'Paleta, tipografía, sello e ícono a partir del logo, con tema oscuro y claro.',
            },
            {
              period: '16 de diciembre',
              role: 'Uso real y ajustes',
              summary:
                'Después de usarla en el iPhone hice una lista de lo que estorbaba: escribir la cantidad a mano, ver solo productos con stock al vender, proveedores en una lista y un Excel de respaldo más legible.',
            },
            {
              period: '23 de diciembre',
              role: 'Clientes, encargos y lista de compras',
              summary:
                'Clientes con direcciones, historial y métricas, y ventas a domicilio con el mensaje listo para el domiciliario. Encargos de varios productos con anticipo, y una lista de compras que se arma sola con lo que falta.',
            },
            {
              period: '24 de diciembre',
              role: 'Facturas con IA',
              summary:
                'La compra pasó a ser la factura completa: tomo la foto, Gemini la lee y yo confirmo. Los productos que solo vendo por encargo quedaron en una lista aparte, y los guardados se volvieron más rápidos.',
            },
          ],
        },
        {
          key: 'quality',
          id: 'calidad',
          title: 'Calidad',
          type: 'stats',
          stats: [
            {
              value: '449',
              label: 'pruebas automatizadas',
            },
            {
              value: '100',
              label: 'commits',
            },
            {
              value: '1',
              label: 'mes',
            },
            {
              value: '$0',
              label: 'en servicios',
            },
          ],
          paragraphs: [
            'Las pruebas cubren las reglas de cálculo, los formularios, la importación y las políticas de seguridad de la base de datos. Antes de empezar a usarla comparé los totales de la app con los del Excel para confirmar que cuadraban. Cada entrega pasa por una revisión de código con un agente de IA aparte, y la exportación a Excel me sirve de respaldo.',
          ],
        },
        {
          key: 'tour',
          id: 'recorrido',
          title: 'Recorrido por la app',
          type: 'gallery',
          lead: 'Las capturas usan datos de ejemplo: los datos reales son privados.',
        },
        {
          key: 'next',
          id: 'lo-que-sigue',
          title: 'Lo que sigue',
          type: 'text',
          paragraphs: [],
          list: [
            'Afinar la lectura de facturas con más tiquetes reales.',
            'Algún día, una tienda en línea sobre el mismo inventario.',
          ],
        },
      ],
    },
  },

  experience: {
    title: 'Trayectoria',
    lead: 'Mi trabajo en Dentsu y la formación que me trajo hasta aquí.',
    workTitle: 'Experiencia laboral',
    studyTitle: 'Formación',
    more: 'Ver {n} logros más',
    less: 'Ver menos',
    items: [
      {
        id: 'poli',
        kind: 'study',
        role: 'Ingeniería de Software',
        place: 'Politécnico Grancolombiano',
        period: '2022 – 2024',
        summary: 'Pregrado profesional. Graduada.',
        highlights: [],
      },
      {
        id: 'dentsu',
        kind: 'work',
        role: 'Frontend Developer',
        place: 'Dentsu, Medellín',
        period: 'Marzo 2021 – hoy',
        summary:
          'Construyo, maqueto y mantengo portales corporativos, aplicaciones web y landing pages promocionales para marcas líderes, con alta exigencia técnica y visual.',
        highlights: [
          'Lidero proyectos, acompaño a las personas nuevas del equipo y hablo directamente con los clientes.',
          'Migración del portal de una caja de compensación de Pantheon a AWS (Drupal 10 → 11): código, configuración y más de 100 contenidos, sin chocar con lo que ya existía.',
          'Arquitectura desacoplada: backends en Drupal 8 a 11 integrados con interfaces en React y Next.js.',
          'Traslado pixel-perfect de prototipos en Figma (Dev Mode, variables y tokens) a código con Atomic Design.',
          'Accesibilidad WCAG 2.1, SEO técnico y planes de taggeo para medir conversiones.',
          'Diagnóstico de incidencias en producción e integraciones, como la búsqueda del sitio y el inicio de sesión corporativo (SSO), con guías técnicas para el equipo.',
          'Componentes en JavaScript ES6+: filtros dinámicos, simuladores, calculadoras y breadcrumbs.',
          'Desarrollo asistido por IA para maquetar, refactorizar y resolver incidencias más rápido.',
        ],
      },
      {
        id: 'dentsu-aprendiz',
        kind: 'work',
        role: 'Aprendiz de desarrollo',
        place: 'Dentsu, Medellín',
        period: 'Junio – diciembre 2020',
        summary:
          'Cargaba contenido en sitios web, administraba aplicativos web y maquetaba landing pages con HTML, SASS y Bootstrap.',
        highlights: [],
      },
      {
        id: 'adsi',
        kind: 'study',
        role: 'Tecnología en Análisis y Desarrollo de Sistemas (ADSI)',
        place: 'SENA Medellín',
        period: '2019 – 2020',
        summary: 'Tecnóloga. Titulada.',
        highlights: [],
      },
      {
        id: 'tecnico',
        kind: 'study',
        role: 'Técnico en Programación de Software',
        place: 'SENA Medellín',
        period: '2017 – 2018',
        summary:
          'Técnica. Titulada. Complementado con Fundamentos de Metodologías Ágiles (SENA) y el Proyecto Intercambio Virtual de inglés.',
        highlights: [],
      },
    ],
  },

  contact: {
    title: 'Hablemos',
    lead: '¿Tienes una vacante frontend, un proyecto o quieres hablar de Drupal headless? Escríbeme.',
    newTab: ' (se abre en una pestaña nueva)',
    copy: 'Copiar correo',
    copied: 'Correo copiado',
    copyError: 'No se pudo copiar. Selecciona el correo para copiarlo.',
    madeWith: 'Diseñado y desarrollado por mí con Next.js, SASS y Atomic Design.',
  },
};

export default es;
