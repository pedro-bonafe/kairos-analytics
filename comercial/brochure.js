/* ==========================================================================
   Brochures comerciales: contenido y armado.
   Cada página de esta carpeta declara su brochure en <body data-brochure="…">
   y este archivo arma las cinco hojas A4. Los textos salen de comercial/textos.md
   (borrador acordado el 12-dic-2026); si cambian, cambiarlos acá.
   Reglas: lenguaje de empresario, sin teléfono (lo envía el comercial), sin
   cifras de impacto no medidas y sin inventar casos donde no los hay.
   Usa CLIENTES y BRAND de ../data.js.
   ========================================================================== */

const SITIO = "kairosanalytics.com.ar";
const SITIO_URL = "https://kairosanalytics.com.ar/";

/* ---------- Núcleo común (empresas) ---------- */

const NUCLEO = {
  lema: "Ordenamos los números de tu empresa y los dejamos funcionando en un sistema.",
  somos: "Reunimos, en un mismo trabajo, la mirada del contador y analista de costos, la del economista que lee el contexto y proyecta, la del analista de datos que encuentra lo que los números esconden y la del ingeniero que construye el sistema. No vendemos un producto genérico: diseñamos un servicio a la medida de lo que tu empresa necesita.",
  entendemos: {
    t: "Antes de proponer, entendemos qué te está costando no tener la información.",
    d: "Cada empresa pierde información valiosa en un lugar distinto: en una planilla que nadie actualiza, en un sistema que registra pero no explica, en datos que se pasan a mano entre áreas. Empezamos por encontrar ese lugar y por medir qué oportunidades y qué resultados se están perdiendo por eso. Recién ahí proponemos qué hacer.",
    preguntas: [
      "¿Dónde se pierde información que ya tenés?",
      "¿Qué decisiones se toman sin datos, o con datos viejos?",
      "¿Qué te cuesta eso en margen, en caja o en horas de trabajo?",
    ],
  },
  frentes: [
    { id: "medir", verbo: "medir", t: "Te decimos cuánto ganás",
      d: "Ordenamos tus costos y armamos, con tus datos reales, cuánto te deja cada producto o servicio, cuánto tenés que vender para no perder y cuánta plata vas a tener en los próximos meses, considerando el contexto económico.",
      significa: "saber qué vender más, qué precio revisar y cuándo puede faltar caja, con tiempo para decidir." },
    { id: "conectar", verbo: "conectar", t: "Juntamos tus números en un solo lugar",
      d: "Hacemos que tus sistemas, tus bancos y tus planillas se hablen entre sí, que la información se actualice sola y que lo que hoy es copiar y pegar pase a ser automático.",
      significa: "un solo número para toda la empresa, al día, y horas de trabajo que vuelven a tu equipo." },
    { id: "construir", verbo: "construir", t: "Te armamos el sistema que tu empresa necesita",
      d: "Cuando ningún sistema del mercado se adapta a cómo trabajás, lo construimos a tu medida, por partes y probado con tu equipo.",
      significa: "tu operación deja de depender de planillas sueltas y de la memoria de una persona." },
  ],
  frentesCierre: "Se pueden contratar por separado, pero rinden más juntos: el número correcto, actualizado solo, dentro de la herramienta que tu equipo usa todos los días.",
  porque: {
    t: "Un servicio integral, no un producto enlatado.",
    d: "Ordenar los números de una empresa exige varias miradas a la vez. Un contador entiende los costos, pero no suele dejar el sistema funcionando. Un proveedor de software instala una herramienta, pero no sabe qué tiene que calcular. Un consultor proyecta escenarios, pero se va con un informe. Nosotros reunimos esas miradas en un mismo equipo y sobre el mismo problema: el de tu empresa.",
  },
  miradas: [
    ["Costos y finanzas", "Cuánto cuesta cada cosa, cuánto deja y cuánta caja vas a tener."],
    ["Economía", "Lectura del contexto (inflación, tasas, tipo de cambio) y proyecciones con escenarios."],
    ["Análisis de datos", "Encontrar en tus propios datos lo que hoy no se ve: patrones, desvíos y oportunidades."],
    ["Ingeniería de software", "Dejarlo todo funcionando en un sistema sólido, documentado y que se puede mantener."],
  ],
  razones: [
    ["A medida, no genérico", "Partimos de cómo trabaja tu empresa, no de un producto que te obliga a cambiar."],
    ["No te pedimos que cambies todo", "Trabajamos con lo que ya usás: tu sistema, tus planillas, tu forma de trabajar."],
    ["No nos vamos con un informe", "Lo que analizamos queda funcionando y actualizándose solo."],
    ["Lo que hacemos queda de tu lado", "Tus datos, tus criterios y la documentación son tuyos."],
  ],
  pasos: [
    ["Diagnóstico", "Entendemos tu negocio, dónde se pierde información y qué resultados se están perdiendo por eso."],
    ["Propuesta", "Te decimos qué vamos a hacer, en qué etapas, cuánto cuesta y cuándo lo vas a tener."],
    ["Etapas cortas", "Cada etapa brinda un entregable que puede empezar a usarse al día siguiente. Ves el avance en todo momento. Hacemos mejoras incrementales usando metodologías ágiles."],
    ["Acompañamiento", "Revisamos los números con vos y sumamos lo que sigue sobre una base ordenada."],
  ],
  faq: [
    ["“Ya tengo un sistema.”", "Perfecto: lo usamos. No venimos a reemplazar lo que funciona, sino a sacarle las respuestas que hoy no te da."],
    ["“No tengo tiempo para un proyecto largo.”", "No es un proyecto largo: son etapas cortas, y cada una ya te deja algo útil."],
    ["“¿Y si después ustedes no están?”", "Todo queda documentado y en tus manos. Lo puede mantener tu equipo u otro proveedor."],
    ["“¿Usan inteligencia artificial?”", "Donde resuelve algo concreto, como leer documentos o responder consultas, y siempre con una persona que decide."],
  ],
  cierre: {
    t: "Que tus sistemas te digan cuánto ganás.",
    d: "Conocé cómo trabajamos y qué problemas resolvimos.",
  },
};

