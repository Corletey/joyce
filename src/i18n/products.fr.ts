import type { ProductText } from './products.en.ts';

export const products: Record<string, ProductText> = {
  'adega-velha-6-anos': {
    summary: 'Eau-de-vie de vin portugaise, vieillie six ans en fût de chêne.',
    taste: 'Fruits secs, chêne grillé et vanille, avec une longue finale chaude.',
    serve: 'Pure, après le repas.',
    options: {
      bottle: 'Bouteille',
    },
  },
  alvaro: {
    summary: 'Une boisson maltée, fruitée et pétillante, sans alcool.',
    taste: 'Un fruit vif et un malt léger, pas trop sucré.',
    serve: 'Glacée.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'amarula-cream': {
    summary: "Liqueur à la crème et au marula, un fruit sauvage d'Afrique australe.",
    taste: 'Caramel, vanille et crème, puis un fruit tropical tout doux.',
    serve: 'Sur glace, ou sur une boule de glace à la vanille.',
    options: {
      '1-litre': '1 litre',
    },
  },
  'awake-purified-water': {
    summary: 'Eau purifiée plate, en bouteilles moyennes.',
    options: {
      'bottle-750-ml': 'Bouteille moyenne, 750 ml',
      'pack-of-16': 'Pack de 16 bouteilles',
    },
  },
  'baileys-irish-cream': {
    summary: 'Whiskey irlandais, crème, cacao et vanille.',
    taste:
      'Comme du chocolat au lait fondu et de la glace à la vanille, avec une pointe de whiskey.',
    serve: 'Sur glace, ou dans un café chaud.',
    options: {
      '1-litre': '1 litre',
    },
  },
  'bear-t-shirt-and-shorts-set': {
    summary: 'T-shirt blanc avec un gros ours peint, et short rouge assorti.',
    features: [
      'T-shirt et short vendus ensemble',
      'Manches rouges',
      'Short à taille élastique, avec cordon et grandes poches',
      'Lavage à 30 °C',
    ],
    wear: 'Pour le week-end et la plage.',
    pictures: {
      front: 'Le t-shirt et le short ensemble',
      print: "L'ours peint sur le t-shirt",
      waist: 'La ceinture et le cordon du short',
    },
    options: {
      'size-l': 'Taille L',
    },
  },
  'bel-aqua-mineral-water': {
    summary: 'Eau minérale plate, en bouteilles de 500 et de 750 ml.',
    options: {
      'bottle-500-ml': 'Bouteille 500 ml',
      'pack-of-24': 'Pack de 24 bouteilles, 500 ml',
      'bottle-750-ml': 'Bouteille moyenne, 750 ml',
      'pack-of-12': 'Pack de 12 bouteilles moyennes, 750 ml',
    },
  },
  'bel-ice-signature': {
    summary: 'Fruité, pétillant et prêt à boire.',
    taste: "Doux et un peu acidulé. Avec 18 % d'alcool, il est bien plus fort qu'une bière.",
    serve: 'Très froid, sur glace.',
    options: {
      'bottle-330-ml': 'Unité 330 ml',
      'box-of-24': 'Carton de 24 (330 ml)',
    },
  },
  'black-and-white-whisky': {
    summary: 'Un blended scotch léger et doucement sucré.',
    taste: 'Miel, vanille et céréales grillées, avec un peu de fumée.',
    serve: "Sur glace, ou avec de l'eau gazeuse et du citron.",
    options: {
      bottle: 'Bouteille',
    },
  },
  'black-balloon-kaftan': {
    summary:
      'Rayures noires et blanches, avec des ballons vifs sur le devant. Le foulard est compris.',
    features: [
      'Coupe longue et ample, col en V',
      'Poches sur les côtés',
      'Foulard pour la tête, le cou ou la taille',
    ],
    pictures: {
      front: 'Le caftan noir et blanc sur un cintre',
      balloons: 'Les ballons sur le devant',
      scarf: 'Le foulard assorti posé sur le caftan',
    },
    options: {
      piece: 'Taille sur demande',
    },
  },
  'black-bruin-energy-drink': {
    summary: 'Boisson énergisante en canette.',
    taste: 'Sucrée, acidulée et pétillante.',
    serve: 'Glacée.',
    options: {
      can: 'Canette',
    },
  },
  'blue-balloon-sleeve-shirt-dress': {
    summary: 'Robe chemise bleue à manches ballon, avec de petites rangées de perles.',
    features: [
      'Boutonnée de haut en bas',
      "Manches ouvertes à l'épaule",
      'Ceinture assortie',
      'Coupe ample',
    ],
    wear: "Pour le bureau, l'église ou un déjeuner.",
    pictures: {
      front: 'La robe chemise bleue sur un cintre',
      sleeve: "Des perles là où la manche s'ouvre",
      belt: 'La ceinture dans le dos',
    },
    options: {
      'size-l': 'Taille L',
    },
  },
  'captain-morgan-spiced-gold': {
    summary: 'Rhum épicé en petite bouteille.',
    taste: 'Caramel, vanille, cannelle et girofle.',
    serve: 'Avec du cola, de la glace et du citron vert.',
    options: {
      '200-ml': '200 ml',
    },
  },
  'casal-garcia-fruitzy': {
    summary: 'Boisson pétillante à base de vin, aux fruits de la passion, à la fraise ou au melon.',
    taste: 'Douce et juteuse. La passion est la plus acidulée.',
    serve: 'Bien fraîche.',
    options: {
      'passion-fruit': 'Fruit de la passion',
      strawberry: 'Fraise',
      melon: 'Melon',
    },
  },
  'club-premium-lager': {
    summary: 'Une lager ghanéenne, brassée depuis 1931.',
    taste: 'Un malt léger, une amertume douce et une finale nette.',
    serve: 'Très froide, avec du tilapia grillé et du banku.',
    options: {
      'large-bottle': 'Grande bouteille',
    },
  },
  'club-shandy': {
    summary: "Lager au citron, 2 % d'alcool.",
    taste: 'Vive, citronnée et un peu sucrée.',
    serve: 'Glacée, avec du kelewele ou des arachides salées.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'coca-cola-original': {
    summary: 'En canette, en bouteille de 300 ml ou de 1 litre.',
    serve: 'Glacé. La bouteille de 1 litre est pratique pour les mélanges.',
    options: {
      '1-litre': '1 litre',
      can: 'Canette',
      'bottle-300-ml': 'Bouteille 300 ml',
    },
  },
  'condor-peak-sweet-red': {
    summary: 'Vin rouge doux de Mendoza, en Argentine.',
    taste: 'Cerises mûres et confiture de prunes.',
    serve: 'Légèrement frais, avec des brochettes, du jollof ou du chocolat.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'delacruz-slim-fit-chinos': {
    summary: 'Chino ajusté en coton, brun profond.',
    features: [
      '100 % coton',
      'Poches en biais et poches arrière boutonnées',
      'Doublure à carreaux',
    ],
    wear: 'Avec une chemise blanche au travail, ou un polo le week-end.',
    pictures: {
      front: 'Le chino brun sur un cintre',
      pocket: "Une poche en biais et l'étiquette Delacruz",
      back: 'Une poche arrière',
    },
    options: {
      'size-34': 'Taille 34',
    },
  },
  'denim-button-front-midi-dress': {
    summary: "Robe midi en jean, avec des boutons nacrés cerclés d'or du col à l'ourlet.",
    features: [
      'Col ouvert et manches courtes',
      'Deux poches à rabat sur la poitrine',
      'Coupe droite',
    ],
    wear: 'Avec des sandales plates, ou une ceinture et des talons.',
    pictures: {
      front: 'La robe en jean sur un cintre',
      pockets: 'Boutons nacrés et deux poches poitrine',
      hips: 'La rangée de boutons sur le devant',
    },
    options: {
      piece: 'Taille sur demande',
    },
  },
  'eagle-extra-stout': {
    summary: 'Une stout noire, à la finale sèche et amère.',
    taste: 'Céréales grillées, chocolat noir et sucre brûlé.',
    serve: 'Froide, avec une grillade.',
    options: {
      bottle: 'Bouteille 375 ml',
    },
  },
  'eighty-eight-platinum-shirt': {
    summary: 'Chemise en coton anthracite, à manches à retrousser.',
    features: [
      '100 % coton',
      'Boutons-pression sur le devant et sur les deux poches poitrine',
      'Surpiqûres en relief aux épaules, avec pattes boutonnées',
      'Une patte tient les manches retroussées',
    ],
    wear: 'Ouverte sur un t-shirt blanc, ou fermée avec un jean foncé.',
    pictures: {
      front: 'La chemise sur un cintre, manches retroussées',
      collar: 'Le col, les poches poitrine et les surpiqûres en relief',
      label: "L'étiquette\u00a0: 100\u00a0% coton",
    },
    options: {
      piece: 'Taille sur demande',
    },
  },
  'everpure-sachet-water': {
    summary: "Eau potable Everpure, à l'unité ou en sac de 30.",
    options: {
      'single-sachet': 'Un sachet',
      'bag-of-30': 'Sac de 30 sachets',
    },
  },
  'fanta-lemon': {
    summary: 'Sucré et acidulé, comme une citronnade pétillante.',
    serve: 'Glacé.',
    options: {
      'bottle-300-ml': 'Bouteille 300 ml',
    },
  },
  'fanta-orange': {
    summary: 'Orange douce et juteuse, avec beaucoup de bulles.',
    serve: 'Glacé.',
    options: {
      'bottle-300-ml': 'Bouteille 300 ml',
      'pack-of-12': 'Pack de 12 bouteilles',
    },
  },
  'festival-alcohol-free-wine': {
    summary: "Boisson au goût de vin, 0 % d'alcool, vanille ou muscatel.",
    taste: 'La vanille est ronde, comme un dessert. Le muscatel a le goût du raisin sucré.',
    serve: 'Bien fraîche, dans des verres à vin.',
    options: {
      vanilla: 'Vanille, 750 ml',
      muscatel: 'Muscatel, 750 ml',
    },
  },
  'fuchsia-pearl-neck-dress': {
    summary: 'Robe fuchsia, avec des perles au col et des fleurs en tissu tout autour.',
    features: [
      'Tissu léger et vaporeux',
      'Col montant à volant',
      "Manches bouffantes jusqu'au coude",
      'Jupe ample',
      'Ouverture goutte dans le dos',
    ],
    wear: "Pour les mariages, les anniversaires et l'église.",
    pictures: {
      front: 'La robe fuchsia sur un cintre',
      neck: 'Des perles et un volant au col',
      flowers: 'Des fleurs en tissu autour de la jupe',
    },
    options: {
      piece: 'Taille sur demande',
    },
  },
  'ginny-instant-coffee': {
    summary: 'Café soluble en boîte de 50 g.',
    taste: 'Corsé et torréfié, avec une amertume légère.',
    serve: "Une cuillère à café dans l'eau chaude.",
    options: {
      pack: 'Boîte 50 g',
    },
  },
  'ginny-milky-creamer': {
    summary: 'Poudre crémeuse pour le thé, le café et le cacao.',
    taste: 'Lisse, au goût de lait et légèrement sucrée.',
    options: {
      '220-g': '220 g',
    },
  },
  'golden-tree-kingsbite': {
    summary: 'Chocolat au lait fait avec du cacao ghanéen.',
    taste: 'Un cacao profond et un lait crémeux, pas trop sucré.',
    serve: 'Seul, ou avec un vin rouge ou un whisky.',
    options: {
      '100-g': 'Tablette, 100 g',
      '50-g': 'Tablette, 50 g',
      'box-of-10': 'Boîte de 10 tablettes (100 g)',
    },
  },
  'golden-tree-pebbles': {
    summary: 'Arachides grillées, enrobées de chocolat et de sucre.',
    taste: 'Croquantes, puis chocolatées. Contient des arachides.',
    options: {
      pack: 'Paquet 350 g',
    },
  },
  'gordons-london-dry-gin': {
    summary: 'Un gin sec, au genièvre et aux agrumes.',
    taste: 'Frais et sec, entre le pin et le zeste de citron.',
    serve: 'Avec du tonic, beaucoup de glace et du citron vert.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'green-embroidered-kaftan': {
    summary: 'Caftan vert, brodé or et blanc au col. Le foulard est compris.',
    features: ['Coupe ample et fluide', 'Petites pierres au col', 'Manches courtes'],
    wear: "Pour l'Aïd, Noël et l'église.",
    pictures: {
      front: 'Le caftan vert sur un cintre',
      embroidery: 'Broderie or et blanche au col',
      scarf: 'Le foulard assorti à côté de la broderie',
    },
    options: {
      piece: 'Taille sur demande',
    },
  },
  'guinness-foreign-extra-stout': {
    summary: 'Une stout noire et forte.',
    taste: 'Café torréfié, chocolat noir et une finale bien amère.',
    serve: 'Froide, avec un tilapia grillé ou des brochettes.',
    options: {
      bottle: 'Bouteille 330 ml',
    },
  },
  'hansberg-panache': {
    summary: 'Bière et limonade.',
    taste: 'Léger, citronné et doucement sucré.',
    serve: 'Très froid.',
    options: {
      each: 'Bouteille',
    },
  },
  'heineken-lager': {
    summary: 'Une lager néerlandaise, nette et fraîche.',
    taste: 'Un malt léger et une amertume douce.',
    serve: "Très froide, avec des brochettes ou de l'igname frite.",
    options: {
      bottle: 'Bouteille 330 ml',
      'box-of-24': 'Carton de 24 bouteilles',
    },
  },
  'hi-spid': {
    summary: 'Boisson aux herbes, rouge profond, fabriquée au Ghana.',
    taste: 'Terreuse et un peu sucrée, avec de la racine de mondia et beaucoup de chaleur.',
    serve: 'Une petite dose sur glace.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'holy-insecticide-spray': {
    summary:
      'Spray insecticide polyvalent pour la maison. À tenir loin des enfants et des aliments.',
    options: {
      '600-ml': '600 ml',
      '750-ml': '750 ml',
    },
  },
  'honest-man-truth-edition': {
    summary: 'Un litre de whisky dans un étui bleu et or.',
    taste: 'Malt, miel et chêne léger, avec une finale chaude.',
    serve: 'Pur, ou avec un gros glaçon.',
    options: {
      '1-litre': '1 litre',
    },
  },
  'hunters-gold-cider': {
    summary: "Un cidre de pomme bien vif, d'Afrique du Sud.",
    taste: 'Pomme dorée et un peu de miel.',
    serve: 'Sur glace, avec du poulet grillé ou des bananes plantains.',
    options: {
      'single-330-ml': 'Une bouteille 330 ml',
      'pack-of-6-330-ml': 'Pack de 6 (330 ml)',
    },
  },
  'jack-daniels-old-no-7': {
    summary: 'Whiskey du Tennessee, filtré au charbon de bois.',
    taste: 'Vanille, caramel et chêne grillé, avec une chaleur douce et fumée.',
    serve: 'Pur, sur glace, ou avec du cola.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'jack-daniels-tennessee-honey': {
    summary: 'Whiskey du Tennessee et liqueur de miel.',
    taste: "Miel épais, noix grillées et vanille. Plus doux qu'un whiskey seul.",
    serve: 'Glacé, ou avec de la limonade.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'johnnie-walker-black-label': {
    summary: 'Blended scotch, vieilli au moins 12 ans.',
    taste: "Raisin sec, zeste d'orange, caramel et vanille, avec une fumée douce.",
    serve: 'Pur, ou avec un gros glaçon.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'johnnie-walker-red-label': {
    summary: 'Blended scotch, très bon en mélange.',
    taste: 'Pomme et poire, cannelle et poivre, avec un peu de fumée.',
    serve: 'Avec du ginger ale, de la glace et du citron vert.',
    options: {
      '1-litre': '1 litre',
      '200-ml': '200 ml',
    },
  },
  'joy-dadi-bitters': {
    summary: 'Bitters sombre aux herbes, fabriqué au Ghana.',
    taste: 'Racines et herbes, une amertume franche et une finale chaude.',
    serve: 'Une petite dose, pure ou froide.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'joy-one-tym': {
    summary: 'Boisson dorée aux herbes et au prekese, fabriquée au Ghana.',
    taste: 'Un prekese doux et parfumé, puis des herbes amères.',
    serve: 'Une petite dose sur glace.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'jp-chenet-ice-edition': {
    summary: 'Vin mousseux français, fait pour être servi sur glace.',
    taste: 'Fruits rouges tout doux, légèrement sucrés.',
    serve: 'Dans un grand verre plein de glace, avec des fraises si vous en avez.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'juss-fruit-juice': {
    summary: 'Un jus de fruits épais et sucré. Demandez-nous les parfums du jour.',
    serve: 'Frais et bien secoué.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'kente-cloth-ombre': {
    summary: 'Kente tissé à la main, qui change de couleur le long du tissu.',
    features: [
      'Tissé par des artisans à Morso',
      'Vendu par paquet',
      'Demandez-nous les couleurs du jour',
    ],
    wear: "Pour les mariages, les fiançailles et les cultes d'action de grâce.",
    options: {
      pack: 'Paquet',
    },
  },
  'kente-cloth-patterned': {
    summary: 'Kente tissé à la main, avec des losanges, des triangles et des bandes.',
    features: [
      'Tissé par des artisans à Morso',
      'Les motifs sont tissés, pas imprimés',
      'Certains paquets ont une pièce unie assortie',
      'Demandez-nous les motifs du jour',
    ],
    wear: 'Pour les mariages, les fiançailles et les fêtes.',
    options: {
      pack: 'Paquet',
    },
  },
  'kente-cloth-plain': {
    summary: "Kente tissé à la main, d'une seule couleur, souvent avec un fin fil doré ou argenté.",
    features: [
      'Tissé par des artisans à Morso',
      'Un tissage serré et solide',
      'Vendu par paquet',
      'Demandez-nous les couleurs du jour',
    ],
    wear: 'En kaba and slit, ou avec une pièce à motifs.',
    options: {
      pack: 'Paquet',
    },
  },
  'lago-mini-party-cacao': {
    summary: 'Petites gaufrettes à la crème au cacao.',
    taste: 'Légères et croustillantes, au cœur de cacao.',
    options: {
      '125-g': 'Sachet 125 g',
      'box-of-12': 'Carton de 12 sachets',
    },
  },
  'lago-poker-cacao-wafers': {
    summary: 'Gaufrettes italiennes croustillantes, à la crème au cacao.',
    taste: 'De fines couches et une crème douce et chocolatée.',
    serve: 'Avec un café, ou émiettées sur une glace.',
    options: {
      pack: 'Paquet 150 g',
    },
  },
  'lago-poker-wafers': {
    summary: 'Petits paquets de gaufrettes à la vanille, à la noisette ou au cacao.',
    taste: 'La vanille est crémeuse, la noisette grillée, le cacao chocolaté.',
    options: {
      vanilla: 'Vanille, 45 g',
      hazelnut: 'Noisette, 45 g',
      cocoa: 'Cacao, 45 g',
    },
  },
  'lago-roll': {
    summary: 'Gaufrettes roulées et fourrées, en quatre parfums.',
    taste: 'Croustillantes dehors, tendres dedans : cacao, lait, fraise ou noisette.',
    options: {
      cocoa: 'Cacao, 80 g',
      'latte-milk': 'Lait, 80 g',
      strawberry: 'Fraise, 80 g',
      hazelnut: 'Noisette, 80 g',
    },
  },
  'legend-premium-whisky': {
    summary: 'Un whisky léger, très bon en mélange.',
    taste: 'Céréales et une touche de caramel.',
    serve: 'Avec du cola ou du ginger ale et beaucoup de glace.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'lifebuoy-soap': {
    summary: 'Savon au parfum frais et propre, 175 g. Quatre variétés.',
    options: {
      total: 'Total 10 (rouge), 175 g',
      herbal: 'Herbal (vert), 175 g',
      'lemon-fresh': 'Lemon Fresh (citron), 175 g',
      'pimple-protect': 'Pimple Protect (anti-boutons), 175 g',
    },
  },
  'lime-pleated-cape-maxi-dress': {
    summary:
      'Robe longue citron vert, finement plissée, à longues manches cape. La ceinture est comprise.',
    features: ['Encolure ronde froncée', 'Ceinture à boucle de perles'],
    wear: 'Pour les mariages et les fiançailles.',
    pictures: {
      front: 'La robe citron vert sur un cintre',
      pleats: "Les plis fins d'une manche cape",
      belt: 'La ceinture assortie et sa boucle de perles',
    },
    options: {
      piece: 'Taille sur demande',
    },
  },
  'lux-botanicals-soap': {
    summary: 'Savon parfumé à la mousse crémeuse, 150 g. Sept parfums.',
    options: {
      'wake-me-up': 'Wake Me Up (musc floral)',
      'shake-me-up': 'Shake Me Up (nénuphar)',
      'soft-touch': 'Soft Touch (rose et amande)',
      'soft-caress': 'Soft Caress (jasmin et soie)',
      'velvet-touch': 'Velvet Touch',
      'magical-spell': 'Magical Spell',
      'creamy-perfection': 'Creamy Perfection',
    },
  },
  'malta-guinness': {
    summary: 'Boisson maltée brune, sans alcool.',
    taste: 'Caramel, pain grillé et mélasse, avec des bulles douces.',
    serve: 'Glacée, ou avec un peu de lait.',
    options: {
      'bottle-330-ml': 'Bouteille 330 ml',
      'can-330-ml': 'Canette 330 ml',
      'pack-of-12': 'Pack de 12 bouteilles',
    },
  },
  'mobile-sachet-water': {
    summary: "Eau potable Mobile, à l'unité ou en sac de 30.",
    options: {
      'single-sachet': 'Un sachet',
      'bag-of-30': 'Sac de 30 sachets',
    },
  },
  'mosketto-delicate-sweet': {
    summary: 'Un vin léger et doux, à peine pétillant, blanc ou rouge.',
    taste: "Pêche et fleur d'oranger pour le blanc, fraise et cerise pour le rouge.",
    serve: 'Bien frais, avec un gâteau, des fruits ou un plat épicé.',
    options: {
      white: 'Blanc',
      red: 'Rouge',
    },
  },
  'nederburg-baronne': {
    summary: "Un rouge sec et souple d'Afrique du Sud.",
    taste: 'Prune mûre, cassis et un peu de poivre.',
    serve: "Avec du bœuf, de l'agneau ou une soupe d'arachide. Ouvrez-le une demi-heure avant.",
    options: {
      bottle: 'Bouteille',
    },
  },
  'nederburg-winemasters-cabernet-sauvignon': {
    summary: "Un rouge sec et ample d'Afrique du Sud.",
    taste: 'Cassis, cerise noire, chocolat noir et chêne.',
    serve: 'Légèrement frais, avec un steak, de la chèvre ou du fromage.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'orijin-bitters': {
    summary: 'Bitters aux herbes, aux racines et aux fruits.',
    taste: 'Boisé et doux-amer, avec des fruits noirs.',
    serve: 'Une petite dose sur glace, ou avec un peu de tonic.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'pasky-sachet-water': {
    summary: "Eau potable Pasky, à l'unité ou en sac de 30.",
    options: {
      'single-sachet': 'Un sachet',
      'bag-of-30': 'Sac de 30 sachets',
    },
  },
  'perdeberg-cellar-pinotage': {
    summary: "Un rouge sec d'Afrique du Sud, souple et fruité.",
    taste: "Prune, mûre, un peu d'épices et de vanille.",
    serve: 'Légèrement frais, avec des brochettes, des saucisses ou une pizza.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'perla-mineral-water': {
    summary: 'Eau minérale plate, en bouteilles de 500 ml.',
    options: {
      'bottle-500-ml': 'Bouteille 500 ml',
      'pack-of-24': 'Pack de 24 bouteilles',
    },
  },
  'pink-balloon-kaftan': {
    summary:
      'Rayures roses et blanches, avec des ballons vifs sur le devant. Le foulard est compris.',
    features: [
      'Coupe longue et ample, col en V',
      'Poches sur les côtés',
      'Foulard pour la tête, le cou ou la taille',
    ],
    pictures: {
      front: 'Le caftan rose et blanc sur un cintre',
      balloons: 'Les ballons sur le devant',
      pocket: 'Une poche sur le côté',
    },
    options: {
      piece: 'Taille sur demande',
    },
  },
  'pink-flower-strap-maxi-dress': {
    summary: 'Robe longue rose, à fines bretelles et fleurs en tissu.',
    features: [
      'Bretelles réglables',
      "Fleurs à la bretelle et au-dessus de l'ourlet",
      'Encolure froncée et ourlet à volant',
      'Ouverture pour la main sur le côté',
    ],
    wear: 'Pour les garden-parties, les baptêmes et la plage.',
    pictures: {
      front: 'La robe longue rose sur un cintre',
      strap: 'La fleur à la bretelle',
      hem: "Des fleurs au-dessus de l'ourlet à volant",
    },
    options: {
      'size-3xl': 'Taille 3XL',
    },
  },
  'pringles-original': {
    summary: 'Fines tuiles de pomme de terre salées, en boîte.',
    options: {
      can: 'Boîte',
    },
  },
  'pringles-texas-bbq': {
    summary: 'Tuiles au goût barbecue, en boîte.',
    taste: 'Fumé et sucré, un peu acidulé.',
    options: {
      can: 'Boîte',
    },
  },
  'ribbed-long-sleeve-jumpsuit': {
    summary: 'Combinaison côtelée et extensible, à manches longues.',
    features: [
      '90 % nylon et 10 % élasthanne',
      'Fermeture éclair dans le dos',
      'Passe-pouces aux manches',
      'Bande ajustée à la taille',
      'Lavage à 30 °C',
    ],
    wear: 'Pour le sport, ou avec une chemise ouverte par-dessus.',
    pictures: {
      front: 'La combinaison sur un cintre',
      sleeve: 'Le tissu côtelé, la taille et un passe-pouce',
      label: "L'étiquette\u00a0: taille L, 90\u00a0% nylon et 10\u00a0% élasthanne",
    },
    options: {
      'size-l': 'Taille L',
    },
  },
  'san-simon-communion-wine': {
    summary:
      'Vin de communion sans alcool. Pour une église, dites-nous combien de bouteilles il vous faut.',
    taste: 'Un raisin doux et souple.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'serengeti-sweet-white': {
    summary: "Vin blanc doux d'Afrique du Sud.",
    taste: 'Poire, ananas et une goutte de miel.',
    serve: 'Très frais, avec un poulet épicé, du jollof ou une salade de fruits.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'smirnoff-chocolate-vodka': {
    summary: 'Une vodka douce au goût de chocolat.',
    taste: 'Cacao et vanille, puis une chaleur nette.',
    serve: 'Sur glace, ou secouée avec du lait froid.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'smirnoff-no-21-vodka': {
    summary: 'Une vodka nette et souple, pour les mélanges.',
    taste: 'Presque neutre, un peu poivrée.',
    serve: "Avec du jus d'orange, ou de l'eau gazeuse et du citron vert.",
    options: {
      bottle: 'Bouteille',
    },
  },
  'special-ice-sachet-water': {
    summary: "Eau potable Special Ice, à l'unité ou en sac de 30.",
    options: {
      'single-sachet': 'Un sachet',
      'bag-of-30': 'Sac de 30 sachets',
    },
  },
  sprite: {
    summary: 'Citron et citron vert, sans sucres.',
    serve: 'Glacé, ou avec de la vodka ou du gin.',
    options: {
      'bottle-300-ml': 'Sans sucres, bouteille 300 ml',
    },
  },
  'sunlight-antibacterial-soap': {
    summary: "Savon antibactérien au parfum d'orange.",
    options: {
      bar: 'Pain de savon 175 g',
    },
  },
  'tiered-denim-shirt-dress': {
    summary: 'Robe en jean bleu clair, à volants froncés et demi-fermeture éclair.',
    features: [
      'Anneau doré sur la fermeture',
      'Col chemise et manches courtes',
      'Poches sur les côtés',
    ],
    wear: "Avec des baskets blanches, ou des boucles d'oreilles dorées.",
    pictures: {
      front: 'La robe bleu clair sur un cintre',
      zip: 'Le col et la fermeture avec son anneau',
      tiers: 'Les volants froncés de la jupe',
    },
    options: {
      'size-xl': 'Taille XL',
    },
  },
  'vaseline-lip-therapy-aloe': {
    summary: "Baume à l'aloe pour les lèvres sèches, en boîte de 20 g.",
    options: {
      tin: 'Boîte 20 g',
    },
  },
  'voltic-cool-pac-sachet-water': {
    summary: "Eau potable Voltic, à l'unité ou en sac de 30.",
    options: {
      'single-sachet': 'Un sachet',
      'bag-of-30': 'Sac de 30 sachets',
    },
  },
};
