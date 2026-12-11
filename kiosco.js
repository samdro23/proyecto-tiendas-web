// =============================================
//  KIOSCO EL PANCHITO
// =============================================

// El número de WhatsApp del kiosco, adonde llegan los pedidos.
// Formato: 549 + código de área sin el 0 + número sin el 15.
// Ejemplo: 264 585-9299 → "5492645859299"
const NUMERO_WHATSAPP = "5492645859299";

// LISTA DE PRODUCTOS
// En "categoria" va una de estas palabras (tiene que ser EXACTA):
//   ofertas, combos,
//   bebidas-sin, bebidas-con,
//   comestibles, limpieza,
//   cigarros, tabaco,
//   pan, masas,
//   fiambres, lacteos, congelados,
//   chocolates, alfajores, galletas, varios,
//   papas, mani
//
// "ofertas" es para lo que está por vencer o en promo: ponés el producto
// con esa categoría y el precio rebajado. Cuando se termina, lo borrás.
//
// Si el producto se vende POR PESO, le agregás
//   porPeso: { paso: 100, precioCada: 100 }
// "paso" = cuántos gramos suma cada vez que tocan "Agregar".
// "precioCada" = a cuántos gramos corresponde el precio que pusiste.
// Ejemplos:
//   Fiambre a $1700 los 100 g      → precio: 1700, porPeso: { paso: 100, precioCada: 100 }
//   Pan a $3000 el kg, de a 1/2 kg → precio: 3000, porPeso: { paso: 500, precioCada: 1000 }
//   Pollo a $4000 los 500 g        → precio: 4000, porPeso: { paso: 500, precioCada: 500 }
//
// Si viene en varios sabores al MISMO precio, le agregás
//   variantes: ["Sabor 1", "Sabor 2"]
// y aparecen botoncitos para elegir.
//
// "imagen": la foto va en la carpeta img/. Si todavía no está,
// se muestra un dibujito de la categoría en su lugar.
const productos = [
  // ---------- BEBIDAS SIN ALCOHOL ----------
  {
    id: 101,
    nombre: "Coca-Cola 2,5 L",
    precio: 7000,
    categoria: "bebidas-sin",
    imagen: "img/coca-cola-2-5-l.webp",
    variantes: ["Original", "Zero"],
  },
  {
    id: 102,
    nombre: "Sprite 2,25 L",
    precio: 7000,
    categoria: "bebidas-sin",
    imagen: "img/sprite-2-25-l.webp",
  },
  {
    id: 103,
    nombre: "Fanta 2,25 L",
    precio: 7000,
    categoria: "bebidas-sin",
    imagen: "img/fanta-2-25-l.webp",
    variantes: ["Naranja", "Limón"],
  },
  {
    id: 104,
    nombre: "Cepita 1,5 L",
    precio: 4700,
    categoria: "bebidas-sin",
    imagen: "img/cepita-1-5-l.webp",
    variantes: ["Durazno", "Ananá", "Naranja"],
  },
  {
    id: 105,
    nombre: "Soda sifón 2 L",
    precio: 1800,
    categoria: "bebidas-sin",
    imagen: "img/soda-sifon-2-l.webp",
  },
  {
    id: 106,
    nombre: "Soda botella 2 L",
    precio: 1400,
    categoria: "bebidas-sin",
    imagen: "img/soda-botella-2-l.webp",
  },
  {
    id: 107,
    nombre: "Talca 3 L",
    precio: 3000,
    categoria: "bebidas-sin",
    imagen: "img/talca-3-l.webp",
    variantes: ["Cola", "Pomelo", "Naranja", "Lima-limón"],
  },
  {
    id: 108,
    nombre: "Manaos 3 L",
    precio: 2700,
    categoria: "bebidas-sin",
    imagen: "img/manaos-3-l.webp",
    variantes: ["Cola", "Naranja", "Pomelo", "Limón", "Lima-limón", "Guaraná"],
  },
  {
    id: 109,
    nombre: "Monster",
    precio: 4000,
    categoria: "bebidas-sin",
    imagen: "img/monster.webp",
  },
  {
    id: 110,
    nombre: "Speed",
    precio: 3500,
    categoria: "bebidas-sin",
    imagen: "img/speed.webp",
  },

  // ---------- BEBIDAS CON ALCOHOL ----------
  {
    id: 201,
    nombre: "Cerveza Quilmes 1 L",
    precio: 4000,
    categoria: "bebidas-con",
    imagen: "img/cerveza-quilmes-1-l.webp",
  },
  {
    id: 202,
    nombre: "Cerveza Andes 1 L",
    precio: 3700,
    categoria: "bebidas-con",
    imagen: "img/cerveza-andes-1-l.webp",
  },
  {
    id: 203,
    nombre: "Cerveza Imperial 1 L",
    precio: 5000,
    categoria: "bebidas-con",
    imagen: "img/cerveza-imperial-1-l.webp",
  },
  {
    id: 204,
    nombre: "Cerveza Brahma 1 L",
    precio: 4500,
    categoria: "bebidas-con",
    imagen: "img/cerveza-brahma-1-l.webp",
  },
  {
    id: 205,
    nombre: "Cerveza Corona 710 cc",
    precio: 6000,
    categoria: "bebidas-con",
    imagen: "img/cerveza-corona-710-cc.webp",
  },
  {
    id: 206,
    nombre: "Cerveza Schneider 710 cc",
    precio: 3500,
    categoria: "bebidas-con",
    imagen: "img/cerveza-schneider-710-cc.webp",
  },
  {
    id: 207,
    nombre: "Cerveza Schneider Limón 473 cc",
    precio: 2800,
    categoria: "bebidas-con",
    imagen: "img/cerveza-schneider-limon-473-cc.webp",
  },
  {
    id: 208,
    nombre: "Cerveza Schneider Pomelo 473 cc",
    precio: 2800,
    categoria: "bebidas-con",
    imagen: "img/cerveza-schneider-pomelo-473-cc.webp",
  },
  {
    id: 209,
    nombre: "Campari 1 L",
    precio: 12000,
    categoria: "bebidas-con",
    imagen: "img/campari-1-l.webp",
  },
  {
    id: 210,
    nombre: "Fernet Branca 750 ml",
    precio: 20000,
    categoria: "bebidas-con",
    imagen: "img/fernet-branca-750-ml.webp",
  },
  {
    id: 211,
    nombre: "Fernet 1882 750 ml",
    precio: 12000,
    categoria: "bebidas-con",
    imagen: "img/fernet-1882-750-ml.webp",
  },

  // ---------- ALMACÉN: COMESTIBLES ----------
  {
    id: 301,
    nombre: "Harina 000 1 kg",
    precio: 1500,
    categoria: "comestibles",
    imagen: "img/harina-000-1-kg.webp",
  },
  {
    id: 302,
    nombre: "Harina 0000 1 kg",
    precio: 1800,
    categoria: "comestibles",
    imagen: "img/harina-0000-1-kg.webp",
  },
  {
    id: 303,
    nombre: "Harina leudante 1 kg",
    precio: 2500,
    categoria: "comestibles",
    imagen: "img/harina-leudante-1-kg.webp",
  },
  {
    id: 304,
    nombre: "Aceite de girasol Legítimo 1 L",
    precio: 5000,
    categoria: "comestibles",
    imagen: "img/aceite-de-girasol-legitimo-1-l.webp",
  },
  {
    id: 305,
    nombre: "Aceite de girasol Cocinero 1 L",
    precio: 4000,
    categoria: "comestibles",
    imagen: "img/aceite-de-girasol-cocinero-1-l.webp",
  },
  {
    id: 306,
    nombre: "Vinagre de manzana 1 L",
    precio: 2500,
    categoria: "comestibles",
    imagen: "img/vinagre-de-manzana-1-l.webp",
  },
  {
    id: 307,
    nombre: "Vinagre de vino 1 L",
    precio: 2000,
    categoria: "comestibles",
    imagen: "img/vinagre-de-vino-1-l.webp",
  },
  {
    id: 308,
    nombre: "Mayonesa Hellmann's 500 cc",
    precio: 4000,
    categoria: "comestibles",
    imagen: "img/mayonesa-hellmann-s-500-cc.webp",
  },
  {
    id: 309,
    nombre: "Kétchup Hellmann's 500 cc",
    precio: 4500,
    categoria: "comestibles",
    imagen: "img/ketchup-hellmann-s-500-cc.webp",
  },
  {
    id: 310,
    nombre: "Savora 500 cc",
    precio: 4500,
    categoria: "comestibles",
    imagen: "img/savora-500-cc.webp",
  },

  // ---------- ALMACÉN: LIMPIEZA E HIGIENE ----------
  {
    id: 401,
    nombre: "Lavandina 1 L",
    precio: 2000,
    categoria: "limpieza",
    imagen: "img/lavandina-1-l.webp",
  },
  {
    id: 402,
    nombre: "Desinfectante para pisos 1 L",
    precio: 3000,
    categoria: "limpieza",
    imagen: "img/desinfectante-para-pisos-1-l.webp",
  },
  {
    id: 403,
    nombre: "Detergente lavavajillas",
    precio: 3500,
    categoria: "limpieza",
    imagen: "img/detergente-lavavajillas.webp",
  },
  {
    id: 404,
    nombre: "Desinfectante en aerosol",
    precio: 5000,
    categoria: "limpieza",
    imagen: "img/desinfectante-en-aerosol.webp",
  },
  {
    id: 405,
    nombre: "Jabón en polvo para la ropa 1 kg",
    precio: 3800,
    categoria: "limpieza",
    imagen: "img/jabon-en-polvo-para-la-ropa-1-kg.webp",
  },
  {
    id: 406,
    nombre: "Jabón líquido para la ropa 3 L",
    precio: 6500,
    categoria: "limpieza",
    imagen: "img/jabon-liquido-para-la-ropa-3-l.webp",
  },
  {
    id: 407,
    nombre: "Papel higiénico x4",
    precio: 2000,
    categoria: "limpieza",
    imagen: "img/papel-higienico-x4.webp",
  },
  {
    id: 408,
    nombre: "Papel de cocina x3",
    precio: 2500,
    categoria: "limpieza",
    imagen: "img/papel-de-cocina-x3.webp",
  },
  {
    id: 409,
    nombre: "Jabón blanco neutro",
    precio: 1000,
    categoria: "limpieza",
    imagen: "img/jabon-blanco-neutro.webp",
  },
  {
    id: 410,
    nombre: "Jabón de tocador x3",
    precio: 2000,
    categoria: "limpieza",
    imagen: "img/jabon-de-tocador-x3.webp",
  },
  {
    id: 411,
    nombre: "Máquina de afeitar 2 hojas",
    precio: 2000,
    categoria: "limpieza",
    imagen: "img/maquina-de-afeitar-2-hojas.webp",
  },
  {
    id: 412,
    nombre: "Máquina de afeitar 3 hojas",
    precio: 3000,
    categoria: "limpieza",
    imagen: "img/maquina-de-afeitar-3-hojas.webp",
  },

  // ---------- CIGARROS (sin foto) ----------
  {
    id: 501,
    nombre: "Marlboro box",
    precio: 6500,
    categoria: "cigarros",
  },
  {
    id: 502,
    nombre: "Philip Morris box",
    precio: 6000,
    categoria: "cigarros",
    variantes: ["Común", "Mentolado"],
  },
  {
    id: 503,
    nombre: "Chesterfield x20",
    precio: 5000,
    categoria: "cigarros",
    variantes: ["Común", "Mentolado"],
  },
  {
    id: 504,
    nombre: "Chesterfield box",
    precio: 5500,
    categoria: "cigarros",
    variantes: ["Mentolado", "Uva"],
  },
  {
    id: 505,
    nombre: "Marlboro x10",
    precio: 4000,
    categoria: "cigarros",
    variantes: ["Común", "Fusion"],
  },
  {
    id: 506,
    nombre: "Philip Morris x10",
    precio: 3500,
    categoria: "cigarros",
    variantes: ["Común", "Mentolado"],
  },
  {
    id: 507,
    nombre: "Chesterfield x10",
    precio: 3000,
    categoria: "cigarros",
    variantes: ["Común", "Mentolado"],
  },
  {
    id: 508,
    nombre: "Master",
    precio: 1800,
    categoria: "cigarros",
  },
  {
    id: 509,
    nombre: "Red Point",
    precio: 2000,
    categoria: "cigarros",
  },
  {
    id: 510,
    nombre: "Kiel",
    precio: 1600,
    categoria: "cigarros",
  },

  // ---------- TABACO, SEDAS Y ENCENDEDORES (sin foto) ----------
  {
    id: 601,
    nombre: "Tabaco Pachamama Andino",
    precio: 5000,
    categoria: "tabaco",
  },
  {
    id: 602,
    nombre: "Tabaco Pachamama Purma",
    precio: 5000,
    categoria: "tabaco",
  },
  {
    id: 603,
    nombre: "Tabaco Pachamama Apacheta",
    precio: 5000,
    categoria: "tabaco",
  },
  {
    id: 604,
    nombre: "Tabaco Pachamama Cumbre",
    precio: 5000,
    categoria: "tabaco",
  },
  {
    id: 605,
    nombre: "Tabaco Las Hojas",
    precio: 6000,
    categoria: "tabaco",
  },
  {
    id: 606,
    nombre: "Sedas OCB",
    precio: 1500,
    categoria: "tabaco",
  },
  {
    id: 607,
    nombre: "Sedas Gizeh",
    precio: 1000,
    categoria: "tabaco",
  },
  {
    id: 608,
    nombre: "Sedas Guaraní",
    precio: 500,
    categoria: "tabaco",
  },
  {
    id: 609,
    nombre: "Encendedor Bic chico",
    precio: 1500,
    categoria: "tabaco",
  },
  {
    id: 610,
    nombre: "Encendedor Bic grande",
    precio: 2500,
    categoria: "tabaco",
  },
  {
    id: 611,
    nombre: "Encendedor Magiclick",
    precio: 500,
    categoria: "tabaco",
  },
  {
    id: 612,
    nombre: "Encendedor Clipper",
    precio: 2000,
    categoria: "tabaco",
  },

  // ---------- PAN DEL DÍA, FACTURAS Y MÁS ----------
  {
    id: 701,
    nombre: "Pan panadero",
    precio: 3000,
    categoria: "pan",
    imagen: "img/pan-panadero.webp",
    porPeso: { paso: 500, precioCada: 1000 },
  },
  {
    id: 702,
    nombre: "Pan lactal",
    precio: 3500,
    categoria: "pan",
    imagen: "img/pan-lactal.webp",
    variantes: ["Blanco", "Integral"],
  },
  {
    id: 703,
    nombre: "Pan de pancho x6",
    precio: 1800,
    categoria: "pan",
    imagen: "img/pan-de-pancho-x6.webp",
  },
  {
    id: 704,
    nombre: "Pan de hamburguesa x4",
    precio: 2500,
    categoria: "pan",
    imagen: "img/pan-de-hamburguesa-x4.webp",
  },
  {
    id: 705,
    nombre: "Pan de miga",
    precio: 3500,
    categoria: "pan",
    imagen: "img/pan-de-miga.webp",
  },
  {
    id: 706,
    nombre: "Bandeja mix de facturas",
    precio: 5000,
    categoria: "pan",
    imagen: "img/bandeja-mix-de-facturas.webp",
  },
  {
    id: 707,
    nombre: "Medialunas x12",
    precio: 4000,
    categoria: "pan",
    imagen: "img/medialunas-x12.webp",
  },
  {
    id: 708,
    nombre: "Facturas de crema pastelera x12",
    precio: 4000,
    categoria: "pan",
    imagen: "img/facturas-de-crema-pastelera-x12.webp",
  },

  // ---------- MASAS Y PRE-PIZZAS ----------
  {
    id: 801,
    nombre: "Prepizza casera x2",
    precio: 3500,
    categoria: "masas",
    imagen: "img/prepizza-casera-x2.webp",
  },
  {
    id: 802,
    nombre: "Prepizza de panadería x2",
    precio: 2500,
    categoria: "masas",
    imagen: "img/prepizza-de-panaderia-x2.webp",
  },
  {
    id: 803,
    nombre: "Pizzetas x4",
    precio: 2000,
    categoria: "masas",
    imagen: "img/pizzetas-x4.webp",
  },
  {
    id: 804,
    nombre: "Tapas de empanadas x12",
    precio: 2700,
    categoria: "masas",
    imagen: "img/tapas-de-empanadas-x12.webp",
    variantes: ["Criollas", "Para horno"],
  },
  {
    id: 805,
    nombre: "Masa para tarta / pascualina",
    precio: 3500,
    categoria: "masas",
    imagen: "img/masa-para-tarta-pascualina.webp",
  },
  {
    id: 806,
    nombre: "Ravioles caja 500 g",
    precio: 3500,
    categoria: "masas",
    imagen: "img/ravioles-caja-500-g.webp",
    variantes: ["Ricota", "Pollo", "Espinaca", "Jamón y queso"],
  },
  {
    id: 807,
    nombre: "Sorrentinos caja 500 g",
    precio: 4000,
    categoria: "masas",
    imagen: "img/sorrentinos-caja-500-g.webp",
    variantes: ["Ricota", "Pollo", "Espinaca", "Jamón y queso"],
  },
  {
    id: 808,
    nombre: "Tortillas para tacos / fajitas x8",
    precio: 4500,
    categoria: "masas",
    imagen: "img/tortillas-para-tacos-fajitas-x8.webp",
  },

  // ---------- FIAMBRES (por peso, de a 100 g) ----------
  {
    id: 901,
    nombre: "Jamón cocido",
    precio: 1700,
    categoria: "fiambres",
    imagen: "img/jamon-cocido.webp",
    porPeso: { paso: 100, precioCada: 100 },
  },
  {
    id: 902,
    nombre: "Queso de barra",
    precio: 1700,
    categoria: "fiambres",
    imagen: "img/queso-de-barra.webp",
    porPeso: { paso: 100, precioCada: 100 },
  },
  {
    id: 903,
    nombre: "Mortadela",
    precio: 1200,
    categoria: "fiambres",
    imagen: "img/mortadela.webp",
    porPeso: { paso: 100, precioCada: 100 },
  },
  {
    id: 904,
    nombre: "Salame Milán",
    precio: 2000,
    categoria: "fiambres",
    imagen: "img/salame-milan.webp",
    porPeso: { paso: 100, precioCada: 100 },
  },
  {
    id: 905,
    nombre: "Salame común",
    precio: 1500,
    categoria: "fiambres",
    imagen: "img/salame-comun.webp",
    porPeso: { paso: 100, precioCada: 100 },
  },
  {
    id: 906,
    nombre: "Salchichón primavera",
    precio: 1000,
    categoria: "fiambres",
    imagen: "img/salchichon-primavera.webp",
    porPeso: { paso: 100, precioCada: 100 },
  },
  {
    id: 907,
    nombre: "Jamón crudo",
    precio: 3500,
    categoria: "fiambres",
    imagen: "img/jamon-crudo.webp",
    porPeso: { paso: 100, precioCada: 100 },
  },
  {
    id: 908,
    nombre: "Paleta",
    precio: 1500,
    categoria: "fiambres",
    imagen: "img/paleta.webp",
    porPeso: { paso: 100, precioCada: 100 },
  },
  {
    id: 909,
    nombre: "Queso cremoso / mantecoso",
    precio: 1500,
    categoria: "fiambres",
    imagen: "img/queso-cremoso-mantecoso.webp",
    porPeso: { paso: 100, precioCada: 100 },
  },
  {
    id: 910,
    nombre: "Queso para rallar",
    precio: 2000,
    categoria: "fiambres",
    imagen: "img/queso-para-rallar.webp",
    porPeso: { paso: 100, precioCada: 100 },
  },
  {
    id: 911,
    nombre: "Salchichas x6",
    precio: 1500,
    categoria: "fiambres",
    imagen: "img/salchichas-x6.webp",
  },

  // ---------- LÁCTEOS ----------
  {
    id: 1001,
    nombre: "Leche entera 1 L",
    precio: 3000,
    categoria: "lacteos",
    imagen: "img/leche-entera-1-l.webp",
  },
  {
    id: 1002,
    nombre: "Leche descremada 1 L",
    precio: 3200,
    categoria: "lacteos",
    imagen: "img/leche-descremada-1-l.webp",
  },
  {
    id: 1003,
    nombre: "Leche deslactosada 1 L",
    precio: 3500,
    categoria: "lacteos",
    imagen: "img/leche-deslactosada-1-l.webp",
  },
  {
    id: 1004,
    nombre: "Yogur bebible sachet 1 L",
    precio: 2800,
    categoria: "lacteos",
    imagen: "img/yogur-bebible-sachet-1-l.webp",
    variantes: ["Frutilla", "Vainilla", "Durazno"],
  },
  {
    id: 1005,
    nombre: "Yogur vaso 125 g",
    precio: 1000,
    categoria: "lacteos",
    imagen: "img/yogur-vaso-125-g.webp",
    variantes: ["Frutilla", "Vainilla"],
  },
  {
    id: 1006,
    nombre: "Yogur con cereales",
    precio: 1500,
    categoria: "lacteos",
    imagen: "img/yogur-con-cereales.webp",
    variantes: ["Frutilla", "Vainilla"],
  },
  {
    id: 1007,
    nombre: "Manteca 200 g",
    precio: 3000,
    categoria: "lacteos",
    imagen: "img/manteca-200-g.webp",
  },
  {
    id: 1008,
    nombre: "Manteca 100 g",
    precio: 2000,
    categoria: "lacteos",
    imagen: "img/manteca-100-g.webp",
  },
  {
    id: 1009,
    nombre: "Crema de leche 350 cc",
    precio: 4000,
    categoria: "lacteos",
    imagen: "img/crema-de-leche-350-cc.webp",
  },
  {
    id: 1010,
    nombre: "Crema de leche 200 cc",
    precio: 3000,
    categoria: "lacteos",
    imagen: "img/crema-de-leche-200-cc.webp",
  },
  {
    id: 1011,
    nombre: "Queso crema 500 g",
    precio: 4500,
    categoria: "lacteos",
    imagen: "img/queso-crema-500-g.webp",
  },
  {
    id: 1012,
    nombre: "Queso crema 200 g",
    precio: 2800,
    categoria: "lacteos",
    imagen: "img/queso-crema-200-g.webp",
  },

  // ---------- CONGELADOS ----------
  {
    id: 1101,
    nombre: "Hamburguesas 220 g x2",
    precio: 3000,
    categoria: "congelados",
    imagen: "img/hamburguesas-220-g-x2.webp",
  },
  {
    id: 1102,
    nombre: "Hamburguesas 160 g x2",
    precio: 2500,
    categoria: "congelados",
    imagen: "img/hamburguesas-160-g-x2.webp",
  },
  {
    id: 1103,
    nombre: "Pata muslo de pollo",
    precio: 4000,
    categoria: "congelados",
    imagen: "img/pata-muslo-de-pollo.webp",
    porPeso: { paso: 500, precioCada: 500 },
  },
  {
    id: 1104,
    nombre: "Pechuga de pollo",
    precio: 5500,
    categoria: "congelados",
    imagen: "img/pechuga-de-pollo.webp",
    porPeso: { paso: 500, precioCada: 500 },
  },
  {
    id: 1105,
    nombre: "Patitas de pollo 500 g",
    precio: 5000,
    categoria: "congelados",
    imagen: "img/patitas-de-pollo-500-g.webp",
  },

  // ---------- CHOCOLATES Y BOMBONES ----------
  {
    id: 1201,
    nombre: "Cofler grande",
    precio: 4000,
    categoria: "chocolates",
    imagen: "img/cofler-grande.webp",
    variantes: ["Almendras", "Bon o Bon", "Mixto", "Dulce de leche"],
  },
  {
    id: 1202,
    nombre: "Cofler chico",
    precio: 2000,
    categoria: "chocolates",
    imagen: "img/cofler-chico.webp",
    variantes: ["Almendras", "Bon o Bon", "Mixto", "Dulce de leche"],
  },
  {
    id: 1203,
    nombre: "Hamlet",
    precio: 2500,
    categoria: "chocolates",
    imagen: "img/hamlet.webp",
    variantes: ["Yogur frutilla", "Mixto", "Con maní"],
  },
  {
    id: 1204,
    nombre: "Cofler Block grande",
    precio: 8500,
    categoria: "chocolates",
    imagen: "img/cofler-block-grande.webp",
  },
  {
    id: 1205,
    nombre: "Cofler Block mediano",
    precio: 4500,
    categoria: "chocolates",
    imagen: "img/cofler-block-mediano.webp",
  },
  {
    id: 1206,
    nombre: "Cofler Block chico",
    precio: 2000,
    categoria: "chocolates",
    imagen: "img/cofler-block-chico.webp",
  },
  {
    id: 1207,
    nombre: "Bon o Bon",
    precio: 1000,
    categoria: "chocolates",
    imagen: "img/bon-o-bon.webp",
    variantes: ["Blanco", "Negro"],
  },
  {
    id: 1208,
    nombre: "Dos Corazones",
    precio: 1700,
    categoria: "chocolates",
    imagen: "img/dos-corazones.webp",
  },

  // ---------- ALFAJORES ----------
  {
    id: 1301,
    nombre: "Alfajor Águila triple",
    precio: 2500,
    categoria: "alfajores",
    imagen: "img/alfajor-aguila-triple.webp",
    variantes: ["Minitorta", "Coco", "Black"],
  },
  {
    id: 1302,
    nombre: "Alfajor Block triple",
    precio: 2500,
    categoria: "alfajores",
    imagen: "img/alfajor-block-triple.webp",
  },
  {
    id: 1303,
    nombre: "Alfajor Terrabusi triple",
    precio: 2500,
    categoria: "alfajores",
    imagen: "img/alfajor-terrabusi-triple.webp",
  },
  {
    id: 1304,
    nombre: "Alfajor Oreo triple",
    precio: 2500,
    categoria: "alfajores",
    imagen: "img/alfajor-oreo-triple.webp",
  },
  {
    id: 1305,
    nombre: "Alfajor Tatín triple",
    precio: 1800,
    categoria: "alfajores",
    imagen: "img/alfajor-tatin-triple.webp",
  },

  // ---------- GALLETAS ----------
  {
    id: 1401,
    nombre: "Oreo",
    precio: 3000,
    categoria: "galletas",
    imagen: "img/oreo.webp",
  },
  {
    id: 1402,
    nombre: "Oreo sin TACC",
    precio: 3500,
    categoria: "galletas",
    imagen: "img/oreo-sin-tacc.webp",
  },
  {
    id: 1403,
    nombre: "Pepitos",
    precio: 2500,
    categoria: "galletas",
    imagen: "img/pepitos.webp",
  },
  {
    id: 1404,
    nombre: "Merengadas",
    precio: 2000,
    categoria: "galletas",
    imagen: "img/merengadas.webp",
  },
  {
    id: 1405,
    nombre: "Surtidas Bagley",
    precio: 3500,
    categoria: "galletas",
    imagen: "img/surtidas-bagley.webp",
  },
  {
    id: 1406,
    nombre: "Surtidas Diversión",
    precio: 3000,
    categoria: "galletas",
    imagen: "img/surtidas-diversion.webp",
  },
  {
    id: 1407,
    nombre: "Traviata x3",
    precio: 2500,
    categoria: "galletas",
    imagen: "img/traviata-x3.webp",
  },
  {
    id: 1408,
    nombre: "Serranitas x3",
    precio: 2000,
    categoria: "galletas",
    imagen: "img/serranitas-x3.webp",
  },

  // ---------- GOLOSINAS VARIAS ----------
  {
    id: 1501,
    nombre: "Chicle Beldent",
    precio: 900,
    categoria: "varios",
    imagen: "img/chicle-beldent.webp",
  },
  {
    id: 1502,
    nombre: "Gomitas Mogul rollo",
    precio: 1000,
    categoria: "varios",
    imagen: "img/gomitas-mogul-rollo.webp",
  },
  {
    id: 1503,
    nombre: "Gomitas Mogul ositos",
    precio: 1500,
    categoria: "varios",
    imagen: "img/gomitas-mogul-ositos.webp",
  },
  {
    id: 1504,
    nombre: "Gomitas Yummy",
    precio: 500,
    categoria: "varios",
    imagen: "img/gomitas-yummy.webp",
  },

  // ---------- PAPAS FRITAS Y SNACKS ----------
  {
    id: 1601,
    nombre: "Lay's 80 g",
    precio: 6000,
    categoria: "papas",
    imagen: "img/lay-s-80-g.webp",
  },
  {
    id: 1602,
    nombre: "Lay's 35 g",
    precio: 3500,
    categoria: "papas",
    imagen: "img/lay-s-35-g.webp",
    variantes: ["Jamón serrano", "Crema y cebolla", "Kétchup", "Flamin' Hot"],
  },
  {
    id: 1603,
    nombre: "Doritos 77 g",
    precio: 6500,
    categoria: "papas",
    imagen: "img/doritos-77-g.webp",
  },
  {
    id: 1604,
    nombre: "Doritos 35 g",
    precio: 3500,
    categoria: "papas",
    imagen: "img/doritos-35-g.webp",
  },
  {
    id: 1605,
    nombre: "Pringles 120 g",
    precio: 5500,
    categoria: "papas",
    imagen: "img/pringles-120-g.webp",
    variantes: ["Clásicas", "Crema y cebolla", "Panceta"],
  },

  // ---------- MANÍ Y FRUTOS SECOS ----------
  {
    id: 1701,
    nombre: "Maní salado",
    precio: 1000,
    categoria: "mani",
    imagen: "img/mani-salado.webp",
    porPeso: { paso: 100, precioCada: 100 },
  },
  {
    id: 1702,
    nombre: "Maní con cáscara",
    precio: 800,
    categoria: "mani",
    imagen: "img/mani-con-cascara.webp",
    porPeso: { paso: 100, precioCada: 100 },
  },
  {
    id: 1703,
    nombre: "Maní saborizado",
    precio: 1500,
    categoria: "mani",
    imagen: "img/mani-saborizado.webp",
    variantes: ["Queso", "Panceta", "Pizza"],
    porPeso: { paso: 100, precioCada: 100 },
  },
];

