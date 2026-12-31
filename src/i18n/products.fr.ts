import type { ProductText } from './products.en.ts';

export const products: Record<string, ProductText> = {
  'adega-velha-6-anos': {
    summary:
      'Six ans en fût de chêne, et chacun se goûte : figue sèche, vanille et épices chaudes.',
    taste:
      "Souple et lumineuse. D'abord les fruits secs et le chêne grillé, puis la vanille, puis une longue chaleur qui reste une fois le verre posé.",
    serve: 'Une petite dose à température ambiante après le repas, à siroter lentement.',
    options: {
      bottle: 'Bouteille',
    },
  },
  alvaro: {
    summary: 'Vif, pétillant et fruité, avec une pointe de malt qui évite le trop sucré.',
    taste:
      'Un fruit éclatant, un malt léger derrière et beaucoup de bulles. Toute la fraîcheur, sans alcool.',
    serve: 'Glacé, directement à la bouteille.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'amarula-cream': {
    summary:
      "Une crème soyeuse et le marula, fruit sauvage d'Afrique australe. Un dessert qui se verse.",
    taste:
      "D'abord la crème, le caramel et la vanille, puis un fruit tropical tout en douceur et une chaleur lente et légère.",
    serve: 'Sur beaucoup de glace, ou versée sur une boule de glace à la vanille.',
    options: {
      '1-litre': '1 litre',
    },
  },
  'awake-purified-water': {
    summary: 'Une plus grande bouteille pour une plus longue journée. Pure, légère et plate.',
    serve: 'Bien fraîche, ou dans votre sac pour la route.',
    options: {
      'bottle-750-ml': 'Bouteille moyenne, 750 ml',
      'pack-of-16': 'Pack de 16 bouteilles',
    },
  },
  'baileys-irish-cream': {
    summary: 'De la crème, du cacao et de la vanille, mêlés à du whiskey irlandais.',
    taste:
      'Comme du chocolat au lait fondu et de la glace à la vanille, avec une douce chaleur de whiskey à la fin.',
    serve: 'Sur glace après le repas, ou dans un café chaud.',
    options: {
      '1-litre': '1 litre',
    },
  },
  'bear-t-shirt-and-shorts-set': {
    summary:
      'Un gros ours peint sur un t-shirt blanc, et un short rouge vif assorti. Deux pièces, un seul prix.',
    features: [
      'T-shirt et short vendus ensemble',
      'T-shirt blanc à manches rouges avec un ours peint',
      'Short à taille élastique, avec cordon et grandes poches',
      'Lavage à 30\u00a0°C',
    ],
    wear: 'Le week-end, la plage et les longs trajets.',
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
    summary: 'Pure, fraîche et plate. La bouteille à poser sur chaque table.',
    taste: 'Légère et neutre, elle laisse toute la place à votre repas.',
    serve: 'Bien fraîche. Prévoyez au moins une bouteille par invité.',
    options: {
      'bottle-500-ml': 'Bouteille 500 ml',
      'pack-of-24': 'Pack de 24 bouteilles, 500 ml',
      'bottle-750-ml': 'Bouteille moyenne, 750 ml',
      'pack-of-12': 'Pack de 12 bouteilles moyennes, 750 ml',
    },
  },
  'bel-ice-signature': {
    summary: 'Fruité, pétillant et prêt à ouvrir. Aucun mélange à faire.',
    taste:
      "Doux et légèrement acidulé, avec de belles bulles. Il a un goût de fruits, mais avec 18 % d'alcool il est bien plus fort qu'une bière.",
    serve: 'Très froid, sur beaucoup de glace.',
    options: {
      'bottle-330-ml': 'Unité 330 ml',
      'box-of-24': 'Carton de 24 (330 ml)',
    },
  },
  'black-and-white-whisky': {
    summary: 'Le whisky aux deux terriers : léger, doucement sucré, avec un filet de fumée.',
    taste:
      'Miel et vanille tout en douceur, un peu de céréale grillée, et juste un souffle de fumée à la fin. Un whisky facile à aimer.',
    serve: "Sur glace, ou allongé d'eau gazeuse froide avec une tranche de citron.",
    options: {
      bottle: 'Bouteille',
    },
  },
  'black-balloon-kaftan': {
    summary:
      'Des rayures noires et blanches et un bouquet de ballons vifs qui flotte sur le devant. Le foulard est compris.',
    features: [
      'Caftan long et ample à col en V',
      'Ballons rouges, jaunes, verts, bleus et violets',
      'Poches sur les côtés',
      'Foulard dans le même tissu, pour la tête, le cou ou la taille',
    ],
    wear: 'Enfilez-le, nouez le foulard, et partez.',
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
    summary: 'Sucré, acidulé et pétillant, dans une canette noire comme la nuit.',
    taste:
      'Des bulles fruitées, vives et sucrées, avec le goût bien connu des boissons énergisantes.',
    serve: 'Tout droit sorti du réfrigérateur.',
    options: {
      can: 'Canette',
    },
  },
  'blue-balloon-sleeve-shirt-dress': {
    summary:
      'Une robe chemise bleu vif aux manches ballon, retenues par de petites rangées de perles.',
    features: [
      'Boutonnée de haut en bas',
      "Manches ballon ouvertes à l'épaule, ornées de perles",
      'Ceinture assortie, pour marquer la taille',
      'Coupe ample qui danse',
    ],
    wear: "Le bureau, l'église ou un déjeuner qui se prolonge.",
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
    summary: 'Vanille, sucre brun et épices chaudes dans une petite bouteille dorée.',
    taste:
      'Imaginez du caramel et de la vanille avec une pincée de cannelle et de girofle. Doux au début, chaud à la fin.',
    serve: "Avec du cola, de la glace et un trait de citron vert. Le cola n'attendait que lui.",
    options: {
      '200-ml': '200 ml',
    },
  },
  'casal-garcia-fruitzy': {
    summary: 'Faites sauter le bouchon : fruits mûrs et bulles légères. Passion, fraise ou melon.',
    taste:
      'Juteux, doux et pétillant. La passion est la plus acidulée, la fraise la plus sucrée, le melon le plus tendre.',
    serve: 'Bien frais, dans vos plus beaux verres.',
    options: {
      'passion-fruit': 'Fruit de la passion',
      strawberry: 'Fraise',
      melon: 'Melon',
    },
  },
  'club-premium-lager': {
    summary: 'Dorée, fraîche et brassée au Ghana depuis 1931.',
    taste: 'Un malt léger, une amertume discrète et une finale nette et fraîche.',
    serve: 'Très froide, partagée entre deux verres, avec un tilapia grillé et du banku.',
    options: {
      'large-bottle': 'Grande bouteille',
    },
  },
  'club-shandy': {
    summary: 'Une lager froide et un trait de citron, assez légère pour un après-midi chaud.',
    taste: "Vive et citronnée, doucement sucrée. 2 % d'alcool.",
    serve: 'Glacée, avec du kelewele ou des arachides salées.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'coca-cola-original': {
    summary: 'Cette première gorgée froide et pétillante. Vous la connaissez déjà.',
    taste: "Une douceur de caramel, une pointe d'épices et des bulles qui picotent.",
    serve: "Glacé. La bouteille d'un litre est faite pour partager et pour les mélanges.",
    options: {
      '1-litre': '1 litre',
      can: 'Canette',
      'bottle-300-ml': 'Bouteille 300 ml',
    },
  },
  'condor-peak-sweet-red': {
    summary: 'Des fruits rouges mûrs et une douceur naturelle, venus de Mendoza en Argentine.',
    taste:
      'Sombre et juteux, entre la cerise et la confiture de prunes, avec une douceur qui dure de la première à la dernière gorgée.',
    serve: 'Légèrement frais, avec des brochettes épicées, du riz jollof ou un carré de chocolat.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'delacruz-slim-fit-chinos': {
    summary:
      'Un chino en coton brun profond, à la coupe nette. Celui qui va avec toutes vos chemises.',
    features: [
      '100\u00a0% coton',
      'Coupe ajustée',
      'Poches en biais et poches arrière boutonnées',
      "Doublure à carreaux à l'intérieur",
    ],
    wear: 'Chemise blanche et mocassins au travail, polo le week-end.',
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
    summary: "Du jean en tenue de sortie, avec des boutons nacrés cerclés d'or, du col à l'ourlet.",
    features: [
      "Boutons nacrés cerclés d'or de haut en bas",
      'Col ouvert et manches courtes',
      'Deux poches à rabat sur la poitrine',
      'Longueur midi, coupe droite et confortable',
    ],
    wear: 'Sandales plates le jour. Ceinture et talons après le travail.',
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
    summary: 'Noire comme minuit, avec du malt torréfié et une vraie amertume.',
    taste:
      'Céréales grillées, chocolat noir et une touche de sucre brûlé, avec une finale sèche et amère.',
    serve: 'Froide, avec une grillade bien fumée.',
    options: {
      bottle: 'Bouteille 375 ml',
    },
  },
  'eighty-eight-platinum-shirt': {
    summary:
      'Du coton anthracite, les manches déjà retroussées. Assez nette pour la ville, assez simple pour le samedi.',
    features: [
      '100\u00a0% coton',
      'Boutons-pression sur le devant et sur les deux poches poitrine',
      'Surpiqûres en relief aux épaules, avec pattes boutonnées',
      'Manches longues qui se retroussent et tiennent avec une patte',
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
    summary: 'Un coin déchiré, et la chaleur est oubliée.',
    serve: 'Congelez-en quelques-uns la veille et laissez-les fondre en chemin.',
    options: {
      'single-sachet': 'Un sachet',
      'bag-of-30': 'Sac de 30 sachets',
    },
  },
  'fanta-lemon': {
    summary: 'Un citron vif et ensoleillé, avec de grosses bulles.',
    taste: 'Sucré et acidulé dans la même gorgée, comme une citronnade fraîche qui pétille.',
    serve: 'Glacé, un après-midi de chaleur.',
    options: {
      'bottle-300-ml': 'Bouteille 300 ml',
    },
  },
  'fanta-orange': {
    summary: 'Une orange douce et éclatante, et un tourbillon de bulles.',
    taste:
      "Une orange juteuse et sucrée comme un bonbon, avec des bulles vives. Un goût d'enfance qui ne nous a jamais quittés.",
    serve: 'Glacé, avec tout ce qui est frit et salé.',
    options: {
      'bottle-300-ml': 'Bouteille 300 ml',
      'pack-of-12': 'Pack de 12 bouteilles',
    },
  },
  'festival-alcohol-free-wine': {
    summary: "Toute la cérémonie d'une bouteille de vin, avec 0 % d'alcool. Vanille ou muscatel.",
    taste: 'La vanille est ronde comme un dessert. Le muscatel est tout en raisin sucré et fleuri.',
    serve: 'Bien frais dans des verres à vin, pour que toute la table puisse trinquer.',
    options: {
      vanilla: 'Vanille, 750 ml',
      muscatel: 'Muscatel, 750 ml',
    },
  },
  'fuchsia-pearl-neck-dress': {
    summary:
      'Des perles au col, des manches bouffantes et une ronde de fleurs qui bouge avec vous.',
    features: [
      'Tissu léger et vaporeux, fuchsia vif',
      'Col montant à volant, avec une rangée de perles',
      "Manches bouffantes jusqu'au coude",
      "Fleurs en tissu tout autour, au-dessus d'une jupe ample",
      'Ouverture goutte dans le dos',
    ],
    wear: 'Mariages, anniversaires et église. Des talons tout simples, et les fleurs font le reste.',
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
    summary: 'Ouvrez la boîte et réveillez toute la cuisine.',
    taste:
      "Corsé et torréfié, avec une amertume légère. Fort si vous l'aimez fort, rond avec du lait.",
    serve:
      "Une cuillère à café dans l'eau chaude. Ajoutez la crème à café Ginny pour plus de douceur.",
    options: {
      pack: 'Boîte 50 g',
    },
  },
  'ginny-milky-creamer': {
    summary: 'Elle rend une simple tasse de thé ou de café soyeuse et dorée.',
    taste: "Lisse, au goût de lait et légèrement sucrée. Elle arrondit l'amertume du café.",
    serve: 'Une cuillerée dans un thé, un café ou un cacao chaud.',
    options: {
      '220-g': '220 g',
    },
  },
  'golden-tree-kingsbite': {
    summary: 'Le Ghana sur la langue : du vrai cacao ghanéen dans un chocolat au lait fondant.',
    taste:
      "Il craque, puis il fond. D'abord un cacao profond, puis la douceur du lait, sans être trop sucré.",
    serve: 'Seul, ou avec un verre de vin rouge ou un petit whisky.',
    options: {
      '100-g': 'Tablette, 100 g',
      '50-g': 'Tablette, 50 g',
      'box-of-10': 'Boîte de 10 tablettes (100 g)',
    },
  },
  'golden-tree-pebbles': {
    summary: "Croquants, colorés, et finis avant qu'on s'en aperçoive.",
    taste:
      'Une fine coque de sucre, une couche de chocolat ghanéen et une arachide grillée au milieu. Contient des arachides.',
    serve: 'Versez-en un bol sur la table et regardez-le se vider.',
    options: {
      pack: 'Paquet 350 g',
    },
  },
  'gordons-london-dry-gin': {
    summary: "Un genièvre net et un éclat d'agrumes. Le début d'un grand gin tonic.",
    taste: 'Frais et sec, entre le pin et le zeste de citron, avec une finale nette.',
    serve: 'Grand verre, beaucoup de glace, tonic froid et un quartier de citron vert.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'green-embroidered-kaftan': {
    summary:
      'Une broderie or et blanche au col, et de petites pierres qui accrochent la lumière. Le foulard est compris.',
    features: [
      'Caftan ample et fluide, vert profond',
      'Col brodé, orné de petites pierres',
      'Manches courtes',
      'Foulard assorti',
    ],
    wear: "L'Aïd, Noël, l'église et les photos de famille.",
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
    summary: 'Puissante, noire et douce-amère. Une stout qui a du caractère.',
    taste: 'Café torréfié et chocolat noir, quelques fruits noirs, puis une finale ferme et amère.',
    serve: 'Froide, avec un tilapia grillé, des brochettes ou un carré de chocolat noir.',
    options: {
      bottle: 'Bouteille 330 ml',
    },
  },
  'hansberg-panache': {
    summary: 'La bière et la limonade dans une boisson simple et ensoleillée.',
    taste: 'Léger, citronné et doucement sucré, avec juste une pointe de malt.',
    serve: 'Aussi froid que possible.',
    options: {
      each: 'Bouteille',
    },
  },
  'heineken-lager': {
    summary: 'Bouteille verte, verre froid, lager nette et fraîche.',
    taste: 'Un malt léger, une note fruitée discrète et une amertume douce qui finit en fraîcheur.',
    serve: "Très froide, avec des brochettes ou de l'igname frite.",
    options: {
      bottle: 'Bouteille 330 ml',
      'box-of-24': 'Carton de 24 bouteilles',
    },
  },
  'hi-spid': {
    summary: 'Un rouge rubis profond, aux herbes, avec une chaleur bien vive. Fabriqué au Ghana.',
    taste:
      'Terreux et légèrement sucré, avec le parfum doux et vanillé de la racine de mondia, puis beaucoup de chaleur en bouche.',
    serve: 'Une petite dose sur glace.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'holy-insecticide-spray': {
    summary:
      'Un spray insecticide polyvalent pour la maison, en deux formats. À tenir loin des enfants et des aliments.',
    options: {
      '600-ml': '600 ml',
      '750-ml': '750 ml',
    },
  },
  'honest-man-truth-edition': {
    summary:
      "Un litre entier dans un bel étui bleu et or. On dirait un cadeau avant même de l'ouvrir.",
    taste: 'Malté et tendre, avec du miel, un chêne léger et une finale chaude.',
    serve: 'Pur, ou avec un gros glaçon.',
    options: {
      '1-litre': '1 litre',
    },
  },
  'hunters-gold-cider': {
    summary: 'Comme croquer dans une pomme froide et craquante.',
    taste:
      'Pomme dorée, un peu de miel et une finale sèche et pétillante. Rafraîchissant dès la première gorgée.',
    serve: 'Sur glace, avec du poulet grillé ou des bananes plantains.',
    options: {
      'single-330-ml': 'Une bouteille 330 ml',
      'pack-of-6-330-ml': 'Pack de 6 (330 ml)',
    },
  },
  'jack-daniels-old-no-7': {
    summary: 'Vanille, caramel et chêne brûlé, adoucis goutte à goutte à travers le charbon.',
    taste:
      'Caramel et vanille, une touche de banane, puis le chêne grillé et une chaleur souple et fumée.',
    serve: 'Pur, sur glace, ou avec du cola.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'jack-daniels-tennessee-honey': {
    summary: 'Du miel doré versé sur un whiskey du Tennessee tout en souplesse.',
    taste:
      "Un miel épais et fleuri, des noix grillées et de la vanille, avec juste ce qu'il faut de chaleur. Pour ceux qui disent ne pas aimer le whiskey.",
    serve: 'Tout droit sorti du congélateur, ou avec de la limonade et de la glace.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'johnnie-walker-black-label': {
    summary:
      'Douze ans de patience. Fruits sombres, vanille douce et cette fameuse volute de fumée.',
    taste:
      "Riche et rond : raisin sec et zeste d'orange, caramel crémeux et vanille, puis une fumée douce qui s'attarde.",
    serve: "Pur, ou avec un seul gros glaçon. Un cadeau qui se passe d'explications.",
    options: {
      bottle: 'Bouteille',
    },
  },
  'johnnie-walker-red-label': {
    summary: 'Vif, épicé et fait pour les mélanges.',
    taste:
      'Pomme et poire fraîches, un éclat de cannelle et de poivre, puis une finale légère et fumée.',
    serve: 'Grand verre, glace, ginger ale et un quartier de citron vert.',
    options: {
      '1-litre': '1 litre',
      '200-ml': '200 ml',
    },
  },
  'joy-dadi-bitters': {
    summary:
      'Sombre, aux herbes et fièrement ghanéen. Pour ceux qui aiment les boissons de caractère.',
    taste: 'Racines et herbes terreuses, une amertume franche et une longue finale chaude.',
    serve: 'Une petite dose, pure ou bien froide.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'joy-one-tym': {
    summary: 'Doré et chaleureux, avec le parfum doux du prekese. Fabriqué au Ghana.',
    taste:
      'Le prekese, cette gousse parfumée des soupes ghanéennes, puis des herbes amères et une finale chaude.',
    serve: 'Une petite dose sur glace.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'jp-chenet-ice-edition': {
    summary: 'Une bouteille rose de bulles françaises, faite pour être servie sur glace.',
    taste: 'Des fruits rouges tout en douceur, un sucre léger et des bulles fines et vives.',
    serve: 'Dans un grand verre rempli de glace, avec des fraises si vous en avez.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'juss-fruit-juice': {
    summary: 'Épais, fruité et plein de couleur, dans une bouteille digne de la table.',
    taste: 'Des fruits mûrs et sucrés, à la texture douce et ample. Un dessert dans un verre.',
    serve: 'Frais et bien secoué. Demandez-nous les parfums du jour.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'kente-cloth-ombre': {
    summary:
      "Un kente tissé à la main qui change de couleur d'un bout à l'autre, comme un caramel qui devient or.",
    features: [
      'Tissé par des artisans à Morso',
      'La couleur change peu à peu le long du tissu',
      'Vendu par paquet',
    ],
    wear: "Mariages, fiançailles et cultes d'action de grâce. Écrivez-nous et nous vous montrerons les couleurs du jour.",
    options: {
      pack: 'Paquet',
    },
  },
  'kente-cloth-patterned': {
    summary:
      "Un kente tissé à la main, avec des losanges, des triangles et des bandes pris dans l'étoffe même.",
    features: [
      'Tissé par des artisans à Morso',
      'Les motifs sont tissés, pas imprimés',
      'Certains paquets ont une pièce unie assortie',
    ],
    wear: "Pour les jours où l'on prend des photos. Écrivez-nous et nous vous montrerons les motifs du jour.",
    options: {
      pack: 'Paquet',
    },
  },
  'kente-cloth-plain': {
    summary:
      "Un kente tissé à la main d'une seule couleur profonde, souvent avec un fin fil doré ou argenté.",
    features: ['Tissé par des artisans à Morso', 'Un tissage serré et solide', 'Vendu par paquet'],
    wear: 'Faites-en un kaba and slit, ou associez-le à une pièce à motifs. Écrivez-nous et nous vous montrerons les couleurs du jour.',
    options: {
      pack: 'Paquet',
    },
  },
  'lago-mini-party-cacao': {
    summary: 'Une bouchée, un craquement, encore une. De petites gaufrettes au cacao à partager.',
    taste: 'Une gaufrette légère et croustillante, avec une crème au cacao qui fond la première.',
    serve: 'Dans un bol, à côté du café.',
    options: {
      '125-g': 'Sachet 125 g',
      'box-of-12': 'Carton de 12 sachets',
    },
  },
  'lago-poker-cacao-wafers': {
    summary: 'Des gaufrettes italiennes croustillantes, garnies de crème au cacao.',
    taste: 'De fines couches qui se brisent, puis fondent en une crème douce et chocolatée.',
    serve: 'Avec un café chaud, ou émiettées sur une glace.',
    options: {
      pack: 'Paquet 150 g',
    },
  },
  'lago-poker-wafers': {
    summary: 'Le croquant de poche : vanille, noisette ou cacao.',
    taste:
      'La vanille est douce et crémeuse, la noisette grillée et riche, le cacao pour les amoureux du chocolat.',
    serve: "Dans la boîte à goûter, ou avec le thé de l'après-midi.",
    options: {
      vanilla: 'Vanille, 45 g',
      hazelnut: 'Noisette, 45 g',
      cocoa: 'Cacao, 45 g',
    },
  },
  'lago-roll': {
    summary: 'Croustillantes dehors, crémeuses dedans. Des gaufrettes roulées en quatre parfums.',
    taste:
      'Un craquement délicat, puis une vague de crème au cacao, au lait, à la fraise ou à la noisette.',
    serve: 'Trempez-en une dans un chocolat chaud. Vous nous remercierez.',
    options: {
      cocoa: 'Cacao, 80 g',
      'latte-milk': 'Lait, 80 g',
      strawberry: 'Fraise, 80 g',
      hazelnut: 'Noisette, 80 g',
    },
  },
  'legend-premium-whisky': {
    summary: 'Un vrai verre de whisky, sans vider votre portefeuille.',
    taste:
      'Léger et céréalier, une touche de caramel et une finale simple et chaude. Très bon en mélange.',
    serve: 'Avec du cola ou du ginger ale et beaucoup de glace.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'lifebuoy-soap': {
    summary:
      'Un savon à la mousse généreuse et au parfum frais et propre. Quatre variétés au choix, 175 g chacune.',
    options: {
      total: 'Total 10 (rouge), 175 g',
      herbal: 'Herbal (vert), 175 g',
      'lemon-fresh': 'Lemon Fresh (citron), 175 g',
      'pimple-protect': 'Pimple Protect (anti-boutons), 175 g',
    },
  },
  'lime-pleated-cape-maxi-dress': {
    summary:
      "Des plis fins du col à l'ourlet, et des manches qui s'ouvrent comme des ailes. La ceinture est comprise.",
    features: [
      'Entièrement plissée',
      "Longues manches cape qui s'ouvrent en grand",
      'Encolure ronde froncée',
      'Ceinture citron vert à boucle de perles',
    ],
    wear: 'Mariages, fiançailles, et toute salle où vous comptez entrer lentement.',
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
    summary:
      'Une mousse crémeuse et un parfum qui vous suit hors de la salle de bain. Sept au choix, 150 g chacun.',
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
    summary: "Sombre, doux et malté, avec une mousse crémeuse et pas une goutte d'alcool.",
    taste:
      'Caramel, pain grillé et un peu de mélasse, avec des bulles douces. Assez riche pour être un vrai plaisir.',
    serve: 'Glacé, ou versé sur de la glace pilée avec un peu de lait.',
    options: {
      'bottle-330-ml': 'Bouteille 330 ml',
      'can-330-ml': 'Canette 330 ml',
      'pack-of-12': 'Pack de 12 bouteilles',
    },
  },
  'mobile-sachet-water': {
    summary: 'Froide, pure et dans votre main en une seconde.',
    serve: "Mettez un sac entier au frais avant l'arrivée des invités.",
    options: {
      'single-sachet': 'Un sachet',
      'bag-of-30': 'Sac de 30 sachets',
    },
  },
  'mosketto-delicate-sweet': {
    summary:
      'Doux, tendre et légèrement pétillant. Le vin de ceux qui pensent ne pas aimer le vin.',
    taste:
      "Le rouge sent la fraise mûre et la cerise, le blanc la pêche et la fleur d'oranger. Léger, sucré, chatouillé de fines bulles.",
    serve: 'Bien frais, avec un gâteau, des fruits ou un plat épicé.',
    options: {
      white: 'Blanc',
      red: 'Rouge',
    },
  },
  'nederburg-baronne': {
    summary:
      "Prune noire et une touche d'épices. Un grand classique du Cap qui donne au dîner un air de fête.",
    taste: 'Prune mûre et cassis, un peu de cèdre et de poivre, puis des tanins souples et doux.',
    serve:
      "Ouvrez-le une demi-heure avant. Délicieux avec du bœuf, de l'agneau ou une soupe d'arachide.",
    options: {
      bottle: 'Bouteille',
    },
  },
  'nederburg-winemasters-cabernet-sauvignon': {
    summary:
      'Cassis, cerise noire et un murmure de chêne. Un rouge sérieux sans le prix qui va avec.',
    taste:
      "Ample et velouté : cassis et cerise noire d'abord, puis chocolat noir et cèdre, avec une finale ferme et sèche.",
    serve: 'Légèrement frais, avec un steak grillé, de la chèvre ou un fromage affiné.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'orijin-bitters': {
    summary: 'Racines, herbes et une pointe douce-amère, avec un goût de chez nous.',
    taste: 'Boisé et herbacé, avec des fruits noirs et amers et une finale chaude.',
    serve: 'Une petite dose sur glace, ou avec un peu de tonic.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'pasky-sachet-water': {
    summary: "De l'eau fraîche pour rentrer à pied, ou un sac entier pour la maison.",
    serve: 'Gardez un sac au frigo et un autre en réserve.',
    options: {
      'single-sachet': 'Un sachet',
      'bag-of-30': 'Sac de 30 sachets',
    },
  },
  'perdeberg-cellar-pinotage': {
    summary: "Prune, mûre et une pointe d'épices. Un Pinotage sud-africain à la finale souple.",
    taste:
      'Des fruits noirs mûrs dès la première gorgée, des tanins doux et une touche de vanille à la fin. Agréable seul, meilleur avec une grillade.',
    serve: 'Légèrement frais, avec des brochettes, des saucisses ou une pizza.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'perla-mineral-water': {
    summary: 'Fraîche, légère et plate.',
    taste: 'Pure et neutre, avec une finale douce.',
    serve: 'Bien fraîche, à côté de chaque assiette.',
    options: {
      'bottle-500-ml': 'Bouteille 500 ml',
      'pack-of-24': 'Pack de 24 bouteilles',
    },
  },
  'pink-balloon-kaftan': {
    summary: 'Des rayures bonbon et un bouquet de ballons. Ample, gai et frais par temps chaud.',
    features: [
      'Caftan long et ample à col en V',
      'Ballons rouges, jaunes, verts, bleus et violets',
      'Poches sur les côtés',
      'Foulard dans le même tissu, pour la tête, le cou ou la taille',
    ],
    wear: 'Un anniversaire, un brunch, ou un dimanche tranquille à la maison.',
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
    summary: "De fines bretelles, une fleur à l'épaule et un long tombé rose tout en souplesse.",
    features: [
      'Fines bretelles réglables',
      "Fleurs en tissu à la bretelle et au-dessus de l'ourlet",
      'Encolure froncée et ourlet à volant',
      'Ouverture pour la main sur le côté',
    ],
    wear: 'Garden-parties, baptêmes et après-midi à la plage. Des sandales plates suffisent.',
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
    summary: 'Ouvrir, croquer, recommencer. La tuile parfaitement salée.',
    taste: 'Une pomme de terre fine et dorée, avec juste assez de sel pour y revenir.',
    serve: 'Avec une bière froide ou un soda.',
    options: {
      can: 'Boîte',
    },
  },
  'pringles-texas-bbq': {
    summary: 'Un barbecue fumé et gourmand dans chaque craquement.',
    taste: 'Tomate sucrée, fumée de bois et une pointe acidulée sur une tuile qui éclate.',
    serve: 'Avec une lager froide ou un cola.',
    options: {
      can: 'Boîte',
    },
  },
  'ribbed-long-sleeve-jumpsuit': {
    summary:
      'Une fermeture, et vous voilà habillée. Des côtes douces et extensibles qui suivent chaque geste.',
    features: [
      "90\u00a0% nylon et 10\u00a0% élasthanne\u00a0: elle s'étire et reprend sa forme",
      'Fermeture éclair dans le dos',
      'Manches longues avec passe-pouces',
      'Bande ajustée à la taille',
      'Lavage à 30\u00a0°C',
    ],
    wear: 'Baskets et queue de cheval pour le sport, ou une chemise ouverte par-dessus pour la ville.',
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
      "Un vin sans alcool pour la table de communion, afin que toute l'assemblée partage la coupe.",
    taste: 'Un raisin souple et doux, sans alcool.',
    serve: 'Pour une église ? Envoyez-nous le nombre de bouteilles et nous vérifierons le stock.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'serengeti-sweet-white': {
    summary: "Fruits tropicaux mûrs et douceur de miel, frais jusqu'à embuer le verre.",
    taste:
      "Poire, ananas et une goutte de miel. Léger, tendre et vraiment doux, sans rien d'agressif.",
    serve:
      "Aussi froid que vous l'aimez, avec un poulet épicé, du riz jollof ou une salade de fruits.",
    options: {
      bottle: 'Bouteille',
    },
  },
  'smirnoff-chocolate-vodka': {
    summary: 'Un dessert en bouteille : une vodka souple au parfum de chocolat fondu.',
    taste: "Cacao doux et vanille d'abord, puis la chaleur nette de la vodka.",
    serve: 'Sur glace après le dîner, ou secouée avec du lait froid ou une liqueur à la crème.',
    options: {
      bottle: 'Bouteille',
    },
  },
  'smirnoff-no-21-vodka': {
    summary: 'Nette, souple et prête pour tous vos mélanges.',
    taste: 'Presque neutre, avec une touche de douceur et une chaleur poivrée à la fin.',
    serve: "Avec un jus d'orange frais, ou de l'eau gazeuse, du citron vert et de la glace.",
    options: {
      bottle: 'Bouteille',
    },
  },
  'special-ice-sachet-water': {
    summary: 'Meilleure quand elle est si froide que les dents le sentent un peu.',
    serve: "Mettez un sac sur la glace une heure avant l'arrivée des invités.",
    options: {
      'single-sachet': 'Un sachet',
      'bag-of-30': 'Sac de 30 sachets',
    },
  },
  sprite: {
    summary: 'Citron, citron vert et des bulles bien fraîches.',
    taste: "Vif et sucré, avec une pointe d'agrumes bien nette.",
    serve: "Glacé avec une tranche de citron vert. Il s'entend bien avec la vodka et le gin.",
    options: {
      'bottle-300-ml': 'Sans sucres, bouteille 300 ml',
    },
  },
  'sunlight-antibacterial-soap': {
    summary: "Un savon efficace au parfum vif d'orange juteuse.",
    options: {
      bar: 'Pain de savon 175 g',
    },
  },
  'tiered-denim-shirt-dress': {
    summary: "Du jean bleu clair en volants souples, avec une fermeture que l'on ouvre à son goût.",
    features: [
      'Demi-fermeture éclair avec un anneau doré',
      'Col chemise et manches courtes',
      'Volants froncés qui dansent',
      'Poches sur les côtés',
    ],
    wear: "Baskets blanches le samedi, boucles d'oreilles dorées le dimanche.",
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
    summary: 'Une petite boîte verte de douceur pour les lèvres sèches.',
    options: {
      tin: 'Boîte 20 g',
    },
  },
  'voltic-cool-pac-sachet-water': {
    summary:
      'Le sachet signé par un nom que vous connaissez déjà. Frais, rapide, vidé en quatre gorgées.',
    serve: 'Prenez le sac. Un seul ne suffit jamais.',
    options: {
      'single-sachet': 'Un sachet',
      'bag-of-30': 'Sac de 30 sachets',
    },
  },
};
