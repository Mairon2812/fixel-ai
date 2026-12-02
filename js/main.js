/* ============================================================
   FIXEL AI — main.js
   Menú móvil · reveal al scroll · selector ES/EN con precios
   COP/USD · explorador de sectores · asistente · formulario
   ============================================================ */
'use strict';

const WA_NUMBER = '573025289834';
const waLink = (text) => 'https://wa.me/' + WA_NUMBER + (text ? '?text=' + encodeURIComponent(text) : '');

/* ---------------- idioma ---------------- */
let LANG = 'es';
try {
  const q = new URLSearchParams(location.search).get('lang');
  LANG = q ? q : (localStorage.getItem('fx-lang') || 'es');
} catch (e) { /* sin storage */ }
if (LANG !== 'en') LANG = 'es';

const I18N = {
es: {
  /* compartido */
  'nav.home': 'Inicio', 'nav.sol': 'Soluciones', 'nav.agency': 'La empresa', 'nav.contact': 'Contacto',
  'nav.cta': 'Diagnóstico gratuito',
  'brand.sub': 'AI STUDIO · YOPAL',
  'foot.desc': 'Laboratorio técnico, desarrolladora de software y automatización con Inteligencia Artificial. Desde Yopal, Casanare, para Colombia y el mundo.',
  'foot.explore': 'Explora', 'foot.contact': 'Contacto',
  'foot.portfolio': 'Portafolio', 'foot.rights': '© 2026 FIXEL AI — Yopal, Colombia.',
  'foot.made': 'Hecho por FIXEL AI',
  'cta.title': '¿Listo para que tu negocio trabaje con IA?',
  'cta.text': 'Pide tu diagnóstico inicial gratuito: revisamos tu operación y te decimos con honestidad dónde la IA sí te sirve — y dónde no.',
  'cta.btn': 'Pedir mi diagnóstico',
  'cta.wa': 'Escribir por WhatsApp',
  'btn.solutions': 'Ver soluciones', 'btn.contact': 'Ir a contacto',
  'from': 'desde',

  /* index — hero */
  'hero.kicker': 'FIXEL AI · Yopal, Colombia',
  'hero.title': 'Transformamos negocios con <span class="hl">Inteligencia Artificial</span>',
  'hero.lead': 'Agentes de IA que atienden y venden por WhatsApp, automatización, desarrollo web y de apps, y laboratorio técnico. Productos reales, en producción.',
  'hero.cta1': 'Pedir diagnóstico gratuito', 'hero.cta2': 'Ver soluciones y precios',
  'hero.f1n': '6+', 'hero.f1t': 'productos propios en producción',
  'hero.f2n': '1–4', 'hero.f2t': 'semanas de implementación típica',
  'hero.f3n': '100%', 'hero.f3t': 'trato directo con el fundador',
  'hero.tag': 'Agente IA FIXEL atendiendo un negocio real, 24/7',
  'hero.scroll': 'Desliza',
  'mq.1': 'Agentes IA', 'mq.2': 'Automatización', 'mq.3': 'Webs y Apps',
  'mq.4': 'Laboratorio', 'mq.5': 'Diseño y Video', 'mq.6': 'Integraciones',
  'mq.7': 'Digitalización', 'mq.8': 'FIXEL CARE',

  /* index — problema */
  'prob.kicker': 'El problema',
  'prob.title': 'Tu negocio pierde horas — y clientes — en lo repetitivo',
  'prob.lead': 'Responder lo mismo todo el día, inventarios a mano, datos copiados entre herramientas, mensajes fuera de horario. Todo eso se automatiza.',
  'prob.1t': 'Las mismas preguntas, todo el día',
  'prob.1p': 'Precios, horarios, disponibilidad, ubicación. Tu equipo repite respuestas mientras quien quiere comprar espera.',
  'prob.2t': 'Mensajes fuera de horario = ventas perdidas',
  'prob.2p': 'Quien escribe a las 9 p. m. no espera a mañana: le compra al que responda primero.',
  'prob.3t': 'Procesos manuales que se copian y se pegan',
  'prob.3p': 'Inventarios en papel, pedidos en chats sueltos, información regada entre aplicaciones. Errores, demoras y nada registrado.',

  /* index — agente */
  'agent.kicker': 'Producto principal',
  'agent.title': 'Agente IA FIXEL: tu empleado digital que nunca duerme',
  'agent.text': 'Un agente inteligente a la medida de tu negocio: atiende consultas, muestra tu catálogo, toma pedidos, captura clientes y pasa a una persona solo lo importante.',
  'agent.f1': 'Atención al cliente y preguntas frecuentes',
  'agent.f2': 'Productos, precios y disponibilidad',
  'agent.f3': 'Catálogos y recepción de pedidos',
  'agent.f4': 'Captura y clasificación de clientes',
  'agent.f5': 'Seguimiento comercial automático',
  'agent.f6': 'Transferencia a asesores humanos',
  'agent.f7': 'Atención fuera del horario comercial',
  'agent.f8': 'Se define según tu operación real',
  'agent.from': 'Agente IA FIXEL desde',
  'agent.range': 'rango orientativo según alcance e integraciones',
  'agent.cta': 'Quiero mi agente',
  'chat.name': 'Agente IA FIXEL', 'chat.status': 'en línea · responde al instante',
  'chat.b1': 'Hola, ¿tienen domicilios hoy?',
  'chat.b2': '¡Claro! Te muestro la carta de hoy. ¿Para cuántas personas pides?',
  'chat.b3': 'Dos hamburguesas y una gaseosa, por favor',
  'chat.b4': 'Pedido confirmado. Total con domicilio: $38.000. Llega en 35 min aprox. ¿Pagas en efectivo o por Nequi?',
  'chat.opt1': 'Efectivo', 'chat.opt2': 'Nequi',

  /* index — explorador */
  'exp.kicker': 'Explorador por sector',
  'exp.title': 'Así trabajaría la IA en tu tipo de negocio',
  'exp.lead': 'Elige tu sector y mira un flujo real de trabajo. ¿Te suena familiar? El diagnóstico es gratuito.',
  'exp.cta': 'Quiero esto para mi negocio',

  /* index — asistente */
  'asst.kicker': 'Asistente FIXEL',
  'asst.title': 'Pregúntale al asistente',
  'asst.side.t': 'Respuestas al instante',
  'asst.side.p': 'Conoce nuestros servicios, precios y sectores. Y te arma un plan de 3 ideas en segundos.',
  'asst.chip1': '¿Qué servicios ofrecen?', 'asst.chip2': '¿Cuánto cuesta el agente IA?',
  'asst.chip3': '¿Cuánto se demora?', 'asst.chip4': '¿Reparan celulares?',
  'asst.planlabel': 'Tu plan de 3 ideas',
  'asst.planph': 'Elige tu sector…',
  'asst.planbtn': 'Generar mi plan',
  'asst.hello': 'Hola, soy el asistente de FIXEL AI. Pregúntame por servicios, precios o tiempos — o genera tu plan de 3 ideas aquí al lado.',
  'asst.ph': 'Escribe tu pregunta…', 'asst.send': 'Enviar',

  /* index — productos */
  'prod.kicker': 'Prueba real',
  'prod.title': 'No hablamos de demos: nuestros productos están en producción',
  'prod.lead': 'FIXEL AI construye y opera software de verdad. Esto ya está funcionando hoy:',
  'prod.pidia': 'Plataforma de domicilios y servicios de Yopal: negocios que venden por la app y por agentes de WhatsApp, con domiciliarios en ruta en tiempo real.',
  'prod.pidia.tag': 'Plataforma en vivo',
  'prod.turisgo': 'App de turismo de Casanare: destinos, rutas personalizadas, favoritos y audiotours con IA para explorar la región.',
  'prod.turisgo.tag': 'App móvil',
  'prod.lunova': 'Tienda de belleza cuya vendedora es Luna, un agente de WhatsApp que vende desde el catálogo en vivo y pausa cuando una clienta necesita a una persona.',
  'prod.lunova.tag': 'Agente IA en producción',
  'prod.lumi': 'Organizador personal y escolar local-first: tareas, lienzo de notas y sincronización, pensado para el día a día real de una estudiante.',
  'prod.lumi.tag': 'App · React + Capacitor',
  'prod.lingo': 'Plataforma para aprender inglés con unidades interactivas y práctica de speaking con grabación y retroalimentación.',
  'prod.lingo.tag': 'Plataforma educativa',
  'prod.somos': 'Plataforma PropTech de inversión inmobiliaria en Casanare, con vitrina de proyectos y showroom interactivo.',
  'prod.somos.tag': 'PropTech',

  /* index — teasers nuevos */
  'duo.kicker': 'También en FIXEL',
  'duo.title': 'Dos líneas nuevas que MB no tenía',
  'duo.lab.t': 'Laboratorio de reparación',
  'duo.lab.p': 'Diagnóstico y reparación de celulares y computadores: pantallas, baterías, sistemas y mantenimiento. Primero diagnóstico, sin sorpresas.',
  'duo.lab.cta': 'Cotizar una reparación',
  'duo.dis.t': 'Diseño, video y publicidad',
  'duo.dis.p': 'Identidad visual, piezas para redes, video y campañas digitales. Que tu negocio se vea tan profesional como funciona.',
  'duo.dis.cta': 'Cotizar mi proyecto',
},
en: {
  'nav.home': 'Home', 'nav.sol': 'Solutions', 'nav.agency': 'The studio', 'nav.contact': 'Contact',
  'nav.cta': 'Free assessment',
  'brand.sub': 'AI STUDIO · YOPAL',
  'foot.desc': 'Tech repair lab, software studio and Artificial Intelligence automation. From Yopal, Casanare, for Colombia and the world.',
  'foot.explore': 'Explore', 'foot.contact': 'Contact',
  'foot.portfolio': 'Portfolio', 'foot.rights': '© 2026 FIXEL AI — Yopal, Colombia.',
  'foot.made': 'Built by FIXEL AI',
  'cta.title': 'Ready to put AI to work in your business?',
  'cta.text': 'Request your free initial assessment: we review your operation and honestly tell you where AI truly helps — and where it does not.',
  'cta.btn': 'Request my assessment',
  'cta.wa': 'Message us on WhatsApp',
  'btn.solutions': 'See solutions', 'btn.contact': 'Go to contact',
  'from': 'from',

  'hero.kicker': 'FIXEL AI · Yopal, Colombia',
  'hero.title': 'We transform businesses with <span class="hl">Artificial Intelligence</span>',
  'hero.lead': 'AI agents that serve and sell on WhatsApp, process automation, web and app development, and a tech repair lab. Real products, in production.',
  'hero.cta1': 'Request a free assessment', 'hero.cta2': 'See solutions and pricing',
  'hero.f1n': '6+', 'hero.f1t': 'own products in production',
  'hero.f2n': '1–4', 'hero.f2t': 'typical implementation weeks',
  'hero.f3n': '100%', 'hero.f3t': 'direct contact with the founder',
  'hero.tag': 'FIXEL AI Agent serving a real business, 24/7',
  'hero.scroll': 'Scroll',
  'mq.1': 'AI Agents', 'mq.2': 'Automation', 'mq.3': 'Websites & Apps',
  'mq.4': 'Repair Lab', 'mq.5': 'Design & Video', 'mq.6': 'Integrations',
  'mq.7': 'Digitalization', 'mq.8': 'FIXEL CARE',

  'prob.kicker': 'The problem',
  'prob.title': 'Your business loses hours — and customers — on repetitive work',
  'prob.lead': 'Answering the same questions all day, hand-checked inventory, data copied between tools, after-hours messages. All of it can be automated.',
  'prob.1t': 'The same questions, all day long',
  'prob.1p': 'Prices, hours, availability, location. Your team repeats answers while ready-to-buy customers wait.',
  'prob.2t': 'After-hours messages = lost sales',
  'prob.2p': 'Whoever writes at 9 p.m. does not wait until tomorrow: they buy from whoever answers first.',
  'prob.3t': 'Manual copy-paste processes',
  'prob.3p': 'Paper inventories, orders scattered across chats, nothing on record. Errors and delays.',

  'agent.kicker': 'Flagship product',
  'agent.title': 'FIXEL AI Agent: your digital employee that never sleeps',
  'agent.text': 'A smart agent tailored to your business: it answers questions, shows your catalog, takes orders, captures leads and hands over only what matters.',
  'agent.f1': 'Customer service and FAQs',
  'agent.f2': 'Products, prices and availability',
  'agent.f3': 'Catalogs and order taking',
  'agent.f4': 'Lead capture and classification',
  'agent.f5': 'Automatic sales follow-up',
  'agent.f6': 'Handover to human advisors',
  'agent.f7': 'After-hours service',
  'agent.f8': 'Scoped around your real operation',
  'agent.from': 'FIXEL AI Agent from',
  'agent.range': 'indicative range depending on scope and integrations',
  'agent.cta': 'I want my agent',
  'chat.name': 'FIXEL AI Agent', 'chat.status': 'online · replies instantly',
  'chat.b1': 'Hi, do you deliver today?',
  'chat.b2': 'Of course! Here is today\u2019s menu. How many people are you ordering for?',
  'chat.b3': 'Two burgers and a soda, please',
  'chat.b4': 'Order confirmed. Total with delivery: $9.50. Arrives in about 35 min. Cash or card?',
  'chat.opt1': 'Cash', 'chat.opt2': 'Card',

  'exp.kicker': 'Sector explorer',
  'exp.title': 'This is how AI would work in your kind of business',
  'exp.lead': 'Pick your sector and see a real workflow. Sound familiar? The assessment is free.',
  'exp.cta': 'I want this for my business',

  'asst.kicker': 'FIXEL Assistant',
  'asst.title': 'Ask the assistant',
  'asst.side.t': 'Instant answers',
  'asst.side.p': 'It knows our services, pricing and sectors. And it builds you a 3-idea plan in seconds.',
  'asst.chip1': 'What services do you offer?', 'asst.chip2': 'How much is the AI agent?',
  'asst.chip3': 'How long does it take?', 'asst.chip4': 'Do you repair phones?',
  'asst.planlabel': 'Your 3-idea plan',
  'asst.planph': 'Choose your sector…',
  'asst.planbtn': 'Generate my plan',
  'asst.hello': 'Hi, I am the FIXEL AI assistant. Ask me about services, pricing or timelines — or generate your 3-idea plan right here.',
  'asst.ph': 'Type your question…', 'asst.send': 'Send',

  'prod.kicker': 'Real proof',
  'prod.title': 'No demos here: our products are in production',
  'prod.lead': 'FIXEL AI builds and runs real software. Already working today:',
  'prod.pidia': 'Delivery and services platform for Yopal: businesses selling through the app and WhatsApp agents, with drivers routed in real time.',
  'prod.pidia.tag': 'Live platform',
  'prod.turisgo': 'Tourism app for Casanare: destinations, custom routes, favorites and AI audio tours to explore the region.',
  'prod.turisgo.tag': 'Mobile app',
  'prod.lunova': 'Beauty store whose salesperson is Luna, a WhatsApp agent that sells from the live catalog and pauses when a customer needs a human.',
  'prod.lunova.tag': 'AI agent in production',
  'prod.lumi': 'Local-first personal and school organizer: tasks, canvas notes and sync, designed for a student\u2019s real everyday life.',
  'prod.lumi.tag': 'App · React + Capacitor',
  'prod.lingo': 'English-learning platform with interactive units and speaking practice with recording and feedback.',
  'prod.lingo.tag': 'Education platform',
  'prod.somos': 'PropTech platform for real-estate investment in Casanare, with a project showcase and interactive showroom.',
  'prod.somos.tag': 'PropTech',

  'duo.kicker': 'Also at FIXEL',
  'duo.title': 'Two new lines MB never had',
  'duo.lab.t': 'Repair lab',
  'duo.lab.p': 'Phone and computer diagnosis and repair: screens, batteries, systems and maintenance. Diagnosis first, no surprises.',
  'duo.lab.cta': 'Quote a repair',
  'duo.dis.t': 'Design, video and advertising',
  'duo.dis.p': 'Visual identity, social media pieces, video and digital campaigns. Make your business look as professional as it works.',
  'duo.dis.cta': 'Quote my project',
}};

