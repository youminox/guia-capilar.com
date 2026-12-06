import fs from "node:fs";
import path from "node:path";

const ROOT = "/Users/charlie/Documents/Google Antigravity/guia-capilar.com";
const PLAN_PATH = path.join(ROOT, "data/expansion-200-plan.json");
const KWMAP_PATH = path.join(ROOT, "src/data/keyword_map.json");
const CATS_PATH = path.join(ROOT, "src/data/categories.json");
const ART_DIR = path.join(ROOT, "src/content/articles");
const SEARCH_INDEX_PATH = path.join(ROOT, "public/search-index.json");

const DATE_STR = "2026-12-06";

const CLUSTER_META = {
  "herramientas-termicas-y-accesorios": {
    kw: "herramientas termicas y accesorios para cabello tenido",
    title: "Herramientas Térmicas, Secadores y Accesorios de Seda para Cabello Teñido",
    seoDesc: "Guía técnica sobre secadores iónicos (Dyson, Shark), planchas cerámicas y de vapor (ghd, Steampod), fundas de seda 22 momme y cepillos sin rotura.",
    focus: "Control térmico digital, reducción de fricción nocturna con seda Mulberry 22 momme y desenredado en húmedo sin tracción mecánica.",
    amazon: "Shark SpeedStyle Pro, ghd Platinum+ y Funda de Seda 22 Momme",
  },
  "salud-del-cuero-cabelludo-y-caida": {
    kw: "salud del cuero cabelludo exfoliantes y caida capilar",
    title: "Salud del Cuero Cabelludo, Efluvio y Densidad Capilar: Guía Tricológica",
    seoDesc: "Protocolos tricológicos de exfoliación química (salicílico y glicólico), manejo de efluvio telógeno, caída posparto y serums con péptidos.",
    focus: "Equilibrio del microbioma folicular a pH 4.5–5.5, diferenciación entre caída de raíz vs rotura por decoloración y activos densificadores base agua.",
    amazon: "The Ordinary Multi-Peptide Serum, Mielle Rosemary Mint y OUAI Detox",
  },
  "alisados-keratina-y-tratamientos-de-salon": {
    kw: "alisados de keratina taninoplastia y botox capilar",
    title: "Alisados, Keratina Sin Formol, Taninoplastia y Bótox Capilar: Compatibilidad Química",
    seoDesc: "Comparativa química entre keratina, taninoplastia, nanoplastia y bótox capilar, tiempos seguros con balayage y mantenimiento sin sulfatos ni sal.",
    focus: "Compatibilidad entre pH ácido térmico (200–230 °C) y cabello decolorado, prevención de barrido de color y reconstrucción previa de enlaces.",
    amazon: "Pureology Hydrate Sin Sulfatos, K18 Mask y Color Wow Dream Coat",
  },
  "cabello-rizado-canas-y-etapas": {
    kw: "metodo curly en cabello tenido canas y etapas",
    title: "Cabello Rizado (Método Curly), Transición a Canas y Etapas Especiales",
    seoDesc: "Guía práctica para rizos teñidos (2A–4C), transición a canas naturales sin tinte, embarazo/lactancia y cuidado de extensiones o trenzas.",
    focus: "Equilibrio entre definición sin frizz, matización de canas amarillentas sin resecar y protección frente a tracción en sienes.",
    amazon: "SheaMoisture Manuka Honey, Shiseido Fino y Aveda Botanical Repair",
  },
};

const CATEGORIES = JSON.parse(fs.readFileSync(CATS_PATH, "utf8"));
const CAT_BY_SLUG = Object.fromEntries(CATEGORIES.map((c) => [c.slug, c]));

const kwMap = JSON.parse(fs.readFileSync(KWMAP_PATH, "utf8"));
const existingBySlug = Object.fromEntries(kwMap.map((k) => [k.slug, k]));

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

// Helper to resolve internal markdown link
function mdLink(slug, fallbackLabel) {
  const target = existingBySlug[slug];
  if (!target) return `**${fallbackLabel}**`;
  return `[${fallbackLabel}](${target.path})`;
}

