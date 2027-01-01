import { site } from '../constants/index.ts';

const twoDigits = (minutes: number) => String(minutes).padStart(2, '0');
const clock = (hour: number, minutes = 0) =>
  `${hour % 12 || 12}${minutes ? `:${twoDigits(minutes)}` : ''}${hour < 12 ? 'am' : 'pm'}`;
/**
 * Built from the constants, so a change of hours reaches every sentence. The spaces between the hours
 * are fixed ones, which keep "9am to 8pm" on one line.
 */
const openingHours = `Monday to Saturday, ${clock(site.hours.opens)}\u00a0to\u00a0${clock(site.hours.closes)}`;

/** The shop as people in the area know it. The drawn map shows the hotel and names the neighbour. */
const neighbour = 'next door to Africamy';
const landmark = `${neighbour} and close to the University Hotel`;

/** Every word on screen in English. fr.ts must hold the same entries: the type check enforces it. */
export const en = {
  locale: 'en-GH',
  /** How dates and amounts are written. */
  formatLocale: 'en-GB',
  languageName: 'English',
  descriptor: 'Wine & Spirits',
  tagline: 'Good bottles, close to home.',
  description: `Joyce's Choice is a wine and spirits shop in Sissanso, Bomso, Kumasi. See prices, build your list and send it to us. Open ${openingHours}.`,
  landmark,
  streets: 'Just south of Accra Road (N6), off J.K. Acheampong Avenue',
  hours: {
    label: openingHours,
    closedDay: 'Closed on Sunday.',
    days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    clock,
    open: (until: string) => `Open now, until ${until}`,
    opensToday: (time: string) => `Closed now, opens ${time} today`,
    opensTomorrow: (time: string) => `Closed now, opens ${time} tomorrow`,
    opensOn: (time: string, day: string) => `Closed now, opens ${time} ${day}`,
    closed: 'Closed',
  },
  /**
   * Wording required by section 3.11.2 of the Ghana FDA advertising guidelines
   * (FDA/DRI/DMS/GL-ADV/2023/01). Do not shorten or remove. See docs/compliance.md.
   */
  healthWarnings: [
    'Drink responsibly.',
    'Not for sale to persons under 18 years of age.',
    'Not recommended for pregnant women and lactating mothers.',
    "Don't drink and drive.",
  ],
  /** Shown when JavaScript is off. The phone number follows it. */
  noScript:
    'This site is for people aged 18 and over. The list needs JavaScript, which is switched off, but you can still see our prices. To order, call or text',
  /** Says what is on the picture beside a shared link, for people who cannot see it. */
  shared: {
    front: "The front of Joyce's Choice, with a red awning over the door",
    window: (goods: string) => `${goods} in the window of Joyce's Choice`,
    /** The button that sends a page to somebody else, and the message that comes with it. */
    send: 'Share on WhatsApp',
    message: (title: string, address: string) => `${title}: ${address}`,
    product: (name: string) => `${name} at Joyce's Choice in Bomso, Kumasi`,
    prices: "The prices at Joyce's Choice in Bomso, Kumasi",
  },
  nav: {
    skip: 'Skip to content',
    main: 'Main',
    home: 'Home page',
    stripLabel: 'Opening hours and language',
    strip: 'Collect from the shop, or ask us to find a rider.',
    shop: 'Shop',
    finder: 'Find my drink',
    /** The same page in the menu, where space is short. */
    finderShort: 'Find my drink',
    party: 'Party',
    blog: 'Blog',
    visit: 'Visit',
    order: 'How to order',
    list: 'My list',
    breadcrumb: 'Breadcrumb',
  },
  footer: {
    sections: 'Shop sections',
    help: 'Help',
    findUs: 'Find us',
    call: (phone: string) => `Call ${phone}`,
    directions: 'Get directions',
    prices: 'Price list',
    party: 'How many bottles',
    invitation: 'Make an invitation',
    labels: 'Souvenir labels',
    about: 'About the shop',
    privacy: 'Privacy',
    top: 'Back to top',
  },
  /** Under the bottle that fills up when somebody arrives at the site. */
  arriving: 'Setting out the bottles',
  /** Shown when a part of a page fails. The phone number follows it. */
  trouble: {
    text: 'Something on this page is not working.',
    help: 'Load it again, or call us on',
    reload: 'Load again',
    close: 'Close',
  },
  age: {
    question: 'Are you 18 or older?',
    why: 'We sell alcohol, so we have to ask before you come in.',
    yes: 'Yes, I am 18 or older',
    no: 'No, I am under 18',
    refused: 'Sorry, this site is only for people aged 18 and over. You can close this page.',
  },
  price: { ask: 'Ask price', from: 'From' },
  product: {
    add: 'Add to list',
    added: 'Added',
    addedStatus: 'Added to your list.',
    choices: (count: number) => `${count} choices`,
    outOfStock: 'Out of stock',
    outOfStockLong: 'Out of stock at the moment.',
    noPhoto: (name: string) => `${name}, photo coming soon`,
    /** Credit for photos whose licence asks for it: "Photo: name, licence, resized." */
    photoBy: 'Photo:',
    resized: 'resized',
    taste: 'How it tastes',
    serve: 'How to serve it',
    details: 'Details',
    wear: 'How to wear it',
    ask: 'Ask about this on WhatsApp',
    more: (category: string) => `More from ${category.toLowerCase()}`,
    /** For search engines. People in Ghana type the name of a thing, then "price in Ghana". */
    title: (name: string) => `${name} in Kumasi, Ghana`,
    titleWithPrice: (name: string, price: string) => `${name} price in Ghana: ${price}`,
    askForPrice: 'Ask for the price',
    description: (name: string, price: string, summary: string) =>
      `${name}: ${price} at Joyce's Choice, Bomso, Kumasi. ${summary}`,
    prices: (count: number) => `Our ${count === 1 ? 'price' : 'prices'} in Ghana cedis`,
  },
  /** The signs that fill the last places on a shelf. */
  signs: {
    finder: {
      title: 'Not sure which one?',
      text: 'Tell us the occasion, the taste and your budget.',
      button: 'Help me choose',
    },
    ask: {
      title: 'Looking for something else?',
      text: 'Ask us, and we tell you if we have it.',
      button: 'Ask the shop',
    },
    shop: {
      title: 'There is more in the shop',
      text: 'See every shelf, from wine to kente.',
      button: 'Browse the shop',
    },
  },
  basket: {
    title: 'My list',
    close: 'Close',
    empty: 'Your list is empty. Add something from the shop and it will appear here.',
    loading: 'Loading your list.',
    failed: 'We could not load your list. Check your connection and open it again.',
    gone: 'Something on your list is no longer available, so we took it off.',
    total: 'Total',
    unknownPrices: 'Some prices are not listed yet. We will confirm them when we reply.',
    name: 'Your name',
    nameMissing: 'Please type your name.',
    how: 'How will you get it?',
    collect: 'I will collect it',
    rider: 'I will send a rider',
    riderNote:
      'Book and pay for your own rider, but wait until we confirm your order. The person who collects must be 18 or older.',
    findRider: 'Please find a rider for me',
    findRiderNote:
      'You pay the shop for your order first. Then we look for a rider and tell you the fare, and you pay the rider when your order arrives. We have no riders of our own, so we cannot always promise one. Somebody aged 18 or older must receive any alcohol.',
    where: 'Where should the rider go? (area and landmark)',
    whereExample: 'Adum, near the post office',
    whereMissing: 'Please type the area and a landmark, so that the rider can find you.',
    when: 'When do you want it?',
    day: 'Day',
    time: 'Time',
    today: 'Today',
    tomorrow: 'Tomorrow',
    between: (from: string, to: string) => `${from} to ${to}`,
    note: 'Anything else? (optional)',
    sendWhatsapp: 'Send order on WhatsApp',
    sendText: 'Send as a text message',
    final: 'Your order is not final until we reply. You pay the shop directly, not on this site.',
    call: 'Prefer to talk? Call',
    /** Shown to readers of other languages only. */
    english: 'Your message is written in English, because the shop works in English.',
    addOne: (name: string) => `Add one: ${name}`,
    removeOne: (name: string) => `Remove one: ${name}`,
    remove: 'Remove',
    removeAll: (name: string) => `Remove: ${name}`,
    /** Read aloud after a change, for people who cannot see the list. */
    changed: (name: string, quantity: number, total: string) =>
      `${name}: ${quantity}. Total ${total}.`,
    removed: (name: string) => `Removed: ${name}.`,
  },
  home: {
    title: "Wine and spirits shop in Bomso, Kumasi | Joyce's Choice",
    heading: 'Wine and spirits, close to home in Kumasi',
    lead: 'See every price, make your list, and pick it up in Sissanso, Bomso.',
    browse: 'Browse the shop',
    help: 'Help me choose',
    secondLine: 'Know the price before you leave the house.',
    secondLead:
      'Send us your list and we tell you what is in stock. Then come for it, or ask us to find a rider.',
    shelves: 'On our shelves',
    chooseShelf: 'Choose a shelf',
    earlier: 'Show earlier products',
    later: 'Show more products',
    tabs: {
      popular: 'Popular',
      fresh: 'New in',
      wine: 'Wine',
      whisky: 'Whisky',
      beer: 'Beer and cider',
      clothes: 'Kente and clothes',
    },
    /** Read aloud before the five occasions. On screen each one says "I need a bottle for". */
    occasions: 'A drink for every occasion',
    need: 'I need a bottle for',
    /** One line for each occasion, under the same names as in the drink finder. */
    scenes: {
      home: 'One good pour, plenty of ice and nowhere to be.',
      party: 'A basin of ice, cold bottles, and something without alcohol for whoever is driving.',
      dinner: 'A red that can hold its own next to jollof, goat and light soup.',
      wedding: 'Bubbles for the toast, and enough for the in-laws.',
      gift: 'A bottle that says thank you better than a card.',
    },
    pick: 'Help me pick one',
    hosting: 'How many people are coming?',
    hostingLead:
      'Move the slider and watch the crates stack up. Choose the bottles on the next page, and your list fills itself.',
    hostingGuests: 'Guests',
    hostingButton: 'Work it out properly',
    hostingInvite: 'Invite your guests',
    wall: 'What we sell',
    come: 'Pass by on your way home',
    comeLead: `The light is on until ${clock(site.hours.closes)}.`,
    questions: 'Questions people ask us',
    readBlog: 'Read the blog',
    ordering: 'See how ordering works',
  },
  shop: {
    title: 'Order drinks online in Kumasi: wine, whisky, beer, malt',
    description:
      "Wine, whisky, spirits, beer, soft drinks, snacks, kente and clothes at Joyce's Choice in Bomso, Kumasi. See prices in cedis and send us your list.",
    heading: 'The whole shop',
    lead: 'All prices are in Ghana cedis. Add what you like to your list, then send it to us.',
    categories: 'Categories',
    everything: 'Everything',
    search: 'Search',
    searchExample: 'Name or brand',
    sort: 'Sort by',
    sortOurs: 'Our order',
    sortLow: 'Price, low to high',
    sortHigh: 'Price, high to low',
    products: 'Products',
    count: (count: number) => `${count} ${count === 1 ? 'product' : 'products'}`,
    nothing: 'Nothing matches that search. Try a shorter word, or',
    askShop: 'ask the shop',
    /** The answer to the question at the end of a section, such as "How much is a beer in Ghana?". */
    answer: {
      singles: (low: string, cheapest: string, high: string, dearest: string) =>
        low === high
          ? `In our shop in Bomso, Kumasi, you pay ${low}.`
          : `In our shop in Bomso, Kumasi, you pay from ${low} for ${cheapest}, up to ${high} for ${dearest}.`,
      packs: (low: string, cheapest: string, high: string, dearest: string) =>
        low === high
          ? `A full pack costs ${low} (${cheapest}).`
          : `Full packs start at ${low} for ${cheapest}, and go up to ${high} for ${dearest}.`,
    },
    /** Blog posts about what stands on these shelves. */
    posts: 'Read before you buy',
  },
  /** Every price on one page, to read, to print and to send. */
  prices: {
    title: 'Drinks price list in Ghana cedis: wine, whisky, beer',
    description:
      "Every price at Joyce's Choice in Bomso, Kumasi, on one page: wine, whisky, beer, soft drinks, water, chocolate, kente and clothes, in Ghana cedis.",
    heading: 'Price list',
    lead: 'Every size and every price in Ghana cedis. Press "Add", and it goes on your list.',
    checked: (day: string) => `Prices checked on ${day}.`,
    see: 'See the price list',
    goods: 'Goods',
    size: 'Size',
    price: 'Price',
    add: 'Add',
    print: 'Print it',
  },
  finder: {
    title: 'Find my drink: help choosing wine or spirits',
    description:
      'Not sure what to buy? Answer three questions about the occasion, the taste and your budget, and see drinks in stock at our shop in Bomso, Kumasi.',
    lead: 'Three questions. No wine knowledge needed.',
    occasion: 'What is it for?',
    occasions: {
      gift: 'a gift',
      wedding: 'a wedding',
      dinner: 'Sunday lunch',
      party: 'a party',
      home: 'a quiet evening',
    },
    taste: 'What sounds good?',
    tastes: {
      sweet: { label: 'Sweet', hint: 'Fruity or honeyed, easy to like' },
      dry: { label: 'Dry', hint: 'Red wine with no sugary taste' },
      rich: { label: 'Warm and rich', hint: 'Whisky, brandy and spiced rum' },
      fresh: { label: 'Light and fresh', hint: 'Good cold, or with a mixer' },
      bitter: { label: 'Bitter', hint: 'Herbal bitters and dark stout' },
      'alcohol-free': { label: 'No alcohol', hint: 'Malt, juice and soft drinks' },
    },
    budget: 'How much for one bottle?',
    upTo: (amount: string) => `Up to ${amount}`,
    anyPrice: 'Any price',
    submit: 'Show my drinks',
    found: 'We would start with these.',
    overBudget: 'Nothing fits that budget, so here are the closest prices.',
    none: 'We have nothing in stock that matches. Try another taste.',
    noScript: 'This page needs JavaScript. You can still',
    noScriptLink: 'browse the whole shop',
  },
  party: {
    title: 'How many bottles do I need? Party drinks calculator',
    description:
      'Type your number of guests and see how many bottles of wine, spirits, soft drinks and water to buy for a wedding, funeral or party in Kumasi.',
    heading: 'How many bottles do I need?',
    lead: 'Change the numbers and the list follows.',
    guests: 'Guests',
    drinkers: 'Guests who drink alcohol:',
    each: 'Alcoholic drinks for each of them',
    spirits: 'Serve spirits as well as wine',
    /** The words after each number. */
    lines: {
      wine: (count: number) => `${count === 1 ? 'bottle' : 'bottles'} of wine`,
      spirits: (count: number) => `${count === 1 ? 'bottle' : 'bottles'} of spirits`,
      soft: (count: number): string =>
        count === 1 ? 'malt or soft drink' : 'malts and soft drinks',
      water: (count: number) => `${count === 1 ? 'bottle' : 'bottles'} of water`,
    },
    choose: 'Choose the bottles, and your list fills itself',
    kinds: {
      wine: 'Wine',
      spirits: 'Spirits',
      soft: 'Malts and soft drinks',
      water: 'Water',
    },
    leaveOut: 'Leave this out',
    together: 'All together',
    fill: 'Put it all on my list',
    /** The phone number follows it. */
    tooMany: (most: number) =>
      `One list holds up to ${most} of each thing. For a party this big, call us and we put the order together with you:`,
    how: 'How we worked it out',
    howText: (glasses: number, measures: number) =>
      `A 750 ml bottle of wine pours ${glasses} glasses, and a 750 ml bottle of spirits pours ${measures} measures of 30 ml. If you serve both, we count 3 in every 10 alcoholic drinks as spirits. Everybody gets a bottle of water and a soft drink, and guests who are not drinking alcohol get a second soft drink.`,
    guide:
      'This is a guide, not a promise. For a large order, call us first so we can check what we have.',
    examples: (percent: number, each: number) =>
      `If ${percent}% of your guests have ${each} alcoholic drinks each`,
    tips: 'Read more tips on wine for a party',
    chooseWine: 'Choose the wine',
    chooseSoft: 'Choose soft drinks',
  },
  /** The three pages for people who plan an event. */
  planning: {
    label: 'Plan an event',
    bottles: 'Bottles',
    invitation: 'Invitation',
    labels: 'Souvenirs',
  },
  /** The page on which a host makes an invitation. */
  invitation: {
    title: 'Free invitation page for a wedding, funeral or party',
    description:
      'Type the names, the day, the place and the programme, and send the invitation on WhatsApp. Guests answer there too. Free, from our shop in Kumasi.',
    heading: 'Invite your people',
    lead: 'Fill this in and your guests get a page of their own. You send it on WhatsApp, and they answer there. It costs nothing.',
    kind: 'What are you planning?',
    names: 'Names, in big letters',
    date: 'Day',
    place: 'Place',
    placeExample: 'Hall or house, and the area',
    programme: 'Programme',
    programmeNote: 'Change whatever you like. Lines that you leave empty do not appear.',
    time: (line: number) => `Time, line ${line}`,
    what: (line: number) => `What happens, line ${line}`,
    phone: 'Your WhatsApp number (optional)',
    phoneExample: '024 400 0111',
    phoneNote:
      'The answers then come straight to you. Everybody who has the link can see the number.',
    mistakes: {
      names: 'Please type the names. A web address or a phone number cannot stand here.',
      date: 'Please choose a day that is still to come.',
      place: 'Please type the place. A web address or a phone number cannot stand here.',
      programme:
        'Please type what happens at every time. A web address or a phone number cannot stand here.',
      phone: 'This does not look like a phone number. Check it, or leave it out.',
    },
    preview: 'What your guests see',
    send: 'Send it on WhatsApp',
    copy: 'Copy the link',
    copied: 'Copied',
    see: 'Open it as a guest',
    /** What WhatsApp sends along with the link. "what" is such as "You are invited". */
    message: (what: string, names: string, day: string) =>
      `${what}: ${names}, ${day}.\nSee the details and tell us if you are coming:`,
    notes: [
      {
        title: 'Look at it once more',
        text: 'An invitation that is on its way cannot be changed any more. If something is wrong, make a new one and send that.',
      },
      {
        title: 'We keep no copy',
        text: 'Everything you type is inside the link itself. It does not reach us, so only you and your guests know it.',
      },
      {
        title: 'The link is the key',
        text: 'Everybody who has the link can open the invitation, also when a guest passes it on.',
      },
    ],
    /** One kind of event each. The names are examples, and "above" and "below" stand around them. */
    kinds: {
      wedding: {
        name: 'Wedding',
        above: 'You are invited',
        example: 'Esi and Kwame',
        below: 'are getting married',
        programme: {
          '10:00': 'Ceremony',
          '12:30': 'Photographs',
          '13:00': 'Reception',
          '17:00': 'Close',
        },
      },
      engagement: {
        name: 'Engagement',
        above: 'You are invited',
        example: 'Akua and Yaw',
        below: 'are getting engaged',
        programme: {
          '09:00': 'Families arrive',
          '09:30': 'Introductions',
          '10:30': 'Presentation of gifts',
          '12:00': 'Lunch',
        },
      },
      outdooring: {
        name: 'Outdooring',
        above: 'You are invited',
        example: 'Baby Nhyira',
        below: 'is being outdoored',
        programme: {
          '07:00': 'Naming',
          '09:00': 'Prayers and thanks',
          '10:00': 'Food and photographs',
        },
      },
      birthday: {
        name: 'Birthday',
        above: 'Birthday',
        example: 'Mawuli at 40',
        below: 'Come and celebrate with us',
        programme: {
          '16:00': 'Guests arrive',
          '17:00': 'Food',
          '18:00': 'Cake',
          '19:00': 'Dancing',
        },
      },
      funeral: {
        name: 'Funeral',
        above: 'Celebration of life',
        example: 'Nana Adwoa',
        below: 'Come and say farewell with us',
        programme: {
          '07:00': 'Filing past',
          '09:00': 'Burial service',
          '11:00': 'Interment',
          '12:30': 'Reception',
        },
      },
      party: {
        name: 'Party',
        above: 'You are invited',
        example: 'Our end of year party',
        below: 'Come and celebrate with us',
        programme: {
          '17:00': 'Guests arrive',
          '18:00': 'Food',
          '19:00': 'Music',
        },
      },
    },
  },
  /** The page that the guests open. Some are children, so nothing here is about drinks. */
  invited: {
    title: 'An invitation for you',
    description: 'Open it to see who, when and where, and to say if you are coming.',
    starts: (time: string) => `From ${time}`,
    map: 'Show it on a map',
    programme: 'Programme',
    chairs: 'How many chairs shall we keep for you?',
    fewer: 'One chair fewer',
    more: 'One chair more',
    name: 'Your name (optional)',
    coming: (people: number): string => (people === 1 ? 'I am coming' : 'We are coming'),
    notComing: (people: number): string =>
      people === 1 ? 'Sorry, I cannot come' : 'Sorry, we cannot come',
    answer: 'Your answer opens in WhatsApp, already written. You press send.',
    chooseHost: 'WhatsApp asks who should get it: choose the person who invited you.',
    /** Two lines of the answer. */
    message: {
      chairs: (count: number) => `Chairs: ${count}`,
      name: (name: string) => `Name: ${name}`,
    },
    past: 'This day has passed.',
    broken: 'This link is not complete',
    brokenText:
      'A part of it got lost on the way. Ask the person who invited you to send it once more.',
    credit: (shop: string) => `The host wrote this invitation. ${shop} only lends the page.`,
    own: 'Planning something too?',
    ownLink: 'Make your own invitation, free',
    noScript:
      'This invitation needs JavaScript, which is switched off in your browser. Ask the person who invited you for the day and the place.',
  },
  labels: {
    title: 'Free souvenir labels to print for a wedding or funeral',
    description:
      'Type the names and a thank-you, choose the colours and print the labels for soap, chocolate or water. Free, from our shop in Bomso, Kumasi.',
    heading: 'Labels for your souvenirs',
    lead: 'Type the names, choose the colours and print the sheet. Then stick the labels on soap, chocolate or water.',
    names: 'Names, in big letters',
    namesMissing: 'Please type the names.',
    date: 'Day (optional)',
    message: 'Message',
    thanks: 'Thank you for coming',
    shape: 'What are they for?',
    shapes: {
      sticker: { name: 'Soap, chocolate and sweets', size: 'Stickers of 8 by 5 cm' },
      band: { name: 'Bottles of water', size: 'Bands of 19 by 4.4 cm' },
    },
    look: 'Colours',
    looks: {
      petal: 'Red petals',
      arch: 'Blue arches',
      diamond: 'Green diamonds',
      sun: 'Yellow suns',
    },
    guests: 'Guests',
    each: 'Who gets one?',
    half: 'Every second guest',
    whole: 'Every guest',
    preview: 'How a label looks',
    /** The sheet holds "fit" labels. */
    need: (labels: number, fit: number, sheets: number) =>
      `You need ${labels} ${labels === 1 ? 'label' : 'labels'}. A sheet of A4 holds ${fit}, so print it ${sheets === 1 ? 'once' : `${sheets} times`}.`,
    make: 'Make the sheet',
    making: 'Drawing the labels',
    ready: 'Your sheet is ready. If nothing is saved, open this page in Chrome or Safari.',
    save: 'Save it (PDF)',
    share: 'Send it to somebody',
    failed: 'Your phone could not draw the sheet. Try it on a computer.',
    file: 'labels',
    tips: [
      {
        title: 'Sticker paper is easiest',
        text: 'Ask the printing shop for A4 sticker paper. Ordinary paper works too, with glue or clear tape.',
      },
      {
        title: 'Print it at full size',
        text: 'Choose "actual size" or 100%. Otherwise the printer may make the labels smaller.',
      },
      {
        title: 'Try one first',
        text: 'Print one sheet, cut out one label and hold it against the soap or the bottle. Then print the rest.',
      },
    ],
    choose: 'Choose the souvenirs, and your list fills itself',
    places: { soap: 'Soap', sweets: 'Chocolate and biscuits', water: 'Water' },
  },
  visit: {
    title: 'Visit us in Bomso, Kumasi: directions and hours',
    description: `Find Joyce's Choice in Sissanso (Susuanso), Bomso, Kumasi, close to the University Hotel and Accra Road. Open ${openingHours}.`,
    heading: 'Visit the shop',
    lead: `We are in Sissanso, which some maps spell Susuanso, in the Bomso area of Kumasi. Ask your driver for the University Hotel: the shop is close by, ${neighbour}.`,
    where: 'Where',
    open: 'Open',
    call: 'Call',
    digital: 'Digital address',
    plusCode: 'Plus code',
    plusCodeHint: '(type this into Google Maps)',
    directions: 'Get directions',
    map: 'Sketch map: the shop is one street south of Accra Road, close to the University Hotel, between J.K. Acheampong Avenue and Owusu Diaka Avenue.',
    neighbour,
    mapData: 'Map data from OpenStreetMap',
    good: 'Good to know',
    questions: [
      { ask: 'How old do I have to be?', answer: 'You must be 18 or older to buy alcohol.' },
      {
        ask: 'Can I pay on this site?',
        answer: 'No. Send us your list, and pay the shop once we confirm it.',
      },
      {
        ask: 'Do you deliver?',
        answer:
          'We have no riders of our own, but we can try to find one for you. Choose "Please find a rider for me" when you send your list. You pay the shop for your order first. Then we look for a rider and tell you the fare, and you pay the rider when your order arrives. You can also collect it yourself or send your own rider. Somebody aged 18 or older must receive any alcohol.',
      },
      {
        ask: 'How do I know I am really talking to the shop?',
        answer:
          'Use the phone number shown on this site. You pay the shop directly, never on this site. We will never ask for your mobile money PIN, a code sent to your phone or your card details. If somebody does, it is a scam: stop, and call us.',
      },
    ],
  },
  ordering: {
    title: 'How to order drinks from our shop in Kumasi',
    description:
      "Make a list, send it by WhatsApp or text message, and pay by mobile money or in cash. How ordering works at Joyce's Choice in Bomso, Kumasi.",
    heading: 'How to order',
    lead: 'Five steps, and you pay nothing on this site.',
    steps: [
      {
        title: 'Find your bottles',
        text: 'Look along the shelves, or search for a name. The price is on the board under each one.',
      },
      {
        title: 'Make your list',
        text: 'Press "Add to list". Your list waits at the top of every page, also when you come back tomorrow.',
      },
      {
        title: 'Send it to us',
        text: 'Choose a day and an hour. The list opens in WhatsApp or as a text message, already written. You press send.',
      },
      {
        title: 'Wait for our answer',
        text: 'We check what is in stock and tell you the total. Your order is not final until we reply.',
      },
      {
        title: 'Pay and get it',
        text: 'Pay the shop by mobile money, or in cash when you come. Then pick it up or let a rider bring it.',
      },
    ],
    details: 'Good to know',
    facts: [
      {
        title: 'How you pay',
        points: [
          'By mobile money, once we have confirmed your order.',
          'In cash, when you come to the shop.',
          'Never on this site.',
        ],
      },
      {
        title: 'How you get it',
        points: [
          `Come for it yourself. We are ${landmark}.`,
          'Send your own rider. Book and pay for them after we have confirmed.',
          'Ask us to find a rider. You pay the shop for your order first, and the rider when your order arrives. We have no riders of our own, so we cannot always promise one.',
        ],
      },
      {
        title: 'Is it really us?',
        points: [
          'Trust only the phone number on this site.',
          'We never ask for your mobile money PIN, a code sent to your phone or your card details.',
          'If somebody does, it is a scam. Stop, and call us.',
        ],
      },
      {
        title: 'Adults only',
        points: [
          'You must be 18 or older to buy alcohol.',
          'So must the person who collects it or receives it.',
        ],
      },
    ],
    ready: 'Ready when you are',
    talk: 'Prefer to talk? Call',
  },
  about: {
    title: 'About our wine and spirits shop in Bomso, Kumasi',
    description:
      "Joyce's Choice sells wine, whisky, spirits, cold drinks, snacks, handwoven kente and clothes in Sissanso, Bomso, Kumasi. See what is on the shelves.",
    heading: 'About the shop',
    lead: 'Wine, spirits, cold drinks, snacks, handwoven kente and clothes in Sissanso, Bomso.',
    shelvesPhoto: 'Shelves in the shop with wine, whisky, wafers, juice and crisps',
    photos: {
      wine: 'Two bottles of sweet white wine on a shelf',
      cloth: 'Packs of kente cloth in teal, brown, gold and pink',
      chocolate: 'Golden Tree chocolate bars standing on their box',
      beer: 'Bottles of Guinness stout on a shelf',
    },
    shelves: 'What is on the shelves',
    shelvesText: (products: number, sections: number) =>
      `${products} products in ${sections} sections. On every page you find the price, the sizes and what to expect.`,
    work: 'How we work',
    points: [
      {
        title: 'Prices in the open',
        text: 'You see what a bottle costs before you leave the house. Where a price is missing, ask us.',
      },
      {
        title: 'Send a list, get an answer',
        text: 'Your list comes to us by WhatsApp or text message. We tell you what is in stock before you pay.',
      },
      {
        title: 'Fetched or brought',
        text: 'Come for your order, send your own rider, or ask us to find one.',
      },
      {
        title: 'Adults only',
        text: 'We sell alcohol only to people aged 18 and over.',
      },
    ],
  },
  blog: {
    title: 'Blog: wine and spirits questions answered',
    description:
      "Plain answers to common questions about wine, whisky, gin and vodka, from Joyce's Choice, a wine and spirits shop in Bomso, Kumasi.",
    heading: 'Your questions, answered',
    lead: 'Short, plain answers to what people ask about wine and spirits.',
    posts: 'Posts',
    published: 'Published',
    updated: 'Updated',
    sources: 'Sources',
    more: 'More questions',
    beside: 'Contents and bottles',
    contents: 'In this post',
  },
  privacy: {
    title: 'Privacy',
    description:
      "What this site stores on your device, and what happens when you send an order to Joyce's Choice.",
    lead: 'This site has no accounts, no advertising trackers and no analytics.',
    sections: [
      {
        heading: 'On your device',
        text: 'Your browser remembers that you said you are 18 or older, what is on your list, and when you last opened a page, so that the opening picture does not come up every time. It also keeps a copy of two small pages, so that it can show our phone number when you have no connection or when our site is down. We see none of this unless you send us your list. Clearing your browser data removes it.',
      },
      {
        heading: 'When you contact us',
        text: 'If you call us, or send your list or a question by WhatsApp or text message, we see your number and your message. An order includes your name, the time, how you will get it, and any address or note you typed. This site does not keep any of it. WhatsApp and your phone company handle messages under their own terms. We use what you send to answer you and prepare your order. If you ask us to find a rider, we give that rider your name, number and address.',
      },
      {
        heading: 'Invitations and labels',
        text: 'If you make an invitation here, everything you type is written inside its link, after the # sign. Browsers do not send that part to us, so we never see it and cannot keep it. Everybody who has the link can read it, also your WhatsApp number if you gave one, so send it only to your guests. Their answers go to you on WhatsApp, not to us. Your browser may keep the link in its history. Labels are drawn on your own phone or computer, and nobody else sees them.',
      },
      {
        heading: 'Your rights',
        text: "Under Ghana's Data Protection Act, 2012 (Act 843), you can ask what we hold about you and ask us to correct or delete it. Contact Joyce's Choice by phone, on WhatsApp or at the shop.",
      },
      {
        heading: 'Hosting',
        text: 'The company that hosts this site may keep short-term technical logs, such as internet addresses, to keep it running and secure.',
      },
    ],
  },
  missing: {
    title: 'Page not found',
    description: 'This page does not exist.',
    heading: 'That shelf is empty',
    text: 'The page has moved or never existed. Everything we sell is in the shop.',
    searchButton: 'Search the shop',
  },
  /** Kept on the visitor's device and shown when there is no connection. */
  offline: {
    title: 'No connection',
    heading: 'The line is down',
    text: 'Your phone cannot reach our site at the moment. Your list is safe on this device, and a call or a text message still works.',
    retry: 'Try again',
  },
  /** Kept on the visitor's device and shown when the site itself has a problem. */
  broken: {
    title: 'Something went wrong',
    heading: 'We dropped a bottle',
    text: 'Something broke on our side, not on yours. Try again in a moment. If you are in a hurry, a call still works.',
  },
};

export type Text = typeof en;
