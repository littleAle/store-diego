/* =========================================================
   LÓGICA INTERACTIVA DE LA TIENDA Y CARRUSEL
   ========================================================= */

let productoActual = PRODUCTOS.peonia;
let slideActual = 0;
let packActual = 1;

// Genera una ilustración SVG limpia de respaldo mientras colocas tus fotos reales
function renderVisual(producto, tipo = "frente") {
  const c = producto.colorHex;
  const stroke = producto.id === "blanco" ? "#CFC9BE" : "#1B1E1D";

  if (tipo === "canita") {
    return `
      <svg width="210" height="230" viewBox="0 0 210 230" fill="none">
        <rect x="98" y="15" width="14" height="95" rx="6" fill="#E6EEF2" stroke="#9EB0B8" stroke-width="2"/>
        <ellipse cx="105" cy="115" rx="62" ry="18" fill="#D9D5CE" stroke="#8C877E" stroke-width="2"/>
        <path d="M52 118 H158 L150 185 H60 Z" fill="${c}" stroke="${stroke}" stroke-width="2"/>
        <text x="105" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="${producto.id === 'negro' ? '#fff' : '#222'}">TAPA FLOWSTATE™ + CAÑITA</text>
      </svg>`;
  }

  if (tipo === "interior") {
    return `
      <svg width="210" height="230" viewBox="0 0 210 230" fill="none">
        <circle cx="105" cy="115" r="74" fill="${c}" stroke="${stroke}" stroke-width="3"/>
        <circle cx="105" cy="115" r="58" fill="#C7CDD1" stroke="#7D858A" stroke-width="2"/>
        <circle cx="105" cy="115" r="34" fill="#AEB6BB"/>
        <text x="105" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#1E2421">ACERO 18/8</text>
        <text x="105" y="126" text-anchor="middle" font-size="9" fill="#1E2421">100% ORIGINAL</text>
      </svg>`;
  }

  if (tipo === "caja" || tipo === "base") {
    return `
      <svg width="210" height="230" viewBox="0 0 210 230" fill="none">
        <rect x="45" y="38" width="120" height="154" rx="14" fill="${producto.esConCaja ? '#E5D3B3' : c}" stroke="${stroke}" stroke-width="2.5"/>
        <text x="105" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="${producto.id === 'negro' && !producto.esConCaja ? '#fff' : '#183629'}">
          ${producto.esConCaja ? 'CAJA STANLEY' : 'BASE 40 OZ'}
        </text>
        <text x="105" y="132" text-anchor="middle" font-size="10" fill="${producto.id === 'negro' && !producto.esConCaja ? '#ddd' : '#4A524E'}">
          ${producto.esConCaja ? 'Incluye empaque original' : 'Apto portavasos auto'}
        </text>
      </svg>`;
  }

  // Vista frontal por defecto
  return `
    <svg width="210" height="240" viewBox="0 0 210 240" fill="none">
      <rect x="100" y="10" width="10" height="36" rx="4" fill="#E3ECEF" stroke="#9AAAB0" stroke-width="1.5"/>
      <rect x="64" y="42" width="82" height="14" rx="6" fill="#DCD8D0" stroke="#9A948A" stroke-width="1.5"/>
      <path d="M66 56 H144 L138 148 H72 Z" fill="${c}" stroke="${stroke}" stroke-width="2"/>
      <path d="M74 148 H136 L131 215 C131 219 127 222 123 222 H87 C83 222 79 219 79 215 Z" fill="${c}" stroke="${stroke}" stroke-width="2"/>
      <path d="M142 74 H162 C169 74 174 79 174 86 V126 C174 133 169 138 162 138 H140" stroke="${stroke}" stroke-width="7" stroke-linecap="round"/>
      <text x="105" y="105" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="1.5" fill="${producto.id === 'negro' ? '#FFFFFF' : '#1E2421'}">STANLEY</text>
      <text x="105" y="121" text-anchor="middle" font-size="8.5" fill="${producto.id === 'negro' ? '#CCCCCC' : '#555555'}">40 OZ</text>
    </svg>`;
}

function obtenerMediaHTML(producto, slide) {
  if (slide.imagen && slide.imagen.trim() !== "") {
    return `<img src="${slide.imagen}" alt="${producto.nombre} - ${slide.titulo}" />`;
  }
  return renderVisual(producto, slide.tipo);
}