/* ===== diccionario: soluciones / agencia / contacto ===== */
Object.assign(I18N.es, {
  /* soluciones */
  'sol.kicker': 'Soluciones y precios',
  'sol.title': 'Todo lo que FIXEL AI puede construir para tu negocio',
  'sol.lead': 'Precios de referencia para Yopal, siempre «desde»: el valor final depende del alcance y las integraciones. Primero diagnóstico, sin sorpresas.',
  'sol.agent.t': 'Agente IA FIXEL',
  'sol.agent.p': 'Nuestro producto principal: un agente inteligente a tu medida que atiende, vende, toma pedidos y captura clientes por WhatsApp — también fuera del horario comercial.',
  'sol.agent.range': 'rango orientativo · implementaciones avanzadas según alcance',
  'sol.auto.t': 'Automatización de procesos',
  'sol.auto.p': 'Conectamos las herramientas que ya usas para que la información fluya sola y tu equipo deje de repetir tareas.',
  'sol.dig.t': 'Digitalización de negocios',
  'sol.dig.p': 'Del papel y los chats sueltos a sistemas digitales fáciles de administrar: inventarios, pedidos, clientes y reportes en orden.',
  'sol.int.t': 'Integraciones y conexiones',
  'sol.int.p': 'WhatsApp, hojas de cálculo, sistemas de ventas y pagos trabajando como un solo sistema.',
  'sol.dev.t': 'Desarrollo de soluciones digitales',
  'sol.dev.p': 'La presencia y las herramientas digitales de tu negocio, del sitio sencillo al sistema a medida.',
  'dev.1': 'Landing page', 'dev.2': 'Web empresarial', 'dev.3': 'Catálogo / e-commerce',
  'dev.4': 'Dashboard / sistema interno', 'dev.5': 'Aplicación o sistema personalizado',
  'sol.cons.t': 'Consultoría e implementación de IA',
  'sol.cons.p': 'Identificamos dónde la IA y la automatización generan mejoras reales. Diagnóstico inicial gratuito, sujeto a disponibilidad.',
  'sol.cons.note': 'diagnóstico completo desde',
  'sol.lab.t': 'Laboratorio de reparación',
  'sol.lab.p': 'Pantallas y baterías, mantenimiento, sistemas y equipos lentos. Revisamos primero y te decimos el precio exacto antes de reparar.',
  'sol.lab.note': 'precio por cotización según equipo y daño',
  'sol.dis.t': 'Diseño, video y publicidad',
  'sol.dis.p': 'Identidad visual, piezas para redes, video comercial y campañas digitales para atraer clientes.',
  'sol.dis.note': 'cotización por proyecto',
  'quote': 'Por cotización',
  'badge.new': 'Nuevo',
  /* paquetes */
  'pack.kicker': 'Paquetes', 'pack.title': 'Empieza con un paquete, crece a tu ritmo',
  'pack.lead': 'Los paquetes combinan lo más pedido. ¿Necesitas algo distinto? CUSTOM se arma a tu medida.',
  'pack.for.start': 'Para negocios que están comenzando',
  'pack.for.business': 'Para empresas que necesitan una solución más completa',
  'pack.for.custom': 'Para soluciones totalmente personalizadas',
  'pack.start.1': 'Diagnóstico de la operación', 'pack.start.2': 'Digitalización básica',
  'pack.start.3': 'Automatización sencilla', 'pack.start.4': 'Agente IA básico',
  'pack.start.5': 'Integración inicial', 'pack.start.6': 'Capacitación',
  'pack.biz.1': 'Agente IA completo', 'pack.biz.2': 'Automatizaciones de procesos',
  'pack.biz.3': 'Base de información del negocio', 'pack.biz.4': 'Gestión de clientes',
  'pack.biz.5': 'Integraciones con tus sistemas', 'pack.biz.6': 'Flujos comerciales',
  'pack.biz.7': 'Reportes', 'pack.biz.8': 'Capacitación',
  'pack.cus.1': 'Agentes avanzados y múltiples', 'pack.cus.2': 'Múltiples automatizaciones',
  'pack.cus.3': 'Conexión con otros sistemas', 'pack.cus.4': 'Bases de datos',
  'pack.cus.5': 'Dashboards a medida', 'pack.cus.6': 'Sistemas y aplicaciones completas',
  'pack.cta': 'Quiero este paquete', 'pack.pop': 'El más elegido',
  /* care */
  'care.kicker': 'Soporte recurrente',
  'care.title': 'FIXEL CARE: tu sistema nunca queda solo',
  'care.lead': 'Mantenimiento, ajustes y mejoras mensuales para tu solución.',
  'care.per': '/mes',
  'care.basic.p': 'Mantenimiento esencial, ajustes menores y actualización de información.',
  'care.biz.p': 'Todo lo del BASIC, más ajustes de agentes y automatizaciones y revisión periódica.',
  'care.pro.p': 'Todo lo del BUSINESS, más optimización continua, prioridades de soporte y mejoras mensuales.',
  /* notas */
  'notes.1t': 'Precios «desde»', 'notes.1p': 'Depende del alcance, la complejidad y las integraciones. Se define después del diagnóstico, por escrito.',
  'notes.2t': 'Terceros por separado', 'notes.2p': 'IA, WhatsApp/Meta, hosting, dominios y nube pueden generar costos propios según el uso. Son del cliente y van por separado.',
  'notes.3t': 'Plazos reales', 'notes.3p': 'Normalmente de 1 a 4 semanas según el alcance. El plazo definitivo se acuerda antes de empezar.',
  /* faq */
  'faq.kicker': 'Preguntas frecuentes', 'faq.title': 'Lo que todos preguntan',
  'faq.1q': '¿El diagnóstico inicial es de verdad gratuito?',
  'faq.1a': 'Sí, sujeto a disponibilidad. Revisamos cómo funciona tu negocio y te proponemos qué se puede digitalizar o automatizar, sin compromiso de compra.',
  'faq.2q': '¿Cuánto se demora mi proyecto?',
  'faq.2a': 'Normalmente de 1 a 4 semanas, según el alcance, la complejidad y las integraciones. El plazo definitivo se establece después del diagnóstico y queda por escrito.',
  'faq.3q': '¿El precio incluye hosting, dominio y los servicios de IA?',
  'faq.3a': 'No. Esos servicios de terceros (IA, WhatsApp/Meta, hosting, dominios, nube) se cobran por separado según el proveedor y el nivel de uso, y quedan a nombre del cliente.',
  'faq.4q': '¿El agente de WhatsApp usa mi número actual?',
  'faq.4a': 'Trabajamos para que tu negocio atienda desde su propio número, con una conexión guiada y sin cambiar tu forma de trabajar. En el diagnóstico revisamos tu caso puntual.',
  'faq.5q': '¿Atienden negocios fuera de Yopal?',
  'faq.5a': 'Sí. Operamos de forma digital y trabajamos remoto para Colombia y Estados Unidos (precios en USD en la versión en inglés).',
  'faq.6q': '¿Qué pasa si algo falla después de la entrega?',
  'faq.6a': 'Con FIXEL CARE tienes mantenimiento, ajustes y acompañamiento mensual. Y como tratas directo con el fundador, no quedas hablando con un robot de soporte.',

  /* agencia */
  'ag.kicker': 'La empresa',
  'ag.title': 'FIXEL AI: un solo equipo para toda tu tecnología',
  'ag.lead': 'Un estudio de Yopal que une lo que normalmente contratas por separado: laboratorio técnico, desarrollo de software y automatización con IA.',
  'ag.p1n': '01 · Automatización con IA', 'ag.p1t': 'Agentes que venden y atienden por ti',
  'ag.p1p': 'Agentes de WhatsApp e IA aplicada a procesos reales: atención, ventas, pedidos, agendas y seguimiento. Sistemas que hoy atienden clientes de verdad.',
  'ag.p2n': '02 · Desarrolladora', 'ag.p2t': 'Webs, apps y plataformas',
  'ag.p2p': 'Del sitio web al sistema completo: construimos los productos que operamos, como PIDIA y TurisGo.',
  'ag.p3n': '03 · Laboratorio', 'ag.p3t': 'Reparación de celulares y computadores',
  'ag.p3p': 'Diagnóstico honesto y reparación con criterio de ingeniero: primero revisamos, luego cotizamos.',
  'ag.p4n': '04 · Productos a medida', 'ag.p4t': 'Diseño, video y publicidad',
  'ag.p4p': 'Soluciones alrededor de tu operación, con la imagen y el contenido para venderlas.',
  'ag.f.kicker': 'Fundador',
  'ag.f.name': 'Mairon Barón',
  'ag.f.role': 'Ingeniero de Sistemas · Fundador de FIXEL AI',
  'ag.f.bio': 'Ingeniero de Sistemas de la Universidad de San Gil (Unisangil). Construye y opera los productos de FIXEL AI de principio a fin: arquitectura, código, despliegue y acompañamiento.',
  'ag.f.title': 'Tratas directo con quien construye tu solución',
  'ag.f.text': 'Sin intermediarios ni centrales de soporte: quien diseña tu sistema te lo entrega y te responde. Lenguaje sin jerga, precios para pymes y honestidad: si algo no te conviene, te lo decimos.',
  'ag.m.kicker': 'Cómo trabajamos', 'ag.m.title': 'Un método claro, en 6 pasos',
  'step.1t': 'Diagnóstico', 'step.1p': 'Entendemos cómo funciona tu negocio y dónde se pierde tiempo y dinero.',
  'step.2t': 'Diseño', 'step.2p': 'Identificamos qué digitalizar o automatizar y definimos el alcance por escrito.',
  'step.3t': 'Implementación', 'step.3p': 'Construimos y configuramos la solución, con avances visibles.',
  'step.4t': 'Pruebas', 'step.4p': 'Validamos cada flujo con casos reales antes de ponerlo en funcionamiento.',
  'step.5t': 'Capacitación', 'step.5p': 'Enseñamos a tu equipo a usar el sistema con confianza, sin tecnicismos.',
  'step.6t': 'Soporte', 'step.6p': 'Acompañamos la evolución de la solución con FIXEL CARE.',
  'ag.w.kicker': 'Por qué FIXEL AI', 'ag.w.title': 'Razones para trabajar con nosotros',
  'why.1t': 'Trato directo con el fundador', 'why.1p': 'Hablas con quien diseña y construye.',
  'why.2t': 'Productos reales en producción', 'why.2p': 'PIDIA, TurisGo, Luna y más, funcionando hoy: no promesas.',
  'why.3t': 'Implementación ágil', 'why.3p': 'De 1 a 4 semanas típicas, con avances desde el inicio.',
  'why.4t': 'Lenguaje sin jerga', 'why.4p': 'Todo en palabras simples, con precios claros desde el día uno.',
  'why.5t': 'Precios pensados para pymes', 'why.5p': 'Paquetes desde $900.000 COP y soporte desde $200.000/mes.',
  'why.6t': 'Acompañamiento continuo', 'why.6p': 'FIXEL CARE mantiene y mejora tu sistema mes a mes.',

  /* contacto */
  'ct.kicker': 'Contacto',
  'ct.title': 'Cuéntanos qué necesita tu negocio',
  'ct.lead': 'Completa la guía y mira al lado el mensaje que se armará, en vivo. Al continuar se abre tu WhatsApp con todo listo: el formulario no guarda datos en ningún servidor.',
  'ct.f.name': 'Tu nombre', 'ct.f.name.ph': 'Ej.: Carolina Pérez',
  'ct.f.biz': 'Nombre del negocio', 'ct.f.biz.ph': 'Ej.: Boutique Carolina',
  'ct.f.sector': 'Sector del negocio',
  'ct.f.need': '¿Qué necesitas?',
  'ct.f.msg': 'Cuéntanos un poco más (opcional)',
  'ct.f.msg.ph': 'Ej.: Pierdo clientes porque no alcanzo a responder el WhatsApp…',
  'need.1': 'Un agente IA para mi WhatsApp', 'need.2': 'Automatizar procesos',
  'need.3': 'Una página web o tienda', 'need.4': 'Una app o sistema a medida',
  'need.5': 'Reparar un celular o computador', 'need.6': 'Diseño, video o publicidad',
  'need.7': 'No lo sé aún — quiero el diagnóstico',
  'ct.pv.tag': 'Vista previa · así llegará tu mensaje',
  'ct.pv.btn': 'Continuar en WhatsApp',
  'ct.pv.note': 'Se abrirá WhatsApp con el número de FIXEL AI y este mensaje listo. Tú decides si lo envías.',
  'ct.alt.t': '¿Prefieres escribir directo?',
  'ct.alt.p': 'También puedes escribirnos por WhatsApp sin formulario, o seguir nuestro trabajo en GitHub y LinkedIn.',
});
Object.assign(I18N.en, {
  'sol.kicker': 'Solutions & pricing',
  'sol.title': 'Everything FIXEL AI can build for your business',
  'sol.lead': 'Reference pricing, always “from”: the final price depends on scope and integrations. Assessment first, no surprises.',
  'sol.agent.t': 'FIXEL AI Agent',
  'sol.agent.p': 'Our flagship product: a custom smart agent that serves, sells, takes orders and captures leads on WhatsApp — including after hours.',
  'sol.agent.range': 'indicative range · advanced implementations by scope',
  'sol.auto.t': 'Process automation',
  'sol.auto.p': 'We connect the tools you already use so information flows on its own and your team stops repeating tasks.',
  'sol.dig.t': 'Business digitalization',
  'sol.dig.p': 'From paper and scattered chats to easy digital systems: inventory, orders, customers and reports in order.',
  'sol.int.t': 'Integrations & connections',
  'sol.int.p': 'WhatsApp, spreadsheets, sales systems and payments working as one system.',
  'sol.dev.t': 'Digital solutions development',
  'sol.dev.p': 'We design and build your business\u2019s digital presence and tools, from a simple site to a custom system.',
  'dev.1': 'Landing page', 'dev.2': 'Business website', 'dev.3': 'Catalog / e-commerce',
  'dev.4': 'Dashboard / internal system', 'dev.5': 'Custom app or system',
  'sol.cons.t': 'AI consulting & implementation',
  'sol.cons.p': 'We identify where AI and automation create real improvements. Initial assessment free, subject to availability.',
  'sol.cons.note': 'full assessment from',
  'sol.lab.t': 'Repair lab',
  'sol.lab.p': 'Screens and batteries, maintenance, systems and slow machines. We check first and give you the exact price before repairing.',
  'sol.lab.note': 'priced by quote depending on device and damage',
  'sol.dis.t': 'Design, video & advertising',
  'sol.dis.p': 'Visual identity, social media content, commercial video and digital campaigns that bring customers.',
  'sol.dis.note': 'priced per project',
  'quote': 'By quote',
  'badge.new': 'New',
  'pack.kicker': 'Packages', 'pack.title': 'Start with a package, grow at your pace',
  'pack.lead': 'Packages bundle what clients ask for most. If you need something different, the CUSTOM package is built around you.',
  'pack.for.start': 'For businesses that are getting started',
  'pack.for.business': 'For companies that need a more complete solution',
  'pack.for.custom': 'For fully custom solutions',
  'pack.start.1': 'Operation assessment', 'pack.start.2': 'Basic digitalization',
  'pack.start.3': 'Simple automation', 'pack.start.4': 'Basic AI agent',
  'pack.start.5': 'Initial integration', 'pack.start.6': 'Training',
  'pack.biz.1': 'Full AI agent', 'pack.biz.2': 'Process automations',
  'pack.biz.3': 'Business information base', 'pack.biz.4': 'Customer management',
  'pack.biz.5': 'Integrations with your systems', 'pack.biz.6': 'Sales workflows',
  'pack.biz.7': 'Reports', 'pack.biz.8': 'Training',
  'pack.cus.1': 'Advanced and multiple agents', 'pack.cus.2': 'Multiple automations',
  'pack.cus.3': 'Connections with other systems', 'pack.cus.4': 'Databases',
  'pack.cus.5': 'Custom dashboards', 'pack.cus.6': 'Complete systems and apps',
  'pack.cta': 'I want this package', 'pack.pop': 'Most chosen',
  'care.kicker': 'Recurring support',
  'care.title': 'FIXEL CARE: your system is never left alone',
  'care.lead': 'Monthly maintenance, adjustments and improvements for your solution.',
  'care.per': '/mo',
  'care.basic.p': 'Essential maintenance, minor adjustments and information updates.',
  'care.biz.p': 'Everything in BASIC, plus agent and automation adjustments and periodic reviews.',
  'care.pro.p': 'Everything in BUSINESS, plus continuous optimization, priority support and monthly improvements.',
  'notes.1t': '“From” pricing', 'notes.1p': 'It depends on scope, complexity and integrations. Defined after the assessment, in writing.',
  'notes.2t': 'Third parties billed separately', 'notes.2p': 'AI, WhatsApp/Meta, hosting, domains and cloud may carry their own usage costs. They belong to the client and are billed separately.',
  'notes.3t': 'Real timelines', 'notes.3p': 'Implementations normally take 1 to 4 weeks depending on scope. The final timeline is agreed before we start.',
  'faq.kicker': 'FAQ', 'faq.title': 'What everyone asks',
  'faq.1q': 'Is the initial assessment really free?',
  'faq.1a': 'Yes, subject to availability. We review how your business works and propose what can be digitalized or automated, with no purchase obligation.',
  'faq.2q': 'How long will my project take?',
  'faq.2a': 'Normally 1 to 4 weeks, depending on scope, complexity and integrations. The final timeline is set after the assessment and put in writing.',
  'faq.3q': 'Does the price include hosting, domain and AI services?',
  'faq.3a': 'No. Those third-party services (AI, WhatsApp/Meta, hosting, domains, cloud) are billed separately depending on the provider and usage level, and stay in the client\u2019s name.',
  'faq.4q': 'Does the WhatsApp agent use my current number?',
  'faq.4a': 'We work so your business serves customers from its own number, with a guided connection and no change to how you work. We review your specific case in the assessment.',
  'faq.5q': 'Do you work with businesses outside Yopal?',
  'faq.5a': 'Yes. We operate digitally and work remotely for Colombia and the United States (USD pricing in the English version).',
  'faq.6q': 'What if something fails after delivery?',
  'faq.6a': 'With FIXEL CARE you get monthly maintenance, adjustments and support. And since you deal directly with the founder, you never end up talking to a support robot.',

  'ag.kicker': 'The studio',
  'ag.title': 'FIXEL AI: one team for all your technology',
  'ag.lead': 'A Yopal studio that brings together what you would normally hire separately: a tech repair lab, software development and AI automation.',
  'ag.p1n': '01 · AI automation', 'ag.p1t': 'Agents that sell and serve for you',
  'ag.p1p': 'WhatsApp agents and AI applied to real business processes: service, sales, orders, bookings and follow-up. Systems serving real customers today.',
  'ag.p2n': '02 · Software studio', 'ag.p2t': 'Websites, apps and platforms',
  'ag.p2p': 'From a website to a complete system: we build the products we run, like PIDIA and TurisGo.',
  'ag.p3n': '03 · Repair lab', 'ag.p3t': 'Phone and computer repair',
  'ag.p3p': 'Honest diagnosis and repair with an engineer\u2019s judgment: we check first, then we quote.',
  'ag.p4n': '04 · Custom products', 'ag.p4t': 'Design, video and advertising',
  'ag.p4p': 'Solutions built around your operation, with the image and content to sell them.',
  'ag.f.kicker': 'Founder',
  'ag.f.name': 'Mairon Barón',
  'ag.f.role': 'Systems Engineer · Founder of FIXEL AI',
  'ag.f.bio': 'Systems Engineer from Universidad de San Gil (Unisangil). He builds and runs FIXEL AI\u2019s products end to end: architecture, code, deployment and client support.',
  'ag.f.title': 'You deal directly with the person who builds your solution',
  'ag.f.text': 'No middlemen, no support call centers: whoever designs your system delivers it and answers you. Jargon-free language, SMB pricing and honest advice — if something is not right for you, we tell you.',
  'ag.m.kicker': 'How we work', 'ag.m.title': 'A clear method, in 6 steps',
  'step.1t': 'Assessment', 'step.1p': 'We learn how your business works today and where time and money leak.',
  'step.2t': 'Design', 'step.2p': 'We identify what to digitalize or automate and define the scope in writing.',
  'step.3t': 'Implementation', 'step.3p': 'We build and configure the solution, with visible progress.',
  'step.4t': 'Testing', 'step.4p': 'We validate every flow with real cases before going live.',
  'step.5t': 'Training', 'step.5p': 'We teach your team to use the system with confidence.',
  'step.6t': 'Support', 'step.6p': 'We support the evolution of your solution with FIXEL CARE.',
  'ag.w.kicker': 'Why FIXEL AI', 'ag.w.title': 'Reasons to work with us',
  'why.1t': 'Direct contact with the founder', 'why.1p': 'No middlemen: you talk to whoever designs and builds.',
  'why.2t': 'Real products in production', 'why.2p': 'PIDIA, TurisGo, Luna and more, running today — not promises.',
  'why.3t': 'Agile implementation', 'why.3p': 'Typically 1 to 4 weeks, with progress from day one.',
  'why.4t': 'Jargon-free language', 'why.4p': 'Plain words and clear pricing from day one.',
  'why.5t': 'Pricing designed for SMBs', 'why.5p': 'Packages from USD $419 and support from USD $95/mo.',
  'why.6t': 'Ongoing support', 'why.6p': 'FIXEL CARE maintains and improves your system month after month.',

  'ct.kicker': 'Contact',
  'ct.title': 'Tell us what your business needs',
  'ct.lead': 'Fill in the guide and watch the message being composed live, on the side. When you continue, WhatsApp opens with everything ready — the form stores no data on any server.',
  'ct.f.name': 'Your name', 'ct.f.name.ph': 'E.g.: Carolina Pérez',
  'ct.f.biz': 'Business name', 'ct.f.biz.ph': 'E.g.: Boutique Carolina',
  'ct.f.sector': 'Business sector',
  'ct.f.need': 'What do you need?',
  'ct.f.msg': 'Tell us a bit more (optional)',
  'ct.f.msg.ph': 'E.g.: I lose customers because I cannot keep up with WhatsApp…',
  'need.1': 'An AI agent for my WhatsApp', 'need.2': 'Automate processes',
  'need.3': 'A website or online store', 'need.4': 'A custom app or system',
  'need.5': 'Repair a phone or computer', 'need.6': 'Design, video or advertising',
  'need.7': 'Not sure yet — I want the assessment',
  'ct.pv.tag': 'Preview · this is how your message will arrive',
  'ct.pv.btn': 'Continue on WhatsApp',
  'ct.pv.note': 'WhatsApp will open with FIXEL AI\u2019s number and this message ready. You decide whether to send it.',
  'ct.alt.t': 'Prefer to write directly?',
  'ct.alt.p': 'You can also message us on WhatsApp without the form, or follow our work on GitHub and LinkedIn.',
});

