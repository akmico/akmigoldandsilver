"use strict";

/* Edita este catálogo para añadir productos. Los precios null se muestran como "Consultar precio". */
const AKMI_CONFIG = {
  currency: "COP",
  whatsappNumbers: ["573003983775", "573219272643"],
  goldenTikTok: ""
};

const CUSTOM_PRODUCT_TYPES = {
  golden: [
    { value: "manilla", label: "Manilla" },
    { value: "anillo", label: "Anillo" }
  ],
  silver: [
    { value: "cadena", label: "Cadena de plata ley 925" }
  ]
};

const GOLDEN_OPTION_LABELS = {
  "beads-diamond": "Balines diamantados",
  pendants: "Solicitar agregar o retirar dijes",
  combination: "Consultar combinación de balines diamantados y dijes",
  custom: "Diseño personalizado"
};

const GOLDEN_DEFAULT_REQUEST_OPTIONS = {
  manilla: ["beads-diamond", "pendants", "combination", "custom"],
  anillo: ["beads-diamond", "pendants", "combination", "custom"]
};

/* requestOptions controls which options a customer may ask about; it never confirms availability. */
const products = [
  {
    id: "golden-manilla-01",
    line: "golden",
    category: "manillas",
    name: "Manilla con balines diamantados",
    description: "Manilla elaborada por AKMI en oro laminado con balines diamantados. Medida y disponibilidad se confirman al solicitar.",
    price: null,
    material: "Oro laminado",
    finish: "Acabado por confirmar",
    options: "Balines diamantados",
    sizes: "Medida por confirmar con AKMI",
    requestOptions: ["beads-diamond"],
    image: "assets/golden/manilla-balines-diamantados.jpeg",
    images: [],
    video: ""
  },
  {
    id: "golden-manilla-custom",
    line: "golden",
    category: "manillas",
    name: "Manilla diseño personalizado",
    description: "Manilla elaborada por AKMI en oro laminado. Puedes solicitar balines diamantados, dijes o un diseño personalizado; todo queda sujeto a confirmación.",
    price: null,
    material: "Oro laminado",
    finish: "Acabado por confirmar",
    options: "Balines diamantados, dijes o diseño personalizado por consultar",
    sizes: "Medida por confirmar con AKMI",
    requestOptions: ["beads-diamond", "pendants", "combination", "custom"],
    image: "assets/golden/manilla-personalizable.jpeg",
    images: [],
    video: ""
  },
  {
    id: "golden-manilla-diamantada",
    line: "golden",
    category: "manillas",
    name: "Manilla con balines diamantados y dije",
    description: "Manilla elaborada por AKMI en oro laminado con balines diamantados y opción de dijes sujetos a disponibilidad del diseño.",
    price: null,
    material: "Oro laminado",
    finish: "Acabado por confirmar",
    options: "Balines diamantados y dijes por consultar",
    sizes: "Medida por confirmar con AKMI",
    requestOptions: ["beads-diamond", "pendants", "combination"],
    image: "assets/golden/manilla-diamantados-con-dije.jpeg",
    images: [],
    video: ""
  },
  {
    id: "golden-manilla-pendant",
    line: "golden",
    category: "manillas",
    name: "Manilla con dije",
    description: "Manilla elaborada por AKMI en oro laminado con balines diamantados y dije. Dije y disponibilidad sujetos a confirmación.",
    price: null,
    material: "Oro laminado",
    finish: "Acabado por confirmar",
    options: "Balines diamantados y dije por consultar",
    sizes: "Medida por confirmar con AKMI",
    requestOptions: ["beads-diamond", "pendants", "combination"],
    image: "assets/golden/manilla-con-dije.jpeg",
    images: [],
    video: ""
  },
  {
    id: "golden-ring-01",
    line: "golden",
    category: "anillos",
    name: "Anillo con balines diamantados",
    description: "Anillo elaborado por AKMI en oro laminado con balines diamantados. Talla y disponibilidad se confirman al solicitar.",
    price: null,
    material: "Oro laminado",
    finish: "Por confirmar según diseño",
    options: "Balines diamantados",
    sizes: "Talla por confirmar con AKMI",
    requestOptions: ["beads-diamond"],
    image: "assets/golden/anillo-balines-diamantados.jpeg",
    images: [],
    video: ""
  },
  {
    id: "golden-ring-beads",
    line: "golden",
    category: "anillos",
    name: "Anillo con balines diamantados y dije",
    description: "Anillo elaborado por AKMI en oro laminado con balines diamantados y opción de dijes sujetos a disponibilidad del diseño.",
    price: null,
    material: "Oro laminado",
    finish: "Por confirmar según diseño",
    options: "Balines diamantados y dijes por consultar",
    sizes: "Talla por confirmar con AKMI",
    requestOptions: ["beads-diamond", "pendants", "combination"],
    image: "assets/golden/anillo-diamantados-con-dije.jpeg",
    images: [],
    video: ""
  },
  {
    id: "golden-ring-pendant",
    line: "golden",
    category: "anillos",
    name: "Anillo diseño personalizado",
    description: "Propuesta visual referencial creada a partir de las fotos compartidas; no es una fotografía de un producto confirmado. El diseño final con balines diamantados y dijes, la talla, el precio y la disponibilidad deben confirmarse con AKMI.",
    price: null,
    material: "Oro laminado",
    finish: "Por confirmar según diseño",
    options: "Balines diamantados, dijes o diseño personalizado por consultar",
    sizes: "Talla por confirmar con AKMI",
    requestOptions: ["beads-diamond", "pendants", "combination", "custom"],
    visualLabel: "Propuesta visual · oro laminado",
    image: "assets/golden/anillo-personalizable-concepto.jpeg",
    images: [
      "assets/golden/anillo-personalizable-concepto.jpeg",
      "assets/golden/anillo-balines-diamantados.jpeg",
      "assets/golden/anillo-diamantados-con-dije.jpeg"
    ],
    video: ""
  },
  {
    id: "silver-chain-01",
    line: "silver",
    category: "cadenas",
    name: "Cadena tejido espiga redonda",
    description: "Cadena de tejido espiga redonda en plata ley 925. Peso: 3.3 g. Medida: 40.5 cm.",
    price: 85000,
    material: "Plata ley 925",
    finish: "No especificado",
    options: "Tejido espiga redonda",
    sizes: "40.5 cm",
    weight: "3.3 g",
    image: "assets/silver/cadena-tejido-espiga-redonda.jpeg",
    images: [],
    video: ""
  },
  {
    id: "silver-chain-02",
    line: "silver",
    category: "cadenas",
    name: "Cadena veneciana fina",
    description: "Cadena veneciana fina en plata ley 925. Peso: 1.6 g. Medida: 50 cm.",
    price: 55000,
    material: "Plata ley 925",
    finish: "No especificado",
    options: "Tejido veneciano fino",
    sizes: "50 cm",
    weight: "1.6 g",
    image: "assets/silver/cadena-veneciana-fina.jpeg",
    images: [],
    video: ""
  },
  {
    id: "silver-ring-reference-01",
    line: "silver",
    category: "anillos",
    name: "Anillo SILVER · Referencia 01",
    description: "Referencia de diseño para la próxima colección de anillos AKMI SILVER. Próximamente disponible.",
    price: null,
    material: "Plata ley 925",
    finish: "Por confirmar según referencia",
    options: "Diseño y características por consultar",
    sizes: "Talla por confirmar",
    comingSoon: true,
    image: "",
    images: [],
    video: ""
  },
  {
    id: "silver-ring-reference-02",
    line: "silver",
    category: "anillos",
    name: "Anillo SILVER · Referencia 02",
    description: "Referencia de diseño para la próxima colección de anillos AKMI SILVER. Próximamente disponible.",
    price: null,
    material: "Plata ley 925",
    finish: "Por confirmar según referencia",
    options: "Diseño y características por consultar",
    sizes: "Talla por confirmar",
    comingSoon: true,
    image: "",
    images: [],
    video: ""
  },
  {
    id: "silver-ring-reference-03",
    line: "silver",
    category: "anillos",
    name: "Anillo SILVER · Referencia 03",
    description: "Referencia de diseño para la próxima colección de anillos AKMI SILVER. Próximamente disponible.",
    price: null,
    material: "Plata ley 925",
    finish: "Por confirmar según referencia",
    options: "Diseño y características por consultar",
    sizes: "Talla por confirmar",
    comingSoon: true,
    image: "",
    images: [],
    video: ""
  }
];

