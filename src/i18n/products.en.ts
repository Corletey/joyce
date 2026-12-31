/** What a product is like to eat or drink. Facts such as prices are in src/content/products. */
export interface ProductText {
  /** One line that makes the reader want it. Also used in search results. */
  summary: string;
  taste?: string;
  serve?: string;
  /** For goods that are worn: what they are made of and what they have, one fact a line. */
  features?: string[];
  /** When and how to wear it. */
  wear?: string;
  /** What each picture of the gallery shows, by picture id. Read aloud to people who cannot see it. */
  pictures?: Record<string, string>;
  /** Sizes or flavours, by option id. */
  options: Record<string, string>;
}

export const products: Record<string, ProductText> = {
  'adega-velha-6-anos': {
    summary: 'Six years in oak, and you can taste every one: dried fig, vanilla and warm spice.',
    taste:
      'Smooth and glowing. Dried fruit and toasted oak first, then vanilla, then a long, warm finish that stays after the glass is down.',
    serve: 'Pour a small measure at room temperature after dinner, and sip it slowly.',
    options: {
      bottle: 'Bottle',
    },
  },
  alvaro: {
    summary: 'Crisp, bubbly and fruity, with a malty edge that keeps it from being too sweet.',
    taste:
      'Bright fruit up front, a soft malt taste behind it and plenty of fizz. All the refreshment, no alcohol.',
    serve: 'Ice cold, straight from the bottle.',
    options: {
      bottle: 'Bottle',
    },
  },
  'amarula-cream': {
    summary: 'Silky cream and wild marula fruit from southern Africa. A dessert you can pour.',
    taste:
      'Caramel and vanilla cream first, then a soft tropical fruitiness and a slow, gentle warmth.',
    serve: 'Over plenty of ice, or poured over a scoop of vanilla ice cream.',
    options: {
      '1-litre': '1 litre',
    },
  },
  'awake-purified-water': {
    summary: 'A bigger bottle for a longer day. Clean, light and still.',
    serve: 'Straight from the fridge, or in your bag for the road.',
    options: {
      'bottle-750-ml': 'Medium bottle, 750 ml',
      'pack-of-16': 'Pack of 16 bottles',
    },
  },
  'baileys-irish-cream': {
    summary: 'Cream, cocoa and vanilla, folded into Irish whiskey.',
    taste:
      'Like melted milk chocolate and vanilla ice cream, with a mellow whiskey glow at the end.',
    serve: 'Over ice after dinner, or stirred into hot coffee.',
    options: {
      '1-litre': '1 litre',
    },
  },
  'bear-t-shirt-and-shorts-set': {
    summary:
      'A big painted bear on a white tee, and bright red shorts to match. Two pieces, one price.',
    features: [
      'T-shirt and shorts, sold together',
      'White T-shirt with red sleeves and a painted bear',
      'Shorts with an elastic waist, a drawstring and big pockets',
      'Wash at 30 °C',
    ],
    wear: 'Weekends, beach days and long road trips.',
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
    summary: 'Clean, cool and still. The bottle to put on every table.',
    taste: 'Light and neutral, with nothing to get between you and your food.',
    serve: 'Chilled. Plan at least one bottle for every guest.',
    options: {
      'bottle-500-ml': 'Bottle 500 ml',
      'pack-of-24': 'Pack of 24 bottles, 500 ml',
      'bottle-750-ml': 'Medium bottle, 750 ml',
      'pack-of-12': 'Pack of 12 medium bottles, 750 ml',
    },
  },
  'bel-ice-signature': {
    summary: 'Fruity, fizzy and ready to open. No mixing needed.',
    taste:
      'Sweet and lightly sharp, with a lively sparkle. It tastes of fruit, but at 18% alcohol it is much stronger than beer.',
    serve: 'Very cold, over plenty of ice.',
    options: {
      'bottle-330-ml': 'Single 330 ml',
      'box-of-24': 'Box of 24 (330 ml)',
    },
  },
  'black-and-white-whisky': {
    summary: 'The whisky with the two terriers: light, gently sweet, with a wisp of smoke.',
    taste:
      'Soft honey and vanilla, a little toasted grain, and just a breath of smoke at the end. An easy whisky to like.',
    serve: 'Over ice, or topped up with cold soda water and a slice of lemon.',
    options: {
      bottle: 'Bottle',
    },
  },
  'black-balloon-kaftan': {
    summary:
      'Black and white stripes with a bunch of bright balloons floating across the front. The scarf comes with it.',
    features: [
      'Long, loose kaftan with a V-neck',
      'Balloons in red, yellow, green, blue and purple',
      'Pockets at the sides',
      'Scarf in the same cloth, for your head, neck or waist',
    ],
    wear: 'Slip it on, tie the scarf and go.',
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
    summary: 'Sweet, tangy and fizzy, in a can as black as the night.',
    taste: 'A sharp, sweet, fruity fizz with that familiar energy drink tang.',
    serve: 'Straight from the fridge.',
    options: {
      can: 'Can',
    },
  },
  'blue-balloon-sleeve-shirt-dress': {
    summary: 'A clear blue shirt dress with balloon sleeves, held by little rows of pearls.',
    features: [
      'Buttons all the way down',
      'Balloon sleeves that open at the shoulder, with pearl beads',
      'A belt in the same fabric, to draw in the waist',
      'Loose, swinging cut',
    ],
    wear: 'The office, church, or a lunch that runs late.',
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
    summary: 'Vanilla, brown sugar and warm spice in a golden little bottle.',
    taste:
      'Think caramel and vanilla with a pinch of cinnamon and clove. Sweet to begin, warm to finish.',
    serve: 'With cola, ice and a squeeze of lime. This is the drink cola was waiting for.',
    options: {
      '200-ml': '200 ml',
    },
  },
  'casal-garcia-fruitzy': {
    summary: 'Pop the cork on ripe fruit and soft bubbles. Passion fruit, strawberry or melon.',
    taste:
      'Juicy, sweet and sparkling. Passion fruit is the tangy one, strawberry the sweetest, melon the softest.',
    serve: 'Well chilled, in your nicest glasses.',
    options: {
      'passion-fruit': 'Passion fruit',
      strawberry: 'Strawberry',
      melon: 'Melon',
    },
  },
  'club-premium-lager': {
    summary: 'Golden, crisp and brewed in Ghana since 1931.',
    taste: 'Light malt, a soft bitterness and a clean, fresh finish.',
    serve: 'Very cold, shared between two glasses, with grilled tilapia and banku.',
    options: {
      'large-bottle': 'Large bottle',
    },
  },
  'club-shandy': {
    summary: 'Cold lager with a squeeze of lemon, light enough for a hot afternoon.',
    taste: 'Crisp and lemony with a soft sweetness. 2% alcohol.',
    serve: 'Ice cold, with kelewele or salted groundnuts.',
    options: {
      bottle: 'Bottle',
    },
  },
  'coca-cola-original': {
    summary: 'That first cold, fizzy sip. You already know.',
    taste: 'Caramel sweetness, a little spice and a sharp, tingling fizz.',
    serve: 'Ice cold. The litre bottle is made for sharing and for mixing.',
    options: {
      '1-litre': '1 litre',
      can: 'Can',
      'bottle-300-ml': 'Bottle 300 ml',
    },
  },
  'condor-peak-sweet-red': {
    summary: 'Ripe red fruit and a soft, natural sweetness, from Mendoza in Argentina.',
    taste:
      'Dark and juicy, like cherries and plum jam, with a gentle sweetness from the first sip to the last.',
    serve: 'Lightly chilled, with spicy khebab, jollof or a square of chocolate.',
    options: {
      bottle: 'Bottle',
    },
  },
  'delacruz-slim-fit-chinos': {
    summary: 'Clean-cut cotton chinos in deep brown. The pair that goes with every shirt you own.',
    features: [
      '100% cotton',
      'Slim fit',
      'Slanted side pockets and buttoned back pockets',
      'Checked lining on the inside',
    ],
    wear: 'A white shirt and loafers for work, a polo at the weekend.',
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
    summary:
      'Denim that has dressed up: pearl buttons with gold rims, all the way from collar to hem.',
    features: [
      'Gold-rimmed pearl buttons from top to bottom',
      'Open collar and short sleeves',
      'Two flap pockets on the chest',
      'Midi length with an easy, straight cut',
    ],
    wear: 'Flat sandals by day. A belt and heels after work.',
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
    summary: 'Black as midnight, with roasted malt and a proper bitter bite.',
    taste: 'Roasted grain, dark chocolate and a hint of burnt sugar, finishing dry and bitter.',
    serve: 'Cold, with something smoky off the grill.',
    options: {
      bottle: 'Bottle 375 ml',
    },
  },
  'eighty-eight-platinum-shirt': {
    summary:
      'Charcoal cotton with the sleeves already rolled. Sharp enough for town, easy enough for Saturday.',
    features: [
      '100% cotton',
      'Press studs down the front and on both chest pockets',
      'Raised stitching across the shoulders, with buttoned straps',
      'Long sleeves that roll up and stay up with a tab',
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
    summary: 'One twist of the corner and the heat is forgotten.',
    serve: 'Freeze a few overnight and let them melt slowly on the way.',
    options: {
      'single-sachet': 'Single sachet',
      'bag-of-30': 'Bag of 30 sachets',
    },
  },
  'fanta-lemon': {
    summary: 'Sharp, sunny lemon with a big fizz.',
    taste: 'Sweet and sour in the same mouthful, like fresh lemonade with bubbles.',
    serve: 'Ice cold on a hot afternoon.',
    options: {
      'bottle-300-ml': 'Bottle 300 ml',
    },
  },
  'fanta-orange': {
    summary: 'Bright, sweet orange and a rush of bubbles.',
    taste: 'Juicy, candy-sweet orange with a lively fizz. A childhood favourite that never left.',
    serve: 'Ice cold, with anything fried and salty.',
    options: {
      'bottle-300-ml': 'Bottle 300 ml',
      'pack-of-12': 'Pack of 12 bottles',
    },
  },
  'festival-alcohol-free-wine': {
    summary: 'All the ceremony of a wine bottle, with 0% alcohol. Vanilla or muscatel.',
    taste: 'The vanilla is smooth like a dessert. The muscatel is all sweet, flowery grape.',
    serve: 'Well chilled in wine glasses, so everyone at the table can join the toast.',
    options: {
      vanilla: 'Vanilla, 750 ml',
      muscatel: 'Muscatel, 750 ml',
    },
  },
  'fuchsia-pearl-neck-dress': {
    summary: 'Pearls at the neck, puff sleeves, and a ring of flowers that moves when you do.',
    features: [
      'Light, floaty fabric in bright fuchsia',
      'High frilled neck with a row of pearl beads',
      'Puff sleeves to the elbow',
      'Fabric flowers all round, above a loose skirt',
      'Keyhole opening at the back',
    ],
    wear: 'Weddings, birthdays and church. Add plain heels and let the flowers do the talking.',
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
    summary: 'Open the tin and wake the whole kitchen.',
    taste:
      'Dark and roasty with a gentle bitterness. Strong if you like it strong, mellow with milk.',
    serve: 'One teaspoon in hot water. Add Ginny creamer for a softer cup.',
    options: {
      pack: 'Tin 50 g',
    },
  },
  'ginny-milky-creamer': {
    summary: 'Turns a plain cup of tea or coffee silky and golden.',
    taste: 'Smooth, milky and lightly sweet. It rounds off the bitterness in coffee.',
    serve: 'Stir a spoonful into hot tea, coffee or cocoa.',
    options: {
      '220-g': '220 g',
    },
  },
  'golden-tree-kingsbite': {
    summary: 'Ghana on your tongue: real Ghanaian cocoa in a smooth milk chocolate bar.',
    taste: 'It snaps, then it melts. Deep cocoa first, creamy milk after, and not too sweet.',
    serve: 'On its own, or with a glass of red wine or a small whisky.',
    options: {
      '100-g': 'Bar, 100 g',
      '50-g': 'Bar, 50 g',
      'box-of-10': 'Box of 10 bars (100 g)',
    },
  },
  'golden-tree-pebbles': {
    summary: 'Crunchy, colourful and gone before you know it.',
    taste:
      'A thin sugar shell, a layer of Ghanaian chocolate and a roasted groundnut in the middle. Contains peanuts.',
    serve: 'Pour a bowl for the table and watch it empty.',
    options: {
      pack: 'Pack 350 g',
    },
  },
  'gordons-london-dry-gin': {
    summary: 'Crisp juniper and a snap of citrus. The start of a great gin and tonic.',
    taste: 'Fresh and dry, like pine and lemon peel, with a clean finish.',
    serve: 'Tall glass, lots of ice, cold tonic and a wedge of lime.',
    options: {
      bottle: 'Bottle',
    },
  },
  'green-embroidered-kaftan': {
    summary:
      'Gold and white embroidery at the neck, with little stones that catch the light. The scarf comes with it.',
    features: [
      'Loose, flowing kaftan in deep green',
      'Embroidered neck set with small stones',
      'Short sleeves',
      'Matching scarf',
    ],
    wear: 'Eid, Christmas, church and family photographs.',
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
    summary: 'Bold, black and bittersweet. Stout with something to say.',
    taste: 'Roasted coffee and dark chocolate, a little dark fruit, then a firm, bitter finish.',
    serve: 'Cold, with grilled tilapia, khebab or a square of dark chocolate.',
    options: {
      bottle: 'Bottle 330 ml',
    },
  },
  'hansberg-panache': {
    summary: 'Beer and lemonade in one easy, sunny drink.',
    taste: 'Light, lemony and gently sweet, with just a hint of malt.',
    serve: 'As cold as you can get it.',
    options: {
      each: 'Bottle',
    },
  },
  'heineken-lager': {
    summary: 'Green bottle, cold glass, clean crisp lager.',
    taste: 'Light malt, a faint fruity note and a gentle bitterness that finishes fresh.',
    serve: 'Very cold, with chinchinga or fried yam.',
    options: {
      bottle: 'Bottle 330 ml',
      'box-of-24': 'Box of 24 bottles',
    },
  },
  'hi-spid': {
    summary: 'Deep ruby red and herbal, with a warm, spirited kick. Made in Ghana.',
    taste:
      'Earthy and a little sweet, with the soft, vanilla-like scent of mondia root, then plenty of warmth on the way down.',
    serve: 'A small measure over ice.',
    options: {
      bottle: 'Bottle',
    },
  },
  'holy-insecticide-spray': {
    summary:
      'A multi-purpose insect spray for the house, in two sizes. Keep it away from children and food.',
    options: {
      '600-ml': '600 ml',
      '750-ml': '750 ml',
    },
  },
  'honest-man-truth-edition': {
    summary:
      'A full litre in a handsome blue and gold box. It looks like a gift before you open it.',
    taste: 'Malty and mellow, with honey, light oak and a warm finish.',
    serve: 'Neat, or with one large piece of ice.',
    options: {
      '1-litre': '1 litre',
    },
  },
  'hunters-gold-cider': {
    summary: 'Like biting into a cold, crisp apple.',
    taste: 'Golden apple, a little honey and a clean, dry sparkle. Refreshing from the first sip.',
    serve: 'Over ice, with grilled chicken or a plate of plantain.',
    options: {
      'single-330-ml': 'Single 330 ml',
      'pack-of-6-330-ml': 'Pack of 6 (330 ml)',
    },
  },
  'jack-daniels-old-no-7': {
    summary: 'Vanilla, caramel and charred oak, mellowed drop by drop through charcoal.',
    taste:
      'Sweet caramel and vanilla, a touch of banana, then toasted oak and a smooth, smoky warmth.',
    serve: 'Neat, on the rocks, or with cola and ice.',
    options: {
      bottle: 'Bottle',
    },
  },
  'jack-daniels-tennessee-honey': {
    summary: 'Golden honey poured over smooth Tennessee whiskey.',
    taste:
      'Thick, floral honey with roasted nuts and vanilla, and just enough whiskey warmth. The one for people who say they do not like whiskey.',
    serve: 'Straight from the freezer, or with lemonade and ice.',
    options: {
      bottle: 'Bottle',
    },
  },
  'johnnie-walker-black-label': {
    summary: 'Twelve years in the making. Dark fruit, sweet vanilla and that famous curl of smoke.',
    taste:
      'Rich and rounded: raisin and orange peel, creamy toffee and vanilla, then soft, lingering smoke.',
    serve: 'Neat, or with a single large piece of ice. A gift that needs no explaining.',
    options: {
      bottle: 'Bottle',
    },
  },
  'johnnie-walker-red-label': {
    summary: 'Bright, spicy and made for mixing.',
    taste: 'Fresh apple and pear, a crackle of cinnamon and pepper, then a light, smoky finish.',
    serve: 'Tall glass, ice, ginger ale and a wedge of lime.',
    options: {
      '1-litre': '1 litre',
      '200-ml': '200 ml',
    },
  },
  'joy-dadi-bitters': {
    summary: 'Dark, herbal and proudly Ghanaian. For people who like their drink to bite back.',
    taste: 'Earthy roots and herbs, a firm bitterness and a long, warming finish.',
    serve: 'A small measure, neat or well chilled.',
    options: {
      bottle: 'Bottle',
    },
  },
  'joy-one-tym': {
    summary: 'Golden and warming, with the sweet scent of prekese. Made in Ghana.',
    taste:
      'Fragrant prekese, the spice you know from light soup, then bitter herbs and a warm finish.',
    serve: 'A small measure over ice.',
    options: {
      bottle: 'Bottle',
    },
  },
  'jp-chenet-ice-edition': {
    summary: 'A pink bottle of French bubbles, made to be poured over ice.',
    taste: 'Soft red berries, a gentle sweetness and a fine, lively sparkle.',
    serve: 'In a big glass filled with ice, with strawberries if you have them.',
    options: {
      bottle: 'Bottle',
    },
  },
  'juss-fruit-juice': {
    summary: 'Thick, fruity and full of colour, in a bottle worth putting on the table.',
    taste: 'Ripe, sweet fruit with a soft, full texture. It tastes like dessert in a glass.',
    serve: 'Chilled and shaken. Ask us which flavours are in today.',
    options: {
      bottle: 'Bottle',
    },
  },
  'kente-cloth-ombre': {
    summary:
      'Handwoven kente that changes colour from one end to the other, like caramel melting into gold.',
    features: [
      'Woven by craftsmen in Morso',
      'The colour changes slowly along the cloth',
      'Sold by the pack',
    ],
    wear: 'Weddings, engagements and thanksgiving services. Send us a message and we will show you the colours in the shop today.',
    options: {
      pack: 'Pack',
    },
  },
  'kente-cloth-patterned': {
    summary: 'Handwoven kente with diamonds, wedges and bands worked right into the cloth.',
    features: [
      'Woven by craftsmen in Morso',
      'The patterns are woven, not printed',
      'Some packs have a plain piece to match',
    ],
    wear: 'For the days when people take photographs. Send us a message and we will show you the patterns in the shop today.',
    options: {
      pack: 'Pack',
    },
  },
  'kente-cloth-plain': {
    summary: 'Handwoven kente in one deep, even colour, often with a fine gold or silver thread.',
    features: ['Woven by craftsmen in Morso', 'A close, sturdy weave', 'Sold by the pack'],
    wear: 'Sew it into a kaba and slit, or set it beside a patterned piece. Send us a message and we will show you the colours in the shop today.',
    options: {
      pack: 'Pack',
    },
  },
  'lago-mini-party-cacao': {
    summary: 'One bite, one crunch, one more. Little cocoa wafers for a crowd.',
    taste: 'Light, crisp wafer with a smooth cocoa cream that melts first.',
    serve: 'Tip them into a bowl next to the coffee.',
    options: {
      '125-g': 'Bag 125 g',
      'box-of-12': 'Box of 12 bags',
    },
  },
  'lago-poker-cacao-wafers': {
    summary: 'Crisp Italian wafers, stacked with cocoa cream.',
    taste: 'Thin layers that shatter, then melt into sweet, chocolatey cream.',
    serve: 'With hot coffee, or crumbled over ice cream.',
    options: {
      pack: 'Pack 150 g',
    },
  },
  'lago-poker-wafers': {
    summary: 'A pocket-size crunch in vanilla, hazelnut or cocoa.',
    taste:
      "Vanilla is soft and creamy, hazelnut is toasty and rich, cocoa is the chocolate lover's pick.",
    serve: 'In a lunch box, or with your afternoon tea.',
    options: {
      vanilla: 'Vanilla, 45 g',
      hazelnut: 'Hazelnut, 45 g',
      cocoa: 'Cocoa, 45 g',
    },
  },
  'lago-roll': {
    summary: 'Crisp outside, creamy inside. Rolled wafers in four flavours.',
    taste: 'A delicate crackle, then a rush of cocoa, milk, strawberry or hazelnut cream.',
    serve: 'Dip one in hot chocolate and thank us later.',
    options: {
      cocoa: 'Cocoa, 80 g',
      'latte-milk': 'Milk, 80 g',
      strawberry: 'Strawberry, 80 g',
      hazelnut: 'Hazelnut, 80 g',
    },
  },
  'legend-premium-whisky': {
    summary: 'A proper whisky pour that leaves change in your pocket.',
    taste: 'Light and grainy with a touch of caramel and a warm, simple finish. A good mixer.',
    serve: 'With cola or ginger ale and lots of ice.',
    options: {
      bottle: 'Bottle',
    },
  },
  'lifebuoy-soap': {
    summary:
      'A rich, foaming bar with a fresh, clean scent. Four kinds to choose from, 175 g each.',
    options: {
      total: 'Total 10 (red), 175 g',
      herbal: 'Herbal (green), 175 g',
      'lemon-fresh': 'Lemon Fresh, 175 g',
      'pimple-protect': 'Pimple Protect, 175 g',
    },
  },
  'lime-pleated-cape-maxi-dress': {
    summary:
      'Fine pleats from neck to hem, and sleeves that open like wings. The belt comes with it.',
    features: [
      'Fine pleats all over',
      'Long cape sleeves that open wide',
      'Gathered round neck',
      'Lime belt with a ring of pearls for a buckle',
    ],
    wear: 'Weddings, engagements, and any room you plan to walk into slowly.',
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
    summary:
      'Creamy lather and a scent that follows you out of the bathroom. Seven to choose from, 150 g each.',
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
    summary: 'Dark, sweet and malty, with a creamy head and no alcohol at all.',
    taste:
      'Toffee, toasted bread and a little molasses, with a soft fizz. Rich enough to feel like a treat.',
    serve: 'Ice cold, or poured over crushed ice with a splash of milk.',
    options: {
      'bottle-330-ml': 'Bottle 330 ml',
      'can-330-ml': 'Can 330 ml',
      'pack-of-12': 'Pack of 12 bottles',
    },
  },
  'mobile-sachet-water': {
    summary: 'Cold, clean and in your hand in a second.',
    serve: 'Chill a whole bag before your guests arrive.',
    options: {
      'single-sachet': 'Single sachet',
      'bag-of-30': 'Bag of 30 sachets',
    },
  },
  'mosketto-delicate-sweet': {
    summary: 'Soft, sweet and gently fizzy. The wine for people who think they do not like wine.',
    taste:
      'The red is all ripe strawberry and cherry; the white is peach and orange blossom. Light, sweet and tickled with fine bubbles.',
    serve: 'Well chilled, with cake, fruit or spicy food.',
    options: {
      white: 'White',
      red: 'Red',
    },
  },
  'nederburg-baronne': {
    summary:
      'Dark plum and a lick of spice. A classic Cape red that makes dinner feel like an occasion.',
    taste: 'Ripe plum and blackcurrant, a little cedar and pepper, then smooth, soft tannins.',
    serve: 'Open it half an hour early. Lovely with beef, lamb or a rich groundnut soup.',
    options: {
      bottle: 'Bottle',
    },
  },
  'nederburg-winemasters-cabernet-sauvignon': {
    summary:
      'Blackcurrant, dark cherry and a whisper of oak. A serious red without the serious price.',
    taste:
      'Full and velvety: cassis and black cherry first, then dark chocolate and cedar, with a firm, dry finish.',
    serve: 'Slightly cool, with grilled steak, goat or mature cheese.',
    options: {
      bottle: 'Bottle',
    },
  },
  'orijin-bitters': {
    summary: 'Roots, herbs and a bittersweet edge, with a taste of home.',
    taste: 'Woody and herbal, with dark, bitter fruit and a warming finish.',
    serve: 'A small measure over ice, or with a little tonic.',
    options: {
      bottle: 'Bottle',
    },
  },
  'pasky-sachet-water': {
    summary: 'Cold water for the walk home, or a whole bag for the house.',
    serve: 'Keep one bag in the fridge and one in reserve.',
    options: {
      'single-sachet': 'Single sachet',
      'bag-of-30': 'Bag of 30 sachets',
    },
  },
  'perdeberg-cellar-pinotage': {
    summary: 'Plum, blackberry and a little spice. A South African Pinotage with a smooth finish.',
    taste:
      'Ripe dark fruit from the first sip, soft tannins, and a hint of vanilla at the end. Easy on its own, better with something off the grill.',
    serve: 'Slightly cool, with khebab, sausages or pizza.',
    options: {
      bottle: 'Bottle',
    },
  },
  'perla-mineral-water': {
    summary: 'Fresh, light and still.',
    taste: 'Clean and neutral, with a soft finish.',
    serve: 'Chilled, beside every plate.',
    options: {
      'bottle-500-ml': 'Bottle 500 ml',
      'pack-of-24': 'Pack of 24 bottles',
    },
  },
  'pink-balloon-kaftan': {
    summary: 'Candy stripes and a bunch of balloons. Loose, cheerful and cool on a hot day.',
    features: [
      'Long, loose kaftan with a V-neck',
      'Balloons in red, yellow, green, blue and purple',
      'Pockets at the sides',
      'Scarf in the same cloth, for your head, neck or waist',
    ],
    wear: 'Birthdays, brunch, or a slow Sunday at home.',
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
    summary: 'Thin straps, a flower at the shoulder, and a long, easy fall of pink.',
    features: [
      'Thin straps you can make longer or shorter',
      'Fabric flowers at the strap and above the hem',
      'Gathered neckline and a frilled hem',
      'Opening for your hand at the side',
    ],
    wear: 'Garden parties, naming ceremonies and beach afternoons. Flat sandals are enough.',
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
    summary: 'Pop, crunch, repeat. The perfectly salted crisp.',
    taste: 'Thin, golden potato with just enough salt to keep your hand going back.',
    serve: 'With a cold beer or a soft drink.',
    options: {
      can: 'Can',
    },
  },
  'pringles-texas-bbq': {
    summary: 'Sticky, smoky barbecue in every crunch.',
    taste: 'Sweet tomato, woodsmoke and a little tang, dusted on a crisp that shatters.',
    serve: 'With a cold lager or cola.',
    options: {
      can: 'Can',
    },
  },
  'ribbed-long-sleeve-jumpsuit': {
    summary: 'One zip and you are dressed. Soft, stretchy ribs that follow every move.',
    features: [
      '90% nylon and 10% spandex, so it stretches and springs back',
      'Zip at the back',
      'Long sleeves with thumb holes',
      'Snug band at the waist',
      'Wash at 30 °C',
    ],
    wear: 'Trainers and a ponytail for the gym, or an open shirt on top for the street.',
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
    summary:
      'Wine without alcohol for the communion table, so the whole congregation can share the cup.',
    taste: 'Soft, sweet grape and no alcohol.',
    serve: 'Buying for a church? Send us the number of bottles and we will check the stock.',
    options: {
      bottle: 'Bottle',
    },
  },
  'serengeti-sweet-white': {
    summary: 'Ripe tropical fruit and honeyed sweetness, chilled until the glass mists over.',
    taste:
      'Pear, pineapple and a drop of honey. Light, soft and properly sweet, with no sharp edges.',
    serve: 'As cold as you like it, with spicy chicken, jollof or fruit salad.',
    options: {
      bottle: 'Bottle',
    },
  },
  'smirnoff-chocolate-vodka': {
    summary: 'Dessert in a bottle: smooth vodka with the smell of melted chocolate.',
    taste: 'Sweet cocoa and vanilla up front, then clean vodka warmth underneath.',
    serve: 'Over ice after dinner, or shaken with cold milk or cream liqueur.',
    options: {
      bottle: 'Bottle',
    },
  },
  'smirnoff-no-21-vodka': {
    summary: 'Clean, smooth and ready for anything you mix with it.',
    taste: 'Almost neutral, with a hint of sweetness and a peppery warmth at the end.',
    serve: 'With fresh orange juice, or soda, lime and ice.',
    options: {
      bottle: 'Bottle',
    },
  },
  'special-ice-sachet-water': {
    summary: 'Best when it is so cold that it hurts your teeth a little.',
    serve: 'Put a bag on ice an hour before the guests come.',
    options: {
      'single-sachet': 'Single sachet',
      'bag-of-30': 'Bag of 30 sachets',
    },
  },
  sprite: {
    summary: 'Lemon, lime and a clean, cold fizz.',
    taste: 'Crisp and sweet with a sharp citrus snap.',
    serve: 'Ice cold with a slice of lime. A natural partner for vodka or gin.',
    options: {
      'bottle-300-ml': 'Zero sugar, bottle 300 ml',
    },
  },
  'sunlight-antibacterial-soap': {
    summary: 'A hard-working bar with a bright, juicy orange scent.',
    options: {
      bar: 'Bar 175 g',
    },
  },
  'tiered-denim-shirt-dress': {
    summary: 'Light blue denim that falls in soft tiers, with a zip you open as far as you like.',
    features: [
      'Half zip with a gold ring to pull',
      'Shirt collar and short sleeves',
      'Gathered tiers that swing',
      'Pockets at the sides',
    ],
    wear: 'White trainers on Saturday, gold earrings on Sunday.',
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
    summary: 'A little green tin of softness for dry lips.',
    options: {
      tin: 'Tin 20 g',
    },
  },
  'voltic-cool-pac-sachet-water': {
    summary: 'The sachet from a name you already know. Cold, quick and gone in four gulps.',
    serve: 'Buy the bag. Singles never last.',
    options: {
      'single-sachet': 'Single sachet',
      'bag-of-30': 'Bag of 30 sachets',
    },
  },
};
