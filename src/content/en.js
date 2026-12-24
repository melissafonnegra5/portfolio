/** Site copy in English. Same shape as es.js. */
const en = {
  lang: 'en',
  htmlLang: 'en',
  ogLocale: 'en_US',
  path: '/en',

  meta: {
    title: 'Melissa Fonnegra | Software Engineer · Web Developer',
    description:
      'Melissa Fonnegra Zapata, Software Engineer and web developer with 6+ years of experience: front end with React and Next.js, headless Drupal, AWS deployments, WCAG accessibility and technical SEO.',
    ogDescription:
      'Web developer at Dentsu: accessible websites with React and Next.js on top of Drupal, for brands in banking, healthcare, retail and consumer goods.',
    twitterTitle: 'Melissa Fonnegra | Web Developer',
    jobTitle: 'Software Engineer · Front-end & Drupal Web Developer',
    keywords: [
      'Melissa Fonnegra',
      'Melissa Fonnegra Zapata',
      'Software Engineer',
      'Frontend Developer',
      'Web Developer',
      'Headless Drupal',
      'Drupal 11',
      'React',
      'Next.js',
      'AWS',
      'WCAG accessibility',
      'Technical SEO',
      'Medellín',
      'Colombia',
    ],
    ogTagline: 'Software Engineer and web developer at Dentsu. From the Figma design to the live site.',
    knowsAbout: ['Web accessibility (WCAG)', 'Technical SEO', 'Drupal', 'Amazon Web Services'],
  },

  ids: {
    home: 'home',
    content: 'content',
    about: 'about',
    strengths: 'how-i-work',
    skills: 'skills',
    projects: 'projects',
    experience: 'experience',
    contact: 'contact',
  },

  ui: {
    skip: 'Skip to content',
    mainNav: 'Main',
    logo: 'Melissa Fonnegra, back to top',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    dark: 'Dark mode',
    contrast: 'High contrast',
    inspect: 'Inspect',
    inspectOn:
      'Inspect mode on. Hover or Tab through the page to see each component. Press Escape to exit.',
    switchLang: { short: 'ES', label: 'Versión en español', href: '/', lang: 'es' },
    contact: 'Contact',
    preferences: 'Display preferences',
    caseStudy: {
      outcome: 'Outcome',
      toc: 'On this page',
      top: 'Back to top',
      pager: 'More projects',
      next: 'Next: {title}',
    },
  },

  nav: [
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
  ],

  hero: {
    lead: 'Software Engineer and web developer at Dentsu. I take Figma designs to accessible websites with React and Next.js, and I also handle what runs behind them: Drupal, migrations and AWS deployments.',
    primary: 'See projects',
    secondary: 'Get in touch',
    photoAlt:
      'Melissa Fonnegra Zapata, wearing glasses and a T-shirt, arms crossed against a gray background.',
    hint: 'Turn on Inspect to see how each part is built.',
  },

  about: {
    title: 'About me',
    paragraphs: [
      "I'm a Software Engineer with 6+ years of experience in web development. Since 2020 I've worked at Dentsu, where I build and maintain corporate websites and landing pages for brands in banking, healthcare, retail and consumer goods, lead projects and work closely with clients.",
      'My strength is taking Figma prototypes to code: responsive, accessible interfaces that stay true to the design, organized with Atomic Design. I work with semantic HTML, SASS, Bootstrap 5, modern JavaScript, React and Next.js, and with Drupal as a decoupled (headless) CMS, where I also build modules, migrate content between environments and support AWS deployments.',
      "I also take care of what isn't always visible: WCAG accessibility, technical SEO and tagging plans to measure results. I use AI tools to build layouts, refactor and fix issues faster, without compromising quality.",
    ],
    facts: [
      {
        term: 'Experience',
        detail: '6+ years, at Dentsu since 2020.',
      },
      {
        term: 'Location',
        detail: 'Bello, Antioquia (Colombia).',
      },
      {
        term: 'Education',
        detail:
          'Software Engineering degree from Politécnico Grancolombiano; Systems Analysis and Development (ADSI) technologist and Software Programming technician from SENA.',
      },
      {
        term: 'Languages',
        detail: 'Spanish (native). Intermediate English for reading and writing; I’m currently improving my speaking to communicate better.',
      },
    ],
  },

  strengths: {
    title: 'How I work',
    values: 'Honesty, respect and responsibility define me.',
    items: [
      {
        title: 'Leading projects & teams',
        text: 'I lead projects and teams: I plan the work, make decisions and take ownership of getting every delivery right.',
      },
      {
        title: 'Mentoring new teammates',
        text: 'I guide people who join the team: I show them how we work and support them while they settle in.',
      },
      {
        title: 'Client communication',
        text: 'I talk directly with clients: I understand what they need and explain technical solutions in plain words.',
      },
      {
        title: 'Commitment & initiative',
        text: 'I deliver on what I agree to, suggest improvements and analyze each problem before solving it.',
      },
    ],
  },

  skills: {
    title: 'What I work with',
    lead: 'The tools I use every day: from layouts and code to the CMS, the cloud and measuring results.',
    sets: [
      {
        name: 'Frontend & UI development',
        skills: [
          'Semantic HTML5',
          'CSS3 & SASS',
          'Bootstrap 5',
          'Atomic Design',
          'Figma (Handoff / Dev Mode)',
          'Responsive design',
          'WCAG accessibility / a11y',
        ],
      },
      {
        name: 'JavaScript & frameworks',
        skills: [
          'JavaScript ES6+',
          'React.js',
          'Next.js',
          'jQuery',
          'REST APIs',
          'PWA',
        ],
      },
      {
        name: 'Back end & CMS',
        skills: [
          'Drupal 8 to 11',
          'Decoupled Drupal / Headless CMS',
          'PHP & Drupal modules',
          'Content & config migration',
          'PostgreSQL & Supabase',
          'SSO with SAML / Azure Entra',
        ],
      },
      {
        name: 'Cloud, quality & analytics',
        skills: [
          'AWS: deployments & support',
          'Git, GitHub & Bitbucket',
          'DDEV',
          'Testing with Vitest',
          'Technical SEO',
          'Tagging plans & analytics',
          'AI-assisted development',
        ],
      },
    ],
  },

  projects: {
    title: 'Projects',
    lead: "My personal projects and the websites I've built for Dentsu clients.",
    personalTitle: 'Personal',
    workTitle: 'At Dentsu',
    stackLabel: 'Technologies at Dentsu',
    filterLabel: 'Filter by industry',
    showAll: 'See {n} more brands',
    hideAll: 'Hide brands',
    countOne: '1 project',
    countMany: '{n} projects',
    nudge: { name: 'You', chat: 'Try a filter' },
    carousel: {
      role: 'carousel',
      label: 'Projects at Dentsu',
      slide: 'page',
      slideLabel: '{n} of {total}',
      prev: 'Previous page',
      next: 'Next page',
      goTo: 'Go to page {n}',
    },
    card: {
      site: 'View site',
      siteSr: ' for {title} (opens in a new tab)',
      code: 'View code',
      codeSr: ' for {title} on GitHub (opens in a new tab)',
      tags: '{title} technologies',
      caseStudy: 'Read the case study',
      caseStudySr: ' for {title}',
      gallery: {
        label: '{title} screenshots',
        open: ': enlarge screenshot',
        close: 'Close screenshots',
        prev: 'Previous screenshot',
        next: 'Next screenshot',
        count: '{n} of {total}',
        range: '{from}–{to} of {total}',
        hint: 'Use the left and right arrow keys to browse the screenshots and Enter to enlarge one.',
      },
    },
    personal: [
      {
        slug: 'melibar',
        caseStudy: '/en/projects/melibar',
        title: 'Melibar',
        description:
          'A web app I designed and built to run my small liquor business, replacing a spreadsheet full of errors. I log a sale from my phone in seconds; stock, average cost and profit are calculated automatically, and the app suggests prices by category. A purchase is logged from a photo of the receipt, which Gemini AI reads and I review. It also tracks customers and deliveries, multi-product orders, a shopping list that builds itself, customer tabs, monthly metrics and Excel backups. It sits behind a login, so these screenshots use sample data. The interface is in Spanish.',
        tags: ['Next.js', 'React', 'Supabase', 'PostgreSQL', 'Gemini API', 'PWA', 'SASS', 'Vitest'],
        github: null,
        demo: null,
        status: null,
        screens: [
          {
            src: '/projects/melibar/v3/login.webp',
            caption: 'Sign in',
            alt: 'Melibar sign-in screen with the brand seal, email and password fields and the sign-in button.',
          },
          {
            src: '/projects/melibar/v3/home.webp',
            caption: 'Home',
            alt: 'Home screen with sale and purchase buttons, monthly sales, profit and a list of what needs attention: upcoming orders, the shopping list and products that are out or running low.',
          },
          {
            src: '/projects/melibar/v3/sale.webp',
            caption: 'New sale',
            alt: 'New sale form: date shortened to Today, a tequila chosen with the search field, its stock, quantity, the minimum price picked from minimum, recommended and maximum, a mobile wallet as payment method, and a sticky bottom bar with the total and the Save sale button.',
          },
          {
            src: '/projects/melibar/v3/invoice-read.webp',
            caption: 'Purchase from a receipt',
            alt: 'New purchase after reading the receipt photo: supplier, date and payment method filled in, and each receipt line, such as AGUARD SIERRA 750, matched to a catalog product with its quantity and cost.',
          },
          {
            src: '/projects/melibar/v3/invoice.webp',
            caption: 'Saved receipt',
            alt: 'Saved receipt with the photo, the supplier, the date and the three products bought with their unit cost and total.',
          },
          {
            src: '/projects/melibar/v3/products.webp',
            caption: 'Products',
            alt: 'Product list with In stock and By order tabs, category filters, average cost, minimum and recommended price and a green, yellow or red stock badge.',
          },
          {
            src: '/projects/melibar/v3/new-product.webp',
            caption: 'New product',
            alt: 'New product form: once the cost is typed, the app suggests minimum, recommended and maximum prices from the category. A checkbox marks it as sold by order only.',
          },
          {
            src: '/projects/melibar/v3/movements.webp',
            caption: 'Movements',
            alt: 'Movement history with tab, customer and order totals, filters by type, month and product, and purchases and sales with their customer and delivery.',
          },
          {
            src: '/projects/melibar/v3/customers.webp',
            caption: 'Customers',
            alt: 'Customer list sorted by how often they buy, with each one’s number of purchases, total spent and last purchase date.',
          },
          {
            src: '/projects/melibar/v3/customer.webp',
            caption: 'Customer page',
            alt: 'A customer’s page with total spent, how often she buys and what she buys most, and her history with the delivery address and buttons to send it to the courier and open it in Maps.',
          },
          {
            src: '/projects/melibar/v3/debts.webp',
            caption: 'Customer tabs',
            alt: 'Customer tabs: total owed and a list of customers with what they owe, since when, and a button to mark it paid.',
          },
          {
            src: '/projects/melibar/v3/orders.webp',
            caption: 'Orders',
            alt: 'Active orders by customer, each with several products, due date, total and advance payment, a single button for the next step, Sourced or Deliver, and a menu with the other actions.',
          },
          {
            src: '/projects/melibar/v3/shopping-list.webp',
            caption: 'Shopping list',
            alt: 'Shopping list built automatically from what orders still need and what ran out, with the customer who asked for it, editable quantities and buttons to share it and save the purchase.',
          },
          {
            src: '/projects/melibar/v3/metrics.webp',
            caption: 'Metrics',
            alt: 'Monthly metrics: sales, cost of goods sold, deliveries, profit and margin, units, losses and advances received, and a chart of sales by month.',
          },
        ],
      },
      {
        slug: 'portfolio',
        caseStudy: null,
        title: 'Portfolio',
        description:
          'My portfolio, designed and built by me with Next.js, SASS and Atomic Design. Bilingual, accessible and SEO-ready. Turn on “Inspect” to see how each component is built.',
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
          'My bilingual personal blog (Spanish and English), with per-language routes, technical SEO, structured data, RSS and a newsletter sign-up.',
        tags: ['Astro', 'i18n', 'SEO', 'JSON-LD', 'RSS'],
        github: null,
        demo: null,
        status: 'In progress',
      },
    ],
    stack: ['JavaScript ES6+', 'React', 'Next.js', 'HTML / CSS', 'SASS', 'Bootstrap 5', 'Drupal 8 to 11', 'PHP', 'AWS'],

    sectors: [
      { key: 'all', label: 'All' },
      { key: 'salud', label: 'Healthcare' },
      { key: 'finanzas', label: 'Banking & finance' },
      { key: 'consumo', label: 'Retail & consumer' },
      { key: 'corporativo', label: 'Corporate & tech' },
    ],
    brands: [
      { name: 'Famisanar', type: 'Website', sector: 'salud' },
      { name: 'Nueva EPS', type: 'Website', sector: 'salud', url: 'https://nuevaeps.com.co/', featured: true },
      { name: 'Colsubsidio Salud', type: 'Website', sector: 'salud', url: 'https://salud.colsubsidio.com/' },
      { name: 'Banesco Panamá', type: 'Website', sector: 'finanzas' },
      { name: 'Ban100', type: 'Website', sector: 'finanzas', url: 'https://www.ban100.com.co/' },
      { name: 'Credivalores', type: 'Website', sector: 'finanzas' },
      { name: 'Mastercard', type: 'Loyalty campaigns', sector: 'finanzas', featured: true },
      { name: 'Diageo', type: 'Promotional landing pages', sector: 'consumo', featured: true },
      { name: 'FLA', type: 'Barú landing page', sector: 'consumo' },
      { name: 'Haceb Servicio', type: 'Website', sector: 'consumo' },
      { name: 'Haceb Blog', type: 'Website', sector: 'consumo' },
      { name: 'Línea Directa', type: 'Web app', sector: 'consumo' },
      { name: 'Colsubsidio.com', type: 'Website', sector: 'corporativo', url: 'https://www.colsubsidio.com/', featured: true },
      { name: 'Colsubsidio Teatro', type: 'Website', sector: 'corporativo', url: 'https://www.teatrocolsubsidio.com/' },
      { name: 'Constructora Bolívar', type: 'Website', sector: 'corporativo' },
      { name: 'Londoño Gómez', type: 'Website', sector: 'corporativo', url: 'https://londonogomez.com/' },
      { name: 'Grupo UMA', type: 'Website', sector: 'corporativo' },
      { name: 'Rappi', type: 'Website (About)', sector: 'corporativo' },
      { name: 'Navegg', type: 'Website', sector: 'corporativo', url: 'https://www.navegg.com/br' },
    ],
  },

  caseStudies: {
    melibar: {
      path: '/en/projects/melibar',
      meta: {
        title: 'Melibar · Case study | Melissa Fonnegra',
        description:
          'How I designed and built Melibar, the app I use to track inventory, sales, orders and customers for my small liquor business: from an error-prone spreadsheet to a PWA with Next.js, Supabase and AI receipt reading.',
      },
      back: 'Back to projects',
      eyebrow: 'Case study · Personal project',
      title: 'Melibar',
      lead:
        'The web app I use to run my small liquor business. It replaced a spreadsheet that was already giving wrong numbers, and today I use it every day on my phone to log sales, orders and deliveries, and to enter purchases just by taking a photo of the receipt.',
      outcome: [
        'In daily use, installed as an app on my iPhone.',
        'A sale is logged in seconds, and a purchase from a photo of the receipt that AI reads and I review.',
        '449 automated tests and $0 in services.',
      ],
      factsLabel: 'Project facts',
      facts: [
        {
          term: 'My role',
          detail: 'Product, design and development, end to end.',
        },
        {
          term: 'Timeline',
          detail: 'One month, between November and December 2026, and it keeps growing with use.',
        },
        {
          term: 'Stack',
          detail: 'Next.js, React, SASS, Supabase (PostgreSQL), the Gemini API and Vercel.',
        },
        {
          term: 'Status',
          detail: 'In daily use, installed as an app on my iPhone.',
        },
      ],
      cover: [
        {
          src: '/projects/melibar/v3/home-dark.webp',
          alt:
            'Melibar home screen in the dark theme: sale and purchase buttons, monthly sales and order and stock alerts.',
        },
        {
          src: '/projects/melibar/v3/home.webp',
          alt: 'The same home screen in the cream light theme.',
        },
      ],
      sections: [
        {
          key: 'problem',
          id: 'problem',
          title: 'The problem',
          type: 'text',
          paragraphs: [
            'I tracked inventory in a spreadsheet with sheets for stock, movements, purchases and a summary. It worked, but over time errors started to skew the numbers:',
          ],
          list: [
            'Total sales were added twice in one cell.',
            'The inventory value ignored products added later.',
            'Adding a product meant editing three sheets and copying formulas.',
            'With no dropdowns, variants slipped in, like “Transferencia ” with a trailing space.',
            'There was no way to see who owed me money.',
          ],
        },
        {
          key: 'goals',
          id: 'goals',
          title: 'What it had to do',
          type: 'compare',
          columns: [
            {
              title: 'Goals',
              items: [
                'Log a sale from my phone in under 15 seconds.',
                'Create a product on a single screen, with suggested prices.',
                'Stock, average cost and profit always calculated and always right.',
                'Monthly metrics that can be compared.',
                'See and settle customer tabs.',
                'Log a whole purchase from a photo of the receipt.',
                'Organize orders and deliveries by customer.',
              ],
            },
            {
              title: 'It would be a failure if…',
              items: [
                'Logging a sale took longer than typing a row in the spreadsheet.',
                'The numbers didn’t match what I know I have.',
                'Data got lost.',
                'Someone else could see my data.',
                'The AI saved something I hadn’t reviewed.',
              ],
            },
          ],
        },
        {
          key: 'decisions',
          id: 'decisions',
          title: 'Key decisions',
          type: 'notes',
          lead:
            'For each decision I compared options and kept the simplest one that met the goals.',
          featured: 3,
          items: [
            {
              title: 'Calculate, don’t store',
              text:
                'Stock, cost and profit are never stored: they’re calculated from the movements. If I fix an old purchase, the profit of later sales updates on its own.',
            },
            {
              title: 'The AI proposes, I decide',
              text:
                'Gemini reads the receipt photo and answers in JSON that follows a schema, and the server checks every line against my catalog before showing it. The result is a draft: nothing is saved until I review it. The API key lives only on the server.',
            },
            {
              title: 'Row-level security',
              text:
                'Every table has Row Level Security policies: the database only returns and accepts the signed-in user’s data.',
            },
            {
              title: 'Next.js and Supabase',
              text:
                'I compared Firebase and an app on top of Google Sheets. I chose Supabase because a relational database makes monthly sums and average cost natural, and its free plan is enough.',
            },
            {
              title: 'Short sales, complete orders and purchases',
              text:
                'A sale is still a single product, so the form stays short and fast. Orders and purchases do carry several: an order groups what one customer asks for, and a purchase is the whole receipt.',
            },
            {
              title: 'Suggested prices',
              text:
                'Each category has a minimum, recommended and maximum markup. Once I type the cost, the app suggests all three prices rounded to the thousand, and I can edit them.',
            },
            {
              title: 'Never delete data',
              text:
                'Database changes only add tables and columns. Before publishing one, I back up the real data and compare the row counts afterwards to confirm nothing was lost.',
            },
            {
              title: 'Fast on the phone',
              text:
                'The session is verified from the token’s signature, without a round trip to the auth server; navigation inside the app skips the server, and after a save there is a single background reload.',
            },
            {
              title: 'Installable, not an app store app',
              text:
                'It’s a PWA: it installs on the iPhone home screen without the App Store and updates with every deployment.',
            },
          ],
        },
        {
          key: 'brand',
          id: 'brand',
          title: 'An interface with identity',
          type: 'phones',
          paragraphs: [
            'I wanted the app to feel like mine, not like a generic inventory tool. I started from the brand’s logo, a minimalist black-and-white seal, to define the palette, typography and icon.',
            'The dark theme, “Reserva oculta”, is the main one, and the cream light theme follows the iPhone setting. I applied it by changing the design tokens, without redesigning screens, so the way it works stayed the same.',
          ],
          images: [
            {
              src: '/projects/melibar/v3/login-dark.webp',
              alt:
                'Sign-in screen in the dark theme, with the brand seal in cream on a near-black background.',
            },
            {
              src: '/projects/melibar/v3/sale-dark.webp',
              alt:
                'New sale form in the dark theme, with the recommended price and payment method selected.',
            },
          ],
        },
        {
          key: 'process',
          id: 'process',
          title: 'How I built it',
          type: 'timeline',
          lead:
            'I worked with Claude Code, an AI coding assistant. I defined the problem, made the decisions and reviewed every delivery; the AI helped me write specs, plans and code, always with tests.',
          items: [
            {
              period: 'November 24',
              role: 'Spec and plan',
              summary:
                'I wrote down what the app had to do, what it shouldn’t, and how to tell whether it worked. That became a 17-step plan.',
            },
            {
              period: 'November – December',
              role: 'Test-driven build',
              summary:
                'Every calculation rule was written as a test first. A script loaded the spreadsheet data, and the app had to reproduce its control totals.',
            },
            {
              period: 'December 7',
              role: 'Brand style',
              summary:
                'Palette, typography, seal and icon based on the logo, with dark and light themes.',
            },
            {
              period: 'December 16',
              role: 'Real use and fixes',
              summary:
                'After using it on my iPhone I listed what got in the way: typing quantities by hand, seeing only in-stock products when selling, suppliers in a list and a more readable Excel backup.',
            },
            {
              period: 'December 23',
              role: 'Customers, orders and shopping list',
              summary:
                'Customers with addresses, history and metrics, and delivery sales with the courier message ready to send. Orders with several products and advance payments, and a shopping list that builds itself from what is missing.',
            },
            {
              period: 'December 24',
              role: 'AI receipts',
              summary:
                'A purchase became the whole receipt: I take the photo, Gemini reads it and I confirm. Products I only sell by order got their own list, and saving got faster.',
            },
          ],
        },
        {
          key: 'quality',
          id: 'quality',
          title: 'Quality',
          type: 'stats',
          stats: [
            {
              value: '449',
              label: 'automated tests',
            },
            {
              value: '100',
              label: 'commits',
            },
            {
              value: '1',
              label: 'month',
            },
            {
              value: '$0',
              label: 'in services',
            },
          ],
          paragraphs: [
            'Tests cover the calculation rules, the forms, the import and the database security policies. Before using it, I compared the app’s totals with the spreadsheet’s to confirm they matched. Every delivery goes through a code review by a separate AI agent, and the Excel export works as my backup.',
          ],
        },
        {
          key: 'tour',
          id: 'tour',
          title: 'A tour of the app',
          type: 'gallery',
          lead:
            'The screenshots use sample data: the real data is private. The interface is in Spanish.',
        },
        {
          key: 'next',
          id: 'whats-next',
          title: 'What’s next',
          type: 'text',
          paragraphs: [],
          list: [
            'Fine-tune receipt reading with more real receipts.',
            'Someday, an online store on top of the same inventory.',
          ],
        },
      ],
    },
  },

  experience: {
    title: 'Experience',
    lead: 'My work at Dentsu and the education that brought me here.',
    workTitle: 'Work experience',
    studyTitle: 'Education',
    more: 'See {n} more achievements',
    less: 'See less',
    items: [
      {
        id: 'poli',
        kind: 'study',
        role: 'Software Engineering',
        place: 'Politécnico Grancolombiano',
        period: '2022 – 2024',
        summary: "Bachelor's degree. Graduated.",
        highlights: [],
      },
      {
        id: 'dentsu',
        kind: 'work',
        role: 'Frontend Developer',
        place: 'Dentsu, Medellín',
        period: 'March 2021 – present',
        summary:
          'I build, lay out and maintain corporate websites, web apps and promotional landing pages for leading brands, with high technical and visual standards.',
        highlights: [
          'I lead projects, mentor new teammates and work directly with clients.',
          'Moved a family compensation fund’s portal from Pantheon to AWS (Drupal 10 → 11): code, configuration and 100+ content items, without clashing with existing content.',
          'Decoupled architecture: Drupal 8 to 11 back ends integrated with React and Next.js front ends.',
          'Pixel-perfect translation of Figma prototypes (Dev Mode, variables and tokens) into code with Atomic Design.',
          'WCAG 2.1 accessibility, technical SEO and tagging plans to measure conversions.',
          'Troubleshooting production issues and integrations, such as site search and corporate sign-in (SSO), with technical guides for the team.',
          'ES6+ JavaScript components: dynamic filters, simulators, calculators and breadcrumbs.',
          'AI-assisted development to build layouts, refactor and fix issues faster.',
        ],
      },
      {
        id: 'dentsu-aprendiz',
        kind: 'work',
        role: 'Development Apprentice',
        place: 'Dentsu, Medellín',
        period: 'June – December 2020',
        summary:
          'I uploaded website content, managed web applications and built landing pages with HTML, SASS and Bootstrap.',
        highlights: [],
      },
      {
        id: 'adsi',
        kind: 'study',
        role: 'Technologist in Systems Analysis and Development (ADSI)',
        place: 'SENA Medellín',
        period: '2019 – 2020',
        summary: 'Technologist degree. Completed.',
        highlights: [],
      },
      {
        id: 'tecnico',
        kind: 'study',
        role: 'Software Programming Technician',
        place: 'SENA Medellín',
        period: '2017 – 2018',
        summary:
          'Technical degree. Completed, along with Agile Fundamentals (SENA) and the Virtual English Exchange Project.',
        highlights: [],
      },
    ],
  },

  contact: {
    title: "Let's talk",
    lead: 'Have a frontend role, a project, or want to talk headless Drupal? Write to me.',
    newTab: ' (opens in a new tab)',
    copy: 'Copy email',
    copied: 'Email copied',
    copyError: 'Couldn’t copy. Select the email to copy it.',
    madeWith: 'Designed and built by me with Next.js, SASS and Atomic Design.',
  },
};

export default en;