/* ---------- Gobierno: mismo esqueleto, otro lenguaje ---------- */

const NUCLEO_GOBIERNO = {
  ...NUCLEO,
  lema: "Ordenamos la información de tu organismo y la dejamos funcionando en un sistema.",
  significaT: "Para la gestión significa:",
  somos: "Reunimos, en un mismo trabajo, la mirada del analista de costos y finanzas, la del economista que lee el contexto y proyecta, la del analista de datos que encuentra lo que los números esconden y la del ingeniero que construye el sistema. No vendemos un producto genérico: diseñamos un servicio a la medida de lo que el organismo necesita.",
  entendemos: {
    t: "Antes de proponer, entendemos qué le está costando al organismo no tener la información.",
    d: "Cada organismo pierde información valiosa en un lugar distinto: en la planilla de un área, en un sistema que nadie consulta, en papeles y mensajes, en la memoria de quien se va. Empezamos por encontrar ese lugar y por medir qué le cuesta a la gestión. Recién ahí proponemos qué hacer.",
    preguntas: [
      "¿Dónde se pierde información que el organismo ya tiene?",
      "¿Qué decisiones se toman sin datos, o con datos viejos?",
      "¿Qué le cuesta eso a la gestión: tiempo, reclamos sin respuesta, recursos mal asignados?",
    ],
  },
  frentes: [
    { id: "conectar", verbo: "conectar", t: "Juntamos la información de todas las áreas",
      d: "Reunimos en un solo lugar lo que hoy está en planillas, sistemas de cada área y papeles. Las planillas que un área todavía no puede dejar se sincronizan solas, sin obligar a nadie a cambiar de golpe.",
      significa: "la conducción ve su gestión completa, por área y por territorio, sin pedir informes." },
    { id: "construir", verbo: "construir", t: "Te armamos la plataforma que el organismo necesita",
      d: "Una plataforma por áreas, con usuarios, permisos e historial de cada cambio. Para la atención al vecino, reclamos con número de seguimiento y aviso de cada avance.",
      significa: "la información queda en la institución, cada cambio tiene fecha y responsable, y el vecino sabe en qué quedó su trámite." },
    { id: "medir", verbo: "medir", t: "Medimos lo que cuesta cada programa",
      d: "Costo por programa y por área, y seguimiento de lo ejecutado contra lo previsto, con el mismo método que aplicamos en empresas.",
      significa: "saber dónde rinde cada peso y dónde conviene reasignar." },
  ],
  frentesCierre: "Se implementa por partes, empezando por el área con más urgencia, con herramientas abiertas y de bajo costo de operación.",
  porque: {
    t: "Un servicio integral, no un producto enlatado.",
    d: "Ordenar la información de un organismo exige varias miradas a la vez: entender cómo trabaja cada área, qué necesita ver la conducción, cuánto cuesta cada programa y cómo dejarlo funcionando sin depender de nadie en particular. Nosotros reunimos esas miradas en un mismo equipo y sobre el mismo problema: el de tu organismo.",
  },
  miradas: [
    ["Costos y finanzas", "Cuánto cuesta cada programa y cuánto se ejecutó de lo previsto."],
    ["Economía", "Lectura del contexto y proyecciones para planificar con escenarios."],
    ["Análisis de datos", "Ver en el territorio lo que hoy está disperso: demandas, desvíos y prioridades."],
    ["Ingeniería de software", "Plataformas sólidas, documentadas y auditables, que el organismo puede mantener."],
  ],
  razones: [
    ["A medida, no genérico", "Partimos de cómo trabaja cada área, no de un producto que obliga a cambiar."],
    ["Cada área se suma a su ritmo", "Convivimos con las planillas y los sistemas que ya existen mientras se hace la transición."],
    ["Trazabilidad completa", "Cada cambio queda registrado con fecha y responsable, listo para una auditoría."],
    ["La información queda en la institución", "Los datos y la documentación son del organismo, no de las personas ni del proveedor."],
  ],
  pasos: [
    ["Diagnóstico", "Entendemos cómo trabaja cada área, dónde se pierde información y qué le cuesta eso a la gestión."],
    ["Propuesta", "Definimos qué vamos a hacer, en qué etapas, cuánto cuesta y cuándo lo van a tener."],
    ["Etapas cortas", "Cada etapa brinda un entregable que puede empezar a usarse al día siguiente. Ven el avance en todo momento. Hacemos mejoras incrementales usando metodologías ágiles."],
    ["Acompañamiento", "Capacitamos a los equipos y sumamos las áreas que siguen sobre una base ordenada."],
  ],
  faq: [
    ["“Ya tenemos sistemas.”", "Los usamos. No venimos a reemplazar lo que funciona, sino a juntar la información y a sacarle las respuestas que hoy no da."],
    ["“Las áreas no van a dejar sus planillas.”", "No hace falta: las sincronizamos con la base común y cada área se suma a su ritmo."],
    ["“¿Y si cambia la gestión?”", "La información y la documentación quedan en la institución, con historial completo."],
    ["“¿Usan inteligencia artificial?”", "Donde resuelve algo concreto, como clasificar reclamos o responder consultas sobre los datos, y siempre con una persona que decide."],
  ],
  cierre: {
    t: "Que la gestión se vea sin pedir informes.",
    d: "Conocé cómo trabajamos y qué problemas resolvimos.",
  },
};