// Renderiza la tarjeta destacada del Hero, el catálogo disponible y Próximamente
function inicializarTienda() {
  // 1. Preview en el Hero
  const heroWrap = document.getElementById("heroPreviewImg");
  if (heroWrap) {
    heroWrap.innerHTML = obtenerMediaHTML(PRODUCTOS.peonia, PRODUCTOS.peonia.slides[0]);
  }

  // 2. Grid de Productos Disponibles
  const gridDisp = document.getElementById("gridDisponibles");
  gridDisp.innerHTML = Object.values(PRODUCTOS)
    .map((p) => {
      const msg = encodeURIComponent(
        `Hola Mochi Amor Pe, quiero pedir el termo *${p.nombre}* (S/ ${p.precio}) de la colección Navidad.`
      );
      return `
        <article class="product-card">
          <div class="card-media" style="background: ${p.fondoGradiente}" onclick="abrirProducto('${p.id}')">
            <span class="card-badge ${p.esConCaja ? 'box-badge' : ''}">${p.etiqueta}</span>
            ${obtenerMediaHTML(p, p.slides[0])}
          </div>
          <div class="card-body">
            <h3 class="card-title" onclick="abrirProducto('${p.id}')">${p.nombre}</h3>
            <p class="card-desc">${p.tagline}</p>
            <div class="card-price-row">
              <span class="card-price">S/ ${p.precio}</span>
              <del class="card-old">S/ ${p.precioAntes}</del>
            </div>
            <div class="card-actions">
              <button type="button" class="btn btn-outline" onclick="abrirProducto('${p.id}')">Ver fotos</button>
              <a href="https://wa.me/${WHATSAPP_NUMERO}?text=${msg}" target="_blank" class="btn btn-primary">Pedir</a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  // 3. Grid de Próximamente Nuevos Colores
  const gridProx = document.getElementById("gridProximamente");
  gridProx.innerHTML = PROXIMAMENTE_COLORES.map((c) => {
    const msg = encodeURIComponent(
      `Hola , avísame por favor cuando llegue el termo Stanley 40 oz en color *${c.nombre}*.`
    );
    return `
      <div class="coming-card">
        <div class="coming-swatch" style="background: ${c.hex}">🔒</div>
        <h3>${c.nombre}</h3>
        <p>${c.nota}</p>
        <a href="https://wa.me/${WHATSAPP_NUMERO}?text=${msg}" target="_blank" class="btn btn-outline">
          🔔 Avísame por WhatsApp
        </a>
      </div>
    `;
  }).join("");
}

// Abre la vista detallada con carrusel para un termo específico
function abrirProducto(id) {
  productoActual = PRODUCTOS[id] || PRODUCTOS.peonia;
  slideActual = 0;
  packActual = 1;

  document.getElementById("vistaPrincipal").classList.add("hidden");
  document.getElementById("vistaDetalle").classList.remove("hidden");

  actualizarDetalleUI();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function cerrarDetalle() {
  document.getElementById("vistaDetalle").classList.add("hidden");
  document.getElementById("vistaPrincipal").classList.remove("hidden");
}

function actualizarDetalleUI() {
  const p = productoActual;
  document.getElementById("crumbNombre").textContent = p.nombre;
  document.getElementById("detailBadge").textContent = p.etiqueta;
  document.getElementById("detailSub").textContent = p.subtitulo;
  document.getElementById("detailTitulo").textContent = p.nombre;
  document.getElementById("detailTagline").textContent = p.tagline;
  document.getElementById("detailDesc").textContent = p.descripcion;
  document.getElementById("selectedColorName").textContent = p.colorNombre;

  // Precios y packs
  document.getElementById("pack1Price").textContent = `S/ ${p.precio}`;
  document.getElementById("pack2Price").textContent = `S/ ${p.precioDuo}`;
  seleccionarPack(packActual);

  // Puntos de colores (disponibles + próximamente bloqueados)
  const dotsEl = document.getElementById("detailColorDots");
  const disponiblesDots = Object.values(PRODUCTOS)
    .map(
      (item) => `
      <button type="button"
        class="dot-btn ${item.id === p.id ? 'active' : ''}"
        style="background:${item.colorHex}"
        title="${item.nombre}"
        onclick="abrirProducto('${item.id}')">
      </button>`
    )
    .join("");

  const proxDots = PROXIMAMENTE_COLORES.map(
    (c) => `
      <button type="button"
        class="dot-btn"
        style="background:${c.hex}; opacity:0.65;"
        title="Próximamente: ${c.nombre}"
        onclick="alert('El color ${c.nombre} ingresará próximamente. ¡Puedes pedir aviso en la sección Próximamente!')">
        🔒
      </button>`
  ).join("");

  dotsEl.innerHTML = disponiblesDots + proxDots;

  // Carrusel
  renderCarrusel();
}

function renderCarrusel() {
  const p = productoActual;
  const slide = p.slides[slideActual];
  const mainBox = document.getElementById("carouselMain");
  mainBox.style.background = p.fondoGradiente;

  document.getElementById("carouselStage").innerHTML = obtenerMediaHTML(p, slide);
  document.getElementById("carouselCaption").textContent = slide.caption;

  const thumbsEl = document.getElementById("carouselThumbs");
  thumbsEl.innerHTML = p.slides
    .map(
      (s, idx) => `
      <button type="button"
        class="thumb-btn ${idx === slideActual ? 'active' : ''}"
        onclick="irASlide(${idx})">
        ${s.titulo}
      </button>`
    )
    .join("");
}

function cambiarSlide(delta) {
  const total = productoActual.slides.length;
  slideActual = (slideActual + delta + total) % total;
  renderCarrusel();
}

function irASlide(index) {
  slideActual = index;
  renderCarrusel();
}

function seleccionarPack(cantidad) {
  packActual = cantidad;
  const p = productoActual;
  const precioFinal = cantidad === 1 ? p.precio : p.precioDuo;
  const precioAntesFinal = cantidad === 1 ? p.precioAntes : p.precioAntes * 2;

  document.getElementById("detailPrecio").textContent = `S/ ${precioFinal}`;
  document.getElementById("detailPrecioAntes").textContent = `S/ ${precioAntesFinal}`;
  document.getElementById("detailUnidad").textContent =
    cantidad === 1 ? "1 unidad" : "2 unidades (Pack Dúo)";

  document.getElementById("pack1Btn").classList.toggle("active", cantidad === 1);
  document.getElementById("pack2Btn").classList.toggle("active", cantidad === 2);

  const texto = encodeURIComponent(
    `Hola Mochi Amor Pe, quiero pedir:
• Modelo: *${p.nombre}*
• Cantidad: *${
      cantidad === 1 ? "1 unidad" : "Pack Dúo (2 unidades)"
    }*
• Total: *S/ ${precioFinal}*
¿Tienen disponibilidad para entrega?`
  );
  document.getElementById("btnPedirWhatsapp").href = `https://wa.me/${WHATSAPP_NUMERO}?text=${texto}`;
}

function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("open");
}

document.addEventListener("DOMContentLoaded", inicializarTienda);
