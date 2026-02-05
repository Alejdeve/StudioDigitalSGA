
import { ProjectArea } from './types';

export const INITIAL_ROADMAP: ProjectArea[] = [
  {
    id: 'general',
    name: 'Dirección General',
    path: '/general',
    icon: 'LayoutDashboard',
    responsible: 'Coordinación Global',
    description: 'Supervisión total del proyecto, toma de decisiones estratégicas y coordinación entre áreas.',
    tasks: [
      { 
        id: 't1', title: 'Propósito, visión y valores', description: 'Definir el "por qué" de la marca.', status: 'Pending', role: 'Brand Strategist', assignee: 'Alejandro',
        tools: 'Golden Circle (Simon Sinek), Notion', 
        recommendations: 'Define propósito emocional: ayudar a padres primerizos.',
        deliverableRequirements: 'Sube un documento o PDF con el Círculo Dorado (Why, How, What) y el manifiesto de valores de la marca.'
      },
      { 
        id: 't24', title: 'Lanzamiento del sitio web', description: 'Puesta en marcha oficial.', status: 'Pending', role: 'Project Manager', assignee: 'Ambos',
        tools: 'Checklists en Notion', 
        recommendations: 'Haz un soft launch primero.',
        deliverableRequirements: 'Sube una captura de pantalla del sitio web en vivo y el informe de salud del sitio (Search Console).'
      },
      { 
        id: 't28', title: 'Análisis mensual de métricas', description: 'Revisión de KPIs y objetivos.', status: 'Pending', role: 'Data Analyst', assignee: 'Ambos',
        tools: 'GA4, Meta Ads, WooCommerce', 
        recommendations: 'Ajusta precios, copys, productos.',
        deliverableRequirements: 'Sube un reporte mensual de métricas clave (CTR, ROAS, Conversión) y el plan de acción basado en datos.'
      },
    ]
  },
  {
    id: 'branding',
    name: 'Branding & Creatividad',
    path: '/branding',
    icon: 'Palette',
    responsible: 'Alejandro',
    description: 'Construcción de la identidad visual y narrativa de la marca.',
    tasks: [
      { 
        id: 't2', title: 'Investigación de mercado', description: 'Análisis de competencia y tendencias.', status: 'Pending', role: 'Marketing Researcher', assignee: 'Alejandro',
        tools: 'Google Trends, AnswerThePublic, SimilarWeb', 
        recommendations: 'Identifica nichos: madres primerizas, padres jóvenes, regalos para bebés.',
        deliverableRequirements: 'Sube un análisis DAFO (SWOT) o PESTEL detallado junto con capturas de tendencias de Google Trends y SimilarWeb de la competencia.'
      },
      { 
        id: 't3', title: 'Definir buyer persona', description: 'Crear perfiles de clientes ideales.', status: 'Pending', role: 'Marketing Strategist', assignee: 'Alejandro',
        tools: 'HubSpot Buyer Persona Tool', 
        recommendations: 'Crea 2–3 perfiles detallados.',
        deliverableRequirements: 'Sube las fichas detalladas de los 2-3 Buyer Personas identificados (Nombre, dolores, motivaciones, canales).'
      },
      { 
        id: 't4', title: 'Naming', description: 'Creación del nombre de la marca.', status: 'Pending', role: 'Brand Strategist', assignee: 'Alejandro',
        tools: 'Namelix, ChatGPT, Thesaurus', 
        recommendations: 'Busca nombres cortos, memorables y con dominio disponible.',
        deliverableRequirements: 'Sube la lista de nombres finalistas y el certificado o captura de disponibilidad del dominio .com o .es.'
      },
      { 
        id: 't6', title: 'Diseño del logo', description: 'Creación visual de la marca.', status: 'Pending', role: 'Brand Designer', assignee: 'Alejandro',
        tools: 'Canva Pro, Behance, Dribbble', 
        recommendations: 'Crea 3 versiones: horizontal, vertical, isotipo.',
        deliverableRequirements: 'Sube las 3 versiones finales del logo (Horizontal, Vertical e Isotipo) en formato PNG con fondo transparente.'
      },
      { 
        id: 't7', title: 'Paleta de colores y tipos', description: 'Definir manual de estilo visual.', status: 'Pending', role: 'Brand Designer', assignee: 'Alejandro',
        tools: 'Coolors, Google Fonts', 
        recommendations: 'Usa colores suaves (pasteles) para el nicho infantil.',
        deliverableRequirements: 'Sube la guía de estilos con códigos HEX/RGB y las tipografías seleccionadas para títulos y cuerpo.'
      },
      { 
        id: 't8', title: 'Manual de marca básico', description: 'Documentar el uso de la marca.', status: 'Pending', role: 'Brand Strategist', assignee: 'Alejandro',
        tools: 'Canva, Notion', 
        recommendations: 'Incluye tono de voz, colores, tipografías, usos del logo.',
        deliverableRequirements: 'Sube el PDF del Manual de Marca (Brand Book) completo.'
      },
      { 
        id: 't14', title: 'Creación de ebooks', description: 'Desarrollo de contenido propio.', status: 'Pending', role: 'Content Creator', assignee: 'Alejandro',
        tools: 'Canva, Google Docs', 
        recommendations: 'Crea ebooks cortos, útiles y visuales.',
        deliverableRequirements: 'Sube el primer Ebook terminado en formato PDF listo para la venta/descarga.'
      },
      { 
        id: 't15', title: 'Redacción de copys web', description: 'Textos persuasivos para el sitio.', status: 'Pending', role: 'Copywriter', assignee: 'Alejandro',
        tools: 'Copywriting de Ogilvy, StoryBrand', 
        recommendations: 'Usa tono cálido, empático y directo.',
        deliverableRequirements: 'Sube el documento con los copys de la Home, Sobre Nosotros y descripciones de producto.'
      },
      { 
        id: 't20', title: 'Lead magnet (ebook gratuito)', description: 'Gancho de suscripción.', status: 'Pending', role: 'Content Creator', assignee: 'Alejandro',
        tools: 'Canva', 
        recommendations: '“Guía para padres primerizos: primeros 30 días”.',
        deliverableRequirements: 'Sube el diseño de la portada y el enlace/archivo del Lead Magnet configurado.'
      },
      { 
        id: 't21', title: 'Estrategia de RRSS', description: 'Planificación de canales sociales.', status: 'Pending', role: 'Social Media Manager', assignee: 'Alejandro',
        tools: 'Meta Business Suite, TikTok, Canva', 
        recommendations: 'Enfócate en contenido educativo y emocional.',
        deliverableRequirements: 'Sube el documento de Estrategia de Contenidos (Pilares de contenido, frecuencia y objetivos).'
      },
      { 
        id: 't22', title: 'Contenido RRSS (30 días)', description: 'Ejecución del calendario.', status: 'Pending', role: 'Content Creator', assignee: 'Alejandro',
        tools: 'Canva, CapCut', 
        recommendations: 'Reels, carruseles, tips, historias.',
        deliverableRequirements: 'Sube el calendario editorial de los primeros 30 días con los diseños/videos preparados.'
      },
    ]
  },
  {
    id: 'dev',
    name: 'Desarrollo Web & UX',
    path: '/dev',
    icon: 'Code',
    responsible: 'Samuel',
    description: 'Arquitectura, diseño de experiencia de usuario y desarrollo tecnológico.',
    tasks: [
      { 
        id: 't5', title: 'Dominio y redes sociales', description: 'Asegurar nombres en internet.', status: 'Pending', role: 'Web Admin', assignee: 'Samuel',
        tools: 'Namecheap, DonDominio, Instagram/TikTok', 
        recommendations: 'Asegura coherencia en todas las redes.',
        deliverableRequirements: 'Sube capturas de pantalla de los perfiles de redes sociales creados y el panel de control del dominio.'
      },
      { 
        id: 't9', title: 'Arquitectura del sitio', description: 'Mapa web y flujos.', status: 'Pending', role: 'UX Designer', assignee: 'Samuel',
        tools: 'Miro, Figma', 
        recommendations: 'Define: Home, Blog, Tienda, Categorías, Afiliados, Ebook Store.',
        deliverableRequirements: 'Sube el Sitemap detallado y el User Flow (flujo de compra) diseñado.'
      },
      { 
        id: 't10', title: 'Wireframes', description: 'Bocetos de baja fidelidad.', status: 'Pending', role: 'UX/UI Designer', assignee: 'Samuel',
        tools: 'Figma', 
        recommendations: 'Mantén diseño limpio y emocional.',
        deliverableRequirements: 'Sube los wireframes de baja fidelidad de la Home y la página de producto.'
      },
      { 
        id: 't11', title: 'Hosting y WordPress', description: 'Configuración técnica base.', status: 'Pending', role: 'Web Developer', assignee: 'Samuel',
        tools: 'SiteGround / Hostinger', 
        recommendations: 'Instala WordPress + SSL + seguridad básica.',
        deliverableRequirements: 'Sube una captura de pantalla del escritorio de WordPress y la confirmación del certificado SSL activo.'
      },
      { 
        id: 't12', title: 'Temas y plugins', description: 'Estructura funcional de WP.', status: 'Pending', role: 'Web Developer', assignee: 'Samuel',
        tools: 'Astra/Blocksy, Elementor', 
        recommendations: 'Mantén plugins mínimos para velocidad.',
        deliverableRequirements: 'Sube la lista de plugins instalados y configurados.'
      },
      { 
        id: 't13', title: 'Configuración WooCommerce', description: 'Motor de tienda online.', status: 'Pending', role: 'Web Developer', assignee: 'Samuel',
        tools: 'WooCommerce Docs', 
        recommendations: 'Configura pagos, envíos, impuestos.',
        deliverableRequirements: 'Sube captura de pantalla de la configuración de pasarela de pago (Stripe/PayPal) y zonas de envío.'
      },
      { 
        id: 't18', title: 'Integración de afiliados', description: 'Conexión con El Corte Inglés/Amazon.', status: 'Pending', role: 'Web Developer', assignee: 'Samuel',
        tools: 'APIs de afiliados, plugins', 
        recommendations: 'Crea categorías: juguetes, ropa, accesorios.',
        deliverableRequirements: 'Sube una captura de pantalla de productos importados con enlaces de afiliado funcionando.'
      },
      { 
        id: 't23', title: 'Pixel de Meta y GA4', description: 'Medición de conversiones.', status: 'Pending', role: 'Web Developer', assignee: 'Samuel',
        tools: 'GA4, Meta Pixel', 
        recommendations: 'Fundamental para remarketing.',
        deliverableRequirements: 'Sube captura del Meta Events Manager y Google Analytics con tráfico en tiempo real detectado.'
      },
      { 
        id: 't27', title: 'Optimización de velocidad', description: 'Performance (WPO).', status: 'Pending', role: 'Web Developer', assignee: 'Samuel',
        tools: 'WP Rocket, TinyPNG', 
        recommendations: 'Velocidad = más ventas.',
        deliverableRequirements: 'Sube un reporte de Google PageSpeed Insights con puntuación superior a 90 en móvil y desktop.'
      },
      { 
        id: 't29', title: 'Escalar catálogo', description: 'Añadir más marcas y categorías.', status: 'Pending', role: 'Product Manager', assignee: 'Samuel',
        tools: 'APIs, plugins', 
        recommendations: 'Añade más marcas y categorías.',
        deliverableRequirements: 'Sube captura del catálogo ampliado y la estructura de nuevas categorías.'
      },
    ]
  },
  {
    id: 'marketing',
    name: 'Marketing Digital',
    path: '/marketing',
    icon: 'Megaphone',
    responsible: 'Alejandro',
    description: 'Estrategias de crecimiento, captación y fidelización de clientes.',
    tasks: [
      { 
        id: 't16', title: 'SEO On-Page', description: 'Optimización para buscadores.', status: 'Pending', role: 'SEO Specialist', assignee: 'Alejandro',
        tools: 'RankMath, Ubersuggest', 
        recommendations: 'Enfócate en keywords como “madres primerizas”, “primer bebé”.',
        deliverableRequirements: 'Sube el estudio de Keywords (Keyword Research) y captura del plugin SEO con los semáforos en verde en las páginas clave.'
      },
      { 
        id: 't17', title: 'Blog y calendario editorial', description: 'Gestión de contenidos periódicos.', status: 'Pending', role: 'Content Manager', assignee: 'Alejandro',
        tools: 'Notion, Google Calendar', 
        recommendations: 'Publica 2 artículos semanales.',
        deliverableRequirements: 'Sube el calendario editorial del blog para los primeros 3 meses.'
      },
      { 
        id: 't19', title: 'Email marketing', description: 'Secuencias de automatización.', status: 'Pending', role: 'Email Marketer', assignee: 'Alejandro',
        tools: 'MailerLite / MailChimp', 
        recommendations: 'Crea automatización: bienvenida + lead magnet.',
        deliverableRequirements: 'Sube el diagrama de la automatización de bienvenida y el diseño de los primeros 3 emails de la secuencia.'
      },
      { 
        id: 't25', title: 'Meta Ads (Tráfico frío)', description: 'Campañas de captación inicial.', status: 'Pending', role: 'Media Buyer', assignee: 'Alejandro',
        tools: 'Meta Ads Manager', 
        recommendations: 'Campañas de alcance + tráfico.',
        deliverableRequirements: 'Sube captura de la estructura de campaña en el Business Manager y los creativos utilizados.'
      },
      { 
        id: 't26', title: 'Campañas de remarketing', description: 'Impacto a visitantes previos.', status: 'Pending', role: 'Media Buyer', assignee: 'Alejandro',
        tools: 'Meta Ads Manager', 
        recommendations: 'Impacto a quienes visitaron ebooks o productos.',
        deliverableRequirements: 'Sube captura de la configuración de públicos personalizados y el anuncio de retargeting.'
      },
      { 
        id: 't30', title: 'Automatizaciones', description: 'Zapier / Make para tareas repetitivas.', status: 'Pending', role: 'Automation Specialist', assignee: 'Alejandro',
        tools: 'Zapier, Make', 
        recommendations: 'Automatiza tareas repetitivas.',
        deliverableRequirements: 'Sube captura del flujo de Zapier/Make configurado (ej: Venta -> Notificación -> Email).'
      },
    ]
  }
];