/* ---------- Lo propio de cada brochure ---------- */

const BROCHURES = {
  industria: {
    nombre: "Industria", para: "para industrias",
    bajada: "Metalúrgicas, fábricas, alimentos, agroindustria y exportadores",
    portada: "Tus costos, tu caja y tu operación, en un solo lugar y al día.",
    problemaT: "Tu sistema registra todo. Pero no te dice cuánto ganás.",
    problema: "Tu sistema registra bien todo lo que pasa en la planta, pero cuando querés saber cuánto te deja cada producto o cuánto tenés que vender para cubrir los costos, alguien tiene que exportar datos y armar una planilla. Ese número depende de una persona, llega tarde y no siempre coincide con el de otra área.",
    suena: [
      "El costo de cada producto lo sabe una sola persona.",
      "Planta, ventas y administración trabajan cada una con su planilla.",
      "Decisiones que se repiten todos los días, como qué producir primero o qué lote va a qué cliente, se toman a ojo.",
      "La caja se mira cuando ya está apretada.",
    ],
    preguntas: [
      "¿Cuánto me cuesta producir cada producto, hoy?",
      "¿Qué línea me deja más y cuál me hace perder?",
      "¿Cuánto tengo que vender este mes para cubrir los costos?",
      "¿Cómo me afecta una suba de insumos o del dólar?",
      "¿Voy a tener caja para pagar en los próximos tres meses?",
    ],
    rubroNombre: "en tu industria",
    rubro: {
      medir: "Costo de cada producto y de cada línea con tus datos reales, cuánto tenés que vender para cubrir los costos y la caja de los próximos tres meses, con avisos antes de que falte.",
      conectar: "Unimos el sistema de la planta con el laboratorio, ventas y los bancos. Los informes y comprobantes que llegan por correo se leen y se cargan solos.",
      construir: "Sistemas para la planta, el stock, los contratos y los embarques, con el historial de cada lote y herramientas que proponen la mejor asignación.",
    },
    hicimos: [
      ["Consultoría de costos", "Estructura de costos y rentabilidad para industrias de la región."],
      ["Sistema de gestión para un exportador agroindustrial", "De los contratos a los embarques, con una herramienta que propone qué lote conviene asignar a cada contrato según su calidad."],
    ],
    enlace: "#caso-industria",
  },
  comercio: {
    nombre: "Comercio", para: "para comercios",
    bajada: "Mayoristas, minoristas, distribuidoras y cadenas",
    portada: "Qué vendés, qué te deja y qué reponer, sin esperar al cierre.",
    problemaT: "Vendés todos los días. Cuánto ganás, lo sabés tarde.",
    problema: "Vendés todos los días, pero cuánto te dejó cada producto o cada sucursal lo sabés tarde, si lo sabés. El stock no coincide con lo que hay, y cada lista nueva de un proveedor te obliga a recalcular precios a mano.",
    suena: [
      "Sabés cuánto facturaste, no cuánto ganaste.",
      "Te falta lo que más se vende y te sobra lo que no sale.",
      "Actualizar precios lleva días.",
      "Pagás a proveedores antes de cobrar, y la caja se aprieta.",
    ],
    preguntas: [
      "¿Cuánto me deja cada producto, cada rubro y cada sucursal?",
      "¿Mis precios cubren lo que me cuesta comprar, vender y financiar?",
      "¿Qué tengo que reponer esta semana?",
      "¿Cómo va a estar la caja entre lo que tengo que pagar y lo que voy a cobrar?",
    ],
    rubroNombre: "en tu comercio",
    rubro: {
      medir: "Cuánto te deja cada producto y cada sucursal después de descuentos y costos, precios que cubren lo que cuesta comprar y financiar, y una caja que cruza lo que pagás con lo que cobrás.",
      conectar: "Unimos el sistema de ventas, el stock, los bancos y las listas de los proveedores, con un tablero por sucursal, por rubro y por vendedor.",
      construir: "Stock, pedidos y reposición a tu medida, con avisos de faltantes y listas de precios que se actualizan solas.",
    },
    hicimos: [],
    enlace: "#caso-comercio",
  },
  logistica: {
    nombre: "Logística", para: "para empresas de logística",
    bajada: "Transportistas, operadores logísticos y depósitos",
    portada: "Cada viaje, cada entrega y cada costo, a la vista.",
    problemaT: "Mucho volumen, márgenes finos y costos que no se ven.",
    problema: "Movés mucho volumen con márgenes finos. Pagás combustible, peajes, choferes y mantenimiento, pero no sabés cuánto te costó cada viaje ni cuánto te deja cada cliente. Las tarifas se revisan tarde, cuando los costos ya subieron.",
    suena: [
      "No sabés qué cliente o qué recorrido te hace perder plata.",
      "Hojas de ruta y remitos viajan por mensajes y planillas.",
      "Los clientes llaman para preguntar dónde está su carga.",
      "La tarifa se actualiza cuando el costo ya subió hace meses.",
    ],
    preguntas: [
      "¿Cuánto me cuesta cada viaje, cada unidad y cada cliente?",
      "¿Qué contratos son rentables y cuáles hay que renegociar?",
      "¿Cuándo tengo que actualizar la tarifa?",
      "¿Cuánta plata voy a tener entre lo que gasto en la operación y lo que cobro?",
    ],
    rubroNombre: "en tu empresa de logística",
    rubro: {
      medir: "Cuánto cuesta cada viaje, cada unidad y cada cliente, qué contratos son rentables y cuándo hay que actualizar la tarifa.",
      conectar: "Unimos rastreo, facturación, combustible y planillas de choferes, y la carga de remitos y comprobantes pasa a ser automática.",
      construir: "Gestión de viajes, flota, depósito y entregas, con seguimiento para tus clientes y herramientas que proponen la mejor asignación de unidades.",
    },
    hicimos: [],
    enlace: "#caso-logistica",
  },
  construccion: {
    nombre: "Construcción", para: "para constructoras",
    bajada: "Constructoras y desarrollistas",
    portada: "Cada obra con su costo, su avance y su caja.",
    problemaT: "El desvío de una obra se descubre cuando ya no se puede corregir.",
    problema: "Cada obra tiene su presupuesto, sus certificaciones y sus pagos, pero el desvío se descubre al final, cuando ya no se puede corregir. Materiales y mano de obra cambian durante la obra, y el presupuesto queda viejo.",
    suena: [
      "Presupuesto y gasto real no se comparan hasta que termina la obra.",
      "Saber cuánta plata necesita cada obra el mes que viene es un trabajo aparte.",
      "Partes diarios, compras y avances llegan por fotos y mensajes.",
      "Los aumentos de materiales se notan cuando la obra ya está en rojo.",
    ],
    preguntas: [
      "¿Cuánto se desvió cada obra, y en qué rubro?",
      "¿Cuánto me deja cada proyecto?",
      "¿Cuánta plata necesito el mes que viene, sumando todas las obras?",
      "¿Cómo cambia el resultado de una obra si suben los materiales?",
    ],
    rubroNombre: "en tu constructora",
    rubro: {
      medir: "Presupuesto contra gasto real en cada obra y en cada rubro, cuánto deja cada proyecto y cuánta plata necesitan todas las obras el mes que viene.",
      conectar: "Unimos compras, contabilidad, bancos y partes de obra, con un tablero por obra.",
      construir: "Gestión de obras, compras, certificaciones y avance, con carga desde la obra en el celular.",
    },
    hicimos: [],
    enlace: "#caso-construccion",
  },
  gobierno: {
    nombre: "Gobierno", para: "para gobiernos",
    bajada: "Ministerios, secretarías y municipios",
    portada: "La gestión a la vista, sin pedir informes.",
    problemaT: "Se hace mucho. Verlo completo lleva días.",
    problema: "El organismo hace mucho y lo registra en muchos lugares distintos: planillas, sistemas de cada área, papel. Para ver la gestión completa hay que pedir informes y esperar días, y en cada cambio de equipo se pierde historia. El vecino reclama por varios canales y no sabe en qué quedó.",
    suena: [
      "Cada área tiene su planilla, su sistema o su papel.",
      "La conducción pide informes para ver su propia gestión.",
      "Cuando alguien se va, se lleva el historial.",
      "El vecino reclama por teléfono, WhatsApp y redes, y nadie le dice en qué quedó.",
    ],
    preguntasT: "Las preguntas que la conducción va a poder responder",
    preguntas: [
      "¿Qué programas tiene cada localidad y en qué estado están?",
      "¿Cuántos reclamos hay abiertos y cuánto tardamos en resolverlos?",
      "¿Cuánto cuesta cada programa y cuánto se ejecutó de lo previsto?",
      "¿Quién cambió qué, y cuándo?",
    ],
    rubroNombre: "en tu organismo",
    rubro: {
      conectar: "Un tablero territorial para las autoridades: qué programas tiene cada localidad y en qué estado, actualizado solo.",
      construir: "Portal único donde cada área tiene su módulo, y un circuito de reclamos con portales para el vecino, el supervisor y el técnico.",
      medir: "Costo por programa y por área, ejecutado contra previsto, en el mismo tablero que usa la conducción.",
    },
    hicimos: [
      ["Plataforma de gestión institucional", "En uso diario en un gobierno provincial, con más de 2.200 gestiones activas migradas sin cortar el servicio."],
      ["Sistema de reclamos para municipios", "Del ingreso con número de seguimiento a la resolución en la calle, listo para una prueba piloto."],
    ],
    enlace: "#caso-ministerios",
    nucleo: NUCLEO_GOBIERNO,
  },
};