/* texto del mensaje del formulario (por idioma) */
const FORMTXT = {
  es: { hi: 'Hola FIXEL AI, soy', of: 'de', sector: 'Sector', need: 'Necesito', dash: '—' },
  en: { hi: 'Hi FIXEL AI, I am', of: 'from', sector: 'Sector', need: 'I need', dash: '—' },
};

/* ---------------- sectores ---------------- */
const SECTORS = {
  restaurantes: {
    es: { name: 'Restaurantes',
      flow: 'El cliente escribe por WhatsApp, el agente muestra la carta, toma el pedido con sus notas y lo deja listo para cocina o para el domiciliario.',
      ideas: [
        'Agente que toma pedidos por WhatsApp con la carta actualizada y confirma dirección y forma de pago.',
        'Respuestas automáticas de horarios, ubicación y domicilios, también fuera del horario de atención.',
        'Registro de pedidos y clientes frecuentes para lanzar promociones de la semana.'] },
    en: { name: 'Restaurants',
      flow: 'The customer writes on WhatsApp, the agent shows the menu, takes the order with its notes and leaves it ready for the kitchen or the delivery driver.',
      ideas: [
        'An agent that takes WhatsApp orders from your up-to-date menu and confirms address and payment method.',
        'Automatic answers about hours, location and delivery, even after closing time.',
        'Order and repeat-customer records to launch weekly promotions.'] },
  },
  boutiques: {
    es: { name: 'Boutiques',
      flow: 'La clienta pregunta por una prenda; el agente muestra fotos, tallas y colores disponibles, aparta la prenda o agenda la visita a la tienda.',
      ideas: [
        'Catálogo por WhatsApp con tallas, colores y disponibilidad actualizada.',
        'Apartados y encargos automáticos con recordatorio de recogida.',
        'Aviso automático a tus clientas cuando llega mercancía nueva de su talla.'] },
    en: { name: 'Boutiques',
      flow: 'A customer asks about an item; the agent shows photos, sizes and colors available, reserves the item or books a store visit.',
      ideas: [
        'WhatsApp catalog with up-to-date sizes, colors and availability.',
        'Automatic reservations and special orders with pickup reminders.',
        'Automatic alerts to your customers when new stock in their size arrives.'] },
  },
  ferreterias: {
    es: { name: 'Ferreterías',
      flow: 'El cliente pide una referencia; el agente confirma disponibilidad y precio, y deja la solicitud lista para despacho o recogida en tienda.',
      ideas: [
        'Consulta de referencias y disponibilidad sin interrumpir a tus vendedores.',
        'Cotizaciones rápidas por WhatsApp a partir de la lista de materiales del cliente.',
        'Pedidos para obra con registro de entregas parciales y saldos.'] },
    en: { name: 'Hardware stores',
      flow: 'The customer asks for an item; the agent confirms availability and price, and leaves the request ready for dispatch or in-store pickup.',
      ideas: [
        'Item and availability lookups without interrupting your sales team.',
        'Fast WhatsApp quotes from the customer\u2019s materials list.',
        'Job-site orders with partial delivery and balance records.'] },
  },
  barberias: {
    es: { name: 'Barberías y salones',
      flow: 'El cliente elige servicio y profesional, el agente agenda la cita y envía el recordatorio; si alguien cancela, el cupo se ofrece a la lista de espera.',
      ideas: [
        'Agenda de citas por WhatsApp con recordatorios automáticos.',
        'Lista de espera que rellena las cancelaciones sin hacer llamadas.',
        'Recordatorios de próximo corte según la frecuencia de cada cliente.'] },
    en: { name: 'Barbershops & salons',
      flow: 'The customer picks a service and a professional, the agent books the appointment and sends the reminder; if someone cancels, the slot is offered to the waitlist.',
      ideas: [
        'WhatsApp appointment booking with automatic reminders.',
        'A waitlist that fills cancellations without phone calls.',
        'Next-haircut reminders based on each customer\u2019s frequency.'] },
  },
  inmobiliarias: {
    es: { name: 'Inmobiliarias',
      flow: 'El interesado pregunta por un inmueble; el agente entrega fotos, precio y requisitos, califica al prospecto y agenda la visita con el asesor.',
      ideas: [
        'Atención 24/7 a interesados de portales y redes, con la ficha completa del inmueble.',
        'Calificación automática: presupuesto, zona de interés y tiempo de compra o arriendo.',
        'Agenda de visitas y seguimiento a prospectos que dejaron de responder.'] },
    en: { name: 'Real estate',
      flow: 'A prospect asks about a property; the agent sends photos, price and requirements, qualifies the lead and books the visit with the advisor.',
      ideas: [
        '24/7 attention to prospects from portals and social media, with the full property sheet.',
        'Automatic qualification: budget, area of interest and purchase or rental timeline.',
        'Visit scheduling and follow-up for prospects who stopped replying.'] },
  },
  otros: {
    es: { name: 'Otros negocios',
      flow: 'Cualquier negocio que atiende por WhatsApp: el agente responde lo frecuente, captura los datos del cliente y pasa a una persona solo lo que necesita atención humana.',
      ideas: [
        'Respuestas automáticas a las preguntas de todos los días: precios, horarios y ubicación.',
        'Captura de clientes con nombre, necesidad y origen, lista para seguimiento comercial.',
        'Buzón fuera de horario: ningún mensaje queda sin respuesta.'] },
    en: { name: 'Other businesses',
      flow: 'Any business serving customers on WhatsApp: the agent answers the frequent questions, captures customer data and hands to a human only what needs personal attention.',
      ideas: [
        'Automatic answers to everyday questions: prices, hours and location.',
        'Lead capture with name, need and source, ready for sales follow-up.',
        'After-hours mailbox: no message is ever left unanswered.'] },
  },
};
const sectorName = (key) => SECTORS[key][LANG].name;