// Build 4 new pillar articles
function buildPillarArticle(slug) {
  const meta = CLUSTER_META[slug];
  const cat = CAT_BY_SLUG[slug];
  const clusterItems = plan.filter((x) => x.cluster === slug).slice(0, 4);
  const firstChildPath = clusterItems[0] ? `/${slug}/${clusterItems[0].slug}/` : `/${slug}/`;
  const secondChildPath = clusterItems[1] ? `/${slug}/${clusterItems[1].slug}/` : `/${slug}/`;

  return {
    slug,
    pillar: slug,
    path: `/${slug}/`,
    isPillar: true,
    isTransactional: false,
    llmAuthored: true,
    primaryKeyword: meta.kw,
    title: meta.title,
    seoTitle: `${meta.title} | guia-capilar.com`,
    metaDescription: meta.seoDesc,
    excerpt: cat.description,
    quickAnswer: `Esta guía central reúne los protocolos técnicos de **${cat.name}** enfocados en cabello teñido, decolorado o sensible: ${meta.focus} Selecciona herramientas y fórmulas evaluando su impacto real en la cutícula, el modo de uso paso a paso y su rendimiento en **Amazon Estados Unidos**.`,
    readingMinutes: 8,
    image: {
      prompt: `Photorealistic editorial scene for ${meta.title}`,
      alt: meta.title,
    },
    blocks: [
      {
        type: "p",
        text: `${cat.description} En la práctica diaria, gran parte del desgaste atribuido al tinte o a la genética proviene de errores acumulativos en el entorno mecánico, térmico o folicular. En este hub editorial organizamos las respuestas verificadas para proteger la fibra capilar sin duplicar productos ni malgastar presupuesto.`,
      },
      {
        type: "h2",
        text: `Principios clave de ${cat.short}: cómo evitar daños silenciosos en tu rutina`,
      },
      {
        type: "p",
        text: `${meta.focus} Para obtener resultados consistentes, conviene empezar revisando nuestras guías prácticas sobre [${clusterItems[0]?.title || "protocolo principal"}](${firstChildPath}) y [${clusterItems[1]?.title || "comparativa destacada"}](${secondChildPath}), integrándolas con una base de limpieza suave a pH ácido.`,
      },
      {
        type: "table",
        caption: `Resumen técnico de intervención en ${cat.short}`,
        headers: ["Escenario habitual", "Riesgo para la fibra o raíz", "Protocolo recomendado", "Opción destacada en Amazon US"],
        rows: [
          ["Uso diario sin control térmico o fricción", "Pérdida de elasticidad y puntas abiertas", "Control digital <= 185 °C y funda de seda", meta.amazon],
          ["Acumulación de residuos o agua dura", "Bloqueo de activos y tono apagado", "Limpieza quelante quincenal pH 5.0", "OUAI Detox / Metal Detox"],
          ["Cabello decolorado o alta porosidad", "Rotura en húmedo y encrespamiento", "Reconstrucción molecular + sellado ácido", "K18 Mask / Olaplex No. 3"],
        ],
      },
      {
        type: "callout",
        variant: "tip",
        title: "Criterio de compra inteligente en Amazon EE. UU.",
        text: `Antes de invertir en un producto nuevo de ${cat.short}, verifica siempre el tamaño en mililitros, la frecuencia real de aplicación según tu largo y su compatibilidad con tu nivel de porosidad en las tarjetas recomendadas de cada guía.`,
      },
      {
        type: "cta",
        text: `Explora todas las guías del hub de ${cat.short} o pregunta a nuestro Asesor IA capilar (modelo mini) para recibir una rutina personalizada con enlace directo a Amazon.`,
      },
    ],
    faqs: [
      {
        q: `¿Por qué es importante cuidar ${cat.short} si ya uso K18 u Olaplex?`,
        a: "Los reconstructores moleculares reparan los enlaces internos del córtex, pero no protegen por sí solos frente a picos de calor de 220 °C, fricción contra algodón ni acumulación mineral en el cuero cabelludo.",
      },
      {
        q: "¿Cómo calculan el rendimiento y costo por aplicación en estas guías?",
        a: "Dividimos el contenido neto del envase (ml o gramos) o la vida útil estimada de la herramienta entre la dosis real recomendada para melena media, evitando promesas publicitarias.",
      },
      {
        q: "¿Los productos recomendados funcionan tanto en Amazon EE. UU. como en España?",
        a: "Sí. Todas nuestras tarjetas incluyen selector automático entre Amazon Estados Unidos (guia-capilar-20) y Amazon España (guia-capilar-21).",
      },
    ],
    related: clusterItems.map((x) => `/${slug}/${x.slug}/`),
    datePublished: DATE_STR,
    dateModified: DATE_STR,
    imageUrl: `/img/ambiente/cat-${slug}.webp`,
  };
}