const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);
const validProductIds = new Set(products.map(product => product.id));
const previousProductIds = {
  "golden-001": "golden-manilla-01",
  "golden-003": "golden-ring-01"
};
const MAX_QUANTITY = 20;

let selectedProduct = null;
let selectedMedia = [];
let selectedMediaIndex = 0;
let wizardStep = 1;
let chosenRequestDesign = "";
const storedCart = loadJSON("akmi_cart", []);
let cart = (Array.isArray(storedCart) ? storedCart : []).map(item => {
  const productId = item && previousProductIds[item.productId];
  return productId
    ? { ...item, productId, key: `${productId}|${JSON.stringify(item.customization || {})}` }
    : item;
}).filter(item =>
  item && validProductIds.has(item.productId) &&
  Number.isInteger(item.quantity) && item.quantity > 0 &&
  item.customization && typeof item.customization === "object"
);
let cookiePreferences = loadJSON("akmi_cookie_preferences", null);

function loadJSON(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored === null ? fallback : JSON.parse(stored);
  } catch (error) {
    console.error(`No se pudo leer el almacenamiento local (${key}).`, error);
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`No se pudo guardar en el almacenamiento local (${key}).`, error);
    showNotice("No fue posible guardar los cambios en este navegador.");
    return false;
  }
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function lineName(line) {
  return line === "golden" ? "AKMI GOLDEN" : "AKMI SILVER";
}

function formatPrice(price) {
  if (price === null || price === undefined || !Number.isFinite(Number(price))) {
    return "Consultar precio";
  }
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: AKMI_CONFIG.currency,
    maximumFractionDigits: 0
  }).format(Number(price));
}

function showNotice(message) {
  let notice = $("#statusNotice");
  if (!notice) {
    notice = document.createElement("div");
    notice.id = "statusNotice";
    notice.className = "status-notice";
    notice.setAttribute("role", "status");
    notice.setAttribute("aria-live", "polite");
    document.body.appendChild(notice);
  }
  notice.textContent = message;
  notice.classList.add("visible");
  window.clearTimeout(showNotice.timeout);
  showNotice.timeout = window.setTimeout(() => notice.classList.remove("visible"), 3500);
}

function productVisual(product, detail) {
  const className = product.line === "silver" ? "silver-visual" : "";
  const containerClass = detail ? "product-visual" : "product-card-visual";
  if (product.comingSoon) {
    return `<div class="${containerClass} ${className} silver-coming-soon-visual">
      <span class="silver-coming-soon-brand">AKMI SILVER</span>
      <strong>ANILLOS DE PLATA</strong>
      <small>PRÓXIMAMENTE DISPONIBLE</small>
    </div>`;
  }
  const image = product.image || (product.images && product.images[0]);
  if (image) {
    return `<div class="${containerClass} ${className}">
      <img src="${escapeHTML(image)}" alt="${escapeHTML(product.name)}" loading="lazy">
    </div>`;
  }
  return `<div class="${containerClass} ${className}">
    <span>AKMI</span><small>Fotografía real pendiente</small>
  </div>`;
}