/* ---------------- asistente: respuestas preparadas ---------------- */
const P = (cop, usd) => (LANG === 'en' ? usd : cop);
function botReply(qRaw) {
  const q = ' ' + qRaw.toLowerCase() + ' ';
  const has = (...ws) => ws.some((w) => q.includes(w));
  const mkWa = (label, text) => ({ label, text });
  if (has('hola', 'buenas', 'hello', ' hi ', 'hey')) return { t: P(
    '¡Hola! Soy el asistente de FIXEL AI. Puedo contarte sobre nuestros servicios, precios y tiempos, o armarte un plan de 3 ideas para tu negocio con el generador de aquí al lado.',
    'Hi! I am the FIXEL AI assistant. I can tell you about our services, pricing and timelines, or build a 3-idea plan for your business with the generator right here.') };
  if (has('repar', 'celular', 'computador', 'pantalla', 'batería', 'bateria', 'repair', 'phone', 'screen', 'laptop'))
    return { t: P(
      'Sí: tenemos laboratorio de reparación de celulares y computadores (pantallas, baterías, sistemas, mantenimiento). El precio se cotiza según el equipo y el daño: primero diagnóstico, sin sorpresas.',
      'Yes: we run a repair lab for phones and computers (screens, batteries, systems, maintenance). Pricing is by quote depending on the device and damage: diagnosis first, no surprises.'),
      wa: mkWa(P('Cotizar una reparación por WhatsApp', 'Get a repair quote on WhatsApp'),
          P('Quiero cotizar una reparación en el laboratorio FIXEL AI', 'I want a repair quote from the FIXEL AI lab')) };
  if (has('agente', 'bot', 'agent') || (has('whatsapp') && has('cuesta', 'cuánto', 'cuanto', 'precio', 'cost', 'price', 'much')))
    return { t: P(
      'El Agente IA FIXEL va desde $900.000 COP (rango orientativo $900.000–$2.500.000 según alcance; avanzados $2.500.000–$5.000.000+). Atiende por WhatsApp 24/7: preguntas frecuentes, catálogo, pedidos y captura de clientes. El paquete START también arranca en $900.000 e incluye agente básico.',
      'The FIXEL AI Agent starts at USD $419 (indicative range $419–$1,139 by scope; advanced $1,139–$2,279+). It serves customers on WhatsApp 24/7: FAQs, catalog, orders and lead capture. The START package also begins at $419 and includes a basic agent.'),
      wa: mkWa(P('Pedir diagnóstico del agente', 'Request an agent assessment'),
          P('Quiero un diagnóstico para el Agente IA FIXEL', 'I want an assessment for the FIXEL AI Agent')) };
  if (has('precio', 'cuesta', 'cuánto', 'cuanto', 'cuestan', 'vale', 'price', 'cost', 'much', 'pricing'))
    return { t: P(
      'Referencias rápidas (siempre «desde»): Agente IA $900.000 · Automatización $500.000 · Digitalización $500.000 · Integraciones $400.000 · Landing page $500.000 · Web empresarial $1.000.000 · E-commerce $1.500.000 · App o sistema $3.000.000 · Soporte FIXEL CARE desde $200.000/mes. El precio final se define tras el diagnóstico.',
      'Quick references (always “from”): AI Agent $419 · Automation $239 · Digitalization $239 · Integrations $179 · Landing page $239 · Business website $479 · E-commerce $719 · Custom app or system $1,379 · FIXEL CARE support from $95/mo. Final pricing is set after the assessment.') };
  if (has('demora', 'tarda', 'tiempo', 'plazo', 'semana', 'long', 'timeline', 'weeks'))
    return { t: P(
      'Las implementaciones toman normalmente de 1 a 4 semanas, según el alcance, la complejidad y las integraciones. El plazo definitivo se acuerda después del diagnóstico y queda por escrito.',
      'Implementations normally take 1 to 4 weeks, depending on scope, complexity and integrations. The final timeline is agreed after the assessment and put in writing.') };
  if (has('diseño', 'diseno', 'video', 'publicidad', 'logo', 'design', 'advertising'))
    return { t: P(
      'Tenemos línea de diseño, video y publicidad: identidad visual, piezas para redes, video comercial y campañas digitales. Se cotiza por proyecto según lo que necesites.',
      'We have a design, video and advertising line: visual identity, social media pieces, commercial video and digital campaigns. Priced per project based on what you need.'),
      wa: mkWa(P('Cotizar diseño o publicidad', 'Quote design or advertising'),
          P('Quiero cotizar diseño, video o publicidad con FIXEL AI', 'I want a design, video or advertising quote from FIXEL AI')) };
  if (has('web', 'página', 'pagina', 'tienda', 'e-commerce', 'ecommerce', 'app', 'aplicación', 'aplicacion', 'sistema', 'website', 'store', 'dashboard'))
    return { t: P(
      'Desarrollamos: landing page desde $500.000, web empresarial desde $1.000.000, catálogo/e-commerce desde $1.500.000, dashboard o sistema desde $2.000.000 y aplicaciones a medida desde $3.000.000. Nuestros propios productos (PIDIA, TurisGo) están en producción.',
      'We build: landing pages from $239, business websites from $479, catalog/e-commerce from $719, dashboards or systems from $899 and custom apps from $1,379. Our own products (PIDIA, TurisGo) run in production.') };
  if (has('sector', 'restaurante', 'boutique', 'ferreter', 'barber', 'inmobili', 'negocio', 'business', 'restaurant', 'salon', 'real estate'))
    return { t: P(
      'Trabajamos con restaurantes, boutiques, ferreterías, barberías y salones, inmobiliarias y otros negocios que atienden por WhatsApp. Usa el explorador de sectores de esta página o genera tu plan de 3 ideas aquí al lado.',
      'We work with restaurants, boutiques, hardware stores, barbershops and salons, real estate and other businesses serving customers on WhatsApp. Use the sector explorer on this page or generate your 3-idea plan right here.') };
  if (has('care', 'soporte', 'mantenimiento', 'support', 'maintenance', 'plan'))
    return { t: P(
      'FIXEL CARE es nuestro soporte mensual: BASIC $200.000/mes, BUSINESS $350.000/mes y PRO $600.000/mes. Incluye mantenimiento, ajustes, actualización de información y mejoras según el plan.',
      'FIXEL CARE is our monthly support: BASIC $95/mo, BUSINESS $169/mo and PRO $275/mo. It includes maintenance, adjustments, information updates and improvements depending on the plan.') };
  if (has('servicio', 'ofrecen', 'hacen', 'services', 'offer', 'do you do'))
    return { t: P(
      'En FIXEL AI hacemos: agentes de IA para WhatsApp, automatización de procesos, digitalización, integraciones, desarrollo web y de apps, laboratorio de reparación de celulares y computadores, y diseño, video y publicidad. ¿Sobre cuál quieres detalle?',
      'At FIXEL AI we do: WhatsApp AI agents, process automation, digitalization, integrations, web and app development, a phone and computer repair lab, and design, video and advertising. Which one do you want details on?') };
  if (has('diagnóstico', 'diagnostico', 'contacto', 'hablar', 'asesor', 'contact', 'assessment', 'talk'))
    return { t: P(
      'El diagnóstico inicial es gratuito (sujeto a disponibilidad): revisamos tu operación y te proponemos qué automatizar. Puedes pedirlo en la página de contacto o directo por WhatsApp.',
      'The initial assessment is free (subject to availability): we review your operation and propose what to automate. You can request it on the contact page or directly on WhatsApp.'),
      wa: mkWa(P('Pedir mi diagnóstico gratuito', 'Request my free assessment'),
          P('Quiero mi diagnóstico gratuito de FIXEL AI', 'I want my free FIXEL AI assessment')) };
  if (has('gracias', 'thank')) return { t: P(
    '¡Con gusto! Si quieres dar el siguiente paso, el diagnóstico inicial es gratuito. Y el generador de planes de aquí al lado te deja 3 ideas listas para tu negocio.',
    'You are welcome! If you want to take the next step, the initial assessment is free. And the plan generator right here gives you 3 ready ideas for your business.') };
  return { t: P(
    'Eso lo revisamos mejor en el diagnóstico gratuito, pero puedo ayudarte ya con: servicios, precios del agente IA, tiempos de implementación, sectores que atendemos, reparación de equipos o diseño y publicidad. ¿Por dónde empezamos?',
    'That one is best reviewed in the free assessment, but I can help right away with: services, AI agent pricing, implementation timelines, sectors we serve, equipment repair, or design and advertising. Where do we start?'),
    wa: mkWa(P('Hablar con FIXEL AI por WhatsApp', 'Talk to FIXEL AI on WhatsApp'),
        P('Hola FIXEL AI, tengo una pregunta', 'Hi FIXEL AI, I have a question')) };
}