// Para los rubros sin caso publicado (Comercio, Logística, Construcción).
const OTROS_SECTORES = [
  ["Costos y rentabilidad en industrias", "Estructura de costos y rentabilidad para industrias de la región."],
  ["Plataforma de gestión en un gobierno provincial", "En uso diario, con más de 2.200 gestiones activas migradas sin cortar el servicio."],
];

const ORDEN = ["industria", "comercio", "logistica", "construccion", "gobierno"];

/* ---------- Piezas gráficas ---------- */

let uid = 0;
const STOPS = [[0, 1], [35, 2], [62, 3], [80, 4], [100, 5]]
  .map(([o, n]) => `<stop offset="${o}%" style="stop-color:var(--g${n})"/>`).join("");

function logo(size) {
  const id = `gLogo${++uid}`;
  return `<svg class="logo-mark" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 48 48">
    <defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="48" x2="48" y2="0">${STOPS}</linearGradient></defs>
    <g style="fill: var(--line-strong)"><polygon points="24.00,24.00 18.29,20.70 18.29,27.30 24.00,30.60"/><polygon points="24.00,31.70 18.29,28.40 18.29,35.00 24.00,38.30"/><polygon points="24.00,39.40 18.29,36.10 18.29,42.70 24.00,46.00"/><polygon points="17.33,20.15 11.62,16.85 11.62,23.45 17.33,26.75"/><polygon points="17.33,27.85 11.62,24.55 11.62,31.15 17.33,34.45"/><polygon points="17.33,35.55 11.62,32.25 11.62,38.85 17.33,42.15"/><polygon points="10.67,16.30 4.95,13.00 4.95,19.60 10.67,22.90"/><polygon points="10.67,24.00 4.95,20.70 4.95,27.30 10.67,30.60"/><polygon points="24.00,39.40 29.71,36.10 29.71,42.70 24.00,46.00"/><polygon points="30.67,35.55 36.38,32.25 36.38,38.85 30.67,42.15"/><polygon points="37.34,16.30 43.05,13.00 43.05,19.60 37.34,22.90"/><polygon points="37.34,24.00 43.05,20.70 43.05,27.30 37.34,30.60"/><polygon points="37.34,31.70 43.05,28.40 43.05,35.00 37.34,38.30"/></g>
    <g fill="url(#${id})"><polygon points="10.67,31.70 4.95,28.40 4.95,35.00 10.67,38.30"/><polygon points="24.00,24.00 29.71,20.70 29.71,27.30 24.00,30.60"/><polygon points="24.00,31.70 29.71,28.40 29.71,35.00 24.00,38.30"/><polygon points="30.67,20.15 36.38,16.85 36.38,23.45 30.67,26.75"/><polygon points="30.67,27.85 36.38,24.55 36.38,31.15 30.67,34.45"/><polygon points="24.00,24.00 29.71,20.70 24.00,17.40 18.29,20.70"/><polygon points="17.33,20.15 23.05,16.85 17.33,13.55 11.62,16.85"/><polygon points="10.67,16.30 16.38,13.00 10.66,9.70 4.95,13.00"/><polygon points="30.67,20.15 36.38,16.85 30.67,13.55 24.95,16.85"/><polygon points="24.00,16.30 29.71,13.00 24.00,9.70 18.29,13.00"/><polygon points="17.33,12.45 23.05,9.15 17.33,5.85 11.62,9.15"/><polygon points="37.34,16.30 43.05,13.00 37.33,9.70 31.62,13.00"/><polygon points="30.67,12.45 36.38,9.15 30.67,5.85 24.95,9.15"/><polygon points="24.00,8.60 29.71,5.30 24.00,2.00 18.29,5.30"/></g>
  </svg>`;
}

