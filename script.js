/* =========================================================
   LA CUCA DEL MAIPO — script.js
   Los precios vienen de la carta oficial en PDF que enviaste.
   EDITAR: actualiza precios y platos aquí cuando cambie la carta;
   el resto del sitio se genera automáticamente desde estos datos.
   ========================================================= */

// -----------------------------------------
// 1. DATOS DEL MENU
//    type: 'cards' (con foto, para platos) o 'list' (solo precio, para tragos/vinos)
// -----------------------------------------
const MENU_DATA = {

  tablas: {
    type: 'cards',
    items: [
      { title: 'Tabla Cuca', price: '$25.000', img: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=800&auto=format&fit=crop', desc: 'Carne, longaniza, prietas, arrollado y papas fritas.' },
      { title: 'Tabla Rena', price: '$25.000', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop', desc: 'Camarones, pollo, champiñón, pimentón y papas corte americano.' },
      { title: 'Tabla del Huerto', price: '$19.000', img: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?q=80&w=800&auto=format&fit=crop', desc: 'Queso, salame, aceitunas, maní, pistacho y pickle.' },
      { title: 'Tabla Mixta', price: '$26.000', img: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?q=80&w=800&auto=format&fit=crop', desc: 'Camarones, champiñones y carne salteada con papas fritas.' },
      { title: 'Tabla Frita', price: '$19.000', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop', desc: '4 empanadas de queso, 7 nuggets y papas fritas.' },
      { title: 'Tabla Carne / Queso', price: '$26.000', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop', desc: 'Longaniza, prieta y carne con salame, queso, aceitunas, maní y pickles.' },
      { title: 'Chorrillana', price: '$20.900', img: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?q=80&w=800&auto=format&fit=crop', desc: 'Papas fritas, carne, cebolla y huevo.' },
      { title: 'Entremés', price: '$7.000', img: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?q=80&w=800&auto=format&fit=crop', desc: 'Queso, salame y aceitunas.' },
      { title: 'Pollo Krispy', price: '$18.500', img: 'https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=800&auto=format&fit=crop', desc: 'En cama de papas fritas y trilogía de salsas.' },
      { title: 'Papas Fritas con Salsa de Champiñón', price: '$21.000', img: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?q=80&w=800&auto=format&fit=crop', desc: 'Porción para compartir.' },
      { title: 'Pollo al Pil Pil', price: '$8.900', img: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?q=80&w=800&auto=format&fit=crop', desc: 'Salteado al estilo pil pil.' },
      { title: 'Porción de Nuggets (8 unid.)', price: '$5.900', img: 'https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=800&auto=format&fit=crop', desc: '' },
      { title: 'Empanadas de Queso (5 unid.)', price: '$5.500', img: 'https://images.unsplash.com/photo-1625944230945-1b7dd3b949ab?q=80&w=800&auto=format&fit=crop', desc: '' },
      { title: 'Papas Fritas Individual', price: '$4.500', img: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?q=80&w=800&auto=format&fit=crop', desc: '' },
    ],
  },

  parrilla: {
    type: 'cards',
    items: [
      { title: 'Parrillada Especial', price: '$58.000', img: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=800&auto=format&fit=crop', desc: 'Selección de carnes a las brasas para compartir.' },
      { title: 'Parrillada Premium', price: '$80.000', img: 'https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=800&auto=format&fit=crop', desc: 'Los mejores cortes de la parrilla.' },
      { title: 'Parrillada Corriente', price: '$50.000', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop', desc: 'Ideal para compartir en grupo.' },
      { title: 'Filete (400 grs)', price: '$20.900', img: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=800&auto=format&fit=crop', desc: '' },
      { title: 'Lomo (400 grs)', price: '$18.900', img: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=800&auto=format&fit=crop', desc: '' },
      { title: 'Entrecot (500 grs)', price: '$23.900', img: 'https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=800&auto=format&fit=crop', desc: '' },
      { title: 'Asado de Tira (500 grs)', price: '$23.900', img: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=800&auto=format&fit=crop', desc: '' },
      { title: 'Brasero Punta Picana (1 kilo)', price: '$49.000', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop', desc: 'Para compartir.' },
      { title: 'Brasero Arrachero', price: '$49.000', img: 'https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=800&auto=format&fit=crop', desc: 'Para compartir.' },
      { title: 'Entraña', price: '$23.900', img: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=800&auto=format&fit=crop', desc: '' },
      { title: 'Pernil', price: '$14.500', img: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=800&auto=format&fit=crop', desc: '' },
      { title: 'Costillar', price: '$12.900', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop', desc: '' },
      { title: 'Filete de Pollo', price: '$9.900', img: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?q=80&w=800&auto=format&fit=crop', desc: '' },
      { title: 'Carne Mechada', price: '$10.900', img: 'https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=800&auto=format&fit=crop', desc: '' },
      { title: 'Porción Chuletas', price: '$10.900', img: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=800&auto=format&fit=crop', desc: '' },
      { title: 'Porción de Prietas', price: '$9.900', img: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=800&auto=format&fit=crop', desc: '' },
      { title: 'Porción de Longaniza', price: '$9.900', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop', desc: '' },
      { title: 'Porción Chunchules', price: '$9.900', img: 'https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=800&auto=format&fit=crop', desc: '' },
      { title: 'Porción Ubres', price: '$9.900', img: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=800&auto=format&fit=crop', desc: '' },
      { title: 'Mollejas', price: '$10.900', img: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=800&auto=format&fit=crop', desc: '' },
    ],
  },

  pescados: {
    type: 'cards',
    items: [
      { title: 'Pastel de Jaivas (2 personas)', price: '$18.900', img: 'https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?q=80&w=800&auto=format&fit=crop', desc: 'Para compartir.' },
      { title: 'Ostión Parmesano (6 unid.)', price: '$12.900', img: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?q=80&w=800&auto=format&fit=crop', desc: '' },
      { title: 'Jardín de Locos', price: '$22.000', img: 'https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?q=80&w=800&auto=format&fit=crop', desc: '' },
      { title: 'Reineta', price: '$11.500', img: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?q=80&w=800&auto=format&fit=crop', desc: '' },
      { title: 'Camarón al Pil Pil', price: '$9.900', img: 'https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?q=80&w=800&auto=format&fit=crop', desc: '' },
    ],
  },

  pastas: {
    type: 'cards',
    items: [
      { title: 'Lasagna', price: '$12.900', img: 'https://images.unsplash.com/photo-1619895092538-128341789043?q=80&w=800&auto=format&fit=crop', desc: 'Elige tu salsa: champiñón, boloñesa, pesto, espinaca, alfredo o camarón.' },
      { title: 'Ravioli', price: '$9.900', img: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?q=80&w=800&auto=format&fit=crop', desc: 'Elige tu salsa: champiñón, boloñesa, pesto, espinaca, alfredo o camarón.' },
      { title: 'Fetuccini', price: '$9.900', img: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?q=80&w=800&auto=format&fit=crop', desc: 'Elige tu salsa: champiñón, boloñesa, pesto, espinaca, alfredo o camarón.' },
    ],
    note: 'Salsas disponibles: Champiñón $5.900 · Boloñesa $5.900 · Al Pesto $5.400 · Espinaca $5.900 · Alfredo $5.900 · Camarón $6.900',
  },

  ensaladas: {
    type: 'list',
    groups: [
      { title: 'Ensaladas', rows: [
        ['Ensalada Surtida (unidad)', '$4.500'],
        ['Ensalada Chilena (unidad)', '$4.900'],
        ['Ensalada Palta (unidad)', '$5.900'],
        ['Ensalada Palmito (unidad)', '$6.500'],
        ['Ensalada Palmito Palta (unidad)', '$6.900'],
        ['Vegetariano', '$10.000'],
        ['Palta Reina', '$9.900'],
        ['Ensalada Choclo', '$5.900'],
        ['Ensalada Tomate', '$4.900'],
        ['Agregado Palta', '$2.900'],
        ['Agregado Palmito', '$2.900'],
      ]},
    ],
  },

  acompanamientos: {
    type: 'list',
    groups: [
      { title: 'Acompañamientos', rows: [
        ['Arroz', '$4.500'],
        ['Papas Fritas', '$4.500'],
        ['Papas Cocidas', '$4.500'],
        ['Puré', '$4.500'],
        ['Puré Picante', '$4.700'],
        ['Papas Salteadas', '$4.900'],
        ['Papas Provensal', '$4.900'],
        ['Papas Mayo', '$4.500'],
        ['Papas Rústicas', '$4.900'],
        ['Agregado a lo Pobre', '$6.000'],
        ['Salsa Champiñón', '$6.900'],
        ['Salsa Camarón', '$9.900'],
        ['Choclo a la Crema', '$6.900'],
      ]},
    ],
  },

  postres: {
    type: 'cards',
    items: [
      { title: 'Copa de Helado', price: '$4.900', img: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=800&auto=format&fit=crop', desc: '' },
      { title: 'Banana Split', price: '$7.500', img: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=800&auto=format&fit=crop', desc: '' },
      { title: 'Panqueques Rellenos', price: '$5.500', img: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=800&auto=format&fit=crop', desc: '' },
      { title: 'Panqueque Celestino', price: '$6.500', img: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=800&auto=format&fit=crop', desc: '' },
      { title: 'Pie de Limón', price: '$4.900', img: 'https://images.unsplash.com/photo-1519915028121-7d3463d5b1ff?q=80&w=800&auto=format&fit=crop', desc: '' },
      { title: 'Tarta de Frutas', price: '$4.900', img: 'https://images.unsplash.com/photo-1519915028121-7d3463d5b1ff?q=80&w=800&auto=format&fit=crop', desc: '' },
    ],
    note: 'También disponibles: Café Helado, Duraznos y Papayas al Jugo, Piñas, Castañas, Marrón Glacé, Porción de Torta, Porción de Crema y Porción de Helado — todos desde $2.000. En cafetería: té, café, capuccino y leche con chocolate desde $2.000.',
  },

  tragos: {
    type: 'list',
    groups: [
      { title: 'Aperitivos y Cócteles', rows: [
        ['Pisco Sour', '$4.500'],
        ['Mango Sour', '$4.500'],
        ['Catedral Sour', '$9.000'],
        ['Amareto Sour', '$4.500'],
        ['Whisky Sour', '$4.500'],
        ['Whisky Sour Catedral', '$9.000'],
        ['Vaina', '$4.500'],
        ['Vaina Catedral', '$9.000'],
        ['Tropical Gin', '$8.000'],
        ['Baileys', '$6.500'],
        ['Aperol', '$6.500'],
        ['Tequila Margarita', '$5.500'],
        ['Tequila Sunrise', '$5.500'],
        ['Daiquiri Sabores', '$6.000'],
        ['Mojito Tradicional', '$6.500'],
        ['Mojito Sabores', '$7.500'],
        ['Caipiriña', '$6.000'],
        ['Caipiroska', '$6.000'],
        ['Clavo Oxidado JW Rojo', '$9.000'],
        ['Clavo Oxidado JW Negro', '$11.000'],
        ['Old Fashion', '$8.000'],
        ['Tom Collins', '$6.000'],
        ['John Collins', '$6.000'],
        ['Piña Colada', '$6.500'],
        ['Fernet Nacional', '$5.000'],
        ['Fernet Branca', '$7.500'],
        ['Manzanilla / Menta', '$5.000'],
        ['Kir Royal', '$6.000'],
        ['Ramazzotti', '$7.000'],
      ]},
    ],
  },

  vinos: {
    type: 'list',
    groups: [
      { title: 'Viña Concha y Toro', rows: [
        ['Marqués de Casa Concha', '$30.000'],
        ['C.S. Casillero', '$15.000'],
        ['Merlot Casillero 350cc', '$8.000'],
      ]},
      { title: 'Viña Misiones de Rengo', rows: [
        ['C.S. Misiones Varietal', '$8.000'],
        ['C.S. Misiones Reserva', '$15.000'],
        ['C.S. Misiones Cuvée', '$20.000'],
        ['Misiones Botellín 187cc', '$5.000'],
        ['Misiones Reserva 375cc', '$8.000'],
      ]},
      { title: 'Viña Valdivieso', rows: [
        ['Caballo Loco', '$60.000'],
        ['Valley', '$15.000'],
        ['Winemaker Varietal', '$8.500'],
        ['Single Vineyard C.S.', '$30.000'],
        ['Single Lot', '$15.000'],
      ]},
      { title: 'Viña Espaldares del Maipo', rows: [
        ['Doce Piernas Ed. Especial C.S.', '$16.000'],
        ['Latitud Sur Reserva C.S.', '$8.500'],
        ['Latitud Sur Reserva Carmenère', '$8.500'],
        ['Latitud Sur Reserva Merlot', '$8.500'],
      ]},
      { title: 'Viña Santa Rita', rows: [
        ['C.S. Casa Real', '$30.000'],
        ['Casa Real 375cc', '$16.000'],
        ['C.S. Medalla Real', '$15.000'],
        ['Medalla Real 350cc', '$8.000'],
        ['120 Reserva Especial', '$12.000'],
        ['C.S. 120 Tres Medallas 700cc', '$8.000'],
        ['C.S. 120 Tres Medallas 350cc', '$5.000'],
        ['Cabernario', '$16.000'],
        ['Carmen Reserva', '$15.000'],
        ['Carmen Gran Reserva', '$20.000'],
        ['Carmen Vintage Blend', '$23.000'],
        ['Carmen Discovery', '$25.000'],
        ['Carmen Medalla Real Gold', '$25.000'],
        ['Late Harvest', '$16.000'],
      ]},
      { title: 'Viña Miguel Torres', rows: [
        ['C.S. Santa Digna Gran Reserva', '$25.000'],
        ['C.S. M. Torres Gran Reserva', '$30.000'],
        ['Sangre de Toro', '$30.000'],
        ['Las Mulas Reserva', '$16.000'],
        ['Loco de Piedra', '$16.000'],
        ['Santa Digna 375cc', '$14.000'],
        ['Botellín Santa Digna 187cc', '$5.500'],
      ]},
      { title: 'Otros', rows: [
        ['Oveja Negra', '$15.000'],
        ['Toro de Piedra', '$30.000'],
        ['La Joya', '$30.000'],
        ['Castillo Molina Gran Reserva', '$20.000'],
        ['Cosecha Tarapacá', '$8.500'],
      ]},
    ],
  },

  licores: {
    type: 'list',
    groups: [
      { title: 'Piscos', rows: [
        ['Alto 35', '$5.500'],
        ['Alto Reserva', '$7.500'],
        ['Mistral 35', '$6.000'],
        ['Mistral Añejado', '$7.000'],
        ['Mistral Nobel', '$7.500'],
        ['Brujas de Salamanca', '$7.000'],
        ['Brujas Reserva', '$8.000'],
        ['1733', '$5.000'],
        ['Pisco 3R 35°', '$5.000'],
        ['Pisco 3R 40°', '$6.500'],
      ]},
      { title: 'Ron', rows: [
        ['Pampero Aniversario', '$7.500'],
        ['Havana Añejo Especial', '$6.500'],
        ['Havana Añejo Reserva', '$8.500'],
      ]},
      { title: 'Gin', rows: [
        ['Beefeater', '$8.000'],
        ['Tanqueray', '$8.000'],
        ['Bombay', '$8.000'],
        ["Hendrick's (trago)", '$9.500'],
        ["Hendrick's (botella)", '$85.000'],
      ]},
      { title: 'Whisky', rows: [
        ['Ballantines 6 Años', '$7.500'],
        ['Chivas Regal 12 Años', '$8.500'],
        ['Jack Daniels', '$8.500'],
        ['Jack Honey', '$8.500'],
        ['Jack Apple', '$8.500'],
        ['Jack Fire', '$8.500'],
        ['JW Rojo', '$7.500'],
        ['JW Negro', '$8.500'],
        ['JW Doble Black', '$9.500'],
        ["Buchanan's", '$8.500'],
      ]},
      { title: 'Vodka', rows: [
        ['Absolut Blue', '$8.000'],
        ['Stolich', '$8.000'],
      ]},
    ],
  },

  cervezas: {
    type: 'list',
    groups: [
      { title: 'Cervezas', rows: [
        ['Corona', '$3.900'],
        ['Kunstman', '$4.900'],
        ['Royal', '$3.900'],
        ['Budweiser', '$3.900'],
        ['Heineken', '$3.900'],
        ['Austral', '$4.900'],
        ['Limón Michelada', '$2.000'],
        ['Cerveza Artesanal', '$4.900'],
        ['Cerveza Kross', '$4.900'],
        ['Cusqueña en Lata', '$3.000'],
        ['Heineken Lata', '$3.000'],
        ['Stella Artois Lata', '$3.000'],
        ['Shop', '$4.500'],
      ]},
      { title: 'Bebidas', rows: [
        ['Bebida Personal', '$2.500'],
        ['Agua Mineral Personal', '$2.500'],
        ['Jugo Natural', '$3.500'],
        ['Limonadas', '$3.900'],
        ['Energética', '$4.500'],
        ['Bebida en Lata', '$2.500'],
      ]},
    ],
  },

  promociones: {
    type: 'list',
    groups: [
      { title: 'Botella + 4 Bebidas', rows: [
        ['Pisco 3R de 35° + 4 bebidas', '$45.000'],
        ['Pisco 3R de 40° + 4 bebidas', '$50.000'],
        ['Alto 35 / 750cc + 4 bebidas', '$49.000'],
        ['Mistral Nobel / 750cc + 4 bebidas', '$65.000'],
        ['Mistral 35 / 750cc + 4 bebidas', '$55.000'],
        ['Mistral Añejado 40 / 750cc + 4 bebidas', '$60.000'],
        ['Brujas Especial / 700cc + 4 bebidas', '$55.000'],
        ['Brujas Reserva / 700cc + 4 bebidas', '$65.000'],
        ['Havana Dorado + 4 bebidas', '$55.000'],
        ['Havana Extra Añejo + 4 bebidas', '$70.000'],
        ['Baileys', '$60.000'],
        ['Johnnie Rojo + 4 bebidas', '$60.000'],
        ['Johnnie Negro + 4 bebidas', '$75.000'],
        ['Johnnie Doble Black + 4 bebidas', '$90.000'],
        ['Jack Daniels + 4 bebidas', '$75.000'],
        ['Jack Honey + 4 bebidas', '$75.000'],
        ['Chivas 12 Años + 4 bebidas', '$75.000'],
        ['Chivas 15 Años + 4 bebidas', '$130.000'],
        ["Buchanan's + 4 bebidas", '$85.000'],
        ['Espumante Valdivieso 750cc', '$18.000'],
      ]},
    ],
  },
};

// -----------------------------------------
// 2. OPINIONES DE EJEMPLO (EDITAR AQUI)
//    Reemplaza por opiniones reales de tus clientes cuando quieras.
// -----------------------------------------
const REVIEWS_DATA = [
  { name: 'Grupo de amigos', stars: 5, comment: 'La parrillada rindió para todos y la música en vivo nos hizo quedarnos hasta tarde. Volvemos seguro.' },
  { name: 'Celebración familiar', stars: 4, comment: 'Buen ambiente y carnes bien cocinadas. El local se llena rápido los fines de semana, conviene reservar.' },
  { name: 'Cena de cumpleaños', stars: 5, comment: 'Nos atendieron muy bien y el show en vivo le dio otro nivel a la noche.' },
  { name: 'Salida de oficina', stars: 4, comment: 'Buena opción para grupos grandes. Las tablas para compartir son abundantes.' },
  { name: 'Pareja de visita', stars: 5, comment: 'El ambiente de quincho con música en vivo se siente auténtico. Excelente para una noche larga.' },
  { name: 'Reunión de fin de semana', stars: 4, comment: 'Pedimos la parrillada especial y sobró comida. Buena relación precio-cantidad.' },
];

// -----------------------------------------
// 3. NAVBAR: fondo al hacer scroll + menú móvil
// -----------------------------------------
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  toggleBackToTop();
});

navToggle?.addEventListener('click', () => {
  navbar.classList.toggle('nav-open');
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => navbar.classList.remove('nav-open'));
});

// -----------------------------------------
// 4. VOLVER ARRIBA
// -----------------------------------------
const backToTop = document.getElementById('backToTop');
function toggleBackToTop() {
  backToTop.classList.toggle('show', window.scrollY > 500);
}
backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// -----------------------------------------
// 5. REVEAL ON SCROLL (fade in)
// -----------------------------------------
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealEls.forEach((el) => revealObserver.observe(el));

// -----------------------------------------
// 6. MENU: tabs + render de tarjetas o listas de precios
// -----------------------------------------
const menuTabs = document.getElementById('menuTabs');
const menuGrid = document.getElementById('menuGrid');

function renderMenu(cat) {
  const data = MENU_DATA[cat];
  if (!data) { menuGrid.innerHTML = ''; return; }

  if (data.type === 'cards') {
    menuGrid.className = 'menu-grid';
    const cardsHtml = data.items
      .map(
        (item) => `
        <div class="menu-card">
          <img src="${item.img}" alt="${item.title}" loading="lazy">
          <div class="menu-card-body">
            <div class="menu-card-top">
              <h4>${item.title}</h4>
              <span class="menu-price">${item.price}</span>
            </div>
            ${item.desc ? `<p>${item.desc}</p>` : ''}
          </div>
        </div>`
      )
      .join('');
    const noteHtml = data.note ? `<p class="menu-note">${data.note}</p>` : '';
    menuGrid.innerHTML = cardsHtml + noteHtml;
  } else {
    menuGrid.className = 'menu-list';
    menuGrid.innerHTML = data.groups
      .map(
        (group) => `
        <div class="menu-list-group">
          <h4 class="menu-list-group-title">${group.title}</h4>
          <div class="menu-list-rows">
            ${group.rows
              .map(
                ([name, price]) => `
              <div class="menu-list-row">
                <span class="name">${name}</span>
                <span class="price">${price}</span>
              </div>`
              )
              .join('')}
          </div>
        </div>`
      )
      .join('');
  }
}

menuTabs?.addEventListener('click', (e) => {
  const btn = e.target.closest('.menu-tab');
  if (!btn) return;
  menuTabs.querySelectorAll('.menu-tab').forEach((t) => t.classList.remove('active'));
  btn.classList.add('active');
  renderMenu(btn.dataset.cat);
});

renderMenu('tablas');

// -----------------------------------------
// 7. CARRUSEL DE OPINIONES
// -----------------------------------------
const reviewsTrack = document.getElementById('reviewsTrack');
const reviewDotsWrap = document.getElementById('reviewDots');
let currentReview = 0;

function renderReviews() {
  reviewsTrack.innerHTML = REVIEWS_DATA.map(
    (r, i) => `
    <div class="review-card${i === 0 ? ' active' : ''}" data-index="${i}">
      <div class="review-stars">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</div>
      <p class="review-comment">“${r.comment}”</p>
      <p class="review-name">— ${r.name}</p>
    </div>`
  ).join('');

  reviewDotsWrap.innerHTML = REVIEWS_DATA.map(
    (_, i) => `<button data-index="${i}" class="${i === 0 ? 'active' : ''}" aria-label="Ir a opinión ${i + 1}"></button>`
  ).join('');
}

function goToReview(index) {
  const cards = reviewsTrack.querySelectorAll('.review-card');
  const dots = reviewDotsWrap.querySelectorAll('button');
  currentReview = (index + REVIEWS_DATA.length) % REVIEWS_DATA.length;
  cards.forEach((c) => c.classList.toggle('active', +c.dataset.index === currentReview));
  dots.forEach((d) => d.classList.toggle('active', +d.dataset.index === currentReview));
}

renderReviews();

document.getElementById('prevReview')?.addEventListener('click', () => goToReview(currentReview - 1));
document.getElementById('nextReview')?.addEventListener('click', () => goToReview(currentReview + 1));
reviewDotsWrap?.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (btn) goToReview(+btn.dataset.index);
});

// autoplay del carrusel
let reviewAutoplay = setInterval(() => goToReview(currentReview + 1), 6000);
document.querySelector('.reviews-carousel')?.addEventListener('mouseenter', () => clearInterval(reviewAutoplay));
document.querySelector('.reviews-carousel')?.addEventListener('mouseleave', () => {
  reviewAutoplay = setInterval(() => goToReview(currentReview + 1), 6000);
});

// -----------------------------------------
// 8. FORMULARIO DE RESERVAS: validación
// -----------------------------------------
const reservaForm = document.getElementById('reservaForm');
const formSuccess = document.getElementById('formSuccess');

reservaForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;

  reservaForm.querySelectorAll('.form-group').forEach((group) => {
    const input = group.querySelector('input, textarea');
    if (!input || !input.hasAttribute('required')) return;

    const value = input.value.trim();
    let fieldValid = value.length > 0;

    if (input.type === 'email' && fieldValid) {
      fieldValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }
    if (input.type === 'tel' && fieldValid) {
      fieldValid = value.replace(/\D/g, '').length >= 8;
    }
    if (input.type === 'number' && fieldValid) {
      fieldValid = Number(value) > 0;
    }

    group.classList.toggle('invalid', !fieldValid);
    if (!fieldValid) valid = false;
  });

  if (!valid) {
    formSuccess.classList.remove('show');
    return;
  }

  // EDITAR: aquí puedes conectar con tu backend, EmailJS,
  // Google Sheets, o enviar los datos por WhatsApp.
  formSuccess.classList.add('show');
  reservaForm.reset();

  setTimeout(() => formSuccess.classList.remove('show'), 6000);
});

// quita el estado de error apenas el usuario corrige el campo
reservaForm?.querySelectorAll('input, textarea').forEach((el) => {
  el.addEventListener('input', () => el.closest('.form-group')?.classList.remove('invalid'));
});

// -----------------------------------------
// 9. AÑO DEL FOOTER
// -----------------------------------------
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
