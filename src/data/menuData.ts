export type MenuCategory = 'entradas' | 'principales' | 'postres';

export interface DishOptionGroup {
  label: string;
  choices: string[];
}

export interface MenuDish {
  id: string;
  name: string;
  category: MenuCategory;
  categoryLabel: string;
  priceMxn: number | null;
  priceDisplay?: string;
  choicePricesMxn?: Record<string, number | null>;
  priceNote?: string;
  weightLabel: string;
  description: string;
  includes?: string;
  image?: string;
  imageAlt?: string;
  video?: string;
  illustrationType?: 'lasagna' | 'spaghetti' | 'wings' | 'apple_salad' | 'bread_drinks';
  optionGroups?: DishOptionGroup[];
  featured?: boolean;
}

export interface PriceSummaryRow {
  group: 'Platos fuertes y pastas' | 'Postres y panadería';
  dishName: string;
  weight: string;
  priceText: string;
}

export const MENU_DISHES: MenuDish[] = [
  // Entradas, Ensaladas y Pastas
  {
    id: 'ensalada-cesar',
    name: 'Ensalada César Clásica',
    category: 'entradas',
    categoryLabel: 'Entradas',
    priceMxn: 190,
    weightLabel: 'Presentación clásica',
    description:
      'Ensalada César clásica preparada con lechuga romana crujiente, aderezo tradicional, crutones dorados y queso parmesano.',
    includes: 'Aderezo César aparte',
    image: './assets/aistudio/Green_salad_on_wooden_table_754e8e4e_2K_a5fb69f7.jpg',
    imageAlt: 'Ensalada César fresca en refractario de vidrio sobre mesa de madera',
    optionGroups: [
      {
        label: 'Presentación',
        choices: ['Clásica con crutones y parmesano', 'Aderezo aparte'],
      },
    ],
  },
  {
    id: 'fettuccine-alfredo',
    name: 'Fettuccine Alfredo y 4 Quesos',
    category: 'entradas',
    categoryLabel: 'Pastas y Lasaña',
    priceMxn: 290,
    weightLabel: '1 kg',
    description:
      'Cremoso, elaborado con queso parmesano fresco y mantequilla, con opción a preparación estilo Espagueti a los 4 quesos con tocino.',
    includes: 'Incluye porción de queso extra',
    image: './assets/aistudio/Cazuela_cremosa_aislada_4b0ed8cf_2K_ab7ca52d.jpg',
    imageAlt: 'Pasta cremosa Alfredo y 4 quesos horneada en refractario de vidrio',
    optionGroups: [
      {
        label: 'Variante de pasta',
        choices: ['Fettuccine Alfredo clásico', 'Espagueti a los 4 quesos'],
      },
    ],
  },
  {
    id: 'lasana',
    name: 'Lasaña Artesanal al Horno',
    category: 'entradas',
    categoryLabel: 'Pastas y Lasaña',
    priceMxn: 330,
    weightLabel: '1 kg',
    description:
      'Capas generosas de pasta horneada con salsa de tomate casera, carne sazonada y mezcla de quesos gratinados al dorado.',
    includes: 'Porción de queso extra',
    image: './assets/aistudio/Casserole_on_wooden_table_b1064bb4_2K_9fdb59da.jpg',
    imageAlt: 'Lasaña artesanal horneada en refractario de vidrio con queso gratinado dorado',
    video: './assets/aistudio/lasa_a_248f6360.mp4',
    illustrationType: 'lasagna',
    optionGroups: [
      {
        label: 'Estilo',
        choices: ['Boloñesa tradicional', 'Mixta con jamón y queso'],
      },
    ],
  },
  {
    id: 'espagueti-rojo',
    name: 'Espagueti Rojo / Boloñesa',
    category: 'entradas',
    categoryLabel: 'Pastas y Lasaña',
    priceMxn: 250,
    priceDisplay: '$250 / $270 MXN',
    choicePricesMxn: {
      'Rojo clásico de tomate': 250,
      'Boloñesa con carne molida': 270,
    },
    priceNote: 'Rojo $250 MXN · Boloñesa $270 MXN',
    weightLabel: '1 kg',
    description:
      'Salsa casera de tomate rostizado o ragú tradicional con carne molida sazonada con especias festivas.',
    includes: 'Incluye porción de queso extra',
    image: './assets/aistudio/espagueti_rojo_con_queso_amarillo_59293_600.jpg_2cdd08db_2K_42e88ad8.jpg',
    imageAlt: 'Espagueti rojo con queso parmesano rallado y hierbas frescas en plato oscuro',
    video: './assets/aistudio/espaguet_db180976.mp4',
    illustrationType: 'spaghetti',
    optionGroups: [
      {
        label: 'Salsa',
        choices: ['Rojo clásico de tomate', 'Boloñesa con carne molida'],
      },
    ],
  },

  // Platos Principales
  {
    id: 'pavo-horneado-tocino',
    name: 'Pavo Horneado Cubierto de Tocino',
    category: 'principales',
    categoryLabel: 'Platos Principales',
    priceMxn: 2560,
    weightLabel: '8 kg',
    featured: true,
    description:
      'Pavo entero horneado al punto jugoso, envuelto en láminas de tocino ahumado dorado. Personalizable en cinco estilos festivos.',
    includes: 'Incluye guarnición y salsa extra',
    image: './assets/aistudio/Pavo_rostizado_envuelto_en_tocino_55cdc06e_2K_9e78c67f.jpg',
    imageAlt: 'Pavo rostizado entero cubierto con tiras doradas de tocino en charola',
    optionGroups: [
      {
        label: 'Estilo de preparación',
        choices: [
          'Con tocino',
          'Enchilado',
          'Tradicional',
          'A la mantequilla y finas hierbas',
          'Agridulce',
        ],
      },
    ],
  },
  {
    id: 'pavo-tradicional-relleno',
    name: 'Pavo Horneado Tradicional Relleno',
    category: 'principales',
    categoryLabel: 'Platos Principales',
    priceMxn: 2560,
    weightLabel: '8 kg',
    description:
      'Preparación clásica horneada con relleno navideño de piñones, frutos de temporada, cerezas, manzana y aceitunas en su jugo.',
    includes: 'Incluye guarnición y salsa extra',
    image: './assets/aistudio/Roast_chicken_with_cherries_and_21e1a4ae_2K_23703615.jpg',
    imageAlt: 'Pavo horneado tradicional adornado con cerezas, manzanas y relleno festivo',
    optionGroups: [
      {
        label: 'Estilo de preparación',
        choices: [
          'Tradicional',
          'A la mantequilla y finas hierbas',
          'Agridulce',
          'Enchilado',
          'Con tocino',
        ],
      },
    ],
  },
  {
    id: 'lomo-adobado',
    name: 'Lomo Adobado / Al Horno',
    category: 'principales',
    categoryLabel: 'Platos Principales',
    priceMxn: 1400,
    weightLabel: '4 kg de cerdo',
    featured: true,
    description:
      'Lomo de cerdo tierno horneado lentamente y decorado con rodajas de piña, cerezas y cítricos en glaseado brillante.',
    includes: 'Incluye guarnición y salsa extra',
    image: './assets/aistudio/Glazed_ham_with_pineapple_garnish_b6502349_2K_7228d7d3.jpg',
    imageAlt: 'Lomo de cerdo glaseado al horno decorado con piña, cerezas y limón',
    video: './assets/aistudio/lomo_b1a9be88.mp4',
    optionGroups: [
      {
        label: 'Opción de sabor',
        choices: [
          'Piña agridulce',
          'Morita',
          'Tamarindo',
          'A las finas hierbas',
          'Tradicional al horno',
        ],
      },
    ],
  },
  {
    id: 'lomo-relleno-rollos',
    name: 'Lomo Relleno en Rollos Horneados',
    category: 'principales',
    categoryLabel: 'Platos Principales',
    priceMxn: 1400,
    weightLabel: '4 kg de cerdo',
    description:
      'Piezas de lomo relleno horneadas en salsa navideña especiada, coronadas con piña, ciruela pasa y cerezas.',
    includes: 'Incluye guarnición y salsa extra',
    image: './assets/aistudio/Rollos_de_carne_horneados_0ca854db_2K_527ca359.jpg',
    imageAlt: 'Rollos de lomo relleno horneados con piña y cerezas en salsa festiva',
    video: './assets/aistudio/lomo_b1a9be88.mp4',
    optionGroups: [
      {
        label: 'Opción de sabor',
        choices: [
          'Tradicional al horno',
          'Piña agridulce',
          'Morita',
          'Tamarindo',
          'A las finas hierbas',
        ],
      },
    ],
  },
  {
    id: 'pierna-cerdo',
    name: 'Pierna de Cerdo (Horneada / Mechada)',
    category: 'principales',
    categoryLabel: 'Platos Principales',
    priceMxn: 1890,
    weightLabel: '7 kg · Estilo casero premium',
    featured: true,
    description:
      'Pieza completa de 7 kg horneada en casa con corona crujiente de tocino, frutos secos y jugo concentrado de especias.',
    includes: 'Incluye guarnición y salsa extra',
    image: './assets/aistudio/Meat_dish_on_wooden_table_d75968ae_2K_efce6871.jpg',
    imageAlt: 'Pierna de cerdo horneada estilo casero premium cubierta de tocino crujiente',
    optionGroups: [
      {
        label: 'Estilo',
        choices: [
          'Horneada tradicional',
          'Mechada con especias',
          'Adobada',
          'Enchilada',
        ],
      },
    ],
  },
  {
    id: 'costillas-bbq',
    name: 'Costillas BBQ',
    category: 'principales',
    categoryLabel: 'Platos Principales',
    priceMxn: 1380,
    weightLabel: '4 kg de cerdo',
    description:
      'Costillas de cerdo caramelizadas al horno acompañadas de bastones frescos de verduras y salsa a elegir con intensidad graduable.',
    includes: 'Incluye guarnición y salsa extra',
    image: './assets/aistudio/Ensalada_fresca_en_plato_c22c29a5_2K_4354cab6.jpg',
    imageAlt: 'Porciones glaseadas en salsa BBQ rodeadas de verduras frescas y limón',
    optionGroups: [
      {
        label: 'Adobo',
        choices: [
          'BBQ clásica',
          'BBQ dulce',
          'Mango-habanero',
          'Chipotle ahumado',
          'Bourbon BBQ',
        ],
      },
      {
        label: 'Nivel de picor',
        choices: ['Suave', 'Medio', 'Picante'],
      },
    ],
  },
  {
    id: 'alitas-bbq',
    name: 'Alitas BBQ (Pollo)',
    category: 'principales',
    categoryLabel: 'Platos Principales',
    priceMxn: 720,
    weightLabel: '3 kg',
    description:
      'Crujientes por fuera y jugosas por dentro, bañadas en tu salsa favorita con nivel de picor totalmente personalizado.',
    includes: 'Incluye guarnición y salsa extra',
    image: './assets/aistudio/Ensalada_fresca_en_plato_f85cf67d_2K_91f21e37.jpg',
    imageAlt: 'Alitas de pollo glaseadas con salsa acompañadas de bastones de apio, zanahoria, pepino y limón',
    illustrationType: 'wings',
    optionGroups: [
      {
        label: 'Salsa',
        choices: [
          'BBQ',
          'Tamarindo',
          'Búfalo',
          'Mango habanero',
          'Limón-pepper',
          'Miel-chipotle',
        ],
      },
      {
        label: 'Nivel de picor',
        choices: ['Suave', 'Medio', 'Picante', 'Extra hot'],
      },
    ],
  },

  // Postres, Bebidas y Complementos
  {
    id: 'ensalada-manzana',
    name: 'Ensalada de Manzana Navideña',
    category: 'postres',
    categoryLabel: 'Postres y Complementos',
    priceMxn: 150,
    weightLabel: '~0.8 kg · 2 porciones',
    description:
      'Clásico postre navideño preparado con manzana fresca, crema dulce, nuez troceada, pasas y un delicado toque de vainilla.',
    image: './assets/aistudio/Crear_imagen_formato_diecis_is_n__ed10af30_2K_de1b8ad5.jpg',
    imageAlt: 'Tazón de ensalada de manzana navideña con crema, piña, nuez, pasas y cerezas',
    video: './assets/aistudio/ensalada_de_m_a762bfec.mp4',
    illustrationType: 'apple_salad',
    optionGroups: [
      {
        label: 'Toque especial',
        choices: ['Receta clásica con nuez y pasas', 'Sin pasas'],
      },
    ],
  },
  {
    id: 'gelatinas-festivas',
    name: 'Gelatinas Festivas',
    category: 'postres',
    categoryLabel: 'Postres y Panadería',
    priceMxn: 250,
    weightLabel: '1 pieza (rosca o molde grande)',
    description:
      'Gelatina artesanal bicolor de frutos rojos con base cremosa de tres leches, presentación brillante ideal para la mesa de postres.',
    image: './assets/aistudio/Red_gelatin_dessert_isolated_dd68fbc1_2K_63950ccd.jpg',
    imageAlt: 'Gelatina festiva bicolor roja y blanca sobre blonda dorada',
    video: './assets/aistudio/gelatina_f152ab12.mp4',
    optionGroups: [
      {
        label: 'Sabor',
        choices: ['Frutos rojos con crema', 'Mosaico navideño'],
      },
    ],
  },
  {
    id: 'pasteles-navidenos',
    name: 'Pasteles Decorados de Temporada',
    category: 'postres',
    categoryLabel: 'Postres y Panadería',
    priceMxn: 330,
    weightLabel: '1 pieza (mediano / ~1.2–1.5 kg)',
    description:
      'Pasteles esponjosos cubiertos en crema suave de chocolate, rosetones artesanales, fresas frescas y lluvia de nuez tostada.',
    image: './assets/aistudio/Pasteles_de_chocolate_decorados___0fbc1be4_2K_8c119283.jpg',
    imageAlt: 'Pasteles decorados con crema, fresas frescas y nuez picada',
    optionGroups: [
      {
        label: 'Decoración',
        choices: ['Crema de café con fresas y nuez', 'Ganache de chocolate y fresas'],
      },
    ],
  },
  {
    id: 'pan-y-bebidas',
    name: 'Pan Artesanal y Bebidas de Temporada',
    category: 'postres',
    categoryLabel: 'Postres y Panadería',
    priceMxn: 12,
    priceDisplay: '$12 / $20 MXN',
    choicePricesMxn: {
      'Pan chico / individual (1 pieza)': 12,
      'Pan grande / especialidad (1 pieza)': 20,
      'Ponche navideño tradicional (litro)': null,
    },
    priceNote: 'Pan chico $12 MXN · Pan grande / especialidad $20 MXN',
    weightLabel: '1 pieza',
    description:
      'Acompaña tu cena con pan chico individual o pan grande de especialidad recién horneado, junto con ponche navideño tradicional.',
    image: './assets/aistudio/Create_image_from_reference_a2c7f9b6_2K_374c1d2f.jpg',
    imageAlt: 'Baguettes de pan artesanal recién horneadas de corteza dorada y rústica',
    illustrationType: 'bread_drinks',
    optionGroups: [
      {
        label: 'Presentación',
        choices: [
          'Pan chico / individual (1 pieza)',
          'Pan grande / especialidad (1 pieza)',
          'Ponche navideño tradicional (litro)',
        ],
      },
    ],
  },
];