function marca(size = 26) {
  return `<span class="logo">${logo(size)}<span class="logo-text"><b>KAIROS</b> Analytics</span></span>`;
}

// El mosaico de la landing ("de disperso a ordenado"), quieto y completo.
function mosaico() {
  const COLS = 12, ROWS = 10, C = 48, GAP = 3, id = `gMos${++uid}`;
  const on = new Set(["0,1", "1,4", "0,7", "1,9", "2,2", "2,8", "3,5", "3,7", "4,0", "4,3", "4,8", "5,2", "5,4", "5,6", "5,9"]);
  for (let r = 2; r <= 7; r++) on.add(`6,${r}`);
  for (let c = 7; c <= 11; c++) for (let r = 1; r <= 8; r++) on.add(`${c},${r}`);
  let cells = "";
  for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) {
    const fill = on.has(`${c},${r}`) ? `fill="url(#${id})"` : `class="off"`;
    cells += `<rect ${fill} x="${c * C + GAP}" y="${r * C + GAP}" width="${C - GAP}" height="${C - GAP}"/>`;
  }
  const W = COLS * C, H = ROWS * C, AX = -14, AY = H + 14;
  return `<svg class="mosaico" viewBox="-24 -16 ${W + 44} ${H + 38}" role="img" aria-label="Celdas sueltas a la izquierda que se ordenan en un bloque a la derecha">
    <defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="80.5" y1="536.4" x2="495.5" y2="-56.4">${STOPS}</linearGradient></defs>
    <g class="eje"><path d="M${AX} ${AY}H${W + 6}M${AX} ${AY}V${-4}"/><polygon points="${W + 16},${AY} ${W + 4},${AY - 6} ${W + 4},${AY + 6}"/><polygon points="${AX},${-14} ${AX - 6},${-2} ${AX + 6},${-2}"/></g>
    ${cells}</svg>`;
}