/* ---------------- motor de idioma ---------------- */
const t = (k) => (I18N[LANG] && I18N[LANG][k]) || I18N.es[k] || k;
function applyLang() {
  document.documentElement.lang = LANG === 'en' ? 'en' : 'es';
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  document.querySelectorAll('[data-cop]').forEach((el) => { el.textContent = LANG === 'en' ? el.dataset.usd : el.dataset.cop; });
  document.querySelectorAll('.lang-sw button').forEach((b) => b.classList.toggle('on', b.dataset.lang === LANG));
  try { localStorage.setItem('fx-lang', LANG); } catch (e) {}
  const ps = document.getElementById('plan-sector');
  if (ps) {
    const cur = ps.value;
    ps.innerHTML = '<option value="">' + t('asst.planph') + '</option>' +
      Object.keys(SECTORS).map((k) => '<option value="' + k + '">' + SECTORS[k][LANG].name + '</option>').join('');
    ps.value = cur;
  }
  const fs = document.getElementById('f-sector');
  if (fs) { const cur = fs.value; fs.innerHTML = '<option value="">—</option>' + sectorOptions(LANG); fs.value = cur; }
  renderSector(currentSector);
  buildPreview();
  if (window.FXAnim && typeof window.FXAnim.onLang === 'function') window.FXAnim.onLang();
}
function setLang(l) { LANG = l === 'en' ? 'en' : 'es'; applyLang(); }

