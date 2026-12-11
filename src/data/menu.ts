export type Dish = { name: string; price: number; desc: string; img?: string; slug?: string };
export type Category = {
  id: string;
  title: string;
  eyebrow: string;
  note?: string;
  dark?: boolean;
  tone?: 'cream' | 'blush';
  items: Dish[];
};

const p = (slug: string) => `/images/platos/${slug}.jpg`;

const raw: Category[] = [
  {
    id: 'galettes-clasicas',
    title: 'Galettes clásicas',
    eyebrow: 'Saladas · trigo sarraceno',
    note: 'Sin gluten*. Masa de sarraceno, mantequilla salada y huevo de rancho.',
    items: [
      { name: "L'Œuf-Fromage", price: 115, desc: 'Huevo estrellado y emmental rallado', img: p('oeuf-fromage') },
      { name: 'La Complète', price: 145, desc: 'Jamón, emmental y huevo estrellado', img: p('complete') },
      { name: 'La Végétarienne', price: 145, desc: 'Espinacas a la crema, champiñones, tomate asado y emmental', img: p('vegetarienne') },
      { name: 'La Galette-Saucisse', price: 155, desc: 'Salchicha a la parrilla, cebolla confitada y mostaza antigua', img: p('galette-saucisse') },
      { name: 'La Forestière', price: 159, desc: 'Champiñones, tocino, crema, emmental y perejil', img: p('forestiere') },
      { name: 'La Chèvre-Miel', price: 165, desc: 'Queso de cabra, miel, nuez y ensalada verde', img: p('chevre-miel') },
      { name: 'La Saumon', price: 189, desc: 'Salmón ahumado, crema al limón, eneldo y espinacas', img: p('saumon') },
    ],
  },
  {
    id: 'galettes-nortenas',
    title: 'Galettes norteñas',
    eyebrow: 'El toque de Ana',
    note: 'Francia se encuentra con Nuevo León: sabores regios sobre galette de sarraceno.',
    dark: true,
    items: [
      { name: 'La Poblana', price: 155, desc: 'Rajas de chile poblano a la crema, elote y queso Oaxaca', img: p('poblana') },
      { name: 'La Regia', price: 159, desc: 'Machacado con huevo, pico de gallo y queso asadero', img: p('regia') },
      { name: 'La Fundidora', price: 169, desc: 'Chorizo, papas salteadas, queso fundido y jalapeños', img: p('fundidora') },
      { name: 'La Arrachera', price: 215, desc: 'Arrachera a la parrilla, cebolla caramelizada, queso Chihuahua y guacamole', img: p('arrachera') },
    ],
  },
  {
    id: 'desayunos',
    title: 'Desayunos',
    eyebrow: 'Sábado y domingo · 9:00 – 13:00',
    tone: 'blush',
    items: [
      { name: 'Le Matin', price: 99, desc: 'Crepa mantequilla-azúcar + café de olla', img: p('le-matin') },
      { name: 'Le Parisien', price: 135, desc: "Galette L'Œuf-Fromage + café o jugo de naranja", img: p('le-parisien') },
      { name: 'Le Regio', price: 185, desc: 'Galette La Regia + jugo de naranja + café', img: p('le-regio') },
    ],
  },
  {
    id: 'crepas-dulces',
    title: 'Crepas dulces',
    eyebrow: 'Trigo · hechas al momento',
    note: 'Extra bola de helado o crema chantilly: $25',
    items: [
      { name: 'Beurre-Sucre', price: 79, desc: 'Mantequilla salada y azúcar: el gran clásico', img: p('beurre-sucre') },
      { name: 'Citron-Sucre', price: 85, desc: 'Limón recién exprimido y azúcar', img: p('citron-sucre') },
      { name: 'Chocolat maison', price: 99, desc: 'Salsa de chocolate amargo hecha en casa', img: p('chocolat') },
      { name: 'Caramel beurre salé', price: 105, desc: 'Caramelo casero de mantequilla salada', img: p('caramel') },
      { name: 'Cajeta-Nuez', price: 115, desc: 'Cajeta y nuez pecana', img: p('cajeta-nuez') },
      { name: 'Nutella-Banane', price: 119, desc: 'Nutella y plátano fresco', img: p('nutella-banane') },
      { name: 'Fresas con Crema', price: 119, desc: 'Fresas y crema batida', img: p('fresas') },
      { name: 'La Glorias', price: 125, desc: 'Crema de glorias de Linares y nuez pecana', img: p('glorias') },
      { name: 'La Normande', price: 139, desc: 'Manzana caramelizada, caramelo salado y helado de vainilla', img: p('normande') },
      { name: 'La Suzette', price: 145, desc: 'Mantequilla de naranja, flameada al Grand Marnier en tu mesa', img: p('suzette') },
    ],
  },
  {
    id: 'bebidas',
    title: 'Bebidas',
    eyebrow: 'Café · sodas · sidra · aguas frescas',
    tone: 'blush',
    items: [
      { name: 'Espresso / Americano', price: 45, desc: 'Café de Veracruz o de Chiapas', img: p('espresso') },
      { name: 'Café de olla', price: 50, desc: 'Canela y piloncillo', img: p('cafe-de-olla') },
      { name: 'Café au lait', price: 60, desc: 'Gran tazón, a la francesa', img: p('cafe-au-lait') },
      { name: 'Té e infusiones', price: 45, desc: 'Selección de la casa', img: p('te') },
      { name: 'Chocolate caliente', price: 65, desc: 'Chocolate amargo, a la francesa', img: p('chocolate-caliente') },
      { name: 'Agua fresca del día', price: 45, desc: 'Jamaica, horchata o fruta de temporada', img: p('agua-fresca') },
      { name: 'Limonada con menta', price: 55, desc: 'Hecha en casa', img: p('limonada') },
      { name: 'Jugo de naranja', price: 55, desc: 'Recién exprimido', img: p('jugo-naranja') },
      { name: 'Agua mineral con limón', price: 50, desc: 'Agua con gas bien fría, limón y hielo', img: p('agua-mineral') },
      { name: 'Cola artesanal', price: 60, desc: 'Refresco de cola en botella de vidrio, con hielo y limón', img: p('cola-artesanal') },
      { name: 'Soda de toronja', price: 65, desc: 'Toronja rosa, agua mineral y romero', img: p('soda-toronja') },
      { name: 'Soda italiana de frutos rojos', price: 75, desc: 'Frambuesa, mora azul, menta y burbujas', img: p('soda-italiana') },
      { name: 'Bolée de cidre', price: 95, desc: 'Sidra artesanal, servida en tazón', img: p('bolee-cidre') },
      { name: 'Cerveza artesanal', price: 85, desc: 'Cervecería de Nuevo León', img: p('cerveza') },
      { name: 'Kir normand', price: 110, desc: 'Sidra y crema de cassis', img: p('kir-normand') },
    ],
  },
  {
    id: 'menus',
    title: 'Menús',
    eyebrow: 'Para cada ocasión',
    items: [
      { name: 'Menú del día', price: 199, desc: 'Mar – Vie al mediodía: galette clásica (excepto La Saumon) + crepa mantequilla-azúcar + agua fresca', img: p('menu-del-dia') },
      { name: 'Antes del concierto', price: 229, desc: 'Galette a elegir (excepto La Arrachera) + cerveza o bolée de sidra', img: p('antes-concierto') },
      { name: 'Petit mousse', price: 119, desc: 'Menores de 10 años: galette jamón-queso + crepa de chocolate + jugo', img: p('petit-mousse') },
    ],
  },
];