export const EXTRACTED_PRICE_ROWS: PriceSummaryRow[] = [
  { group: 'Platos fuertes y pastas', dishName: 'Pavo horneado / asado', weight: '8 kg', priceText: '$2,560 MXN' },
  { group: 'Platos fuertes y pastas', dishName: 'Pierna de cerdo (horneada / mechada)', weight: '7 kg', priceText: '$1,890 MXN' },
  { group: 'Platos fuertes y pastas', dishName: 'Costillas BBQ', weight: '4 kg', priceText: '$1,380 MXN' },
  { group: 'Platos fuertes y pastas', dishName: 'Lomo adobado / al horno', weight: '4 kg', priceText: '$1,400 MXN' },
  { group: 'Platos fuertes y pastas', dishName: 'Alitas BBQ', weight: '3 kg', priceText: '$720 MXN' },
  { group: 'Platos fuertes y pastas', dishName: 'Lasaña', weight: '1 kg', priceText: '$330 MXN' },
  { group: 'Platos fuertes y pastas', dishName: 'Fettuccine Alfredo', weight: '1 kg', priceText: '$290 MXN' },
  { group: 'Platos fuertes y pastas', dishName: 'Espagueti rojo / boloñesa', weight: '1 kg', priceText: '$250 / $270 MXN' },
  { group: 'Platos fuertes y pastas', dishName: 'Ensalada César clásica', weight: 'Lechuga romana, aderezo, crutones y parmesano', priceText: '$190 MXN' },
  { group: 'Platos fuertes y pastas', dishName: 'Ensalada de manzana', weight: '~0.8 kg', priceText: '$150 MXN' },
  { group: 'Postres y panadería', dishName: 'Pasteles', weight: '1 pieza (mediano / ~1.2–1.5 kg)', priceText: '$330 MXN' },
  { group: 'Postres y panadería', dishName: 'Gelatinas', weight: '1 pieza (rosca o molde grande)', priceText: '$250 MXN' },
  { group: 'Postres y panadería', dishName: 'Pan (chico / individual)', weight: '1 pieza', priceText: '$12 MXN' },
  { group: 'Postres y panadería', dishName: 'Pan (grande / especialidad)', weight: '1 pieza', priceText: '$20 MXN' },
];

export const SERVICE_INFO = {
  brandName: 'Banquetes Castillo',
  seasonTitle: 'Menú Navideño · Navidad 2026 & Año Nuevo 2027',
  whatsappNumber: '5217221626229',
  whatsappDisplay: '+52 722 162 6229',
  address:
    'Av. Benito Juárez número 8, esquina con Av. 5 de Febrero, Santa Cruz Atizapán, Estado de México.',
  deliveryNote:
    'Costo adicional según la zona de entrega dentro de Toluca y alrededores, o recolección en punto acordado sin costo.',
  customizationNote:
    'Personalización en picor y sazón, pan chico ($12 MXN) o grande de especialidad ($20 MXN) y servicio a domicilio.',
  deadlines: {
    christmas: 'Pedidos para Navidad: hasta el 20 de diciembre',
    newYear: 'Pedidos para Año Nuevo: hasta el 27 de diciembre',
  },
  paymentMethods: [
    'Anticipo del 50% para apartar fecha y elaboración',
    'Transferencia bancaria (SPEI) o depósito',
    'Liquidación en efectivo o transferencia al recoger o recibir',
  ],
};