/* ---------------- menú móvil + reveal ---------------- */
function initChrome() {
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.main-nav');
  if (burger && nav) {
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => nav.classList.remove('open')));
  }
  document.querySelectorAll('.lang-sw button').forEach((b) =>
    b.addEventListener('click', () => setLang(b.dataset.lang)));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const els = document.querySelectorAll('.rv');
  if (reduced || !('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  els.forEach((el) => io.observe(el));
}

/* ---------------- explorador de sectores ---------------- */
let currentSector = 'restaurantes';
function renderSector(key) {
  if (!SECTORS[key]) return;
  currentSector = key;
  document.querySelectorAll('.sector-btn').forEach((b) => {
    b.classList.toggle('on', b.dataset.sector === key);
    const sn = b.querySelector('.sname');
    if (sn && SECTORS[b.dataset.sector]) sn.textContent = SECTORS[b.dataset.sector][LANG].name;
  });
  const panel = document.getElementById('sector-panel');
  if (!panel) return;
  const s = SECTORS[key][LANG];
  panel.querySelector('[data-sp="name"]').textContent = s.name;
  panel.querySelector('[data-sp="flow"]').textContent = s.flow;
  const ul = panel.querySelector('[data-sp="ideas"]');
  ul.innerHTML = '';
  s.ideas.forEach((idea, i) => {
    const li = document.createElement('li');
    li.innerHTML = '<span class="n">' + (i + 1) + '</span><span></span>';
    li.querySelector('span:last-child').textContent = idea;
    ul.appendChild(li);
  });
  const cta = panel.querySelector('[data-sp="cta"]');
  if (cta) cta.href = 'contacto.html?sector=' + key;
}
function initExplorer() {
  document.querySelectorAll('.sector-btn').forEach((b) =>
    b.addEventListener('click', () => renderSector(b.dataset.sector)));
}

/* ---------------- asistente ---------------- */
function addBubble(log, text, who, wa) {
  const d = document.createElement('div');
  d.className = 'bub ' + who;
  const span = document.createElement('span');
  span.textContent = text;
  d.appendChild(span);
  if (wa) {
    const a = document.createElement('a');
    a.className = 'walink';
    a.target = '_blank'; a.rel = 'noopener';
    a.href = waLink(wa.text);
    a.textContent = wa.label;
    d.appendChild(document.createElement('br'));
    d.appendChild(a);
  }
  log.appendChild(d);
  log.scrollTop = log.scrollHeight;
}
function initAssistant() {
  const log = document.getElementById('chat-log');
  if (!log) return;
  const form = document.getElementById('chat-form');
  const input = document.getElementById('chat-input');
  addBubble(log, t('asst.hello'), 'them');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) return;
    addBubble(log, q, 'me');
    input.value = '';
    const r = botReply(q);
    setTimeout(() => addBubble(log, r.t, 'them', r.wa ? { label: r.wa.label, text: r.wa.text } : null), 250);
  });
  document.querySelectorAll('[data-chip]').forEach((c) =>
    c.addEventListener('click', () => {
      const q = c.textContent.trim();
      addBubble(log, q, 'me');
      const r = botReply(q);
      setTimeout(() => addBubble(log, r.t, 'them', r.wa ? { label: r.wa.label, text: r.wa.text } : null), 250);
    }));
  /* generador de plan de 3 ideas */
  const sel = document.getElementById('plan-sector');
  const btn = document.getElementById('plan-btn');
  if (sel && btn) {
    Object.keys(SECTORS).forEach((k) => {
      const o = document.createElement('option');
      o.value = k; o.textContent = sectorName(k);
      sel.appendChild(o);
    });
    btn.addEventListener('click', () => {
      const key = sel.value;
      if (!key) return;
      const s = SECTORS[key][LANG];
      const head = LANG === 'en'
        ? 'Your 3-idea plan for a business in “' + s.name + '”:'
        : 'Tu plan de 3 ideas para un negocio de «' + s.name + '»:';
      const body = head + '\n' + s.ideas.map((i, n) => (n + 1) + '. ' + i).join('\n');
      const waText = LANG === 'en'
        ? 'Hi FIXEL AI, I generated my 3-idea plan (' + s.name + ') and I want the free assessment.'
        : 'Hola FIXEL AI, generé mi plan de 3 ideas (' + s.name + ') y quiero el diagnóstico gratuito.';
      addBubble(log, body, 'them', {
        label: LANG === 'en' ? 'I want this plan — talk on WhatsApp' : 'Quiero este plan — hablar por WhatsApp',
        text: waText });
    });
  }
}