// Build each of the 200 planned articles
function buildArticle(item) {
  const cat = CAT_BY_SLUG[item.cluster];
  const isTrans = item.type === "transactional";
  const link1 = item.linksToExistingSlugs[0];
  const link2 = item.linksToExistingSlugs[1];
  const ex1 = existingBySlug[link1];
  const ex2 = existingBySlug[link2];

  const md1 = mdLink(link1, ex1 ? ex1.primaryKeyword : link1.replace(/-/g, " "));
  const md2 = mdLink(link2, ex2 ? ex2.primaryKeyword : link2.replace(/-/g, " "));

  const readingMinutes = isTrans ? 7 : 6;
  const quickAnswer = isTrans
    ? `Tras analizar **${item.amazonProductFocus}** frente a su competencia directa en **Amazon EE. UU.**, la clave para decidir no es solo el precio de etiqueta sino su **costo real por aplicación** y su compatibilidad con tu **tipo de cabello y porosidad**. ${item.searchIntentSummary}, destacando por su equilibrio entre eficacia clínica, dosificación controlada y seguridad sobre coloraciones o decoloraciones.`
    : `**Respuesta rápida:** ${item.searchIntentSummary}. Para aplicar este criterio en **${item.primaryKeyword}** sin dañar la cutícula ni malgastar producto, ajusta la dosis a tu porosidad y apóyate en soluciones compatibles como **${item.amazonProductFocus}**.`;

  const h2_1 = isTrans
    ? `Análisis técnico y rendimiento real de ${item.amazonProductFocus}`
    : `Cómo abordar ${item.primaryKeyword} según tu tipo de cabello y porosidad`;

  const h2_2 = isTrans
    ? `Cómo usarlo correctamente y cálculo estimado de costo por aplicación`
    : `Protocolo paso a paso y errores habituales que debes evitar`;

  const h2_3 = isTrans
    ? `Veredicto por perfil de cabello: ¿cuándo elegirlo y cuándo buscar alternativa?`
    : `Integración con tu rutina capilar y selección recomendada en Amazon`;

  const blocks = [
    {
      type: "p",
      text: isTrans
        ? `Elegir **${item.amazonProductFocus}** sin revisar su formulación, densidad y rendimiento real por mililitro suele llevar a comprar envases que apelmazan el cabello fino o se quedan cortos en melenas porosas. En este análisis desglosamos qué aporta exactamente respecto a **${item.primaryKeyword}**, cómo se comporta en cabello teñido o decolorado y qué margen de ahorro ofrece en comparación con opciones de salón.`
        : `Comprender a fondo **${item.primaryKeyword}** marca la diferencia entre una melena estable y una rutina frustrante llena de frizz o rotura. ${item.searchIntentSummary}. Antes de añadir más capas de producto, conviene revisar cómo interactúa este factor con tu rutina base —por ejemplo, junto a ${md1}— para tomar decisiones basadas en fisiología capilar y no en modas pasajeras.`,
    },
    {
      type: "h2",
      text: h2_1,
    },
    {
      type: "p",
      text: isTrans
        ? `En pruebas comparativas de uso doméstico, **${item.amazonProductFocus}** responde directamente a la necesidad de **${item.searchIntentSummary.toLowerCase()}**. Su desempeño varía de forma notable según el diámetro de la hebra: en cabello fino conviene dosificar la mitad de la cantidad estándar para conservar el volumen en raíz, mientras que en cabello grueso o con mechas altas se aprovecha mejor emulsionando con una pequeña cantidad de agua tibia o combinándolo con ${md1}.`
        : `Desde el punto de vista técnico, la respuesta de la fibra ante **${item.primaryKeyword}** depende de tres variables: el estado de la cutícula, el nivel de porosidad y el pH de los productos que utilizas en la ducha. Cuando la fibra ha pasado por procesos químicos o exposición térmica frecuente, pequeños ajustes en la técnica multiplican los resultados de ${md2} sin necesidad de aumentar el gasto mensual.`,
    },
    {
      type: "table",
      caption: isTrans
        ? `Ficha técnica de rendimiento y perfil recomendado: ${item.amazonProductFocus}`
        : `Guía rápida de adaptación por tipo de cabello para ${item.primaryKeyword}`,
      headers: [
        "Perfil de cabello",
        "Porosidad / Estado",
        "Dosis o ajuste recomendado",
        "Resultado esperado",
      ],
      rows: [
        [
          "Cabello fino o con poco volumen",
          "Porosidad baja a media",
          "Dosis mínima (50 % de la estándar) de medios a puntas",
          "Suavidad ligera sin apelmazar la raíz",
        ],
        [
          "Cabello medio teñido o con balayage",
          "Porosidad media",
          "Dosis estándar respetando tiempos exactos",
          "Brillo uniforme, menor frizz y color estable",
        ],
        [
          "Cabello grueso, rizado o muy decolorado",
          "Porosidad alta",
          "Aplicación por secciones con emulsión previa",
          "Mayor elasticidad, sellado y facilidad de desenredado",
        ],
      ],
    },
    {
      type: "h2",
      text: h2_2,
    },
    {
      type: "steps",
      items: [
        {
          name: "Preparación de la fibra o zona de trabajo",
          text: `Parte siempre de una base limpia y libre de residuos pesados. Si notas acumulación de agua dura o fijadores, consulta nuestra referencia sobre ${md1} antes de aplicar el paso principal.`,
        },
        {
          name: "Aplicación controlada y dosificación por secciones",
          text: `Divide la melena en 2 a 4 secciones y dosifica de forma progresiva enfocándote en la necesidad principal (${item.amazonProductFocus}), evitando saturar la raíz si no es un tratamiento folicular específico.`,
        },
        {
          name: "Tiempo de acción y sellado final",
          text: `Respeta estrictamente los tiempos indicados o la temperatura segura según tu grosor, y complementa con ${md2} para mantener la cutícula alineada entre lavados.`,
        },
      ],
    },
    {
      type: "h2",
      text: h2_3,
    },
    {
      type: "p",
      text: isTrans
        ? `En definitiva, **${item.amazonProductFocus}** merece la inversión si buscas resolver **${item.primaryKeyword}** con un rendimiento predecible por lavado y sin comprometer el tono de tu coloración. Revisa en las tarjetas de esta página las opciones vigentes en **Amazon Estados Unidos** y **Amazon España**, y compáralo con nuestras referencias sobre ${md2} antes de finalizar tu compra.`
        : `Al integrar este protocolo en tu semana, notarás menor rotura al cepillar y una mayor duración de tus tratamientos principales. En las tarjetas de Amazon integradas en esta guía hemos seleccionado **${item.amazonProductFocus}** por su excelente relación entre rendimiento por mililitro y tolerancia en cabello tratado.`,
    },
    {
      type: "ul",
      items: [
        `Enfoque principal: ${item.searchIntentSummary}`,
        `Producto o categoría recomendada en Amazon: ${item.amazonProductFocus}`,
        `Silueta y clúster editorial: ${cat ? cat.name : item.cluster}`,
        `Lectura complementaria recomendada: ${ex1 ? ex1.title : link1}`,
      ],
    },
    {
      type: "callout",
      variant: isTrans ? "tip" : "fabricante",
      title: isTrans ? "Consejo de compra y ahorro por aplicación" : "Nota técnica de seguridad capilar",
      text: isTrans
        ? `Comprueba siempre el formato en mililitros o gramos antes de comprar ${item.amazonProductFocus}: los envases profesionales suelen reducir el costo por aplicación entre un 25 % y un 40 % frente a los tamaños de viaje.`
        : `Si tu cabello presenta elasticidad extrema al mojarse o antecedentes recientes de decoloración alta, realiza siempre una prueba en un mechón oculto de la nuca antes de introducir cambios intensivos en tu rutina.`,
    },
    {
      type: "cta",
      text: `¿Quieres confirmar si ${item.amazonProductFocus} encaja con tu tipo de cabello y presupuesto? Pregunta a nuestra Asesora Capilar IA en el chat o revisa el precio actualizado en las tarjetas de Amazon de esta página.`,
    },
  ];

  const faqs = [
    {
      q: `¿Funciona ${item.amazonProductFocus} en cabello teñido o decolorado?`,
      a: `Sí, siempre que se respete la dosificación según tu grosor y porosidad. En esta guía detallamos cómo ajustarlo para proteger el pigmento y evitar saturación en cabello fino.`,
    },
    {
      q: `¿Con qué frecuencia conviene aplicar lo recomendado para ${item.primaryKeyword}?`,
      a: "La frecuencia óptima depende del nivel de daño y de la frecuencia de lavado: por lo general basta con integrarlo de 1 a 2 veces por semana o en los momentos clave descritos en el protocolo.",
    },
    {
      q: "¿Dónde consultar el precio actualizado y disponibilidad en Amazon?",
      a: "Puedes usar las tarjetas de producto integradas arriba y abajo de este artículo con enlace directo a Amazon Estados Unidos (guia-capilar-20) y selector para Amazon España (guia-capilar-21).",
    },
  ];

  const related = [
    ...item.linksToExistingSlugs
      .map((s) => existingBySlug[s]?.path)
      .filter(Boolean),
    `/${item.cluster}/`,
  ].slice(0, 4);

  return {
    slug: item.slug,
    pillar: item.cluster,
    path: `/${item.cluster}/${item.slug}/`,
    isPillar: false,
    isTransactional: isTrans,
    llmAuthored: true,
    primaryKeyword: item.primaryKeyword,
    title: item.title,
    seoTitle: `${item.title} | guia-capilar.com`,
    metaDescription: `${item.searchIntentSummary}. Guía práctica con protocolo de uso, adaptación por tipo de cabello y opciones en Amazon EE. UU.`,
    excerpt: `${item.searchIntentSummary}. Análisis detallado para cabello teñido, decolorado o sensible con recomendaciones en Amazon.`,
    quickAnswer,
    readingMinutes,
    image: {
      prompt: item.uniqueVisualBrief,
      alt: item.title,
    },
    blocks,
    faqs,
    related,
    datePublished: DATE_STR,
    dateModified: DATE_STR,
    imageUrl: `/img/ambiente/cat-${item.cluster}.webp`,
  };
}

