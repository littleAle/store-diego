

const WHATSAPP_NUMERO = "51907813161";

const PRODUCTOS = {
  peonia: {
    id: "peonia",
    nombre: "Stanley Peonia 40 oz",
    colorNombre: "Peonia (Rosa Edición Limitada)",
    colorHex: "#E88EA4",
    fondoGradiente: "radial-gradient(circle, #FDF3F5 0%, #F4DCE3 100%)",
    etiqueta: "🎁 Incluye Caja Original",
    esConCaja: true,
    subtitulo: "EDICIÓN ESPECIAL NAVIDAD · CON CAJA",
    tagline: "El color favorito de la temporada, listo para regalar bajo el árbol.",
    precio: 200,
    precioAntes: 250,
    precioDuo: 390,
    descripcion:
      "Termo Stanley Quencher H2.0 FlowState™ de 40 oz en acabado Peonia mate. Incluye su caja original de presentación, tapa giratoria de 3 posiciones y cañita reutilizable original.",
    slides: [
      {
        titulo: "1. Vista Frontal",
        caption: "Termo Stanley Peonia 40 oz completo con asa ergonómica",
        imagen: "assets/img/peonia/frente.jpg", // <--  "assets/img/peonia/frente.jpg"
        tipo: "frente"
      },
      {
        titulo: "2. Cañita y Tapa",
        caption: "Tapa FlowState™ de 3 posiciones y cañita original incluida",
        imagen: "assets/img/peonia/canita.jpg", 
        tipo: "canita"
      },
      {
        titulo: "3. Interior y Sello",
        caption: "Acero inoxidable 18/8 y grabado original en la base",
        imagen: "assets/img/peonia/interior.jpg", 
        tipo: "interior"
      },
      {
        titulo: "4. Caja Original",
        caption: "Viene en caja original Stanley lista para regalo navideño",
        imagen: "assets/img/peonia/caja.jpg",
        tipo: "caja"
      }
    ]
  },

  blanco: {
    id: "blanco",
    nombre: "Stanley Frost 40 oz",
    colorNombre: "Frost",
    colorHex: "#F5F3EE",
    fondoGradiente: "radial-gradient(circle, #FFFFFF 0%, #EAE6DF 100%)",
    etiqueta: "✨ Clásico · Sin Caja",
    esConCaja: false,
    subtitulo: "LÍNEA CLÁSICA · ENTREGA INMEDIATA",
    tagline: "Minimalista, limpio y combinable con todo tu día.",
    precio: 140,
    precioAntes: 170,
    precioDuo: 270,
    descripcion:
      "Termo Stanley Quencher H2.0 FlowState™ de 40 oz Frost. Mantiene tus bebidas frías hasta 11 horas. Presentación sin caja (incluye tapa y cañita original).",
    slides: [
      {
        titulo: "1. Vista Frontal",
        caption: "Termo Stanley Blanco 40 oz con acabado mate suave",
        imagen: "assets/img/blanco/frente.jpg", 
        tipo: "frente"
      },
      {
        titulo: "2. Cañita y interior",
        caption: "Tapa FlowState™ antiderrames + cañita reutilizable original",
        imagen: "assets/img/blanco/canita.jpg", 
        tipo: "canita"
      },
      {
        titulo: "3. Originalidad",
        caption: "Interior en acero inoxidable 18/8 libre de BPA",
        imagen: "assets/img/blanco/interior.jpg", 
        tipo: "interior"
      },
      {
        titulo: "4. Detalle Tapa",
        caption: "Tapa antiderrame",
        imagen: "assets/img/blanco/tapa.jpg",
        tipo: "tapa"
      }
    ]
  },

  negro: {
    id: "negro",
    nombre: "Stanley Black 2.0 40 oz",
    colorNombre: "Black Matte / Black 2.0",
    colorHex: "#222426",
    fondoGradiente: "radial-gradient(circle, #EAECEF 0%, #D3D7DC 100%)",
    etiqueta: "🔥 Elegante · Sin Caja",
    esConCaja: false,
    subtitulo: "LÍNEA CLÁSICA · ENTREGA INMEDIATA",
    tagline: "Acabado negro mate sobrio y resistente para oficina o gym.",
    precio: 140,
    precioAntes: 170,
    precioDuo: 270,
    descripcion:
      "Termo Stanley Quencher H2.0 FlowState™ de 40 oz Black 2.0. Doble pared aislada al vacío con tapa giratoria de 3 posiciones y cañita original. Presentación sin caja.",
    slides: [
      {
        titulo: "1. Vista Frontal",
        caption: "Termo Stanley Negro 40 oz acabado matte",
        imagen: "assets/img/negro/frente.jpg",
        tipo: "frente"
      },
      {
        titulo: "2. Cañita y Tapa",
        caption: "Tapa FlowState™ de 3 posiciones y cañita original",
        imagen: "assets/img/negro/canita.jpg", 
        tipo: "canita"
      },
      {
        titulo: "3. Sello Originalidad",
        caption: "Acero inoxidable 18/8 con sello de autenticidad en base",
        imagen: "assets/img/negro/interior.jpg", 
        tipo: "interior"
      },
      {
        titulo: "4. Detalle Tapa",
        caption: "Tapa antiderrame",
        imagen: "assets/img/negro/tapa.jpg", 
        tipo: "tapa"
      }
    ]
  }
};

const PROXIMAMENTE_COLORES = [
  {
    nombre: "Rose Quartz",
    hex: "#F2C6D0",
    nota: "Rosa pastel suave · 40 oz"
  },
  {
    nombre: "Matcha / Eucalyptus",
    hex: "#9BB5A2",
    nota: "Verde salvia mate · 40 oz"
  },
  {
    nombre: "Lilac / Lavanda",
    hex: "#C8B6E2",
    nota: "Lila edición temporada · 40 oz"
  },
  {
    nombre: "Cherry Mocha",
    hex: "#6B2D38",
    nota: "Guinda oscuro elegante · 40 oz"
  }
];