// Categorías que se muestran SIN foto (Ley 26.687, publicidad de tabaco).
const CATEGORIAS_SIN_FOTO = ["cigarros", "tabaco"];

// El dibujito que aparece cuando falta la foto.
const DIBUJO_CATEGORIA = {
  ofertas: "🏷️",
  combos: "🎁",
  "bebidas-sin": "🥤",
  "bebidas-con": "🍺",
  comestibles: "🍝",
  limpieza: "🧴",
  pan: "🥖",
  masas: "🍕",
  fiambres: "🥓",
  lacteos: "🥛",
  congelados: "🧊",
  chocolates: "🍫",
  alfajores: "🍪",
  galletas: "🍪",
  varios: "🍬",
  papas: "🍟",
  mani: "🥜",
};

// Escribe un peso lindo: 500 → "500 g", 1500 → "1,5 kg", 1000 → "1 kg"
function textoPeso(gramos) {
  if (gramos >= 1000) return formatearPrecio(gramos / 1000) + " kg";
  return gramos + " g";
}

// Lo que sale en la tarjeta al lado del precio: "x 100 g", "el kg", "x 500 g"
function textoPrecioPeso(producto) {
  if (!producto.porPeso) return "";
  const cada = producto.porPeso.precioCada;
  return cada === 1000 ? " <small>el kg</small>" : ` <small>x ${textoPeso(cada)}</small>`;
}