// Logos de clientes: misma superficie para todos, como en la landing.
function logos() {
  if (typeof CLIENTES === "undefined" || !CLIENTES.length) return "";
  return CLIENTES.map((c) => {
    const AREA = 2600 * (c.escala || 1), w = Math.min(104, Math.sqrt(AREA * c.ar)), h = w / c.ar;
    return `<li><img src="../${c.logo}" alt="${c.nombre}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" /></li>`;
  }).join("");
}

/* ---------- Armado de las hojas ---------- */

function pie(n, total) {
  return `<footer class="pie">${marca(18)}<a href="${SITIO_URL}">${SITIO}</a><span>${String(n).padStart(2, "0")} / ${String(total).padStart(2, "0")}</span></footer>`;
}

function armar(clave) {
  const b = BROCHURES[clave], N = b.nucleo || NUCLEO, T = 5;
  const n2 = (i) => String(i + 1).padStart(2, "0");
  const lista = (items) => items.map(([t, d]) => `<li class="regla"><b>${t}</b><span>${d}</span></li>`).join("");
  const url = SITIO_URL + b.enlace;

  const portada = `<section class="hoja portada">
    <header class="top">${marca(30)}<span class="label">${b.bajada.toLowerCase()}</span></header>
    <div class="portada-texto">
      <div class="label">${b.para}</div>
      <h1>${b.portada}</h1>
      <p class="lema">${N.lema}</p>
    </div>
    <figure class="portada-grafico">${mosaico()}
      <figcaption class="label-sm"><span>de planillas sueltas</span><span>a un sistema que explica el negocio</span></figcaption>
    </figure>
    <footer class="portada-pie">
      <ul class="miradas-chips label">${N.miradas.map(([m]) => `<li>${m.toLowerCase()}</li>`).join("")}</ul>
      <a class="label" href="${SITIO_URL}">${SITIO}</a>
    </footer>
  </section>`;

  const problema = `<section class="hoja">
    <div class="label">el problema</div>
    <h2>${b.problemaT}</h2>
    <p class="lead">${b.problema}</p>
    <h3 class="sub">¿Te suena?</h3>
    <ul class="suena">${b.suena.map((s) => `<li>${s}</li>`).join("")}</ul>
    <div class="preguntas">
      <div class="label">lo que vas a poder responder</div>
      <h3>${b.preguntasT || "Las preguntas que vas a poder responder"}</h3>
      <ul>${b.preguntas.map((p) => `<li>${p}</li>`).join("")}</ul>
    </div>
    <div class="empezamos">
      <div class="label">cómo empezamos</div>
      <h3>${N.entendemos.t}</h3>
      <p>${N.entendemos.d}</p>
      <ol class="cols-3 numerada">${N.entendemos.preguntas.map((p, i) => `<li><span class="label">${n2(i)}</span><b>${p}</b></li>`).join("")}</ol>
    </div>
    ${pie(2, T)}
  </section>`;

  const hacemos = `<section class="hoja">
    <div class="label">qué hacemos</div>
    <h2>Tres frentes de un mismo trabajo.</h2>
    <ol class="frentes">${N.frentes.map((f, i) => `<li>
      <div class="frente-verbo"><span class="label">${n2(i)}</span><span>${f.verbo}</span></div>
      <div class="frente-texto">
        <b>${f.t}</b>
        <p>${f.d}</p>
        <p class="rubro"><span class="label">${b.rubroNombre}</span>${b.rubro[f.id]}</p>
        <p class="significa"><b>${N.significaT || "Para vos significa:"}</b> ${f.significa}</p>
      </div></li>`).join("")}</ol>
    <p class="nota-cierre">${N.frentesCierre}</p>
    ${pie(3, T)}
  </section>`;

  // Los rubros sin caso propio muestran lo hecho en otros sectores, sin
  // presentarlo como experiencia en el rubro.
  const propio = b.hicimos.length > 0;
  const hicimos = `<div class="bloque-alt">
      <div class="label">${propio ? "lo que ya hicimos" : "lo que ya hicimos en otros sectores"}</div>
      <ul class="cols-2 reglas">${lista(propio ? b.hicimos : OTROS_SECTORES)}</ul>
      <p class="label-sm">Más en <a href="${propio ? url : SITIO_URL + "casos/"}">${SITIO}/${propio ? b.enlace : "casos"}</a></p>
    </div>`;

  const porque = `<section class="hoja">
    <div class="label">por qué nosotros</div>
    <h2>${N.porque.t}</h2>
    <p class="lead">${N.porque.d}</p>
    <ul class="miradas">${N.miradas.map(([t, d], i) => `<li><span class="celda" style="--i:${i}"></span><b>${t}</b><span>${d}</span></li>`).join("")}</ul>
    <p class="somos">${N.somos}</p>
    <h3 class="sub">Por qué funciona</h3>
    <ul class="cols-2 reglas">${lista(N.razones)}</ul>
    ${hicimos}
    ${pie(4, T)}
  </section>`;

  const clientes = logos();
  const trabajamos = `<section class="hoja">
    <div class="label">cómo trabajamos</div>
    <h2>Etapas cortas, resultados que se usan.</h2>
    <ol class="pasos">${N.pasos.map(([t, d], i) => `<li><span class="label">${n2(i)}</span><b>${t}</b><span>${d}</span></li>`).join("")}</ol>
    <h3 class="sub">Preguntas frecuentes</h3>
    <ul class="cols-2 reglas faq">${lista(N.faq)}</ul>
    ${clientes ? `<div class="confian"><div class="label">confían en nosotros</div><ul class="logos">${clientes}</ul></div>` : ""}
    <div class="cta">
      <h2>${N.cierre.t}</h2>
      <p>${N.cierre.d}</p>
      <div class="cta-links">
        <a class="btn" href="${url}">${SITIO} <span aria-hidden="true">→</span></a>
        <a class="label" href="${SITIO_URL}casos/">problemas que resolvimos: ${SITIO}/casos</a>
      </div>
    </div>
    ${pie(5, T)}
  </section>`;

  return portada + problema + hacemos + porque + trabajamos;
}

/* ---------- Índice (comercial/index.html) ---------- */

function indice() {
  return ORDEN.map((k) => {
    const b = BROCHURES[k];
    return `<li><a href="${k}.html"><span class="label">${b.para}</span><b>${b.portada}</b><span>${b.bajada}</span></a>
      <a class="label" href="pdf/${k}.pdf">PDF ↓</a></li>`;
  }).join("");
}

/* ---------- Arranque ---------- */

(function () {
  const clave = document.body.dataset.brochure;
  if (clave && BROCHURES[clave]) {
    document.getElementById("hojas").innerHTML = armar(clave);
    // Control de armado: marca la hoja cuyo contenido no entra en el A4.
    const revisar = () => document.querySelectorAll(".hoja").forEach((h) => {
      const desborda = h.scrollHeight > h.clientHeight + 1;
      h.classList.toggle("desborda", desborda);
      if (desborda) console.warn("La hoja no entra en el A4:", h.querySelector("h1, h2")?.textContent);
    });
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(revisar);
  }
  const lista = document.getElementById("indice");
  if (lista) lista.innerHTML = indice();
  const imprimir = document.getElementById("imprimir");
  if (imprimir) imprimir.addEventListener("click", () => window.print());
})();