/* ---------------- formulario de contacto ---------------- */
function sectorOptions(lang) {
  return Object.keys(SECTORS).map((k) =>
    '<option value="' + k + '">' + SECTORS[k][lang].name + '</option>').join('');
}
function buildPreview() {
  const pv = document.getElementById('pv-body');
  const btn = document.getElementById('pv-btn');
  if (!pv || !btn) return;
  const g = (id) => { const el = document.getElementById(id); return el ? el.value.trim() : ''; };
  const ft = FORMTXT[LANG];
  const name = g('f-name') || ft.dash, biz = g('f-biz') || ft.dash;
  const selS = document.getElementById('f-sector');
  const sector = selS && selS.value ? sectorName(selS.value) : ft.dash;
  const selN = document.getElementById('f-need');
  const need = selN && selN.selectedIndex > 0 ? selN.options[selN.selectedIndex].textContent : (g('f-need') || ft.dash);
  const msg = g('f-msg');
  let text = ft.hi + ' ' + name + ', ' + ft.of + ' ' + biz + '.\n' +
             ft.sector + ': ' + sector + '.\n' + ft.need + ': ' + need + '.';
  if (msg) text += '\n' + msg;
  pv.textContent = text;
  btn.href = waLink(text);
}
function initForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const selS = document.getElementById('f-sector');
  if (selS) {
    selS.innerHTML = '<option value="">—</option>' + sectorOptions(LANG);
    const pre = new URLSearchParams(location.search).get('sector');
    if (pre && SECTORS[pre]) selS.value = pre;
  }
  form.querySelectorAll('input, select, textarea').forEach((el) => {
    el.addEventListener('input', buildPreview);
    el.addEventListener('change', buildPreview);
  });
  form.addEventListener('submit', (e) => e.preventDefault());
  buildPreview();
}

/* ---------------- arranque ---------------- */
document.addEventListener('DOMContentLoaded', () => {
  initChrome();
  initExplorer();
  initAssistant();
  initForm();
  applyLang();
});
