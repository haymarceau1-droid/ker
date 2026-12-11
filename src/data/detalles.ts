// Contenu éditorial des pages produit. Clé = nom du fichier image (slug).
export type Detalle = {
  historia: string;       // petit texte d'ambiance
  ingredientes: string[];
  maridaje?: string;      // slug d'un autre plat à servir avec
  veg?: boolean;
};

export const detalles: Record<string, Detalle> = {
  // — Galettes clásicas —
  'oeuf-fromage': {
    historia: 'La galette que tout le monde commande la première fois. Un œuf, du fromage, et la croûte croustillante du sarrasin: le test de toute bonne crêperie.',
    ingredientes: ['Galette de trigo sarraceno', 'Huevo de rancho', 'Emmental rallado', 'Mantequilla salada'],
    maridaje: 'bolee-cidre', veg: true,
  },
  complete: {
    historia: 'La reine des galettes en Bretagne comme en Île-de-France. Jamón, emmental, huevo estrellado al centro: se corta la yema y todo se une.',
    ingredientes: ['Galette de trigo sarraceno', 'Jamón cocido', 'Emmental', 'Huevo estrellado', 'Mantequilla salada'],
    maridaje: 'bolee-cidre',
  },
  vegetarienne: {
    historia: 'Espinacas cremosas y tomate asado lento: la galette que convence incluso a los más carnívoros.',
    ingredientes: ['Galette de trigo sarraceno', 'Espinacas a la crema', 'Champiñones', 'Tomate asado', 'Emmental'],
    maridaje: 'limonada', veg: true,
  },
  'galette-saucisse': {
    historia: 'La galette de los mercados franceses: salchicha a la parrilla enrollada, con cebolla confitada y un toque de mostaza antigua.',
    ingredientes: ['Galette de trigo sarraceno', 'Salchicha a la parrilla', 'Cebolla confitada', 'Mostaza antigua'],
    maridaje: 'cerveza',
  },
  forestiere: {
    historia: 'Sotobosque en un plato: champiñones salteados con tocino, crema y perejil, bajo una capa de emmental gratinado.',
    ingredientes: ['Galette de trigo sarraceno', 'Champiñones', 'Tocino', 'Crema', 'Emmental', 'Perejil fresco'],
    maridaje: 'bolee-cidre',
  },
  'chevre-miel': {
    historia: 'Dulce, salada, crujiente. El queso de cabra se funde sobre la plancha, la miel lo envuelve y la nuez rompe el bocado.',
    ingredientes: ['Galette de trigo sarraceno', 'Queso de cabra', 'Miel', 'Nuez', 'Ensalada verde'],
    maridaje: 'kir-normand', veg: true,
  },
  saumon: {
    historia: 'La más elegante de la carta: salmón ahumado, crema al limón y eneldo sobre un lecho de espinacas tibias.',
    ingredientes: ['Galette de trigo sarraceno', 'Salmón ahumado', 'Crema al limón', 'Eneldo', 'Espinacas'],
    maridaje: 'limonada',
  },

  // — Galettes norteñas —
  poblana: {
    historia: 'Las rajas poblanas a la crema que se comen en cualquier casa regia, enrolladas en una galette de sarraceno con queso Oaxaca que se estira.',
    ingredientes: ['Galette de trigo sarraceno', 'Rajas de chile poblano', 'Crema', 'Elote', 'Queso Oaxaca'],
    maridaje: 'agua-fresca', veg: true,
  },
  regia: {
    historia: 'El desayuno de Monterrey convertido en galette. La favorita de Ana: machacado con huevo, pico de gallo fresco y queso asadero fundido.',
    ingredientes: ['Galette de trigo sarraceno', 'Machacado', 'Huevo', 'Pico de gallo', 'Queso asadero'],
    maridaje: 'cafe-de-olla',
  },
  fundidora: {
    historia: 'Bautizada con el parque de la esquina. Chorizo, papas doradas, queso fundido y jalapeños para quien busca algo con carácter.',
    ingredientes: ['Galette de trigo sarraceno', 'Chorizo', 'Papas salteadas', 'Queso fundido', 'Jalapeños'],
    maridaje: 'cerveza',
  },
  arrachera: {
    historia: 'Nuestra galette más generosa. La arrachera se asa a la parrilla, se acompaña de cebolla caramelizada, queso Chihuahua y guacamole.',
    ingredientes: ['Galette de trigo sarraceno', 'Arrachera a la parrilla', 'Cebolla caramelizada', 'Queso Chihuahua', 'Guacamole'],
    maridaje: 'cerveza',
  },

  // — Desayunos —
  'le-matin': {
    historia: 'Para empezar el fin de semana con calma: una crepa mantequilla-azúcar recién hecha y un café de olla humeante.',
    ingredientes: ['Crepa de trigo', 'Mantequilla salada', 'Azúcar', 'Café de olla'],
    maridaje: 'chocolat', veg: true,
  },
  'le-parisien': {
    historia: "El desayuno de bistró: nuestra galette L'Œuf-Fromage con un café o un jugo de naranja recién exprimido.",
    ingredientes: ["Galette L'Œuf-Fromage", 'Café o jugo de naranja'],
    maridaje: 'caramel', veg: true,
  },
  'le-regio': {
    historia: 'El desayuno completo del fin de semana: La Regia, jugo de naranja y café. Para los que se levantan con hambre.',
    ingredientes: ['Galette La Regia', 'Jugo de naranja', 'Café'],
    maridaje: 'beurre-sucre',
  },

  // — Crepas dulces —
  'beurre-sucre': {
    historia: 'El gran clásico. Nada más que mantequilla salada y azúcar sobre una crepa caliente: el sabor de las ferias francesas.',
    ingredientes: ['Crepa de trigo', 'Mantequilla salada', 'Azúcar'],
    maridaje: 'cafe-au-lait', veg: true,
  },
  'citron-sucre': {
    historia: 'Limón exprimido en el último momento sobre la crepa caliente, con un velo de azúcar. Ligera y refrescante.',
    ingredientes: ['Crepa de trigo', 'Limón recién exprimido', 'Azúcar'],
    maridaje: 'te', veg: true,
  },
  chocolat: {
    historia: 'Chocolate amargo derretido en casa, sin atajos, que se escurre por los pliegues de la crepa.',
    ingredientes: ['Crepa de trigo', 'Salsa de chocolate amargo hecha en casa'],
    maridaje: 'espresso', veg: true,
  },
  caramel: {
    historia: 'Nuestro caramelo de mantequilla salada se cocina cada mañana. Es la crepa más pedida después de las 18:00.',
    ingredientes: ['Crepa de trigo', 'Caramelo casero de mantequilla salada'],
    maridaje: 'cafe-au-lait', veg: true,
  },
  'cajeta-nuez': {
    historia: 'El encuentro de Francia y Nuevo León: cajeta de leche de cabra y nuez pecana tostada sobre una crepa de trigo.',
    ingredientes: ['Crepa de trigo', 'Cajeta', 'Nuez pecana'],
    maridaje: 'cafe-de-olla', veg: true,
  },
  'nutella-banane': {
    historia: 'La favorita de los niños, y de muchos adultos que no lo admiten. Nutella tibia y plátano fresco.',
    ingredientes: ['Crepa de trigo', 'Nutella', 'Plátano fresco'],
    maridaje: 'chocolate-caliente', veg: true,
  },
  fresas: {
    historia: 'Fresas frescas y crema batida a mano. Sencilla, fresca, perfecta en tarde de calor.',
    ingredientes: ['Crepa de trigo', 'Fresas', 'Crema batida'],
    maridaje: 'limonada', veg: true,
  },
  glorias: {
    historia: 'Un guiño a Linares: la crema de glorias, esa golosina de leche quemada y nuez, enrollada en una crepa.',
    ingredientes: ['Crepa de trigo', 'Crema de glorias de Linares', 'Nuez pecana'],
    maridaje: 'cafe-de-olla', veg: true,
  },
  normande: {
    historia: 'Un viaje a Normandía: manzana caramelizada en mantequilla, caramelo salado y una bola de helado de vainilla que se derrite poco a poco.',
    ingredientes: ['Crepa de trigo', 'Manzana caramelizada', 'Caramelo salado', 'Helado de vainilla'],
    maridaje: 'bolee-cidre', veg: true,
  },
  suzette: {
    historia: 'El show de la casa. Mantequilla de naranja, flameada al Grand Marnier en tu mesa. Pide la Suzette y mira las llamas.',
    ingredientes: ['Crepa de trigo', 'Mantequilla de naranja', 'Grand Marnier', 'Azúcar'],
    maridaje: 'espresso', veg: true,
  },

  // — Bebidas —
  espresso: {
    historia: 'Café de altura de Veracruz o Chiapas, molido al momento. Corto e intenso, o alargado en un americano.',
    ingredientes: ['Café de Veracruz o Chiapas'],
    maridaje: 'chocolat', veg: true,
  },
  'cafe-de-olla': {
    historia: 'El de la abuela de Ana: canela y piloncillo, cocido lentamente. Se sirve en jarro de barro.',
    ingredientes: ['Café', 'Canela', 'Piloncillo'],
    maridaje: 'cajeta-nuez', veg: true,
  },
  'cafe-au-lait': {
    historia: 'Un gran tazón de café con leche caliente, a la francesa. Para mojar la crepa, si se quiere.',
    ingredientes: ['Café', 'Leche caliente'],
    maridaje: 'beurre-sucre', veg: true,
  },
  te: {
    historia: 'Una selección de tés e infusiones elegida por la casa. Pregunta cuál toca hoy.',
    ingredientes: ['Té o infusión de la selección de la casa'],
    maridaje: 'citron-sucre', veg: true,
  },
  'chocolate-caliente': {
    historia: 'Chocolate amargo derretido en leche, espeso, como en las salas de té parisinas.',
    ingredientes: ['Chocolate amargo', 'Leche'],
    maridaje: 'nutella-banane', veg: true,
  },
  'agua-fresca': {
    historia: 'La bebida de todos los días en Monterrey. Jamaica, horchata o fruta de temporada: cambia según el día.',
    ingredientes: ['Jamaica, horchata o fruta de temporada', 'Agua', 'Azúcar'],
    maridaje: 'poblana', veg: true,
  },
  'agua-mineral': {
    historia: 'Agua con gas bien fría, con una rodaja de limón: la compañera ligera de cualquier galette.',
    ingredientes: ['Agua mineral con gas', 'Limón', 'Hielo'],
    maridaje: 'complete', veg: true,
  },
  'cola-artesanal': {
    historia: 'Una cola en botella de vidrio, servida con hielo y una rodaja de limón. Para los que no se resisten a un refresco con la galette.',
    ingredientes: ['Refresco de cola', 'Limón', 'Hielo'],
    maridaje: 'galette-saucisse', veg: true,
  },
  'soda-toronja': {
    historia: 'Toronja rosa y agua mineral con una ramita de romero: una paloma sin alcohol, amarga y fresca.',
    ingredientes: ['Toronja rosa', 'Agua mineral', 'Romero', 'Hielo'],
    maridaje: 'chevre-miel', veg: true,
  },
  'soda-italiana': {
    historia: 'Frutos rojos, menta y burbujas: la soda más colorida de la carta, ideal con una crepa dulce.',
    ingredientes: ['Frambuesa', 'Mora azul', 'Menta', 'Agua mineral', 'Hielo'],
    maridaje: 'fresas', veg: true,
  },
  limonada: {
    historia: 'Limón exprimido, hielo y hojas de menta fresca, hecha en casa. Perfecta con una galette.',
    ingredientes: ['Limón', 'Menta fresca', 'Azúcar', 'Hielo'],
    maridaje: 'vegetarienne', veg: true,
  },
  'jugo-naranja': {
    historia: 'Naranjas exprimidas al pedirlo: nada de concentrado.',
    ingredientes: ['Naranja'],
    maridaje: 'le-parisien', veg: true,
  },
  'bolee-cidre': {
    historia: 'La tradición bretona y normanda: sidra artesanal servida en tazón de cerámica, como se bebe en Francia con las galettes.',
    ingredientes: ['Sidra artesanal'],
    maridaje: 'complete',
  },
  cerveza: {
    historia: 'Una cerveza de una cervecería de Nuevo León: lo local en tu mesa, junto a una galette norteña.',
    ingredientes: ['Cerveza artesanal de Nuevo León'],
    maridaje: 'fundidora', veg: true,
  },
  'kir-normand': {
    historia: 'El aperitivo de la casa: sidra fría con un chorrito de crema de cassis. Burbujeante, afrutado, ligero.',
    ingredientes: ['Sidra', 'Crema de cassis'],
    maridaje: 'chevre-miel', veg: true,
  },

  // — Menús —
  'menu-del-dia': {
    historia: 'De martes a viernes al mediodía: una galette clásica, una crepa mantequilla-azúcar y un agua fresca. Entrada, plato y postre.',
    ingredientes: ['Galette clásica (excepto La Saumon)', 'Crepa mantequilla-azúcar', 'Agua fresca del día'],
  },
  'antes-concierto': {
    historia: 'Cenar bien antes del show en el Auditorio. Una galette a elegir y una cerveza o una bolée de sidra, sin prisas.',
    ingredientes: ['Galette a elegir (excepto La Arrachera)', 'Cerveza o bolée de sidra'],
  },
  'petit-mousse': {
    historia: 'Para los pequeños marineros menores de 10 años: galette de jamón y queso, crepa de chocolate y un jugo.',
    ingredientes: ['Galette jamón-queso', 'Crepa de chocolate', 'Jugo'],
  },
};