// Cuánto vale cada "Agregar". Pan: $3000 el kg, de a 500 g → $1500.
function precioPorPaso(producto) {
  if (!producto.porPeso) return producto.precio;
  return (producto.precio * producto.porPeso.paso) / producto.porPeso.precioCada;
}

// Cómo se muestra la cantidad.
// Normal: "3 x"  |  Por peso: "300 g de" o "1,5 kg de"
function textoCantidad(item) {
  if (!item.paso) {
    return item.cantidad + " x";
  }
  const gramos = item.cantidad * item.paso;
  return textoPeso(gramos) + " de";
}

// El texto del botón de agregar.
function textoBotonAgregar(producto) {
  if (!producto.porPeso) return "Agregar";
  const paso = producto.porPeso.paso;
  return paso === 500 ? "Agregar ½ kg" : "Agregar " + textoPeso(paso);
}

// Pone los puntos de miles. 20000 → "20.000"
function formatearPrecio(numero) {
  return numero.toLocaleString("es-AR");
}

// Saca tildes y mayúsculas, para que el buscador encuentre "anana" o "Ananá".
function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

// El cuadrito de la foto (o el dibujito si no hay foto).
function htmlFoto(producto) {
  if (CATEGORIAS_SIN_FOTO.includes(producto.categoria)) return "";
  const dibujo = DIBUJO_CATEGORIA[producto.categoria] || "🛒";
  const respaldo = `<span class="foto-respaldo">${dibujo}</span>`;
  if (!producto.imagen) {
    return `<div class="foto-producto">${respaldo}</div>`;
  }
  return `<div class="foto-producto">
      <img src="${producto.imagen}" alt="${producto.nombre}" loading="lazy"
        onerror="this.replaceWith(this.nextElementSibling.content.cloneNode(true))">
      <template>${respaldo}</template>
    </div>`;
}

