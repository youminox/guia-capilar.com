export const AMAZON_TAG_US = "guia-capilar-20";
export const AMAZON_TAG_ES = "guia-capilar-21";

export type AmazonStoreRegion = "US" | "ES";

export type AmazonCategoryType =
  | "bond-builder"
  | "hair-mask"
  | "shampoo-toner"
  | "heat-protectant"
  | "hair-oil-serum"
  | "hair-accessory";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  categoryType: AmazonCategoryType;
  specs?: {
    hairType: string;
    howToUse: string;
    costPerUse: string;
    yieldCount: string;
  };
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

/**
 * Genera el enlace oficial de afiliado Amazon según la región:
 * - EE. UU. / Latinoamérica / Global (US - Predeterminado): amazon.com con tag=guia-capilar-20
 * - España / Europa (ES): amazon.es con tag=guia-capilar-21
 */
export function buildAmazonUrl(
  product: AmazonProductRecommendation,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

/**
 * Detecta automáticamente la región del visitante.
 * Por defecto prioriza Amazon Estados Unidos ("US") y activa "ES" si navega desde España/Europa.
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const saved = window.localStorage.getItem("gc_amazon_region");
    if (saved === "US" || saved === "ES") return saved;
  } catch {
    // ignore
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      tz.startsWith("Europe/") ||
      lang === "es-es"
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const CATALOG: Record<string, AmazonProductRecommendation> = {
  K18_MASK_50ML: {
    id: "k18-leave-in-molecular-repair-mask",
    badge: "🏆 #1 Rescate Post-Decoloración · Péptido en 4 Min",
    title: "K18 Leave-In Molecular Repair Hair Mask (50 ml / 15 ml) — Tratamiento Bio-Péptido Sin Enjuague",
    subtitle:
      "El tratamiento biotecnológico más potente en Amazon Estados Unidos para cabello decolorado, elástico o chicloso: su péptido patentado sh-Oligopeptide-78 reconecta cadenas de queratina y puentes disulfuro en solo 4 minutos sin necesidad de enjuagar.",
    features: [
      "Modo de uso crítico: lavar solo con champú (NO usar acondicionador), secar con toalla, aplicar 1 a 3 pumps y esperar 4 minutos exactos",
      "Alta concentración: rinde entre 25 y 50 aplicaciones en el formato de 50 ml (solo se necesita 1 a 2 ml por sesión)",
      "Reconstruye de forma progresiva la elasticidad del cabello rubio platinado, con mechas balayage o procesado químicamente",
    ],
    categoryType: "bond-builder",
    specs: {
      hairType: "Decolorado / Chicloso / Teñido",
      howToUse: "Leave-in 4 min (Sin acondicionador)",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "25 a 50 aplicaciones (50 ml)",
    },
    queryUS: "K18 Leave-In Molecular Repair Hair Mask 50ml",
    queryES: "K18 Leave-In Molecular Repair Hair Mask 50ml",
    ctaLabel: "Ver Precio y Oferta de K18 Mask en Amazon",
  },
  OLAPLEX_NO_3: {
    id: "olaplex-no-3-hair-perfector",
    badge: "🧬 Estándar de Oro en Enlaces Disulfuro · Mejor $/Uso",
    title: "Olaplex No. 3 Hair Perfector (100 ml / 250 ml) — Reconstructor Pre-Champú de Enlaces Capilares",
    subtitle:
      "El tratamiento reparador de enlaces disulfuro más vendido del mundo con Bis-Aminopropyl Diglycol Dimaleate: fortalece la estructura interna del cabello teñido o con mechas antes del lavado con un excelente costo por aplicación.",
    features: [
      "Forma de uso correcta: aplicar sobre cabello húmedo (no seco) antes del champú, dejar actuar de 10 a 30 minutos y luego lavar con champú y acondicionador",
      "Excelente rentabilidad: el envase de 100 ml rinde entre 15 y 22 aplicaciones",
      "Previene la rotura mecánica por cepillado, plancha o decoloraciones sucesivas en todo tipo de cabello",
    ],
    categoryType: "bond-builder",
    specs: {
      hairType: "Teñido / Mechas / Dañado por Calor",
      howToUse: "Pre-champú 10-30 min en húmedo",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "16 a 22 aplicaciones (100 ml)",
    },
    queryUS: "Olaplex No 3 Hair Perfector Repairing Treatment",
    queryES: "Olaplex No 3 Hair Perfector Tratamiento Reparador",
    ctaLabel: "Consultar Precio de Olaplex No. 3 en Amazon",
  },
  REDKEN_ACIDIC_BONDING_TREATMENT: {
    id: "redken-acidic-bonding-concentrate",
    badge: "🧪 Mejor Sellador de pH Ácido · 14% Bonding Complex",
    title: "Redken Acidic Bonding Concentrate Intensive Pre-Treatment & Leave-In — Reparación Ácida pH 4.5",
    subtitle:
      "Sistema profesional con ácido cítrico y complejo de cuidado de enlaces al 14% que cierra la cutícula abierta por el tinte o la decoloración desde la primera aplicación, devolviendo suavidad inmediata.",
    features: [
      "Equilibra el pH alcalino que dejan la decoloración y el agua dura, sellando la cutícula porosa al instante",
      "Reduce la rotura en un 56% y las puntas abiertas visibles en un 82% cuando se combina con su Leave-In térmico",
      "Costo por aplicación muy competitivo con rendimiento de más de 20 usos",
    ],
    categoryType: "bond-builder",
    specs: {
      hairType: "Porosidad Alta / Teñido / Decolorado",
      howToUse: "Pre-champú 5-10 min o Leave-in",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "22 a 28 aplicaciones (150 ml)",
    },
    queryUS: "Redken Acidic Bonding Concentrate Intensive Treatment",
    queryES: "Redken Acidic Bonding Concentrate Tratamiento Intensivo",
    ctaLabel: "Ver Redken Acidic Bonding en Amazon",
  },
  OLAPLEX_NO_0: {
    id: "olaplex-no-0-intensive-bond-building",
    badge: "⚡ Multiplicador x3 con Olaplex No. 3",
    title: "Olaplex No. 0 Intensive Bond Building Hair Treatment (155 ml) — Primer Molecular Pre-No. 3",
    subtitle:
      "Prepara la fibra capilar con la mayor concentración de la molécula patentada Olaplex para triplicar la absorción y reparación cuando se aplica 10 minutos antes del Olaplex No. 3.",
    features: [
      "Boquilla aplicadora o spray que satura uniformemente las zonas más porosas sin desperdiciar líquido",
      "Paso 1: aplicar en cabello seco o ligeramente húmedo 10 min · Paso 2: aplicar Olaplex No. 3 encima otros 10-20 min",
      "Logra un 68% más de reparación y un cabello 3 veces más fuerte que usando el paso 3 en solitario",
    ],
    categoryType: "bond-builder",
    specs: {
      hairType: "Decoloración Extrema / Poroso",
      howToUse: "10 min antes de Olaplex No. 3",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "15 a 20 aplicaciones (155 ml)",
    },
    queryUS: "Olaplex No 0 Intensive Bond Building Hair Treatment",
    queryES: "Olaplex No 0 Intensive Bond Building Treatment",
    ctaLabel: "Ver Olaplex No. 0 en Amazon",
  },
  ELIZAVECCA_CER_100: {
    id: "elizavecca-cer-100-collagen-coating",
    badge: "💰 Mejor Costo por Aplicación · Keratina & Ceramidas",
    title: "Elizavecca CER-100 Collagen Coating Hair Protein Treatment (100 ml) — Mascarilla Coreana de Colágeno",
    subtitle:
      "El fenómeno viral de Amazon Estados Unidos precio variable en Amazon: mascarilla reconstructora con colágeno hidrolizado, ceramida 3, proteína de soja y alantoína que rellena la hebra porosa en 5 minutos.",
    features: [
      "Costo por aplicación imbatible: precio variable en Amazon por uso (rinde de 15 a 18 aplicaciones por tubo)",
      "Efecto desenredante y suavizante inmediato en cabello áspero o reseco tras tinte, mechas o plancha",
      "Se aplica después del champú durante 5 a 15 minutos y se enjuaga con agua tibia",
    ],
    categoryType: "hair-mask",
    specs: {
      hairType: "Poroso / Seco / Necesitado de Proteína",
      howToUse: "Post-champú 5 a 15 min y enjuagar",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "15 a 18 aplicaciones (100 ml)",
    },
    queryUS: "Elizavecca CER-100 Collagen Coating Hair Protein Treatment",
    queryES: "Elizavecca CER-100 Collagen Coating Protein Treatment",
    ctaLabel: "Ver Oferta de Elizavecca CER-100 en Amazon",
  },
  LOREAL_METAL_DETOX_MASK: {
    id: "loreal-metal-detox-mask",
    badge: "🛡️ Anti-Metales y Agua Dura · Protege el Color",
    title: "L’Oréal Professionnel Metal Detox Mask (250 ml) — Mascarilla Quelante con Glicoamina para Pelo Teñido",
    subtitle:
      "Formulada con Glicoamina al 10%, una molécula suficientemente pequeña para penetrar dentro de la fibra y neutralizar el cobre y los metales del agua de ducha que oxidan el rubio y rompen el cabello decolorado.",
    features: [
      "Evita que el cabello rubio o con balayage cambie de tono o adquiera reflejos verdosos/anaranjados con los lavados",
      "Reduce un 87% el riesgo de rotura capilar y aporta una nutrición cremosa de salón en solo 3 a 5 minutos",
      "Envase generoso de 250 ml que rinde entre 30 y 40 aplicaciones",
    ],
    categoryType: "hair-mask",
    specs: {
      hairType: "Teñido / Balayage / Zonas de Agua Dura",
      howToUse: "Post-champú 3-5 min con enjuague",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "30 a 40 aplicaciones (250 ml)",
    },
    queryUS: "L'Oreal Professionnel Metal Detox Mask 250ml",
    queryES: "L'Oréal Professionnel Metal Detox Mascarilla 250ml",
    ctaLabel: "Ver L’Oréal Metal Detox Mask en Amazon",
  },
  LOREAL_METAL_DETOX_SHAMPOO: {
    id: "loreal-metal-detox-shampoo",
    badge: "🚿 Mejor Champú Quelante Sin Sulfatos · Post-Color",
    title: "L’Oréal Professionnel Metal Detox Anti-Metal Cleansing Cream Shampoo (300 ml)",
    subtitle:
      "Champú profesional en crema libre de sulfatos agresivos que desintoxica el cabello de partículas de cobre, cloro y calcio acumuladas por el agua sin barrer el pigmento del tinte.",
    features: [
      "Fórmula cremosa ultra-concentrada que hace espuma rica con solo una moneda pequeña de producto",
      "Mantiene el 93% de la intensidad del color después de semanas de lavado y potencia la acción de K18 u Olaplex",
      "Rinde más de 50 lavados reales",
    ],
    categoryType: "shampoo-toner",
    specs: {
      hairType: "Todo Cabello Teñido o con Mechas",
      howToUse: "Champú principal 1 a 2 veces/semana",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "45 a 55 lavados (300 ml)",
    },
    queryUS: "L'Oreal Professionnel Metal Detox Shampoo 300ml",
    queryES: "L'Oréal Professionnel Metal Detox Champú 300ml",
    ctaLabel: "Ver L’Oréal Metal Detox Shampoo en Amazon",
  },
  OLAPLEX_NO_4_SHAMPOO: {
    id: "olaplex-no-4-bond-maintenance-shampoo",
    badge: "💧 Ultra-Concentrado · Rinde +60 Lavados",
    title: "Olaplex No. 4 Bond Maintenance Shampoo (250 ml) — Champú Reparador Sin Sulfatos",
    subtitle:
      "Champú altamente concentrado sin sulfatos SLS/SLES ni parabenos que limpia suavemente mientras repara enlaces y sella la humedad en cabellos teñidos o decolorados.",
    features: [
      "Textura densa: basta con una gota del tamaño de un guisante emulsionada en las manos para cubrir toda la melena",
      "Uno de los champús de gama alta con menor costo real por lavado",
      "pH balanceado que evita el encrespamiento y protege los tonos rubios, cobrizos y castaños",
    ],
    categoryType: "shampoo-toner",
    specs: {
      hairType: "Teñido / Decolorado / Seco",
      howToUse: "Emulsionar 1 gota en manos y lavar",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "55 a 65 lavados (250 ml)",
    },
    queryUS: "Olaplex No 4 Bond Maintenance Shampoo 250ml",
    queryES: "Olaplex No 4 Bond Maintenance Champú 250ml",
    ctaLabel: "Ver Olaplex No. 4 Shampoo en Amazon",
  },
  OLAPLEX_NO_4P_TONING: {
    id: "olaplex-no-4p-blonde-enhancer-toning-shampoo",
    badge: "💜 Mejor Champú Violeta que No Reseca · Rubios & Balayage",
    title: "Olaplex No. 4P Blonde Enhancer Toning Shampoo (250 ml) — Matizador Violeta Reparador",
    subtitle:
      "Neutraliza los tonos amarillos y anaranjados no deseados en cabellos rubios, decolorados o con canas mientras reconstruye los enlaces capilares sin dejar la fibra áspera.",
    features: [
      "Tiempo de exposición personalizable: 1 a 3 minutos para refrescar el rubio, o hasta 5 minutos para platinado frío",
      "3 veces más brillo que los champús morados convencionales gracias a la tecnología reparadora Olaplex",
      "Fórmula sin sulfatos que rinde más de 45 matizaciones en casa",
    ],
    categoryType: "shampoo-toner",
    specs: {
      hairType: "Rubio Decolorado / Mechas / Platinado",
      howToUse: "1 a 5 min sobre pelo mojado",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "45 a 55 aplicaciones (250 ml)",
    },
    queryUS: "Olaplex No 4P Blonde Enhancer Toning Purple Shampoo",
    queryES: "Olaplex No 4P Blonde Enhancer Champú Violeta Matizador",
    ctaLabel: "Ver Olaplex No. 4P Violeta en Amazon",
  },
  FANOLA_NO_YELLOW: {
    id: "fanola-no-yellow-shampoo",
    badge: "⚡ Pigmento Violeta Ultra-Potente · Anti-Amarillo",
    title: "Fanola No Yellow Shampoo (350 ml / 1000 ml) — Champú Matizador Profesional de Alta Intensidad",
    subtitle:
      "El champú violeta profesional italiano más famoso en Amazon para neutralizar en minutos el amarillo huevo o dorado intenso tras una decoloración nivel 8, 9 o 10.",
    features: [
      "Concentración máxima de pigmento violeta ácido que apaga el reflejo amarillo en 1 a 3 minutos",
      "Enorme ahorro por mililitro en sus formatos de 350 ml y 1 litro",
      "Recomendado combinar siempre después con una mascarilla hidratante profunda como Olaplex No. 8 o Moroccanoil",
    ],
    categoryType: "shampoo-toner",
    specs: {
      hairType: "Rubio Nivel 8-10 / Balayage Frío",
      howToUse: "1 a 3 min con guantes + Mascarilla",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "45 a 120 aplicaciones",
    },
    queryUS: "Fanola No Yellow Purple Shampoo 350ml",
    queryES: "Fanola No Yellow Champú Violeta Matizador 350ml",
    ctaLabel: "Ver Fanola No Yellow en Amazon",
  },
  FANOLA_NO_ORANGE: {
    id: "fanola-no-orange-shampoo",
    badge: "💙 Mejor Champú Azul Anti-Naranja · Bases Castañas",
    title: "Fanola No Orange Shampoo (350 ml) — Champú Azul Matizador contra Reflejos Naranjas y Cobrizos",
    subtitle:
      "Formulado con pigmento azul puro (opuesto al naranja en el círculo cromático) para neutralizar los tonos oxidados o cobrizos en cabellos castaños teñidos o con mechas caramelo.",
    features: [
      "Neutraliza eficazmente los subtonos naranjas y rojizos en alturas de tono 5, 6 y 7",
      "Enriquecido con aceite de coco y extracto de flor de tiaré para aportar más suavidad que el champú morado",
      "Excelente rendimiento con más de 40 aplicaciones por botella",
    ],
    categoryType: "shampoo-toner",
    specs: {
      hairType: "Castaño Teñido / Mechas Naranjas",
      howToUse: "2 a 4 min en cabello húmedo",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "40 a 50 aplicaciones (350 ml)",
    },
    queryUS: "Fanola No Orange Blue Shampoo 350ml",
    queryES: "Fanola No Orange Champú Azul Matizador 350ml",
    ctaLabel: "Ver Fanola No Orange Azul en Amazon",
  },
  COLOR_WOW_DREAM_COAT: {
    id: "color-wow-dream-coat-supernatural-spray",
    badge: "✨ #1 Protector Térmico & Escudo Anti-Humedad 72h",
    title: "Color Wow Dream Coat Supernatural Spray (200 ml) — Sellador Térmico Efecto Espejo Anti-Frizz",
    subtitle:
      "Polímero activado por el calor del secador que envuelve cada hebra porosa o decolorada en un velo impermeable invisible, bloqueando el frizz y la humedad durante 3 a 4 lavados.",
    features: [
      "Ideal para cabello teñido o decolorado porque la decoloración vuelve la hebra hidrofílica (absorbe humedad y se esponja)",
      "Se aplica generosamente por secciones sobre cabello húmedo y se activa secando con tensión y aire caliente",
      "Como su efecto dura 3 a 4 lavados, el costo real por semana de uso es sorprendentemente bajo",
    ],
    categoryType: "heat-protectant",
    specs: {
      hairType: "Teñido / Decolorado con Frizz / Poroso",
      howToUse: "En húmedo cada 3-4 lavados + Secador",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "18 a 22 aplicaciones completas",
    },
    queryUS: "Color Wow Dream Coat Supernatural Spray 200ml",
    queryES: "Color Wow Dream Coat Supernatural Spray Anti-Frizz 200ml",
    ctaLabel: "Ver Color Wow Dream Coat en Amazon",
  },
  REDKEN_ACIDIC_LEAVE_IN: {
    id: "redken-acidic-bonding-leave-in",
    badge: "🔥 Mejor Protector Térmico Reparador (450 °F / 230 °C)",
    title: "Redken Acidic Bonding Concentrate Leave-In Treatment (150 ml) — Termoprotector y Sellador de Puntas",
    subtitle:
      "Crema sin enjuague con ácido cítrico que protege el cabello decolorado del calor de secadores y planchas hasta 450 °F (230 °C) mientras continúa sellando la cutícula durante todo el día.",
    features: [
      "Protección térmica certificada hasta 450 °F (230 °C) que evita que el calor degrade el tinte o queme las puntas",
      "Desenreda sin esfuerzo el cabello mojado post-ducha evitando la rotura por tracción del cepillo",
      "Rinde más de 40 aplicaciones gracias a su textura concentrada",
    ],
    categoryType: "heat-protectant",
    specs: {
      hairType: "Decolorado / Teñido / Uso de Secador o Plancha",
      howToUse: "Aplicar en medios y puntas húmedos",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "38 a 48 aplicaciones (150 ml)",
    },
    queryUS: "Redken Acidic Bonding Concentrate Leave-In Treatment",
    queryES: "Redken Acidic Bonding Concentrate Leave-In Protector Térmico",
    ctaLabel: "Ver Redken Acidic Leave-In en Amazon",
  },
  KENRA_PLATINUM_BLOW_DRY: {
    id: "kenra-platinum-blow-dry-spray",
    badge: "⏱️ Reduce 50% el Tiempo de Secado · Termoprotector 428 °F",
    title: "Kenra Platinum Blow-Dry Spray (100 ml / 200 ml) — Protector Térmico Acelerador de Secado",
    subtitle:
      "El secreto de los estilistas en EE. UU. para cabello decolorado de alta porosidad que tarda una eternidad en secarse: reduce a la mitad el tiempo de exposición al calor del secador.",
    features: [
      "Disminuye un 50% el tiempo de secado, reduciendo drásticamente el daño térmico acumulado en el cabello rubio",
      "Escudo térmico hasta 428 °F (220 °C) con acabado sedoso y ligero que no engrasa el cabello fino",
      "Fragancia de salón de lujo y pulverizador de bruma ultra-fina de alto rendimiento",
    ],
    categoryType: "heat-protectant",
    specs: {
      hairType: "Porosidad Alta / Fino a Medio / Decolorado",
      howToUse: "Vaporizar en húmedo antes del secador",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "40 a 60 aplicaciones",
    },
    queryUS: "Kenra Platinum Blow-Dry Spray Thermal Protectant",
    queryES: "Kenra Platinum Blow-Dry Spray Protector Térmico",
    ctaLabel: "Ver Kenra Platinum Blow-Dry Spray en Amazon",
  },
  OLAPLEX_NO_8_MASK: {
    id: "olaplex-no-8-bond-intense-moisture-mask",
    badge: "💦 Hidratación 4-en-1 con Dosificador Airless Exacto",
    title: "Olaplex No. 8 Bond Intense Moisture Mask (100 ml) — Mascarilla Hidratante Reparadora",
    subtitle:
      "El complemento hidratante indispensable para quienes usan Olaplex No. 3 o K18: aporta 2 veces más brillo, 4 veces más hidratación y 6 veces más suavidad con dosificador al vacío que mide cada pump.",
    features: [
      "Envase airless que aprovecha el 100% del producto: 1 pump para cabello corto/fino, 2 pumps para melena media",
      "Compensa la sequedad tras tratamientos reconstructores o champús matizadores violetas en solo 10 minutos",
      "Fórmula sin peso que mantiene el movimiento natural del cabello teñido",
    ],
    categoryType: "hair-mask",
    specs: {
      hairType: "Decolorado Seco / Después de Olaplex No. 3",
      howToUse: "1 a 2 pumps por 10 min post-champú",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "25 a 35 aplicaciones (100 ml)",
    },
    queryUS: "Olaplex No 8 Bond Intense Moisture Mask",
    queryES: "Olaplex No 8 Bond Intense Moisture Mascarilla",
    ctaLabel: "Ver Olaplex No. 8 Mask en Amazon",
  },
  OLAPLEX_NO_7_OIL: {
    id: "olaplex-no-7-bonding-oil",
    badge: "✨ 125+ Aplicaciones por Frasco · Brillo & Calor 450 °F",
    title: "Olaplex No. 7 Bonding Oil (30 ml) — Aceite Reparador Ultra-Concentrado con Protección Térmica",
    subtitle:
      "Uno de los productos con menor costo por aplicación del mercado capilar: solo se necesitan 2 a 3 gotas para sellar puntas decoloradas, potenciar el color y proteger del calor hasta 450 °F (232 °C).",
    features: [
      "Dosificador por gotero de precisión: rinde más de 120 aplicaciones",
      "No contiene pigmentos oscuros que alteren o amarilleen el cabello rubio platinado o ceniza",
      "Se puede mezclar con Olaplex No. 6 o aplicar en seco después del peinado para brillo espejo",
    ],
    categoryType: "hair-oil-serum",
    specs: {
      hairType: "Todo Tipo / Rubios Platinados / Puntas Secas",
      howToUse: "2-3 gotas en húmedo o seco (Protector 450°F)",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "110 a 130 aplicaciones (30 ml)",
    },
    queryUS: "Olaplex No 7 Bonding Oil 30ml",
    queryES: "Olaplex No 7 Bonding Oil Aceite Capilar 30ml",
    ctaLabel: "Ver Olaplex No. 7 Bonding Oil en Amazon",
  },
  K18_DETOX_SHAMPOO: {
    id: "k18-peptide-prep-detox-shampoo",
    badge: "🧼 Paso Previo Oficial de K18 · Elimina Metales y Siliconas",
    title: "K18 Peptide Prep Detox Shampoo (250 ml) — Champú Clarificante Seguro para el Color",
    subtitle:
      "Formulado con ácido salicílico y carbón activado para eliminar el 99% de la acumulación de productos, el 95% del sebo y el 76% del cobre del agua antes de aplicar la mascarilla K18.",
    features: [
      "Despeja los poros de la cutícula para que el péptido K18 penetre al córtex sin barreras de siliconas pesadas",
      "pH optimizado (3.8–4.2) que no abre la cutícula ni deslava el tinte",
      "Se usa solo 1 vez por semana (o antes de tu sesión de K18), por lo que un envase dura de 6 a 9 meses",
    ],
    categoryType: "shampoo-toner",
    specs: {
      hairType: "Pre-Tratamiento K18 / Acumulación / Agua Dura",
      howToUse: "1 vez por semana antes de K18 Mask",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "45 a 55 lavados (250 ml)",
    },
    queryUS: "K18 Peptide Prep Detox Shampoo 250ml",
    queryES: "K18 Peptide Prep Detox Champú 250ml",
    ctaLabel: "Ver K18 Detox Shampoo en Amazon",
  },
  WELLA_ULTIMATE_REPAIR: {
    id: "wella-ultimate-repair-miracle-hair-rescue",
    badge: "⚡ Reparación en 90 Segundos · AHA + Omega-9",
    title: "Wella Professionals Ultimate Repair Miracle Hair Rescue (30 ml / 95 ml) — Spray Reconstructor",
    subtitle:
      "Tratamiento sin enjuague en spray de lujo que combina Alfa-Hidroxiácidos (AHA) para reconstruir enlaces internos y Omega-9 para rellenar la barrera lipídica externa en solo 90 segundos.",
    features: [
      "Ideal para quienes buscan la rapidez de un spray sin enjuague (actúa en 90 segundos sobre pelo húmedo)",
      "99% menos de rotura al cepillar el cabello decolorado mojado y 12 veces más suavidad",
      "Permite aplicar protector térmico o crema de peinar inmediatamente después de los 90 segundos",
    ],
    categoryType: "bond-builder",
    specs: {
      hairType: "Decolorado / Fino a Grueso / Sin Tiempo",
      howToUse: "5-10 sprays en húmedo, esperar 90 s",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "20 a 30 aplicaciones (95 ml)",
    },
    queryUS: "Wella Professionals Ultimate Repair Miracle Hair Rescue",
    queryES: "Wella Professionals Ultimate Repair Miracle Hair Rescue",
    ctaLabel: "Ver Wella Ultimate Repair en Amazon",
  },
  MOROCCANOIL_HYDRATING_MASK: {
    id: "moroccanoil-intense-hydrating-mask",
    badge: "🥑 Mejor Nutrición Lipídica con Aceite de Argán",
    title: "Moroccanoil Intense Hydrating Mask (250 ml) — Mascarilla de Hidratación Profunda en 5 Minutos",
    subtitle:
      "Mascarilla rica y cremosa libre de proteínas pesadas, ideal para devolver elasticidad, brillo y suavidad de seda al cabello teñido o decolorado que se siente rígido y áspero.",
    features: [
      "Fórmula sin proteínas: perfecta para alternar con K18, Olaplex o Elizavecca sin causar sobrecarga proteica",
      "Rica en aceite de argán antioxidante que sella la humedad en 5 a 7 minutos sin necesitar calor",
      "Envase de 250 ml de alto rendimiento (~30 aplicaciones reales)",
    ],
    categoryType: "hair-mask",
    specs: {
      hairType: "Medio a Grueso / Seco / Rígido por Decoloración",
      howToUse: "5 a 7 min en cabello secado con toalla",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "28 a 35 aplicaciones (250 ml)",
    },
    queryUS: "Moroccanoil Intense Hydrating Mask 250ml",
    queryES: "Moroccanoil Mascarilla Hidratante Intensa 250ml",
    ctaLabel: "Ver Moroccanoil Hydrating Mask en Amazon",
  },
  BRIOGEO_DONT_DESPAIR: {
    id: "briogeo-dont-despair-repair-mask",
    badge: "🌿 Mejor Mascarilla Clean Sin Siliconas · Balance Proteína/Humedad",
    title: "Briogeo Don’t Despair, Repair! Deep Conditioning Hair Mask (236 ml)",
    subtitle:
      "Clínicamente probada para fortalecer el cabello dañado hasta 2 veces tras tres usos: combina aceite de rosa mosqueta, vitaminas B, extracto de algas y biotina sin siliconas ni sulfatos.",
    features: [
      "Equilibrio perfecto entre lípidos vegetales y aminoácidos ligeros que no saturan la fibra",
      "Apta para el Método Curly en cabellos rizados u ondulados que han pasado por tinte o mechas",
      "97% de ingredientes de origen natural y segura para todo tipo de coloración",
    ],
    categoryType: "hair-mask",
    specs: {
      hairType: "Rizado / Ondulado / Liso Teñido Clean",
      howToUse: "10 min post-champú 1 vez/semana",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "25 a 30 aplicaciones (236 ml)",
    },
    queryUS: "Briogeo Don't Despair Repair Deep Conditioning Hair Mask",
    queryES: "Briogeo Don't Despair Repair Mascarilla Capilar",
    ctaLabel: "Ver Briogeo Don’t Despair, Repair! en Amazon",
  },
  PUREOLOGY_HYDRATE_SHAMPOO: {
    id: "pureology-hydrate-shampoo",
    badge: "🌱 #1 en Salones de EE. UU. para Retención de Tinte",
    title: "Pureology Hydrate Shampoo & Conditioner (ZeroSulfate 266 ml) — Protección Antifade del Color",
    subtitle:
      "El champú vegano sin sulfatos favorito de los coloristas en Estados Unidos: su complejo patentado Antifade Complex con filtro UV y aceite de jojoba hidrata a fondo sin arrastrar el tinte.",
    features: [
      "Fórmula ZeroSulfate ultra-concentrada que rinde más de 70 lavados por botella",
      "Ideal para tintes difíciles de mantener como cobrizos, rojos, rubios beige y castaños chocolate",
      "Aroma de aromaterapia con lavanda, bergamota y menta fresca",
    ],
    categoryType: "shampoo-toner",
    specs: {
      hairType: "Cabello Teñido Seco / Cobrizos / Rubios",
      howToUse: "Aplicar poca cantidad con abundante agua",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "60 a 75 lavados (266 ml)",
    },
    queryUS: "Pureology Hydrate Shampoo ZeroSulfate Color Treated Hair",
    queryES: "Pureology Hydrate Champú Cabello Teñido Sin Sulfatos",
    ctaLabel: "Ver Pureology Hydrate en Amazon",
  },
  KERASTASE_BLOND_ABSOLU: {
    id: "kerastase-blond-absolu-cicaextreme-cicaplasme",
    badge: "💎 Lujo de Salón para Rubios · Ácido Hialurónico + Edelweiss",
    title: "Kérastase Blond Absolu Masque Ultra-Violet / Cicaextreme & Sérum Térmico Cicaplasme",
    subtitle:
      "La línea de alta costura capilar diseñada específicamente para rubios decolorados: rellena la fibra con ácido hialurónico de doble peso molecular y flor de Edelweiss antioxidante.",
    features: [
      "Cicaplasme ofrece protección térmica hasta 450 °F (230 °C) con filtro UV y pigmento lavanda iluminador",
      "Masque Cicaextreme repara un 94% la fibra sensibilizada post-mechas sin restar movimiento",
      "Perfume de alta perfumería francesa y resultados visibles desde la primera aplicación",
    ],
    categoryType: "hair-mask",
    specs: {
      hairType: "Rubio Decolorado / Mechas Balayage Premium",
      howToUse: "Mascarilla 5 min + Sérum Cicaplasme sin enjuague",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "30 a 40 aplicaciones",
    },
    queryUS: "Kerastase Blond Absolu Masque Cicaextreme Cicaplasme",
    queryES: "Kérastase Blond Absolu Mascarilla Cicaplasme Rubio",
    ctaLabel: "Ver Línea Kérastase Blond Absolu en Amazon",
  },
  CHI_44_IRON_GUARD: {
    id: "chi-44-iron-guard-thermal-spray",
    badge: "💵 Mejor Protector Térmico para Plancha Calidad-Precio",
    title: "CHI 44 Iron Guard Thermal Protection Spray (237 ml) — Escudo Cerámico para Plancha y Tenacilla",
    subtitle:
      "Uno de los protectores térmicos más vendidos en Amazon EE. UU. con proteínas de seda y compuestos cerámicos que crean un escudo deslizante para la plancha precio variable en Amazon por uso.",
    features: [
      "Permite que las placas de la plancha se deslicen sin enganchar ni tirar del cabello teñido",
      "Excelente costo por aplicación: precio variable en Amazon por sesión en un envase de 237 ml (8 oz)",
      "Fórmula sin sulfatos ni parabenos que aporta brillo y control sin dejar residuo pegajoso",
    ],
    categoryType: "heat-protectant",
    specs: {
      hairType: "Todo Cabello Teñido que Usa Plancha o Rizador",
      howToUse: "Vaporizar por secciones antes del calor",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "65 a 80 aplicaciones (237 ml)",
    },
    queryUS: "CHI 44 Iron Guard Thermal Protection Spray 8 oz",
    queryES: "CHI 44 Iron Guard Spray Protector Térmico 237ml",
    ctaLabel: "Ver CHI 44 Iron Guard en Amazon",
  },
  LIVING_PROOF_TRIPLE_BOND: {
    id: "living-proof-triple-bond-complex",
    badge: "🔬 Reconstruye los 3 Tipos de Enlaces + Calor 450 °F",
    title: "Living Proof Triple Bond Complex (45 ml) — Reconstructor Semanal Sin Enjuague con Termoprotección",
    subtitle:
      "Desarrollado con tecnología patentada 3D Fortifying que reconstruye enlaces de hidrógeno, iónicos y covalentes (disulfuro) y además incluye protección térmica hasta 450 °F (232 °C).",
    features: [
      "Ahorra tiempo y dinero al integrar el tratamiento reconstructor semanal y el protector térmico en un solo paso",
      "Deja el cabello 8 veces más fuerte frente a la rotura por cepillado y herramientas de calor",
      "Solo requiere esperar 10 minutos antes de secar con secador para activar su red covalente",
    ],
    categoryType: "bond-builder",
    specs: {
      hairType: "Fino a Medio Decolorado / Uso de Secador",
      howToUse: "2 pumps en húmedo, 10 min y secar con calor",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "22 a 28 aplicaciones (45 ml)",
    },
    queryUS: "Living Proof Triple Bond Complex Hair Strengthener",
    queryES: "Living Proof Triple Bond Complex Tratamiento Capilar",
    ctaLabel: "Ver Living Proof Triple Bond en Amazon",
  },
  COLOR_WOW_MONEY_MASQUE: {
    id: "color-wow-money-masque",
    badge: "✨ Mejor Mascarilla Ligera para Cabello Fino Decolorado",
    title: "Color Wow Money Masque (215 ml) — Mascarilla Hidratante de Brillo Espejo Sin Peso",
    subtitle:
      "Creada por Chris Appleton con algas marinas del Mediterráneo y complejo fortalecedor que hidrata profundamente el cabello fino y decolorado sin aplastarlo ni quitarle volumen.",
    features: [
      "Penetra en 3 a 5 minutos sin dejar película grasa ni ceras pesadas sobre la hebra fina",
      "Protección térmica integrada y acabado de cabello brillante y suelto",
      "Rinde más de 30 aplicaciones gracias a su textura gel-crema ultra extensible",
    ],
    categoryType: "hair-mask",
    specs: {
      hairType: "Cabello Fino Teñido o Decolorado",
      howToUse: "3 a 5 min post-champú y enjuagar",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "30 a 35 aplicaciones (215 ml)",
    },
    queryUS: "Color Wow Money Masque Deep Hydrating Hair Mask",
    queryES: "Color Wow Money Masque Mascarilla Hidratante",
    ctaLabel: "Ver Color Wow Money Masque en Amazon",
  },
  WET_BRUSH_MICROFIBER_KIT: {
    id: "wet-brush-shower-filter-care",
    badge: "🛡️ Kit Anti-Rotura Mecánica & Filtro de Ducha",
    title: "Cepillo Antirotura Wet Brush / Unbrush + Toalla de Microfibra para Cabello Decolorado",
    subtitle:
      "El 40% de la rotura en el cabello decolorado ocurre al desenredarlo mojado o frotarlo con toalla de algodón: este combo elimina la tracción mecánica en el momento más frágil de la fibra.",
    features: [
      "Cerdas ultra-flexibles IntelliFlex que ceden ante los nudos sin estirar ni cortar la hebra elástica mojada",
      "Toalla turbante de microfibra que absorbe el exceso de agua por presión suave antes de aplicar K18 o mascarillas",
      "Inversión única que dura años y multiplica los resultados de tus tratamientos",
    ],
    categoryType: "hair-accessory",
    specs: {
      hairType: "Imprescindible en Todo Cabello Decolorado",
      howToUse: "En ducha con acondicionador y al salir",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "Uso diario ilimitado",
    },
    queryUS: "Wet Brush Original Detangler Hair Brush Microfiber Hair Towel",
    queryES: "Wet Brush Cepillo Desenredante Toalla Microfibra Pelo",
    ctaLabel: "Ver Cepillos Antirotura y Microfibra en Amazon",
  },
  DYSON_SUPERSONIC_NURAL: {
    id: "dyson-supersonic-nural",
    badge: "💨 Secador Inteligente con Sensor de Calor",
    title: "Dyson Supersonic Nural Hair Dryer — Control Térmico para Cabello Decolorado",
    subtitle: "Ajusta automáticamente la temperatura cerca del cuero cabelludo y protege la cutícula teñida frente al calor excesivo.",
    features: [
      "Sensor de distancia Nural que reduce el daño térmico en raíces y mechas",
      "Flujo de aire de alta velocidad para secar en menos minutos",
      "Incluye accesorios magnéticos incluido difusor y boquilla concentradora",
    ],
    categoryType: "hair-accessory",
    specs: {
      hairType: "Decolorado / Teñido / Porosidad Alta",
      howToUse: "Velocidad media + temperatura baja/media",
      costPerUse: "Amortizable a 3-5 años de uso diario",
      yieldCount: "Más de 1,500 secados",
    },
    queryUS: "Dyson Supersonic Nural Hair Dryer",
    queryES: "Dyson Supersonic Secador Pelo",
    ctaLabel: "Ver Dyson Supersonic en Amazon",
  },
  SHARK_SPEEDSTYLE: {
    id: "shark-speedstyle-pro",
    badge: "⚡ Alternativa Calidad-Precio a Dyson",
    title: "Shark SpeedStyle Pro High-Velocity Hair Dryer — Secado Rápido Sin Daño por Calor",
    subtitle: "Mide y regula la temperatura 1,000 veces por segundo para evitar superar los 110 °C sobre hebras frágiles.",
    features: [
      "Control térmico inteligente IQ que protege el pigmento del tinte",
      "Peso ultraligero con accesorios para liso, volumen y rizos",
      "Excelente relación calidad-precio frente a secadores de gama ultra lujo",
    ],
    categoryType: "hair-accessory",
    specs: {
      hairType: "Todo tipo / Mechas Balayage / Fino",
      howToUse: "Secar al 80% con boquilla hacia abajo",
      costPerUse: "Menor costo de amortización por secado",
      yieldCount: "Más de 1,200 secados",
    },
    queryUS: "Shark SpeedStyle Pro Hair Dryer",
    queryES: "Shark SpeedStyle Secador Pelo",
    ctaLabel: "Ver Shark SpeedStyle en Amazon",
  },
  GHD_PLATINUM_PLUS: {
    id: "ghd-platinum-plus",
    badge: "🔥 Plancha Predictiva a 185 °C Constantes",
    title: "ghd Platinum+ Styler 1-inch — Plancha Cerámica Inteligente Anti-Rotura",
    subtitle: "Mantiene 185 °C estables en toda la placa sin picos térmicos que quemen las puntas decoloradas.",
    features: [
      "Tecnología predictiva que lee el grosor de la mecha 250 veces por segundo",
      "Bisagra wishbone para alinear las placas con menor tensión mecánica",
      "Compatible con pasadas únicas rápidas tras protector térmico",
    ],
    categoryType: "hair-accessory",
    specs: {
      hairType: "Teñido / Decolorado / Ondulado",
      howToUse: "1 pasada lenta tras protector 450 °F",
      costPerUse: "Larga vida útil con uso moderado",
      yieldCount: "Uso prolongado multianual",
    },
    queryUS: "ghd Platinum+ Styler 1 inch Flat Iron",
    queryES: "ghd Platinum+ Plancha de Pelo",
    ctaLabel: "Ver ghd Platinum+ en Amazon",
  },
  MULBERRY_SILK_PILLOWCASE: {
    id: "mulberry-silk-pillowcase-22-momme",
    badge: "🌙 Cero Fricción Nocturna · Seda 22 Momme",
    title: "Funda de Almohada 100% Seda Mulberry 22 Momme — Protección Anti-Frizz y Puntas Abiertas",
    subtitle: "Evita que el algodón convencional absorba tus tratamientos nocturnos y parta las puntas decoloradas mientras duermes.",
    features: [
      "Seda Mulberry grado 6A de 22 momme certificada OEKO-TEX",
      "Reduce drásticamente la fricción, el frizz matutino y los nudos en la nuca",
      "Mantiene la hidratación natural del cabello y prolonga el peinado",
    ],
    categoryType: "hair-accessory",
    specs: {
      hairType: "Decolorado / Rizado / Fino y Frágil",
      howToUse: "Uso nocturno diario lavando en frío",
      costPerUse: "Menos de $0.05 por noche al año",
      yieldCount: "Más de 700 noches de uso",
    },
    queryUS: "100% Mulberry Silk Pillowcase 22 Momme Hair",
    queryES: "Funda Almohada Seda Mulberry 22 Momme Pelo",
    ctaLabel: "Ver Funda de Seda 22 Momme en Amazon",
  },
  THE_ORDINARY_MULTI_PEPTIDE: {
    id: "the-ordinary-multi-peptide-serum",
    badge: "🧬 Top Densidad Capilar · Costo/ml Imbatible",
    title: "The Ordinary Multi-Peptide Serum for Hair Density (60 ml) — Péptidos y Cafeína",
    subtitle: "Sérum concentrado base agua con Redensyl, Procapil, Capixyl y cafeína para mejorar la densidad sin engrasar la raíz.",
    features: [
      "Fórmula acuosa ultraligera que no arrastra el tinte ni apelmaza el pelo fino",
      "Combina complejos peptídicos patentados con cafeína al 1%",
      "Uno de los tratamientos densificadores con mejor costo por mililitro en Amazon",
    ],
    categoryType: "hair-oil-serum",
    specs: {
      hairType: "Afinamiento / Efluvio / Cuero Cabelludo",
      howToUse: "Unas gotas por la noche sin aclarar",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "45 a 60 aplicaciones (60 ml)",
    },
    queryUS: "The Ordinary Multi-Peptide Serum for Hair Density 60ml",
    queryES: "The Ordinary Multi-Peptide Serum Pelo",
    ctaLabel: "Ver The Ordinary Hair Serum en Amazon",
  },
  MIELLE_ROSEMARY_MINT: {
    id: "mielle-rosemary-mint-scalp-oil",
    badge: "🌿 #1 Aceite Pre-Lavado con Romero y Biotina",
    title: "Mielle Rosemary Mint Scalp & Hair Strengthening Oil (59 ml) — Masaje Folicular",
    subtitle: "Aceite ligero de romero, menta y aceites portadores diseñado para masaje pre-lavado y sellado ocasional de puntas.",
    features: [
      "Enriquecido con aceite esencial de romero, menta y biotina",
      "Ideal como pre-poo suave en el cuero cabelludo 30 minutos antes del champú",
      "Rinde decenas de masajes foliculares gracias a su gotero de precisión",
    ],
    categoryType: "hair-oil-serum",
    specs: {
      hairType: "Cuero Cabelludo Seco o Normal / Puntas",
      howToUse: "Masajear pre-lavado 20-30 min y lavar",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "30 a 45 aplicaciones (59 ml)",
    },
    queryUS: "Mielle Rosemary Mint Scalp and Hair Strengthening Oil",
    queryES: "Mielle Rosemary Mint Aceite Romero Pelo",
    ctaLabel: "Ver Mielle Rosemary Mint Oil en Amazon",
  },
  OUAI_DETOX_SHAMPOO: {
    id: "ouai-detox-shampoo",
    badge: "🧼 Quelante Suave con Vinagre de Manzana",
    title: "OUAI Detox Shampoo (300 ml) — Limpieza Profunda de Agua Dura y Residuos",
    subtitle: "Elimina acumulación de minerales, siliconas y champú en seco con vinagre de sidra de manzana y queratina hidrolizada.",
    features: [
      "Despeja el cuero cabelludo antes de aplicar K18 u otros tratamientos moleculares",
      "Fórmula concentrada que requiere poca cantidad por lavado quincenal",
      "Aroma fresco de salón sin dejar sensación pajiza",
    ],
    categoryType: "shampoo-toner",
    specs: {
      hairType: "Todo tipo con residuos / Agua Dura",
      howToUse: "1 vez cada 10-15 días en raíz",
      costPerUse: "Alto rendimiento concentrado por envase",
      yieldCount: "35 a 45 lavados detox",
    },
    queryUS: "OUAI Detox Shampoo Apple Cider Vinegar",
    queryES: "OUAI Detox Shampoo Vinagre Manzana",
    ctaLabel: "Ver OUAI Detox Shampoo en Amazon",
  },
  SHISEIDO_FINO_MASK: {
    id: "shiseido-fino-premium-touch-mask",
    badge: "🇯🇵 Viral J-Beauty · Brillo Espejo Económico",
    title: "Shiseido Fino Premium Touch Hair Mask (230 g) — Mascarilla Japonesa con Jalea Real",
    subtitle: "Concentrado japonés con extracto de jalea real, PCA y siliconas amino-funcionales para suavidad extrema y bajo costo por uso.",
    features: [
      "Desenreda de inmediato las puntas ásperas o decoloradas en 3-5 minutos",
      "Tarro generoso de 230 g con excelente rendimiento por aplicación",
      "Ideal en porosidad media a alta o cabello grueso",
    ],
    categoryType: "hair-mask",
    specs: {
      hairType: "Porosidad Media-Alta / Grueso / Teñido",
      howToUse: "5 min en medios y puntas escurridos",
      costPerUse: "Muy bajo costo por aplicación (230 g)",
      yieldCount: "22 a 30 aplicaciones",
    },
    queryUS: "Shiseido Fino Premium Touch Hair Mask 230g",
    queryES: "Shiseido Fino Premium Touch Mascarilla 230g",
    ctaLabel: "Ver Shiseido Fino Mask en Amazon",
  },
  SHISEIDO_TSUBAKI_MASK: {
    id: "shiseido-tsubaki-premium-ex-mask",
    badge: "🌺 Camelia Japonesa · 0 Segundos de Espera",
    title: "Shiseido Tsubaki Premium EX Repair Mask (180 g) — Nutrición Rápida en Ducha",
    subtitle: "Fórmula japonesa con aceite de camelia y tecnología de penetración inmediata para sellar la cutícula sin esperas largas.",
    features: [
      "Aporta nutrición lipídica equilibrada sin esperar 15 minutos bajo el agua",
      "Excelente opción para cabello teñido seco o con tendencia al frizz",
      "Textura rica fácil de emulsionar con agua tibia",
    ],
    categoryType: "hair-mask",
    specs: {
      hairType: "Seco / Teñido / Porosidad Media",
      howToUse: "Aplicar en puntas y aclarar (0-3 min)",
      costPerUse: "Bajo costo por aplicación",
      yieldCount: "18 a 24 aplicaciones",
    },
    queryUS: "Shiseido Tsubaki Premium EX Repair Mask",
    queryES: "Shiseido Tsubaki Premium Repair Mask",
    ctaLabel: "Ver Shiseido Tsubaki Mask en Amazon",
  },
  AVEDA_BOTANICAL_REPAIR: {
    id: "aveda-botanical-repair-masque",
    badge: "🌱 Reparación Vegetal 3 Capas",
    title: "Aveda Botanical Repair Intensive Strengthening Masque — Versión Light & Rich",
    subtitle: "Tratamiento botánico vegano que refuerza enlaces internos, cutícula y capa lipídica externa sin siliconas pesadas.",
    features: [
      "Disponible en versión Light (pelo fino) y Rich (pelo grueso o muy poroso)",
      "Fórmula de origen vegetal segura para coloraciones recientes",
      "Aroma botánico y desenredado instantáneo en ducha",
    ],
    categoryType: "bond-builder",
    specs: {
      hairType: "Teñido / Fino (Light) o Grueso (Rich)",
      howToUse: "2 a 5 min post-champú semanal",
      costPerUse: "Rendimiento concentrado de salón",
      yieldCount: "15 a 22 aplicaciones",
    },
    queryUS: "Aveda Botanical Repair Intensive Strengthening Masque",
    queryES: "Aveda Botanical Repair Mascarilla",
    ctaLabel: "Ver Aveda Botanical Repair en Amazon",
  },
  SHEAMOISTURE_MANUKA_MASK: {
    id: "sheamoisture-manuka-honey-masque",
    badge: "🍯 Nutrición Intensa Rizos 3B–4C",
    title: "SheaMoisture Manuka Honey & Mafura Oil Intensive Hydration Masque — Método Curly",
    subtitle: "Mascarilla ultra rica con miel de manuka, aceite de mafura y manteca de karité para rizos teñidos muy secos.",
    features: [
      "Sin sulfatos, parabenos ni aceites minerales; compatible con Método Curly",
      "Devuelve elasticidad a patrones 3B, 3C y 4A-4C con alta porosidad",
      "Tarro grande de 340 g de alto rendimiento",
    ],
    categoryType: "hair-mask",
    specs: {
      hairType: "Rizado 3B–4C / Afro / Muy Poroso",
      howToUse: "10 a 15 min con gorro o vapor",
      costPerUse: "Muy económico por gramo (340 g)",
      yieldCount: "20 a 30 aplicaciones",
    },
    queryUS: "SheaMoisture Manuka Honey and Mafura Oil Intensive Hydration Masque",
    queryES: "SheaMoisture Manuka Honey Mascarilla Rizos",
    ctaLabel: "Ver SheaMoisture Manuka Honey en Amazon",
  },
};

/**
 * Selecciona contextualmente los 3 productos de Amazon más relevantes para cualquier página o artículo
 * de guia-capilar.com, además de un competidor directo si es una comparativa VS.
 */
export function getContextualAmazonProducts(
  slug: string,
  category: string,
  title: string
): {
  sectionTitle: string;
  sectionSubtitle: string;
  products: [
    AmazonProductRecommendation,
    AmazonProductRecommendation,
    AmazonProductRecommendation,
  ];
  vsCompetitor?: AmazonProductRecommendation;
} {
  const text = `${slug} ${category} ${title}`.toLowerCase();

  // 1. Duelos directos K18 vs Olaplex
  if (text.includes("k18") && text.includes("olaplex")) {
    return {
      sectionTitle: "K18 vs Olaplex: Los 3 Productos Clave en Amazon con Mejor Costo por Aplicación",
      sectionSubtitle:
        "Compara precios actualizados, tamaños y disponibilidad con envío rápido en Amazon Estados Unidos y España.",
      products: [
        CATALOG.K18_MASK_50ML,
        CATALOG.OLAPLEX_NO_3,
        CATALOG.OLAPLEX_NO_8_MASK,
      ],
      vsCompetitor: CATALOG.OLAPLEX_NO_3,
    };
  }

  // 2. Duelos con Redken Acidic Bonding
  if (text.includes("redken") && (text.includes("k18") || text.includes("olaplex"))) {
    const first = text.includes("k18") ? CATALOG.K18_MASK_50ML : CATALOG.OLAPLEX_NO_3;
    return {
      sectionTitle: "Comparativa de Reconstructores Capilares y Selladores de pH en Amazon",
      sectionSubtitle:
        "Elige según el nivel de decoloración, porosidad y costo real por aplicación.",
      products: [
        first,
        CATALOG.REDKEN_ACIDIC_BONDING_TREATMENT,
        CATALOG.REDKEN_ACIDIC_LEAVE_IN,
      ],
      vsCompetitor: CATALOG.REDKEN_ACIDIC_BONDING_TREATMENT,
    };
  }

  // 3. Artículos centrados en K18
  if (text.includes("k18")) {
    return {
      sectionTitle: "Rutina Oficial K18 Biomimetic Hairscience en Amazon",
      sectionSubtitle:
        "Prepara la cutícula sin acondicionador con el champú detox, repara en 4 minutos y sella con protección térmica.",
      products: [
        CATALOG.K18_MASK_50ML,
        CATALOG.K18_DETOX_SHAMPOO,
        CATALOG.REDKEN_ACIDIC_LEAVE_IN,
      ],
      vsCompetitor: CATALOG.WELLA_ULTIMATE_REPAIR,
    };
  }

  // 4. Artículos sobre Elizavecca o alternativas económicas
  if (text.includes("elizavecca") || text.includes("cer-100") || text.includes("econom") || text.includes("barat")) {
    return {
      sectionTitle: "Mejores Tratamientos por Costo por Aplicación en Amazon EE. UU.",
      sectionSubtitle:
        "Desde la mascarilla coreana de colágeno de precio variable en Amazon/uso hasta los reconstructores moleculares líderes.",
      products: [
        CATALOG.ELIZAVECCA_CER_100,
        CATALOG.OLAPLEX_NO_3,
        CATALOG.CHI_44_IRON_GUARD,
      ],
      vsCompetitor: CATALOG.OLAPLEX_NO_3,
    };
  }

  // 5. Champús violetas, azules, matización, rubios, naranja o balayage
  if (
    text.includes("violeta") ||
    text.includes("morado") ||
    text.includes("azul") ||
    text.includes("fanola") ||
    text.includes("4p") ||
    text.includes("matiz") ||
    text.includes("amarill") ||
    text.includes("naranja") ||
    text.includes("rubio") ||
    text.includes("platin") ||
    text.includes("balayage") ||
    category === "cabello-tenido-y-matizacion"
  ) {
    const isOrange = text.includes("naranja") || text.includes("no-orange") || text.includes("brass") || text.includes("castan");
    return {
      sectionTitle: isOrange
        ? "Mejores Champús Azules Anti-Naranja y Protectores de Color en Amazon"
        : "Mejores Champús Violetas Matizadores y Mascarillas para Rubios en Amazon",
      sectionSubtitle:
        "Neutraliza reflejos amarillos o naranjas sin resecar la fibra decolorada y mantén el brillo de salón.",
      products: isOrange
        ? [
            CATALOG.FANOLA_NO_ORANGE,
            CATALOG.LOREAL_METAL_DETOX_MASK,
            CATALOG.PUREOLOGY_HYDRATE_SHAMPOO,
          ]
        : [
            CATALOG.OLAPLEX_NO_4P_TONING,
            CATALOG.FANOLA_NO_YELLOW,
            CATALOG.KERASTASE_BLOND_ABSOLU,
          ],
      vsCompetitor: isOrange ? CATALOG.PUREOLOGY_HYDRATE_SHAMPOO : CATALOG.FANOLA_NO_YELLOW,
    };
  }

  // 6. Protectores térmicos, secador, plancha, calor, frizz
  if (
    text.includes("termic") ||
    text.includes("plancha") ||
    text.includes("secador") ||
    text.includes("calor") ||
    text.includes("dream-coat") ||
    text.includes("kenra") ||
    text.includes("chi-44") ||
    text.includes("450") ||
    category === "protectores-termicos-y-secado"
  ) {
    return {
      sectionTitle: "Mejores Protectores Térmicos (450 °F / 230 °C) para Cabello Teñido o Decolorado",
      sectionSubtitle:
        "Evita que el secador o la plancha oxiden tu color o quemen las puntas con escudos térmicos de bajo costo por uso.",
      products: [
        CATALOG.COLOR_WOW_DREAM_COAT,
        CATALOG.REDKEN_ACIDIC_LEAVE_IN,
        CATALOG.KENRA_PLATINUM_BLOW_DRY,
      ],
      vsCompetitor: CATALOG.KENRA_PLATINUM_BLOW_DRY,
    };
  }

  // 7. Champús sin sulfatos, agua dura, metal detox, quelantes
  if (
    text.includes("champu") ||
    text.includes("sulfato") ||
    text.includes("metal-detox") ||
    text.includes("quelante") ||
    text.includes("cloro") ||
    text.includes("agua-dura") ||
    text.includes("pureology") ||
    category === "champus-sulfatos-y-lavado"
  ) {
    return {
      sectionTitle: "Mejores Champús Sin Sulfatos y Quelantes Anti-Metales en Amazon",
      sectionSubtitle:
        "Limpia el cabello teñido o decolorado eliminando cobre, calcio y cloro sin arrastrar el tinte.",
      products: [
        CATALOG.LOREAL_METAL_DETOX_SHAMPOO,
        CATALOG.PUREOLOGY_HYDRATE_SHAMPOO,
        CATALOG.OLAPLEX_NO_4_SHAMPOO,
      ],
      vsCompetitor: CATALOG.PUREOLOGY_HYDRATE_SHAMPOO,
    };
  }

  // 8. Mascarillas, hidratación, proteínas, keratina, moroccanoil, briogeo
  if (
    text.includes("mascarilla") ||
    text.includes("hidrat") ||
    text.includes("protein") ||
    text.includes("queratina") ||
    text.includes("moroccanoil") ||
    text.includes("briogeo") ||
    text.includes("money-masque") ||
    category === "mascarillas-hidratacion-y-proteinas"
  ) {
    return {
      sectionTitle: "Mejores Mascarillas para Cabello Teñido y Decolorado en Amazon",
      sectionSubtitle:
        "Alterna reconstrucción proteica e hidratación lipídica profunda según la elasticidad de tu cabello.",
      products: [
        CATALOG.OLAPLEX_NO_8_MASK,
        CATALOG.MOROCCANOIL_HYDRATING_MASK,
        CATALOG.ELIZAVECCA_CER_100,
      ],
      vsCompetitor: CATALOG.MOROCCANOIL_HYDRATING_MASK,
    };
  }

  // 9. Artículos sobre Olaplex específico
  if (text.includes("olaplex")) {
    return {
      sectionTitle: "Sistema Reparador de Enlaces Olaplex en Amazon Estados Unidos",
      sectionSubtitle:
        "Combina los pasos exactos que tu cabello necesita para maximizar la reparación y reducir el costo por aplicación.",
      products: [
        CATALOG.OLAPLEX_NO_3,
        CATALOG.OLAPLEX_NO_0,
        CATALOG.OLAPLEX_NO_7_OIL,
      ],
      vsCompetitor: CATALOG.K18_MASK_50ML,
    };
  }

  // 10. Cabello fino, rizado o porosidad
  if (
    text.includes("fino") ||
    text.includes("rizado") ||
    text.includes("porosidad") ||
    category === "tipo-de-cabello-y-porosidad"
  ) {
    return {
      sectionTitle: "Tratamientos Adaptados a tu Porosidad y Grosor Capilar en Amazon",
      sectionSubtitle:
        "Fórmulas que reparan y sellan la cutícula sin apelmazar el cabello fino ni restar definición a los rizos.",
      products: [
        CATALOG.COLOR_WOW_MONEY_MASQUE,
        CATALOG.LIVING_PROOF_TRIPLE_BOND,
        CATALOG.BRIOGEO_DONT_DESPAIR,
      ],
      vsCompetitor: CATALOG.LIVING_PROOF_TRIPLE_BOND,
    };
  }

  // 10.5 Herramientas térmicas, secadores, planchas, seda, cepillos
  if (
    category === "herramientas-termicas-y-accesorios" ||
    text.includes("dyson") ||
    text.includes("shark") ||
    text.includes("ghd") ||
    text.includes("steampod") ||
    text.includes("seda") ||
    text.includes("saten") ||
    text.includes("gorro-termico") ||
    text.includes("difusor") ||
    text.includes("tenaza") ||
    text.includes("cepillo")
  ) {
    return {
      sectionTitle: "Herramientas Térmicas Inteligentes y Accesorios Sin Fricción en Amazon",
      sectionSubtitle:
        "Reduce la rotura térmica y mecánica eligiendo control digital de calor y seda Mulberry 22 momme.",
      products: [
        CATALOG.SHARK_SPEEDSTYLE,
        CATALOG.GHD_PLATINUM_PLUS,
        CATALOG.MULBERRY_SILK_PILLOWCASE,
      ],
      vsCompetitor: CATALOG.DYSON_SUPERSONIC_NURAL,
    };
  }

  // 10.6 Salud del cuero cabelludo, exfoliantes, caída, romero, péptidos
  if (
    category === "salud-del-cuero-cabelludo-y-caida" ||
    text.includes("cuero-cabelludo") ||
    text.includes("caida") ||
    text.includes("efluvio") ||
    text.includes("peptido") ||
    text.includes("ordinary") ||
    text.includes("mielle") ||
    text.includes("romero") ||
    text.includes("vegamour") ||
    text.includes("nioxin") ||
    text.includes("nutrafol") ||
    text.includes("ouai")
  ) {
    return {
      sectionTitle: "Tratamientos de Cuero Cabelludo, Péptidos y Detox Folicular en Amazon",
      sectionSubtitle:
        "Fórmulas ligeras que limpian el folículo y apoyan la densidad sin arrastrar el color de tus medios.",
      products: [
        CATALOG.THE_ORDINARY_MULTI_PEPTIDE,
        CATALOG.MIELLE_ROSEMARY_MINT,
        CATALOG.OUAI_DETOX_SHAMPOO,
      ],
      vsCompetitor: CATALOG.THE_ORDINARY_MULTI_PEPTIDE,
    };
  }

  // 10.7 Alisados, keratina, taninoplastia y mantenimiento salón
  if (
    category === "alisados-keratina-y-tratamientos-de-salon" ||
    text.includes("taninoplastia") ||
    text.includes("nanoplastia") ||
    text.includes("keratina") ||
    text.includes("botox-capilar") ||
    text.includes("alisado")
  ) {
    return {
      sectionTitle: "Mantenimiento Post-Alisado, Sin Sulfatos y Reparación Molecular en Amazon",
      sectionSubtitle:
        "Prolonga la suavidad de tu keratina o nanoplastia protegiendo los puentes disulfuro.",
      products: [
        CATALOG.PUREOLOGY_HYDRATE_SHAMPOO,
        CATALOG.K18_MASK_50ML,
        CATALOG.COLOR_WOW_DREAM_COAT,
      ],
      vsCompetitor: CATALOG.OLAPLEX_NO_3,
    };
  }

  // 10.8 Cabello rizado (Curly), canas y mascarillas japonesas
  if (
    category === "cabello-rizado-canas-y-etapas" ||
    text.includes("curly") ||
    text.includes("rizo") ||
    text.includes("cana") ||
    text.includes("fino-premium") ||
    text.includes("tsubaki") ||
    text.includes("sheamoisture") ||
    text.includes("aveda")
  ) {
    return {
      sectionTitle: "Mascarillas y Cuidados Especializados para Rizos, Canas y Nutrición en Amazon",
      sectionSubtitle:
        "Opciones probadas para definir rizos teñidos, suavizar canas y nutrir sin apelmazar.",
      products: [
        CATALOG.SHEAMOISTURE_MANUKA_MASK,
        CATALOG.SHISEIDO_FINO_MASK,
        CATALOG.AVEDA_BOTANICAL_REPAIR,
      ],
      vsCompetitor: CATALOG.SHISEIDO_TSUBAKI_MASK,
    };
  }

  // 11. Default / Decolorado, Costo por aplicación, Ciencia capilar y Home
  return {
    sectionTitle: "Top 3 Tratamientos para Cabello Teñido o Decolorado en Amazon EE. UU.",
    sectionSubtitle:
      "Los 3 reconstructores mejor valorados por resultados clínicos, facilidad de uso en casa y costo real por aplicación.",
    products: [
      CATALOG.K18_MASK_50ML,
      CATALOG.OLAPLEX_NO_3,
      CATALOG.REDKEN_ACIDIC_BONDING_TREATMENT,
    ],
    vsCompetitor: CATALOG.OLAPLEX_NO_3,
  };
}