function renderProducts(line, category, targetSelector) {
  const defaultSelector = line === "golden" ? "#goldenProducts" : "#silverProducts";
  const container = $(targetSelector || defaultSelector);
  if (!container) return;
  const filtered = products.filter(product =>
    product.line === line && (category === "all" || product.category === category)
  );
  container.innerHTML = filtered.map(product => {
    const itemKind = product.category === "anillos" ? "Anillo" : "Manilla";
    const isComingSoon = Boolean(product.comingSoon);
    const ariaNoun = line === "silver"
      ? product.category === "anillos" ? "referencia de anillo" : "cadena"
      : product.category === "anillos" ? "anillo" : "manilla";
    const itemLabel = line === "silver"
      ? product.category === "anillos"
        ? isComingSoon ? "Anillo SILVER · próximamente" : "Referencia de anillo · plata ley 925"
        : "Cadena · plata ley 925"
      : product.visualLabel || `${itemKind} ${product.category === "anillos" ? "elaborado" : "elaborada"} por AKMI · oro laminado`;
    const actionLabel = line === "silver"
      ? product.category === "anillos" ? "Ver anillo ↗" : "Ver cadena ↗"
      : product.category === "anillos" ? "Ver anillo ↗" : "Ver manilla ↗";
    return `
      <article class="product-card${isComingSoon ? " product-card-coming-soon" : ""}"
        ${isComingSoon ? "" : `data-product-id="${escapeHTML(product.id)}" tabindex="0" role="button" aria-label="Ver ${ariaNoun} ${escapeHTML(product.name)}"`}>
        ${productVisual(product, false)}
        <div class="product-card-info">
          <span class="product-category">${escapeHTML(itemLabel)}</span>
          <h3>${escapeHTML(product.name)}</h3>
          <p>${escapeHTML(product.description)}</p>
          <div class="product-card-bottom">
            ${isComingSoon
              ? '<span class="coming-soon-label">PRÓXIMAMENTE DISPONIBLE</span>'
              : `<span>${formatPrice(product.price)}</span><span>${actionLabel}</span>`}
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderAllProducts() {
  renderProducts("golden", "all");
  renderProducts("silver", "cadenas");
  renderProducts("silver", "anillos", "#silverRingsProducts");
}

function openProduct(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) {
    showNotice("No se encontró este producto.");
    return;
  }
  if (product.comingSoon) {
    showNotice("Los anillos de plata estarán próximamente disponibles.");
    return;
  }
  selectedProduct = product;
  const isSilverChainReference = product.line === "silver" &&
    product.category === "cadenas" && (product.price === null || product.price === undefined);
  $("#addToCart").hidden = isSilverChainReference;
  $("#customizeCatalogProduct").hidden = isSilverChainReference;
  $("#useAsReference").hidden = !isSilverChainReference;
  $("#productCustomization").hidden = true;
  $("#detailLine").textContent = lineName(product.line);
  $("#detailName").textContent = product.name;
  $("#detailPrice").textContent = formatPrice(product.price);
  $("#detailDescription").textContent = product.description;

  const sources = product.images && product.images.length
    ? product.images
    : (product.image ? [product.image] : []);
  selectedMedia = sources.map(src => ({ type: "image", src }));
  if (product.video) selectedMedia.push({ type: "video", src: product.video });
  selectedMediaIndex = 0;
  renderSelectedMedia();

  const specs = [
    ["Colección", lineName(product.line)],
    ["Material", product.material],
    ["Acabado", product.finish],
    ...(product.weight ? [["Peso", product.weight]] : []),
    [product.line === "silver"
      ? product.category === "anillos" ? "Estilo de anillo" : "Estilo de cadena"
      : "Balines diamantados y dijes", product.options],
    ["Medidas o tallas", product.sizes]
  ];
  $("#detailSpecs").innerHTML = specs.map(([label, value]) => `
    <div class="spec-row">
      <span>${escapeHTML(label)}</span><strong>${escapeHTML(value)}</strong>
    </div>
  `).join("");

  $("#sizeOption").value = "";
  $("#finishOption").value = "";
  $("#beadOption").value = "";
  $("#customNotes").value = "";
  $("#productQuantity").value = "1";
  showModal("productModal");
}

function selectedRequestCollection() {
  const selected = $('input[name="requestCollection"]:checked');
  return selected ? selected.value : "";
}

function selectedRequestProductType() {
  return $("#requestProductType").value;
}

function renderRequestProductTypes(collection) {
  const select = $("#requestProductType");
  const types = CUSTOM_PRODUCT_TYPES[collection] || [];
  select.innerHTML = `<option value="">Selecciona un producto</option>` +
    types.map(type => `<option value="${escapeHTML(type.value)}">${escapeHTML(type.label)}</option>`).join("");
  select.disabled = types.length === 0;
  $("#productTypeHint").textContent = collection === "golden"
    ? "GOLDEN utiliza exclusivamente balines diamantados; los dijes y las personalizaciones se confirman según cada diseño."
    : collection === "silver"
      ? "Las cadenas SILVER están en el catálogo. Los anillos de plata estarán próximamente disponibles."
      : "Las opciones se mostrarán según la colección seleccionada.";
  chosenRequestDesign = "";
  clearGoldenCustomization();
  renderRequestDesigns();
  updateRequestCustomizationFields();
}

function renderRequestDesigns() {
  const collection = selectedRequestCollection();
  const type = selectedRequestProductType();
  const container = $("#requestDesigns");
  const category = type === "manilla" ? "manillas" : type === "anillo" ? "anillos" : "cadenas";
  const matchingProducts = products.filter(product =>
    product.line === collection && product.category === category && !product.comingSoon
  );
  const options = matchingProducts.map(product => ({
    value: product.id,
    title: product.name,
    description: product.description,
    visual: productVisual(product, false)
  }));
  if (type) {
    if (!matchingProducts.length) {
      const requestType = (CUSTOM_PRODUCT_TYPES[collection] || []).find(item => item.value === type);
      options.push({
        value: `product-type:${type}`,
        title: requestType ? requestType.label : "Opción seleccionada",
        description: "Referencia del tipo de solicitud; diseño específico y posibilidad de realizarlo se confirman después.",
        visual: `<div class="design-choice-visual"><span>AKMI</span><small>Fotografía real pendiente</small></div>`
      });
    }
    options.push({
      value: "describe-own-design",
      title: "Tengo otro diseño en mente",
      description: "Descríbelo en el campo de texto. La posibilidad de realizarlo se confirma después.",
      visual: `<div class="design-choice-visual"><span>AKMI</span><small>Diseño por describir</small></div>`
    });
  }

  container.innerHTML = options.map(option => `
    <label class="design-choice${chosenRequestDesign === option.value ? " selected" : ""}">
      <input type="radio" name="requestDesign" value="${escapeHTML(option.value)}"
        data-label="${escapeHTML(option.title)}" ${chosenRequestDesign === option.value ? "checked" : ""}>
      ${option.visual}
      <span class="design-choice-copy">
        <strong>${escapeHTML(option.title)}</strong>
        <small>${escapeHTML(option.description)}</small>
      </span>
    </label>
  `).join("");
  if (!collection || !type) {
    container.innerHTML = '<p class="wizard-hint">Elige colección y producto para ver diseños o referencias.</p>';
  }
}

function updateRequestCustomizationFields() {
  const collection = selectedRequestCollection();
  const type = selectedRequestProductType();
  const isGolden = collection === "golden";
  $("#goldenCustomizationFields").hidden = !isGolden;
  $("#silverCustomizationFields").hidden = collection !== "silver";
  $("#goldenOptionLegend").textContent = type === "anillo" ? "Opciones para el anillo" : "Opciones para la manilla";
  renderGoldenOptionChoices();
}

function renderGoldenOptionChoices() {
  const type = selectedRequestProductType();
  const designChoice = $('input[name="requestDesign"]:checked');
  const design = designChoice && products.find(product => product.id === designChoice.value);
  const options = design && design.line === "golden"
    ? design.requestOptions
    : GOLDEN_DEFAULT_REQUEST_OPTIONS[type] || [];
  const selectedValues = new Set(
    Array.from($$('input[name="goldenElement"]:checked'), input => input.value)
  );
  $("#goldenOptionChoices").innerHTML = options.map(value => `
    <label class="check-choice">
      <input type="checkbox" name="goldenElement" value="${escapeHTML(value)}"
        data-label="${escapeHTML(GOLDEN_OPTION_LABELS[value])}"
        ${selectedValues.has(value) ? "checked" : ""}>
      <span>${escapeHTML(GOLDEN_OPTION_LABELS[value])}</span>
    </label>
  `).join("");
  updateGoldenConditionalFields();
}

function updateGoldenConditionalFields() {
  const selected = new Set(
    Array.from($$('input[name="goldenElement"]:checked'), input => input.value)
  );
  $("#goldenPendantField").hidden = !selected.has("pendants") && !selected.has("combination");
  $("#goldenCombinationField").hidden = !selected.has("combination");
}

function clearGoldenCustomization() {
  $("#requestPendant").value = "";
  $("#requestCombination").value = "";
  $("#requestFinish").value = "";
  $("#goldenOptionChoices").innerHTML = "";
}

function updateRequestSizeFields() {
  const measure = $("#requestSize").value;
  $("#customSizeField").hidden = measure !== "custom";
  $("#unknownSizeField").hidden = measure !== "unknown";
}

function renderWizardStep() {
  $$(".wizard-step").forEach(step => {
    step.hidden = Number(step.dataset.wizardStep) !== wizardStep;
  });
  $$(".wizard-progress li").forEach(item => {
    const number = Number(item.dataset.progressStep);
    item.classList.toggle("active", number === wizardStep);
    item.classList.toggle("complete", number < wizardStep);
    if (number === wizardStep) item.setAttribute("aria-current", "step");
    else item.removeAttribute("aria-current");
  });
  $("#previousWizardStep").hidden = wizardStep === 1;
  $("#nextWizardStep").hidden = wizardStep === 7;
  $("#nextWizardStep").textContent = wizardStep === 6 ? "Ver resumen" : "Continuar";
  $("#wizardError").hidden = true;
  if (wizardStep === 7) renderRequestSummary();
}

function getSelectedMeasure() {
  const selected = $("#requestSize").value;
  if (selected === "custom") {
    return `Medida personalizada: ${$("#requestCustomSize").value.trim() || "Por indicar"}`;
  }
  if (selected === "unknown") {
    return `No conoce la medida. Orientación solicitada: ${$("#requestUnknownSize").value.trim() || "Por indicar"}`;
  }
  return $("#requestSize").selectedOptions[0]?.textContent || "Por seleccionar";
}

function requestSummaryRows() {
  const collection = selectedRequestCollection();
  const typeList = CUSTOM_PRODUCT_TYPES[collection] || [];
  const productType = typeList.find(type => type.value === selectedRequestProductType());
  const design = $('input[name="requestDesign"]:checked');
  const goldenElements = $$('input[name="goldenElement"]:checked');
  const goldenValues = new Set(Array.from(goldenElements, input => input.value));
  const details = [];

  if (collection === "golden") {
    details.push(`Elementos a consultar (sujetos a disponibilidad): ${Array.from(goldenElements, input => input.dataset.label).join(", ") || "Sin preferencia específica"}`);
    if (goldenValues.has("pendants") || goldenValues.has("combination")) {
      details.push(`Dijes a agregar o retirar: ${$("#requestPendant").value.trim() || "Por definir"}`);
    }
    if (goldenValues.has("combination")) {
      details.push(`Combinación deseada: ${$("#requestCombination").value.trim() || "Por describir"}`);
    }
    if ($("#requestFinish").value.trim()) {
      details.push(`Acabado/preferencia: ${$("#requestFinish").value.trim()}`);
    }
  }
  if (collection === "silver") {
    details.push(`Preferencias del diseño SILVER: ${$("#silverStylePreference").value.trim() || "Por consultar"}`);
    details.push(`Dije o complemento: ${$("#silverPendantPreference").value.trim() || "Sin preferencia indicada"}`);
  }

  return [
    ["Colección", collection === "golden" ? "AKMI GOLDEN" : collection === "silver" ? "AKMI SILVER" : "Por elegir"],
    ["Producto", productType ? productType.label : "Por elegir"],
    ["Diseño", design ? design.dataset.label : "Por elegir"],
    ["Descripción del diseño", $("#requestDesignDescription").value.trim() || "Sin descripción adicional"],
    ["Medida", getSelectedMeasure()],
    ["Personalización", details.join(" · ") || "Sin opciones específicas"],
    ["Detalles especiales", $("#requestSpecialDetails").value.trim() || "Ninguno indicado"],
    ["Cantidad", $("#requestQuantity").value || "1"],
    ["Observaciones", $("#requestObservations").value.trim() || "Ninguna"]
  ];
}

function renderRequestSummary() {
  $("#requestSummary").innerHTML = requestSummaryRows().map(([label, value]) => `
    <div class="request-summary-row"><span>${escapeHTML(label)}</span><strong>${escapeHTML(value)}</strong></div>
  `).join("") + `
    <p class="request-summary-note">Precio y disponibilidad: por confirmar. Esta solicitud no constituye una compra confirmada.</p>
  `;
}

function validateWizardStep(step) {
  let message = "";
  let field = null;
  if (step === 1 && !selectedRequestCollection()) {
    message = "Selecciona AKMI GOLDEN o AKMI SILVER para continuar.";
    field = $('input[name="requestCollection"]');
  } else if (step === 2 && !selectedRequestProductType()) {
    message = "Selecciona el tipo de producto.";
    field = $("#requestProductType");
  } else if (step === 3 && !$('input[name="requestDesign"]:checked')) {
    message = "Selecciona una referencia o la opción de describir tu propio diseño.";
    field = $("#requestDesigns input");
  } else if (step === 4) {
    const measure = $("#requestSize").value;
    if (!measure) {
      message = "Selecciona una medida, una medida personalizada o que no conoces tu medida.";
      field = $("#requestSize");
    } else if (measure === "custom" && !$("#requestCustomSize").value.trim()) {
      message = "Escribe la medida personalizada y su unidad.";
      field = $("#requestCustomSize");
    } else if (measure === "unknown" && !$("#requestUnknownSize").value.trim()) {
      message = "Cuéntanos qué necesitas para ayudarte a elegir la medida.";
      field = $("#requestUnknownSize");
    }
  } else if (step === 5 && selectedRequestCollection() === "golden") {
    const selectedElements = new Set(
      Array.from($$('input[name="goldenElement"]:checked'), input => input.value)
    );
    const design = $('input[name="requestDesign"]:checked');
    const requiresDiamond = selectedElements.has("pendants") ||
      selectedElements.has("combination") ||
      selectedElements.has("custom") ||
      (design && design.value === "describe-own-design");
    if (requiresDiamond && !selectedElements.has("beads-diamond")) {
      message = "AKMI GOLDEN trabaja exclusivamente con balines diamantados. Selecciónalos para continuar.";
      field = $('input[name="goldenElement"][value="beads-diamond"]');
    } else if (selectedElements.has("combination") && !$("#requestCombination").value.trim()) {
      message = "Describe la combinación de balines diamantados y dijes que deseas solicitar.";
      field = $("#requestCombination");
    }
  } else if (step === 6) {
    const quantity = Number($("#requestQuantity").value);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
      message = "La cantidad debe ser un número entero entre 1 y 20.";
      field = $("#requestQuantity");
    }
  }

  const error = $("#wizardError");
  error.textContent = message;
  error.hidden = !message;
  if (field) field.focus();
  return !message;
}

function goToWizardStep(step) {
  wizardStep = Math.min(7, Math.max(1, step));
  renderWizardStep();
  $("#customRequestForm").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function getCustomRequestMessage() {
  const rows = requestSummaryRows();
  return [
    "Hola, quiero enviar una solicitud de producto personalizado a AKMI:",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Entiendo que esta solicitud no confirma una compra. Precio, disponibilidad y condiciones quedan por confirmar por WhatsApp."
  ].join("\n");
}

function sendCustomRequest() {
  for (let step = 1; step <= 6; step += 1) {
    if (!validateWizardStep(step)) {
      goToWizardStep(step);
      validateWizardStep(step);
      return;
    }
  }
  openWhatsApp(getCustomRequestMessage());
}

function prefillCustomRequest(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;
  closeModal("productModal");
  $(`input[name="requestCollection"][value="${product.line}"]`).checked = true;
  $$(".metal-choice").forEach(choice => {
    choice.classList.toggle("selected", choice.querySelector(`input[value="${product.line}"]`) !== null);
  });
  renderRequestProductTypes(product.line);
  const productType = product.category === "anillos"
    ? "anillo"
    : product.line === "silver" ? "cadena" : "manilla";
  $("#requestProductType").value = productType;
  chosenRequestDesign = product.id;
  renderRequestDesigns();
  updateRequestCustomizationFields();
  goToWizardStep(1);
  $("#custom-order").scrollIntoView({ behavior: "smooth" });
}

function chooseReferenceForRequest(productId) {
  const product = products.find(item => item.id === productId);
  if (product && product.line === "silver") prefillCustomRequest(productId);
}

function customizeCatalogProduct(productId) {
  const product = products.find(item => item.id === productId);
  if (product && (product.line === "golden" || product.line === "silver")) {
    prefillCustomRequest(productId);
  }
}

function renderSelectedMedia() {
  const visual = $("#detailVisual");
  const navigation = $("#detailMediaNavigation");
  const dots = $("#detailMediaDots");
  const media = selectedMedia[selectedMediaIndex];
  visual.className = `product-visual ${selectedProduct && selectedProduct.line === "silver" ? "silver-visual" : ""}`;

  if (!media) {
    visual.innerHTML = `<span>AKMI</span><small>Fotografía real pendiente</small>`;
    navigation.hidden = true;
    return;
  }

  visual.innerHTML = media.type === "video"
    ? `<video src="${escapeHTML(media.src)}" controls playsinline aria-label="Video de ${escapeHTML(selectedProduct.name)}"></video>`
    : `<img src="${escapeHTML(media.src)}" alt="${escapeHTML(selectedProduct.name)}" loading="lazy">`;
  navigation.hidden = selectedMedia.length < 2;
  dots.innerHTML = selectedMedia.map((item, index) =>
    `<button type="button" class="media-dot${index === selectedMediaIndex ? " active" : ""}"
      data-media-index="${index}" aria-label="Ver contenido ${index + 1}"></button>`
  ).join("");
}

function moveMedia(direction) {
  if (!selectedMedia.length) return;
  selectedMediaIndex = (selectedMediaIndex + direction + selectedMedia.length) % selectedMedia.length;
  renderSelectedMedia();
}

function getCustomization() {
  return {
    size: $("#sizeOption").value.trim(),
    finish: $("#finishOption").value.trim(),
    details: $("#beadOption").value.trim(),
    notes: $("#customNotes").value.trim()
  };
}

function showModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  const closeButton = modal.querySelector(".close-button");
  if (closeButton) closeButton.focus();
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  if (!$(".modal-overlay.open")) document.body.style.overflow = "";
}

function addToCart() {
  if (!selectedProduct) {
    showNotice("Selecciona un producto antes de agregarlo al carrito.");
    return;
  }
  const quantity = Number($("#productQuantity").value);
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) {
    showNotice(`La cantidad debe ser un número entre 1 y ${MAX_QUANTITY}.`);
    $("#productQuantity").focus();
    return;
  }

  const customization = getCustomization();
  const key = `${selectedProduct.id}|${JSON.stringify(customization)}`;
  const existing = cart.find(item => item.key === key);
  if (existing) existing.quantity = Math.min(MAX_QUANTITY, existing.quantity + quantity);
  else cart.push({ key, productId: selectedProduct.id, quantity, customization });

  saveJSON("akmi_cart", cart);
  renderCart();
  closeModal("productModal");
  showNotice("Producto agregado al carrito.");
}

function renderCart() {
  const container = $("#cartItems");
  if (!cart.length) {
    container.innerHTML = '<p class="empty-cart">Tu carrito está vacío.</p>';
    updateCartSummary();
    return;
  }

  container.innerHTML = cart.map((item, index) => {
    const product = products.find(entry => entry.id === item.productId);
    if (!product) return "";
    const customization = item.customization || {};
    const detailsLabel = product.line === "golden"
      ? "Balines diamantados/dijes"
      : product.category === "anillos" ? "Detalles del anillo" : "Detalles de la cadena";
    const options = [
      customization.size && `Medida/talla: ${customization.size}`,
      customization.finish && `Acabado: ${customization.finish}`,
      customization.details && `${detailsLabel}: ${customization.details}`,
      customization.notes && `Personalización: ${customization.notes}`
    ].filter(Boolean);
    return `<article class="cart-item" data-cart-index="${index}">
      <div class="cart-item-top">
        <div>
          <h3>${escapeHTML(product.name)}</h3>
          <p>${lineName(product.line)} · ${formatPrice(product.price)}</p>
          ${options.map(option => `<p>${escapeHTML(option)}</p>`).join("")}
        </div>
        <button type="button" class="remove-item" data-remove-item="${index}" aria-label="Eliminar ${escapeHTML(product.name)}">Eliminar</button>
      </div>
      <label class="cart-quantity-label">Cantidad
        <input class="cart-quantity" type="number" min="1" max="${MAX_QUANTITY}"
          value="${item.quantity}" data-cart-quantity="${index}" aria-label="Cantidad de ${escapeHTML(product.name)}">
      </label>
    </article>`;
  }).join("");
  updateCartSummary();
}

function updateCartSummary() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  let total = 0;
  let allPricesConfirmed = cart.length > 0;
  cart.forEach(item => {
    const product = products.find(entry => entry.id === item.productId);
    if (!product || product.price === null || product.price === undefined) {
      allPricesConfirmed = false;
    } else {
      total += Number(product.price) * item.quantity;
    }
  });
  $("#cartCount").textContent = String(count);
  $("#cartTotal").textContent = allPricesConfirmed ? formatPrice(total) : "Consultar precio";
  if (!cart.length) $("#cartTotal").textContent = "Por confirmar";
}

function updateCartQuantity(index, rawValue) {
  const quantity = Number(rawValue);
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) {
    showNotice(`La cantidad debe ser un número entre 1 y ${MAX_QUANTITY}.`);
    const input = $(`[data-cart-quantity="${index}"]`);
    if (input && cart[index]) input.value = String(cart[index].quantity);
    return;
  }
  if (!cart[index]) return;
  cart[index].quantity = quantity;
  saveJSON("akmi_cart", cart);
  updateCartSummary();
}

function getOrderSummary() {
  const lines = ["Hola, quiero consultar y preparar este pedido de AKMI:"];
  cart.forEach(item => {
    const product = products.find(entry => entry.id === item.productId);
    if (!product) return;
    const customization = item.customization || {};
    lines.push(
      "",
      `• ${product.name} — ${lineName(product.line)}`,
      `  Cantidad: ${item.quantity}`,
      `  Precio: ${formatPrice(product.price)}`,
      `  Medidas/talla: ${customization.size || "Por confirmar"}`,
      `  Acabado: ${customization.finish || "Por confirmar"}`,
      `  Detalles o personalización: ${customization.details || "Ninguna indicada"}`,
      `  Notas: ${customization.notes || "Ninguna"}`
    );
  });
  const orderNotes = $("#orderNotes").value.trim();
  lines.push("", `Notas generales: ${orderNotes || "Ninguna"}`);
  return lines.join("\n");
}

function selectWhatsAppNumber() {
  const index = Math.floor(Math.random() * AKMI_CONFIG.whatsappNumbers.length);
  return AKMI_CONFIG.whatsappNumbers[index];
}

function openWhatsApp(message) {
  const number = selectWhatsAppNumber();
  const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  const popup = window.open(url, "_blank", "noopener,noreferrer");
  if (!popup) {
    showNotice("El navegador bloqueó la ventana. Permite ventanas emergentes para abrir WhatsApp.");
  }
}

function openContactWhatsApp() {
  openWhatsApp("Hola, quiero información sobre los productos y colecciones de AKMI.");
}

async function copyOrderSummary() {
  if (!cart.length) {
    showNotice("Agrega al menos un producto antes de copiar el pedido.");
    return;
  }
  try {
    await navigator.clipboard.writeText(getOrderSummary());
    showNotice("Resumen del pedido copiado.");
  } catch (error) {
    const temporary = document.createElement("textarea");
    temporary.value = getOrderSummary();
    temporary.setAttribute("readonly", "");
    temporary.style.position = "fixed";
    temporary.style.opacity = "0";
    document.body.appendChild(temporary);
    temporary.select();
    const copied = document.execCommand("copy");
    temporary.remove();
    if (copied) {
      showNotice("Resumen del pedido copiado.");
    } else {
      console.error("No se pudo copiar el resumen del pedido.", error);
      showNotice("No se pudo copiar. Puedes enviar el pedido directamente por WhatsApp.");
    }
  }
}

function clearCart() {
  if (!cart.length) {
    showNotice("El carrito ya está vacío.");
    return;
  }
  cart = [];
  saveJSON("akmi_cart", cart);
  renderCart();
  showNotice("Carrito vaciado.");
}

const AKMI_LEGAL_LAST_UPDATED = "17 de diciembre de 2026";
const AKMI_LEGAL_WHATSAPP = `
  <a href="https://wa.me/573003983775" target="_blank" rel="noopener noreferrer">+57 300 398 3775</a>
  y <a href="https://wa.me/573219272643" target="_blank" rel="noopener noreferrer">+57 321 927 2643</a>`;
const AKMI_LEGAL_REVIEW_NOTICE =
  "Versión informativa no definitiva, pendiente de completar y verificar la identificación legal del vendedor y de revisión jurídica. No certifica cumplimiento normativo.";

/*
 * REVISIÓN INTERNA — no mostrar en la interfaz pública:
 * Antes de publicar como versión definitiva, confirmar nombres completos de ambas
 * personas responsables, datos de identificación del vendedor y domicilio/dirección
 * comercial exigible. El NIT permanece fuera del sitio hasta tener autorización
 * expresa para divulgarlo. Revisar también el procedimiento, plazos y reglas de
 * garantías, retracto y reversión de pagos con asesoría legal colombiana.
 */
const legalContent = {
  privacy: `
    <span class="eyebrow">INFORMACIÓN LEGAL</span>
    <h2>Política de privacidad</h2>
    <p><strong>${AKMI_LEGAL_REVIEW_NOTICE}</strong></p>
    <p>Última actualización: ${AKMI_LEGAL_LAST_UPDATED}.</p>
    <h3>Responsable del tratamiento</h3>
    <p>La actividad comercial se desarrolla bajo la marca AKMI por dos personas naturales, en Purificación, Tolima, Colombia. Esta versión no publica sus nombres completos ni números de identificación. El correo electrónico no está disponible actualmente. Para consultas y reclamos, comunícate por WhatsApp con ${AKMI_LEGAL_WHATSAPP}.</p>
    <h3>Datos y finalidades</h3>
    <p>Al contactar voluntariamente por WhatsApp, puedes compartir datos de contacto, información del pedido y mensajes. Se tratarían para responder consultas, preparar y gestionar pedidos, coordinar entregas y atender solicitudes. No compartas información sensible o innecesaria.</p>
    <h3>Autorización y derechos</h3>
    <p>Cuando la ley lo requiera, se solicitará autorización previa para el tratamiento. Como titular puedes conocer, actualizar y rectificar tus datos, solicitar prueba de la autorización, conocer el uso, presentar quejas ante la Superintendencia de Industria y Comercio, revocar la autorización y solicitar supresión cuando proceda, con sujeción a las excepciones legales.</p>
    <h3>Consultas y reclamos</h3>
    <p>Envía tu solicitud por WhatsApp a ${AKMI_LEGAL_WHATSAPP}. Incluye tu nombre, una descripción clara de la consulta o reclamo y la información necesaria para identificar los datos relacionados. Las solicitudes se atenderán conforme al procedimiento y los plazos establecidos por la normativa aplicable.</p>
    <h3>Conservación, seguridad y terceros</h3>
    <p>Los datos se conservarán durante el tiempo necesario para las finalidades informadas y las obligaciones aplicables. Al abrir WhatsApp, interactúas con un proveedor externo sujeto a sus propias condiciones y políticas. Esta tienda no activa herramientas analíticas ni publicitarias opcionales.</p>
    <h3>Normativa</h3>
    <p>Esta política toma como referencia la Ley 1581 de 2012 y el Decreto 1074 de 2015, junto con las demás normas colombianas aplicables y sus modificaciones. Debe revisarse jurídicamente antes de tratarse como versión definitiva.</p>`,
  terms: `
    <span class="eyebrow">INFORMACIÓN LEGAL</span>
    <h2>Términos y condiciones</h2>
    <p><strong>${AKMI_LEGAL_REVIEW_NOTICE}</strong></p>
    <p>Última actualización: ${AKMI_LEGAL_LAST_UPDATED}.</p>
    <h3>Vendedor y contacto</h3>
    <p>AKMI es la marca bajo la cual desarrollan la actividad comercial dos personas naturales ubicadas en Purificación, Tolima, Colombia. Esta versión no publica sus nombres completos ni datos de identificación. El correo electrónico no está disponible actualmente. El canal de atención es WhatsApp: ${AKMI_LEGAL_WHATSAPP}. El NIT no se publica.</p>
    <h3>Productos, precios y disponibilidad</h3>
    <p>Las referencias e imágenes de ejemplo son ilustrativas. Los productos con precio “Consultar precio” no tienen un precio confirmado en el sitio. Antes de aceptar un pedido se confirmarán producto, material, acabado, medidas, personalización, disponibilidad, precio total, impuestos y costos de envío.</p>
    <h3>Pedidos y pagos</h3>
    <p>Enviar un resumen por WhatsApp constituye una solicitud de información o pedido; no confirma por sí solo aceptación, disponibilidad ni pago. Este sitio no tiene pasarela de pagos. Antes de cerrar la compra se informarán el precio, los medios de pago y las condiciones aplicables.</p>
    <h3>Entregas, garantía y cambios</h3>
    <p>Antes de formalizar la compra se confirmarán cobertura, operador, tiempos y costos de entrega. La garantía legal y los derechos de cambio, retracto y reversión del pago se aplican según la operación y la legislación vigente. Ninguna condición de estos términos pretende limitar derechos irrenunciables.</p>
    <h3>Atención al consumidor y normas</h3>
    <p>Para consultas y reclamaciones, comunícate por WhatsApp a ${AKMI_LEGAL_WHATSAPP}. Estos términos toman como referencia la Ley 1480 de 2011 y las normas colombianas aplicables al comercio electrónico, incluido el Decreto 1074 de 2015. Deben revisarse legalmente antes de su uso como versión definitiva.</p>`,
  changes: `
    <span class="eyebrow">ATENCIÓN AL CONSUMIDOR</span>
    <h2>Cambios y garantías</h2>
    <p><strong>Información general no definitiva, sujeta a revisión legal.</strong></p>
    <p>Última actualización: ${AKMI_LEGAL_LAST_UPDATED}.</p>
    <h3>Cómo solicitar atención</h3>
    <p>Escríbenos por WhatsApp a ${AKMI_LEGAL_WHATSAPP}. Indica tu nombre, número de pedido, producto y motivo de la solicitud. Adjunta fotografías u otros soportes pertinentes cuando sean útiles.</p>
    <h3>Problemas con un producto</h3>
    <p>Reporta el inconveniente para que pueda revisarse. La evaluación de la solicitud no implica renuncia a tus derechos como consumidor ni reemplaza la garantía legal.</p>
    <h3>Garantía legal y reclamaciones</h3>
    <p>La garantía legal se atenderá conforme a la Ley 1480 de 2011 y las normas aplicables. La cobertura, vigencia y solución dependen del producto y de las reglas legales pertinentes. Ninguna condición de esta información elimina o reduce los derechos legales del consumidor.</p>
    <h3>Cambios, retracto y reversión del pago</h3>
    <p>Las solicitudes se analizarán según las condiciones de la venta y la legislación vigente. El derecho de retracto y la reversión del pago aplican cuando se cumplen sus supuestos legales y están sujetos a las excepciones previstas en la ley. Contactar al vendedor no sustituye esos derechos.</p>
    <p>Canal de atención: WhatsApp ${AKMI_LEGAL_WHATSAPP}. Esta información debe revisarse jurídicamente antes de considerarse definitiva.</p>`,
  cookies: `
    <span class="eyebrow">PRIVACIDAD</span>
    <h2>Cookies y almacenamiento local</h2>
    <p>Última actualización: ${AKMI_LEGAL_LAST_UPDATED}.</p>
    <p>La versión inicial de AKMI no integra herramientas analíticas ni publicitarias. El carrito, el tema y las preferencias se guardan en el almacenamiento local del navegador (localStorage); este mecanismo no es una cookie tradicional y permanece en este dispositivo.</p>
    <p>Las opciones “analíticas” y “marketing” solo guardan tu preferencia. No se carga ningún servicio opcional por activarlas. Si se incorporan herramientas en el futuro, deben configurarse para no ejecutarse antes del consentimiento válido correspondiente.</p>
    <p>Puedes borrar los datos desde la configuración de tu navegador. Las cookies técnicas que eventualmente sean necesarias por servicios futuros deberán informarse de manera transparente.</p>`
};

function showLegal(type) {
  const content = legalContent[type];
  if (!content) return;
  $("#legalContent").innerHTML = content;
  showModal("legalModal");
}

function normalizeCookiePreferences(value) {
  if (!value || typeof value !== "object") return null;
  return {
    necessary: true,
    analytics: value.analytics === true,
    marketing: value.marketing === true
  };
}

function saveCookiePreferences(preferences) {
  cookiePreferences = normalizeCookiePreferences(preferences);
  if (!saveJSON("akmi_cookie_preferences", cookiePreferences)) return;
  $("#cookieBanner").hidden = true;
  closeModal("cookieModal");
  showNotice("Preferencias de privacidad guardadas.");
}

function openCookieSettings() {
  const preferences = normalizeCookiePreferences(cookiePreferences);
  $("#analyticsCookies").checked = Boolean(preferences && preferences.analytics);
  $("#marketingCookies").checked = Boolean(preferences && preferences.marketing);
  showModal("cookieModal");
}

function initializeCookies() {
  cookiePreferences = normalizeCookiePreferences(cookiePreferences);
  $("#cookieBanner").hidden = Boolean(cookiePreferences);
}

function initializeTheme() {
  const savedTheme = loadJSON("akmi_theme", "dark");
  const theme = savedTheme === "light" ? "light" : "dark";
  document.body.classList.toggle("light", theme === "light");
  $("#themeButton").textContent = theme === "light" ? "☾" : "☼";
  $("#themeButton").setAttribute("aria-label", theme === "light" ? "Cambiar a modo oscuro" : "Cambiar a modo claro");
}

function toggleTheme() {
  const isLight = document.body.classList.toggle("light");
  const theme = isLight ? "light" : "dark";
  $("#themeButton").textContent = isLight ? "☾" : "☼";
  $("#themeButton").setAttribute("aria-label", isLight ? "Cambiar a modo oscuro" : "Cambiar a modo claro");
  saveJSON("akmi_theme", theme);
}

function initializeLogo() {
  const logo = $(".hero-logo img");
  const fallback = $(".logo-fallback");
  if (!logo || !fallback) return;
  logo.addEventListener("error", () => {
    logo.hidden = true;
    fallback.hidden = false;
  });
}

function initializeEvents() {
  $("#currentYear").textContent = String(new Date().getFullYear());
  const savedOrderNotes = loadJSON("akmi_order_notes", "");
  $("#orderNotes").value = typeof savedOrderNotes === "string" ? savedOrderNotes : "";
  $("#openCart").addEventListener("click", () => showModal("cartModal"));
  $("#themeButton").addEventListener("click", toggleTheme);
  $("#contactWhatsApp").addEventListener("click", openContactWhatsApp);
  $("#addToCart").addEventListener("click", addToCart);
  $("#useAsReference").addEventListener("click", () => {
    if (selectedProduct) chooseReferenceForRequest(selectedProduct.id);
  });
  $("#customizeCatalogProduct").addEventListener("click", () => {
    if (selectedProduct) customizeCatalogProduct(selectedProduct.id);
  });
  $("#sendOrderWhatsApp").addEventListener("click", () => {
    if (!cart.length) {
      showNotice("Agrega al menos un producto antes de enviar el pedido.");
      return;
    }
    openWhatsApp(getOrderSummary());
  });
  $("#copyOrder").addEventListener("click", copyOrderSummary);
  $("#clearCart").addEventListener("click", clearCart);
  $("#menuButton").addEventListener("click", () => $("#nav").classList.toggle("show"));
  $("#nav").addEventListener("click", event => {
    if (event.target.closest("a")) $("#nav").classList.remove("show");
  });

  document.addEventListener("click", event => {
    const card = event.target.closest(".product-card");
    if (card && card.dataset.productId) openProduct(card.dataset.productId);

    const filter = event.target.closest("[data-filter][data-category]");
    if (filter) {
      const line = filter.dataset.filter;
      $$(`[data-filter="${line}"]`).forEach(chip => chip.classList.remove("active"));
      filter.classList.add("active");
      renderProducts(line, filter.dataset.category);
    }

    const close = event.target.closest("[data-close]");
    if (close) closeModal(close.dataset.close);

    const legal = event.target.closest("[data-legal]");
    if (legal) showLegal(legal.dataset.legal);

    const remove = event.target.closest("[data-remove-item]");
    if (remove) {
      cart.splice(Number(remove.dataset.removeItem), 1);
      saveJSON("akmi_cart", cart);
      renderCart();
    }

    const dot = event.target.closest("[data-media-index]");
    if (dot) {
      selectedMediaIndex = Number(dot.dataset.mediaIndex);
      renderSelectedMedia();
    }
  });

  document.addEventListener("keydown", event => {
    const card = event.target.closest(".product-card");
    if (card && card.dataset.productId && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      openProduct(card.dataset.productId);
    }
    if (event.key === "Escape") {
      const open = $(".modal-overlay.open");
      if (open) closeModal(open.id);
      $("#nav").classList.remove("show");
    }
  });

  $("#cartItems").addEventListener("change", event => {
    const input = event.target.closest("[data-cart-quantity]");
    if (input) updateCartQuantity(Number(input.dataset.cartQuantity), input.value);
  });
  $("#orderNotes").addEventListener("input", event =>
    saveJSON("akmi_order_notes", event.target.value)
  );
  $$('input[name="requestCollection"]').forEach(input => {
    input.addEventListener("change", event => {
      $$(".metal-choice").forEach(choice => {
        choice.classList.toggle("selected", choice.contains(event.target));
      });
      renderRequestProductTypes(event.target.value);
    });
  });
  $("#requestProductType").addEventListener("change", () => {
    chosenRequestDesign = "";
    clearGoldenCustomization();
    renderRequestDesigns();
    updateRequestCustomizationFields();
  });
  $("#requestDesigns").addEventListener("change", event => {
    const design = event.target.closest('input[name="requestDesign"]');
    if (!design) return;
    chosenRequestDesign = design.value;
    $$(".design-choice").forEach(choice => {
      choice.classList.toggle("selected", choice.contains(design));
    });
    updateRequestCustomizationFields();
  });
  $("#goldenOptionChoices").addEventListener("change", updateGoldenConditionalFields);
  $("#requestSize").addEventListener("change", updateRequestSizeFields);
  $("#previousWizardStep").addEventListener("click", () => goToWizardStep(wizardStep - 1));
  $("#nextWizardStep").addEventListener("click", () => {
    if (!validateWizardStep(wizardStep)) return;
    goToWizardStep(wizardStep + 1);
  });
  $("#sendCustomRequest").addEventListener("click", sendCustomRequest);
  $("#customRequestForm").addEventListener("submit", event => event.preventDefault());
  renderRequestDesigns();
  updateRequestCustomizationFields();
  updateRequestSizeFields();
  renderWizardStep();
  $("#previousMedia").addEventListener("click", () => moveMedia(-1));
  $("#nextMedia").addEventListener("click", () => moveMedia(1));
  $$(".modal-overlay").forEach(modal => {
    modal.addEventListener("click", event => {
      if (event.target === modal) closeModal(modal.id);
    });
  });

  $("#acceptCookies").addEventListener("click", () =>
    saveCookiePreferences({ necessary: true, analytics: true, marketing: true })
  );
  $("#rejectCookies").addEventListener("click", () =>
    saveCookiePreferences({ necessary: true, analytics: false, marketing: false })
  );
  $("#configureCookies").addEventListener("click", openCookieSettings);
  $("#openCookieSettings").addEventListener("click", openCookieSettings);
  $("#saveCookieSettings").addEventListener("click", () =>
    saveCookiePreferences({
      necessary: true,
      analytics: $("#analyticsCookies").checked,
      marketing: $("#marketingCookies").checked
    })
  );

  const goldenSocialLink = $("#goldenTikTokLink");
  if (goldenSocialLink && AKMI_CONFIG.goldenTikTok) {
    goldenSocialLink.href = AKMI_CONFIG.goldenTikTok;
    goldenSocialLink.hidden = false;
    $("#goldenTikTokNote").hidden = true;
  }
}

renderAllProducts();
renderCart();
initializeTheme();
initializeCookies();
initializeLogo();
initializeEvents();