// Los botoncitos de sabores (solo si el producto tiene variantes).
// El primero arranca elegido.
function htmlVariantes(producto) {
  if (!producto.variantes) return "";
  const botones = producto.variantes
    .map(
      (v, i) =>
        `<button type="button" class="chip-variante${i === 0 ? " elegido" : ""}" data-valor="${v}">${v}</button>`,
    )
    .join("");
  return `<div class="variantes" role="group" aria-label="Elegí el sabor">${botones}</div>`;
}

// Arma la tarjeta de un producto.
function htmlTarjeta(producto) {
  return `
    <div class="tarjeta-producto">
      ${htmlFoto(producto)}
      <h3>${producto.nombre}</h3>
      <p class="precio">$${formatearPrecio(producto.precio)}${textoPrecioPeso(producto)}</p>
      ${htmlVariantes(producto)}
      <button class="btn-agregar-carrito" data-id="${producto.id}">${textoBotonAgregar(producto)}</button>
    </div>`;
}

// El carrito. Arranca vacío.
// Cada cosa queda así: { clave, id, variante, nombre, precio, cantidad, paso }
// "clave" junta el id y el sabor: la Coca Original y la Coca Zero van por separado.
let carrito = [];

document.addEventListener("DOMContentLoaded", function () {
  const pantallaInicio = document.getElementById("pantalla-inicio");
  const btnVolverGlobal = document.getElementById("btn-volver-global");

  const pantallas = {
    ofertas: document.getElementById("pantalla-ofertas"),
    combos: document.getElementById("pantalla-combos"),
    bebidasSinAlcohol: document.getElementById("pantalla-bebidas-sin"),
    bebidasConAlcohol: document.getElementById("pantalla-bebidas-con"),
    almacenComestibles: document.getElementById("pantalla-comestibles"),
    almacenLimpieza: document.getElementById("pantalla-limpieza"),
    cigarros: document.getElementById("pantalla-cigarros"),
    tabaco: document.getElementById("pantalla-tabaco"),
    panfacturas: document.getElementById("pantalla-pan"),
    masas: document.getElementById("pantalla-masas"),
    fiambres: document.getElementById("pantalla-fiambres"),
    lacteos: document.getElementById("pantalla-lacteos"),
    congelados: document.getElementById("pantalla-congelados"),
    chocolates: document.getElementById("pantalla-chocolates"),
    alfajores: document.getElementById("pantalla-alfajores"),
    galletas: document.getElementById("pantalla-galletas"),
    varios: document.getElementById("pantalla-varios"),
    papas: document.getElementById("pantalla-papas"),
    mani: document.getElementById("pantalla-mani"),
  };
  const todaslasPantallas = Object.values(pantallas);

  function abrirPantalla(pantallaDestino) {
    pantallaInicio.style.display = "none";
    todaslasPantallas.forEach((p) => (p.style.display = "none"));
    pantallaDestino.style.display = "block";
    btnVolverGlobal.style.display = "block";
    window.scrollTo(0, 0);
  }

  // Cada botón abre su pantalla.
  const botonesPantallas = {
    "btn-ofertas": pantallas.ofertas,
    "btn-combos": pantallas.combos,
    "btn-sin-alcohol": pantallas.bebidasSinAlcohol,
    "btn-con-alcohol": pantallas.bebidasConAlcohol,
    "btn-comestibles": pantallas.almacenComestibles,
    "btn-limpieza": pantallas.almacenLimpieza,
    "btn-cigarros": pantallas.cigarros,
    "btn-tabaco": pantallas.tabaco,
    "btn-pan": pantallas.panfacturas,
    "btn-masas": pantallas.masas,
    "btn-fiambres": pantallas.fiambres,
    "btn-lacteos": pantallas.lacteos,
    "btn-congelados": pantallas.congelados,
    "btn-chocolates": pantallas.chocolates,
    "btn-alfajores": pantallas.alfajores,
    "btn-galletas": pantallas.galletas,
    "btn-varios": pantallas.varios,
    "btn-papas": pantallas.papas,
    "btn-mani": pantallas.mani,
  };
  Object.entries(botonesPantallas).forEach(([idBoton, pantalla]) => {
    document
      .getElementById(idBoton)
      .addEventListener("click", () => abrirPantalla(pantalla));
  });

  btnVolverGlobal.addEventListener("click", function () {
    pantallaInicio.style.display = "block";
    todaslasPantallas.forEach((p) => (p.style.display = "none"));
    btnVolverGlobal.style.display = "none";
  });

  // Pone cada producto en la pantalla de su categoría.
  function cargarProductos() {
    productos.forEach(function (producto) {
      const contenedor = document.getElementById(
        "contenedor-" + producto.categoria,
      );
      if (contenedor) {
        contenedor.innerHTML += htmlTarjeta(producto);
      }
    });

    // Si una categoría todavía no tiene productos, avisamos.
    document.querySelectorAll('[id^="contenedor-"]').forEach((c) => {
      if (c.innerHTML.trim() === "") {
        c.outerHTML =
          '<p class="sin-productos">Pronto vamos a sumar productos acá.</p>';
      }
    });
  }

  cargarProductos();

  // =============================================
  //  EL BUSCADOR
  // =============================================
  const buscador = document.getElementById("buscador");
  const resultados = document.getElementById("resultados-busqueda");
  const navegacion = document.getElementById("navegacion-secciones");
  const listaCategorias = document.getElementById("lista-productos");

  buscador.addEventListener("input", function () {
    const texto = normalizar(buscador.value.trim());

    if (texto === "") {
      resultados.hidden = true;
      resultados.innerHTML = "";
      navegacion.hidden = false;
      listaCategorias.hidden = false;
      return;
    }

    const encontrados = productos.filter((p) => {
      const enDonde = [p.nombre, ...(p.variantes || [])].join(" ");
      return normalizar(enDonde).includes(texto);
    });

    navegacion.hidden = true;
    listaCategorias.hidden = true;
    resultados.hidden = false;

    if (encontrados.length === 0) {
      resultados.innerHTML =
        '<p class="sin-productos">No encontramos ese producto. Probá con otra palabra.</p>';
      return;
    }
    resultados.innerHTML =
      '<div class="grilla-productos">' +
      encontrados.map(htmlTarjeta).join("") +
      "</div>";
  });

  // =============================================
  //  EL CARRITO
  // =============================================

  // Suma un producto al carrito. Si ya estaba (mismo sabor), le sube la cantidad.
  function agregarAlCarrito(id, variante) {
    const producto = productos.find((p) => p.id === id);
    const clave = id + "|" + (variante || "");
    const yaEsta = carrito.find((item) => item.clave === clave);

    if (yaEsta) {
      yaEsta.cantidad = yaEsta.cantidad + 1;
    } else {
      carrito.push({
        clave: clave,
        id: producto.id,
        variante: variante || "",
        nombre: variante ? producto.nombre + " (" + variante + ")" : producto.nombre,
        precio: precioPorPaso(producto), // por peso: lo que vale cada paso
        cantidad: 1, // por peso: 1 = un paso (100 g, 1/2 kg, etc.)
        paso: producto.porPeso ? producto.porPeso.paso : 0,
      });
    }
    actualizarCarrito();
  }

  // Le resta 1. Si llega a 0, lo saca del carrito.
  function quitarDelCarrito(clave) {
    const item = carrito.find((item) => item.clave === clave);
    if (!item) return;

    item.cantidad = item.cantidad - 1;
    if (item.cantidad === 0) {
      carrito = carrito.filter((item) => item.clave !== clave);
    }
    actualizarCarrito();
  }

  // Suma todo lo que hay en el carrito.
  function calcularTotal() {
    let total = 0;
    carrito.forEach((item) => {
      total = total + item.precio * item.cantidad;
    });
    return total;
  }

  // Actualiza el total de abajo, el del carrito flotante y la lista de "Tu pedido".
  function actualizarCarrito() {
    const total = formatearPrecio(calcularTotal());
    document.getElementById("total-pedido").textContent = total;
    document.getElementById("total-flotante").textContent = total;

    const resumen = document.getElementById("resumen-pedido");
    if (carrito.length === 0) {
      resumen.innerHTML = "<h2>Tu pedido</h2><p>Todavía no agregaste nada.</p>";
      return;
    }

    let html = "<h2>Tu pedido</h2><ul>";
    carrito.forEach((item) => {
      html += `
        <li>
          <span>${textoCantidad(item)} ${item.nombre}</span>
          <strong>$${formatearPrecio(item.precio * item.cantidad)}</strong>
          <button class="btn-quitar" data-clave="${item.clave}" aria-label="Quitar uno">−</button>
          <button class="btn-sumar" data-clave="${item.clave}" aria-label="Sumar uno">+</button>
        </li>`;
    });
    html += "</ul>";
    resumen.innerHTML = html;
  }

  // Un solo "árbitro" que mira todos los clics de la página
  // y decide qué hacer según el botón que tocaron.
  document.addEventListener("click", function (evento) {
    const boton = evento.target.closest("button");
    if (!boton) return;

    // Elegir sabor: se marca ese y se desmarcan los otros de la misma tarjeta.
    if (boton.classList.contains("chip-variante")) {
      boton
        .closest(".variantes")
        .querySelectorAll(".chip-variante")
        .forEach((b) => b.classList.remove("elegido"));
      boton.classList.add("elegido");
      return;
    }

    if (boton.classList.contains("btn-agregar-carrito")) {
      const id = Number(boton.dataset.id);
      const elegido = boton
        .closest(".tarjeta-producto")
        .querySelector(".chip-variante.elegido");
      agregarAlCarrito(id, elegido ? elegido.dataset.valor : "");

      // Mostramos un "✓" un ratito para que la persona vea que se agregó
      const producto = productos.find((p) => p.id === id);
      boton.textContent = "✓ Agregado";
      setTimeout(() => (boton.textContent = textoBotonAgregar(producto)), 800);
      return;
    }

    if (boton.classList.contains("btn-sumar")) {
      const item = carrito.find((i) => i.clave === boton.dataset.clave);
      if (item) agregarAlCarrito(item.id, item.variante);
      return;
    }

    if (boton.classList.contains("btn-quitar")) {
      quitarDelCarrito(boton.dataset.clave);
    }
  });

  // =============================================
  //  MANDAR EL PEDIDO POR WHATSAPP
  // =============================================
  // Antes de llegar acá, el "arquero" de delivery.js ya revisó
  // el nombre, la dirección y el mínimo del delivery.
  document
    .getElementById("btn-whatsapp")
    .addEventListener("click", function () {
      if (carrito.length === 0) {
        alert("Tu pedido está vacío. Agregá algún producto primero.");
        return;
      }

      const nombre = document.getElementById("nombreCliente").value.trim();

      let mensaje = "¡Hola Kiosco El Panchito! Quiero hacer un pedido:\n\n";
      mensaje += "👤 A nombre de: " + nombre + "\n\n";

      carrito.forEach((item) => {
        mensaje +=
          "• " +
          textoCantidad(item) +
          " " +
          item.nombre +
          " ($" +
          formatearPrecio(item.precio * item.cantidad) +
          ")\n";
      });

      mensaje += "\n💰 *Total: $" + formatearPrecio(calcularTotal()) + "*\n";
      mensaje += textoEntrega(); // viene de delivery.js

      // CAMBIO: antes era wa.me. Ese link redirige y en el camino
      // rompe los emojis (salían como "?"). Esta dirección va directo.
      const link =
        "https://api.whatsapp.com/send?phone=" +
        NUMERO_WHATSAPP +
        "&text=" +
        encodeURIComponent(mensaje);
      window.open(link, "_blank");
    });

  actualizarCarrito(); // para que arranque mostrando "Todavía no agregaste nada"
});