// Chaque plat reçoit un slug (= nom du fichier image) pour sa page produit.
export const categories: Category[] = raw.map((c) => ({
  ...c,
  items: c.items.map((d) => ({ ...d, slug: d.img!.split('/').pop()!.replace('.jpg', '') })),
}));

export const dishHref = (slug: string) => `/carta/${slug}`;

export const favoritos = [
  { name: 'La Complète', price: 145, desc: 'Jamón, emmental y huevo estrellado sobre galette de sarraceno.', img: p('complete'), href: '/carta/complete' },
  { name: 'La Regia', price: 159, desc: 'Machacado con huevo, pico de gallo y queso asadero.', img: p('regia'), tag: 'La favorita de Ana', href: '/carta/regia' },
  { name: 'Caramel beurre salé', price: 105, desc: 'Caramelo casero de mantequilla salada. La más pedida después de las 18:00.', img: p('caramel'), href: '/carta/caramel' },
  { name: 'La Normande', price: 139, desc: 'Manzana caramelizada, caramelo salado y helado de vainilla.', img: p('normande'), href: '/carta/normande' },
];

export const info = {
  address: 'Av. Francisco I. Madero, Col. Obrera, Monterrey, N.L.',
  metro: 'Línea 1 · Estación Parque Fundidora',
  whatsapp: '528100000000',
  whatsappLabel: '+52 81 0000 0000',
  email: 'hola@ker.mx',
  instagram: '@ker.mty',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Parque+Fundidora+Monterrey',
};

export const money = (n: number) => `$${n}`;
