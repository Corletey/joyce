/** What a product is like to eat or drink. Facts such as prices are in src/content/products. */
export interface ProductText {
  /** What it is, in one short line. Also used in search results. */
  summary: string;
  taste?: string;
  /** Goes on from "Serve it". */
  serve?: string;
  /** For goods that are worn: what they are made of and what they have, one fact a line. */
  features?: string[];
  /** Goes on from "Wear it". */
  wear?: string;
  /** What each picture of the gallery shows, by picture id. Read aloud to people who cannot see it. */
  pictures?: Record<string, string>;
  /** Sizes or flavours, by option id. */
  options: Record<string, string>;
}

export const products: Record<string, ProductText> = {
  'adega-velha-6-anos': {
    summary: 'Portuguese brandy, aged six years in oak.',
    taste: 'Dried fruit, toasted oak and vanilla, with a long, warm finish.',
    serve: 'Neat, after dinner.',
    options: {
      bottle: 'Bottle',
    },
  },
  alvaro: {
    summary: 'A fizzy, fruity malt drink without alcohol.',
    taste: 'Crisp fruit and a soft malt taste, not too sweet.',
    serve: 'Ice cold.',
    options: {
      bottle: 'Bottle',
    },
  },
  'amarula-cream': {
    summary: 'Cream liqueur made with marula, a wild fruit from southern Africa.',
    taste: 'Caramel, vanilla and cream, then soft tropical fruit.',
    serve: 'Over ice, or poured on vanilla ice cream.',
    options: {
      '1-litre': '1 litre',
    },
  },
  'awake-purified-water': {
    summary: 'Purified still water in medium bottles.',
    options: {
      'bottle-750-ml': 'Medium bottle, 750 ml',
      'pack-of-16': 'Pack of 16 bottles',
    },
  },
  'baileys-irish-cream': {
    summary: 'Irish whiskey with cream, cocoa and vanilla.',
    taste: 'Like melted milk chocolate and vanilla ice cream, with a little whiskey warmth.',
    serve: 'Over ice, or in hot coffee.',
    options: {
      '1-litre': '1 litre',
    },
  },
  'bear-t-shirt-and-shorts-set': {
    summary: 'White T-shirt with a big painted bear, and red shorts to match.',
    features: [
      'T-shirt and shorts, sold together',
      'Red sleeves',
      'Shorts with an elastic waist, a drawstring and big pockets',
      'Wash at 30 °C',
    ],
    wear: 'For weekends and the beach.',
    pictures: {
      front: 'The T-shirt and shorts together',
      print: 'The painted bear on the T-shirt',
      waist: 'The waistband and drawstring of the shorts',
    },
    options: {
      'size-l': 'Size L',
    },
  },
  'bel-aqua-mineral-water': {
    summary: 'Still mineral water, in 500 ml and 750 ml bottles.',
    options: {
      'bottle-500-ml': 'Bottle 500 ml',
      'pack-of-24': 'Pack of 24 bottles, 500 ml',
      'bottle-750-ml': 'Medium bottle, 750 ml',
      'pack-of-12': 'Pack of 12 medium bottles, 750 ml',
    },
  },
  'bel-ice-signature': {
    summary: 'Fruity, fizzy and ready to drink.',
    taste: 'Sweet and a little sharp. At 18% alcohol, it is much stronger than beer.',
    serve: 'Very cold, over ice.',
    options: {
      'bottle-330-ml': 'Single 330 ml',
      'box-of-24': 'Box of 24 (330 ml)',
    },
  },
  'black-and-white-whisky': {
    summary: 'Light, gently sweet blended Scotch.',
    taste: 'Honey, vanilla and toasted grain, with a little smoke.',
    serve: 'Over ice, or with soda water and lemon.',
    options: {
      bottle: 'Bottle',
    },
  },
  'black-balloon-kaftan': {
    summary: 'Black and white stripes, with bright balloons on the front. The scarf is included.',
    features: [
      'Long, loose cut with a V-neck',
      'Pockets at the sides',
      'Scarf for your head, neck or waist',
    ],
    pictures: {
      front: 'The black and white kaftan on a hanger',
      balloons: 'The balloons on the front',
      scarf: 'The matching scarf laid over the kaftan',
    },
    options: {
      piece: 'Size: ask us',
    },
  },
  'black-bruin-energy-drink': {
    summary: 'Energy drink in a can.',
    taste: 'Sweet, tangy and fizzy.',
    serve: 'Ice cold.',
    options: {
      can: 'Can',
    },
  },
  'blue-balloon-sleeve-shirt-dress': {
    summary: 'Blue shirt dress with balloon sleeves and small rows of pearls.',
    features: [
      'Buttons all the way down',
      'Sleeves open at the shoulder',
      'Belt in the same fabric',
      'Loose cut',
    ],
    wear: 'For the office, church or lunch.',
    pictures: {
      front: 'The blue shirt dress on a hanger',
      sleeve: 'Pearls where the sleeve opens',
      belt: 'The belt across the back',
    },
    options: {
      'size-l': 'Size L',
    },
  },
  'captain-morgan-spiced-gold': {
    summary: 'Spiced rum in a small bottle.',
    taste: 'Caramel, vanilla, cinnamon and clove.',
    serve: 'With cola, ice and lime.',
    options: {
      '200-ml': '200 ml',
    },
  },
  'casal-garcia-fruitzy': {
    summary: 'Fruit-flavoured sparkling wine drink: passion fruit, strawberry or melon.',
    taste: 'Sweet and juicy. Passion fruit is the tangy one.',
    serve: 'Well chilled.',
    options: {
      'passion-fruit': 'Passion fruit',
      strawberry: 'Strawberry',
      melon: 'Melon',
    },
  },
  'club-premium-lager': {
    summary: 'Ghanaian lager, brewed since 1931.',
    taste: 'Light malt, a soft bitterness and a clean finish.',
    serve: 'Very cold, with grilled tilapia and banku.',
    options: {
      'large-bottle': 'Large bottle',
    },
  },
  'club-shandy': {
    summary: 'Lager with lemon, 2% alcohol.',
    taste: 'Crisp, lemony and a little sweet.',
    serve: 'Ice cold, with kelewele or salted groundnuts.',
    options: {
      bottle: 'Bottle',
    },
  },
  'coca-cola-original': {
    summary: 'In a can, a 300 ml bottle or a 1 litre bottle.',
    serve: 'Ice cold. The litre bottle is good for mixing.',
    options: {
      '1-litre': '1 litre',
      can: 'Can',
      'bottle-300-ml': 'Bottle 300 ml',
    },
  },
  'condor-peak-sweet-red': {
    summary: 'Sweet red wine from Mendoza, Argentina.',
    taste: 'Ripe cherries and plum jam.',
    serve: 'Lightly chilled, with khebab, jollof or chocolate.',
    options: {
      bottle: 'Bottle',
    },
  },
  'delacruz-slim-fit-chinos': {
    summary: 'Slim-fit cotton chinos in deep brown.',
    features: ['100% cotton', 'Slanted side pockets and buttoned back pockets', 'Checked lining'],
    wear: 'With a white shirt for work, or a polo at the weekend.',
    pictures: {
      front: 'The brown chinos on a hanger',
      pocket: 'A slanted side pocket and the Delacruz tag',
      back: 'A back pocket',
    },
    options: {
      'size-34': 'Size 34',
    },
  },
  'denim-button-front-midi-dress': {
    summary: 'Denim midi dress with gold-rimmed pearl buttons from collar to hem.',
    features: ['Open collar and short sleeves', 'Two flap pockets on the chest', 'Straight cut'],
    wear: 'With flat sandals, or a belt and heels.',
    pictures: {
      front: 'The denim dress on a hanger',
      pockets: 'Pearl buttons and two chest pockets',
      hips: 'The row of buttons down the front',
    },
    options: {
      piece: 'Size: ask us',
    },
  },
  'eagle-extra-stout': {
    summary: 'Dark stout with a dry, bitter finish.',
    taste: 'Roasted grain, dark chocolate and burnt sugar.',
    serve: 'Cold, with grilled meat.',
    options: {
      bottle: 'Bottle 375 ml',
    },
  },
  'eighty-eight-platinum-shirt': {
    summary: 'Charcoal cotton shirt with sleeves that roll up.',
    features: [
      '100% cotton',
      'Press studs down the front and on both chest pockets',
      'Raised stitching across the shoulders, with buttoned straps',
      'A tab holds the rolled sleeves',
    ],
    wear: 'Open over a white T-shirt, or closed with dark jeans.',
    pictures: {
      front: 'The shirt on a hanger, sleeves rolled up',
      collar: 'The collar, the chest pockets and the raised stitching',
      label: 'The label: 100% cotton',
    },
    options: {
      piece: 'Size: ask us',
    },
  },
  'everpure-sachet-water': {
    summary: 'Drinking water from Everpure, single or in bags of 30.',
    options: {
      'single-sachet': 'Single sachet',
      'bag-of-30': 'Bag of 30 sachets',
    },
  },
  'fanta-lemon': {
    summary: 'Sweet and sour, like fizzy lemonade.',
    serve: 'Ice cold.',
    options: {
      'bottle-300-ml': 'Bottle 300 ml',
    },
  },
  'fanta-orange': {
    summary: 'Sweet, juicy orange with plenty of fizz.',
    serve: 'Ice cold.',
    options: {
      'bottle-300-ml': 'Bottle 300 ml',
      'pack-of-12': 'Pack of 12 bottles',
    },
  },
  'festival-alcohol-free-wine': {
    summary: 'Wine drink with 0% alcohol, vanilla or muscatel.',
    taste: 'Vanilla is smooth, like a dessert. Muscatel is sweet and grapy.',
    serve: 'Well chilled, in wine glasses.',
    options: {
      vanilla: 'Vanilla, 750 ml',
      muscatel: 'Muscatel, 750 ml',
    },
  },
  'fuchsia-pearl-neck-dress': {
    summary: 'Fuchsia dress with pearls at the neck and a ring of fabric flowers.',
    features: [
      'Light, floaty fabric',
      'High frilled neck',
      'Puff sleeves to the elbow',
      'Loose skirt',
      'Keyhole opening at the back',
    ],
    wear: 'For weddings, birthdays and church.',
    pictures: {
      front: 'The fuchsia dress on a hanger',
      neck: 'Pearls and a frill at the neck',
      flowers: 'Fabric flowers around the skirt',
    },
    options: {
      piece: 'Size: ask us',
    },
  },
  'ginny-instant-coffee': {
    summary: 'Instant coffee in a 50 g tin.',
    taste: 'Dark and roasty, with a gentle bitterness.',
    serve: 'One teaspoon in hot water.',
    options: {
      pack: 'Tin 50 g',
    },
  },
  'ginny-milky-creamer': {
    summary: 'Creamer for tea, coffee and cocoa.',
    taste: 'Smooth, milky and lightly sweet.',
    options: {
      '220-g': '220 g',
    },
  },
  'golden-tree-kingsbite': {
    summary: 'Milk chocolate made with Ghanaian cocoa.',
    taste: 'Deep cocoa and creamy milk, not too sweet.',
    serve: 'On its own, or with red wine or whisky.',
    options: {
      '100-g': 'Bar, 100 g',
      '50-g': 'Bar, 50 g',
      'box-of-10': 'Box of 10 bars (100 g)',
    },
  },
  'golden-tree-pebbles': {
    summary: 'Roasted groundnuts in chocolate and a crisp sugar shell.',
    taste: 'Crunchy, then chocolatey. Contains peanuts.',
    options: {
      pack: 'Pack 350 g',
    },
  },
  'gordons-london-dry-gin': {
    summary: 'Dry gin with juniper and citrus.',
    taste: 'Fresh and dry, like pine and lemon peel.',
    serve: 'With tonic, lots of ice and a wedge of lime.',
    options: {
      bottle: 'Bottle',
    },
  },
  'green-embroidered-kaftan': {
    summary: 'Green kaftan with gold and white embroidery at the neck. The scarf is included.',
    features: ['Loose, flowing cut', 'Small stones at the neck', 'Short sleeves'],
    wear: 'For Eid, Christmas and church.',
    pictures: {
      front: 'The green kaftan on a hanger',
      embroidery: 'Gold and white embroidery at the neck',
      scarf: 'The matching scarf beside the embroidery',
    },
    options: {
      piece: 'Size: ask us',
    },
  },
  'guinness-foreign-extra-stout': {
    summary: 'Strong, dark stout.',
    taste: 'Roasted coffee, dark chocolate and a firm, bitter finish.',
    serve: 'Cold, with grilled tilapia or khebab.',
    options: {
      bottle: 'Bottle 330 ml',
    },
  },
  'hansberg-panache': {
    summary: 'Beer mixed with lemonade.',
    taste: 'Light, lemony and gently sweet.',
    serve: 'Very cold.',
    options: {
      each: 'Bottle',
    },
  },
  'heineken-lager': {
    summary: 'Dutch lager, clean and crisp.',
    taste: 'Light malt and a gentle bitterness.',
    serve: 'Very cold, with chinchinga or fried yam.',
    options: {
      bottle: 'Bottle 330 ml',
      'box-of-24': 'Box of 24 bottles',
    },
  },
  'hi-spid': {
    summary: 'Deep red herbal drink made in Ghana.',
    taste: 'Earthy and a little sweet, with mondia root and plenty of warmth.',
    serve: 'A small measure over ice.',
    options: {
      bottle: 'Bottle',
    },
  },
  'holy-insecticide-spray': {
    summary: 'Multi-purpose insect spray for the house. Keep it away from children and food.',
    options: {
      '600-ml': '600 ml',
      '750-ml': '750 ml',
    },
  },
  'honest-man-truth-edition': {
    summary: 'A litre of whisky in a blue and gold box.',
    taste: 'Malt, honey and light oak, with a warm finish.',
    serve: 'Neat, or with one large piece of ice.',
    options: {
      '1-litre': '1 litre',
    },
  },
  'hunters-gold-cider': {
    summary: 'Crisp apple cider from South Africa.',
    taste: 'Golden apple and a little honey.',
    serve: 'Over ice, with grilled chicken or plantain.',
    options: {
      'single-330-ml': 'Single 330 ml',
      'pack-of-6-330-ml': 'Pack of 6 (330 ml)',
    },
  },
  'jack-daniels-old-no-7': {
    summary: 'Tennessee whiskey, filtered through charcoal.',
    taste: 'Vanilla, caramel and toasted oak, with a smooth, smoky warmth.',
    serve: 'Neat, on ice, or with cola.',
    options: {
      bottle: 'Bottle',
    },
  },
  'jack-daniels-tennessee-honey': {
    summary: 'Tennessee whiskey with honey liqueur.',
    taste: 'Thick honey, roasted nuts and vanilla. Softer than plain whiskey.',
    serve: 'Ice cold, or with lemonade.',
    options: {
      bottle: 'Bottle',
    },
  },
  'johnnie-walker-black-label': {
    summary: 'Blended Scotch, aged at least 12 years.',
    taste: 'Raisin, orange peel, toffee and vanilla, with soft smoke.',
    serve: 'Neat, or with one large piece of ice.',
    options: {
      bottle: 'Bottle',
    },
  },
  'johnnie-walker-red-label': {
    summary: 'Blended Scotch, good for mixing.',
    taste: 'Apple and pear, cinnamon and pepper, with a little smoke.',
    serve: 'With ginger ale, ice and lime.',
    options: {
      '1-litre': '1 litre',
      '200-ml': '200 ml',
    },
  },
  'joy-dadi-bitters': {
    summary: 'Dark herbal bitters made in Ghana.',
    taste: 'Earthy roots and herbs, firmly bitter and warming.',
    serve: 'A small measure, neat or chilled.',
    options: {
      bottle: 'Bottle',
    },
  },
  'joy-one-tym': {
    summary: 'Golden herbal drink with prekese, made in Ghana.',
    taste: 'Sweet, fragrant prekese, then bitter herbs.',
    serve: 'A small measure over ice.',
    options: {
      bottle: 'Bottle',
    },
  },
  'jp-chenet-ice-edition': {
    summary: 'French sparkling wine, made to be served over ice.',
    taste: 'Soft red berries, gently sweet.',
    serve: 'In a big glass full of ice, with strawberries if you have them.',
    options: {
      bottle: 'Bottle',
    },
  },
  'juss-fruit-juice': {
    summary: 'Thick, sweet fruit juice. Ask us which flavours are in today.',
    serve: 'Chilled and shaken.',
    options: {
      bottle: 'Bottle',
    },
  },
  'kente-cloth-ombre': {
    summary: 'Handwoven kente that changes colour along the cloth.',
    features: [
      'Woven by craftsmen in Morso',
      'Sold by the pack',
      'Ask us which colours are in today',
    ],
    wear: 'For weddings, engagements and thanksgiving services.',
    options: {
      pack: 'Pack',
    },
  },
  'kente-cloth-patterned': {
    summary: 'Handwoven kente with diamonds, wedges and bands.',
    features: [
      'Woven by craftsmen in Morso',
      'The patterns are woven, not printed',
      'Some packs have a plain piece to match',
      'Ask us which patterns are in today',
    ],
    wear: 'For weddings, engagements and festivals.',
    options: {
      pack: 'Pack',
    },
  },
  'kente-cloth-plain': {
    summary: 'Handwoven kente in one colour, often with a fine gold or silver thread.',
    features: [
      'Woven by craftsmen in Morso',
      'A close, sturdy weave',
      'Sold by the pack',
      'Ask us which colours are in today',
    ],
    wear: 'As a kaba and slit, or beside a patterned piece.',
    options: {
      pack: 'Pack',
    },
  },
  'lago-mini-party-cacao': {
    summary: 'Bite-size wafers with cocoa cream.',
    taste: 'Light and crisp, with a smooth cocoa filling.',
    options: {
      '125-g': 'Bag 125 g',
      'box-of-12': 'Box of 12 bags',
    },
  },
  'lago-poker-cacao-wafers': {
    summary: 'Crisp Italian wafers with cocoa cream.',
    taste: 'Thin layers and a sweet, chocolatey filling.',
    serve: 'With coffee, or crumbled over ice cream.',
    options: {
      pack: 'Pack 150 g',
    },
  },
  'lago-poker-wafers': {
    summary: 'Small packs of wafers in vanilla, hazelnut or cocoa.',
    taste: 'Vanilla is creamy, hazelnut toasty, cocoa chocolatey.',
    options: {
      vanilla: 'Vanilla, 45 g',
      hazelnut: 'Hazelnut, 45 g',
      cocoa: 'Cocoa, 45 g',
    },
  },
  'lago-roll': {
    summary: 'Rolled wafers with a creamy filling, in four flavours.',
    taste: 'Crisp outside, soft inside: cocoa, milk, strawberry or hazelnut.',
    options: {
      cocoa: 'Cocoa, 80 g',
      'latte-milk': 'Milk, 80 g',
      strawberry: 'Strawberry, 80 g',
      hazelnut: 'Hazelnut, 80 g',
    },
  },
  'legend-premium-whisky': {
    summary: 'Light whisky, good for mixing.',
    taste: 'Grain and a touch of caramel.',
    serve: 'With cola or ginger ale and lots of ice.',
    options: {
      bottle: 'Bottle',
    },
  },
  'lifebuoy-soap': {
    summary: 'Bar soap with a fresh, clean scent, 175 g. Four kinds.',
    options: {
      total: 'Total 10 (red), 175 g',
      herbal: 'Herbal (green), 175 g',
      'lemon-fresh': 'Lemon Fresh, 175 g',
      'pimple-protect': 'Pimple Protect, 175 g',
    },
  },
  'lime-pleated-cape-maxi-dress': {
    summary: 'Lime maxi dress with fine pleats and long cape sleeves. The belt is included.',
    features: ['Gathered round neck', 'Belt with a ring of pearls for a buckle'],
    wear: 'For weddings and engagements.',
    pictures: {
      front: 'The lime dress on a hanger',
      pleats: 'The fine pleats of a cape sleeve',
      belt: 'The matching belt with its pearl buckle',
    },
    options: {
      piece: 'Size: ask us',
    },
  },
  'lux-botanicals-soap': {
    summary: 'Scented bar soap with a creamy lather, 150 g. Seven scents.',
    options: {
      'wake-me-up': 'Wake Me Up (floral musk)',
      'shake-me-up': 'Shake Me Up (waterlily)',
      'soft-touch': 'Soft Touch (rose and almond)',
      'soft-caress': 'Soft Caress (jasmine and silk)',
      'velvet-touch': 'Velvet Touch',
      'magical-spell': 'Magical Spell',
      'creamy-perfection': 'Creamy Perfection',
    },
  },
  'malta-guinness': {
    summary: 'Dark malt drink without alcohol.',
    taste: 'Toffee, toasted bread and molasses, with a soft fizz.',
    serve: 'Ice cold, or with a splash of milk.',
    options: {
      'bottle-330-ml': 'Bottle 330 ml',
      'can-330-ml': 'Can 330 ml',
      'pack-of-12': 'Pack of 12 bottles',
    },
  },
  'mobile-sachet-water': {
    summary: 'Drinking water from Mobile, single or in bags of 30.',
    options: {
      'single-sachet': 'Single sachet',
      'bag-of-30': 'Bag of 30 sachets',
    },
  },
  'mosketto-delicate-sweet': {
    summary: 'Light, sweet wine with a gentle fizz, white or red.',
    taste: 'The white is peach and orange blossom, the red strawberry and cherry.',
    serve: 'Well chilled, with cake, fruit or spicy food.',
    options: {
      white: 'White',
      red: 'Red',
    },
  },
  'nederburg-baronne': {
    summary: 'Smooth, dry red from South Africa.',
    taste: 'Ripe plum, blackcurrant and a little pepper.',
    serve: 'With beef, lamb or groundnut soup. Open it half an hour early.',
    options: {
      bottle: 'Bottle',
    },
  },
  'nederburg-winemasters-cabernet-sauvignon': {
    summary: 'Full, dry red from South Africa.',
    taste: 'Blackcurrant, black cherry, dark chocolate and oak.',
    serve: 'Slightly cool, with steak, goat or cheese.',
    options: {
      bottle: 'Bottle',
    },
  },
  'orijin-bitters': {
    summary: 'Bitters made with herbs, roots and fruit.',
    taste: 'Woody and bittersweet, with dark fruit.',
    serve: 'A small measure over ice, or with a little tonic.',
    options: {
      bottle: 'Bottle',
    },
  },
  'pasky-sachet-water': {
    summary: 'Drinking water from Pasky, single or in bags of 30.',
    options: {
      'single-sachet': 'Single sachet',
      'bag-of-30': 'Bag of 30 sachets',
    },
  },
  'perdeberg-cellar-pinotage': {
    summary: 'Dry South African red, soft and fruity.',
    taste: 'Plum, blackberry, a little spice and vanilla.',
    serve: 'Slightly cool, with khebab, sausages or pizza.',
    options: {
      bottle: 'Bottle',
    },
  },
  'perla-mineral-water': {
    summary: 'Still mineral water in 500 ml bottles.',
    options: {
      'bottle-500-ml': 'Bottle 500 ml',
      'pack-of-24': 'Pack of 24 bottles',
    },
  },
  'pink-balloon-kaftan': {
    summary: 'Pink and white stripes, with bright balloons on the front. The scarf is included.',
    features: [
      'Long, loose cut with a V-neck',
      'Pockets at the sides',
      'Scarf for your head, neck or waist',
    ],
    pictures: {
      front: 'The pink and white kaftan on a hanger',
      balloons: 'The balloons on the front',
      pocket: 'A pocket in the side',
    },
    options: {
      piece: 'Size: ask us',
    },
  },
  'pink-flower-strap-maxi-dress': {
    summary: 'Long pink dress with thin straps and fabric flowers.',
    features: [
      'Straps you can make longer or shorter',
      'Flowers at the strap and above the hem',
      'Gathered neckline and frilled hem',
      'Opening for your hand at the side',
    ],
    wear: 'For garden parties, naming ceremonies and the beach.',
    pictures: {
      front: 'The pink maxi dress on a hanger',
      strap: 'The flower at the strap',
      hem: 'Flowers above the frilled hem',
    },
    options: {
      'size-3xl': 'Size 3XL',
    },
  },
  'pringles-original': {
    summary: 'Thin, salted potato crisps in a can.',
    options: {
      can: 'Can',
    },
  },
  'pringles-texas-bbq': {
    summary: 'Barbecue-flavoured crisps in a can.',
    taste: 'Smoky and sweet, with a little tang.',
    options: {
      can: 'Can',
    },
  },
  'ribbed-long-sleeve-jumpsuit': {
    summary: 'Stretchy ribbed jumpsuit with long sleeves.',
    features: [
      '90% nylon and 10% spandex',
      'Zip at the back',
      'Thumb holes in the sleeves',
      'Snug band at the waist',
      'Wash at 30 °C',
    ],
    wear: 'For the gym, or with an open shirt on top.',
    pictures: {
      front: 'The jumpsuit on a hanger',
      sleeve: 'The ribbed fabric, the waistband and a thumb hole',
      label: 'The label: size L, 90% nylon and 10% spandex',
    },
    options: {
      'size-l': 'Size L',
    },
  },
  'san-simon-communion-wine': {
    summary: 'Communion wine without alcohol. For a church, tell us how many bottles you need.',
    taste: 'Soft, sweet grape.',
    options: {
      bottle: 'Bottle',
    },
  },
  'serengeti-sweet-white': {
    summary: 'Sweet white wine from South Africa.',
    taste: 'Pear, pineapple and a drop of honey.',
    serve: 'Very cold, with spicy chicken, jollof or fruit salad.',
    options: {
      bottle: 'Bottle',
    },
  },
  'smirnoff-chocolate-vodka': {
    summary: 'Smooth, sweet vodka with a chocolate taste.',
    taste: 'Cocoa and vanilla, then a clean warmth.',
    serve: 'Over ice, or shaken with cold milk.',
    options: {
      bottle: 'Bottle',
    },
  },
  'smirnoff-no-21-vodka': {
    summary: 'Clean, smooth vodka for mixing.',
    taste: 'Almost neutral, a little peppery.',
    serve: 'With orange juice, or soda and lime.',
    options: {
      bottle: 'Bottle',
    },
  },
  'special-ice-sachet-water': {
    summary: 'Drinking water from Special Ice, single or in bags of 30.',
    options: {
      'single-sachet': 'Single sachet',
      'bag-of-30': 'Bag of 30 sachets',
    },
  },
  sprite: {
    summary: 'Lemon and lime, without sugar.',
    serve: 'Ice cold, or with vodka or gin.',
    options: {
      'bottle-300-ml': 'Zero sugar, bottle 300 ml',
    },
  },
  'sunlight-antibacterial-soap': {
    summary: 'Antibacterial bar soap with an orange scent.',
    options: {
      bar: 'Bar 175 g',
    },
  },
  'tiered-denim-shirt-dress': {
    summary: 'Light blue denim dress with gathered tiers and a half zip.',
    features: ['Gold ring on the zip', 'Shirt collar and short sleeves', 'Pockets at the sides'],
    wear: 'With white trainers, or gold earrings.',
    pictures: {
      front: 'The light blue dress on a hanger',
      zip: 'The collar and the zip with its ring',
      tiers: 'The gathered tiers of the skirt',
    },
    options: {
      'size-xl': 'Size XL',
    },
  },
  'vaseline-lip-therapy-aloe': {
    summary: 'Lip balm with aloe for dry lips, in a 20 g tin.',
    options: {
      tin: 'Tin 20 g',
    },
  },
  'voltic-cool-pac-sachet-water': {
    summary: 'Drinking water from Voltic, single or in bags of 30.',
    options: {
      'single-sachet': 'Single sachet',
      'bag-of-30': 'Bag of 30 sachets',
    },
  },
};