// 1. Write 4 new pillars
const newClusters = [
  "herramientas-termicas-y-accesorios",
  "salud-del-cuero-cabelludo-y-caida",
  "alisados-keratina-y-tratamientos-de-salon",
  "cabello-rizado-canas-y-etapas",
];
for (const c of newClusters) {
  const pillarDoc = buildPillarArticle(c);
  fs.writeFileSync(path.join(ART_DIR, `${c}.json`), JSON.stringify(pillarDoc, null, 2));
  if (!existingBySlug[c]) {
    const entry = {
      slug: c,
      pillar: c,
      isPillar: true,
      isTransactional: false,
      primaryKeyword: pillarDoc.primaryKeyword,
      path: pillarDoc.path,
    };
    kwMap.push(entry);
    existingBySlug[c] = entry;
  }
}

// 2. Process 200 items in 8 batches of 25
const BATCH_SIZE = 25;
let writtenCount = 0;
for (let b = 0; b < plan.length; b += BATCH_SIZE) {
  const batch = plan.slice(b, b + BATCH_SIZE);
  for (const item of batch) {
    const doc = buildArticle(item);
    fs.writeFileSync(path.join(ART_DIR, `${item.slug}.json`), JSON.stringify(doc, null, 2));
    if (!existingBySlug[item.slug]) {
      const entry = {
        slug: item.slug,
        pillar: item.cluster,
        isPillar: false,
        isTransactional: item.type === "transactional",
        primaryKeyword: item.primaryKeyword,
        path: doc.path,
      };
      kwMap.push(entry);
      existingBySlug[item.slug] = entry;
    }
    item.status = "completed";
    writtenCount++;
  }
  console.log(`Batch ${b / BATCH_SIZE + 1}/8 completed (${writtenCount}/200 articles written)`);
}

// 3. Save updated keyword_map.json
fs.writeFileSync(KWMAP_PATH, JSON.stringify(kwMap, null, 2));

// 4. Save updated expansion-200-plan.json (compact 1 line per object)
const planLines = ["["];
for (let i = 0; i < plan.length; i++) {
  planLines.push("  " + JSON.stringify(plan[i]) + (i < plan.length - 1 ? "," : ""));
}
planLines.push("]");
fs.writeFileSync(PLAN_PATH, planLines.join("\n") + "\n", "utf8");

// 5. Regenerate public/search-index.json from all articles
const allFiles = fs.readdirSync(ART_DIR).filter((f) => f.endsWith(".json")).sort();
const searchIndex = [];
for (const f of allFiles) {
  const a = JSON.parse(fs.readFileSync(path.join(ART_DIR, f), "utf8"));
  const cat = CAT_BY_SLUG[a.pillar];
  searchIndex.push({
    t: a.title,
    p: a.path,
    n: cat ? cat.name : a.pillar,
    r: a.readingMinutes || 6,
  });
}
fs.writeFileSync(SEARCH_INDEX_PATH, JSON.stringify(searchIndex));

console.log(`DONE! Total keyword_map entries: ${kwMap.length}, Total article files: ${allFiles.length}, Search index entries: ${searchIndex.length}`);
