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
    strip: 'Pick up at the shop, or ask us for a rider.',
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
  arriving: 'Opening the shop',
  /** Shown when a part of a page fails. The phone number follows it. */
  trouble: {
    text: 'Something on this page is not working.',
    help: 'Load it again, or call us on',
    reload: 'Load again',
    close: 'Close',
  },
  age: {
    question: 'Are you 18 or older?',
    why: 'We sell alcohol, so we have to ask.',
    yes: 'Yes, I am 18 or older',
    no: 'No, I am under 18',
    refused: 'Sorry, this site is only for people aged 18 and over.',
  },
  price: { ask: 'Ask price', from: 'From' },
  product: {
    add: 'Add to list',
    onList: (count: number) => `${count} on your list`,
    choices: (count: number) => `${count} choices`,
    outOfStock: 'Out of stock',
    outOfStockLong: 'Out of stock at the moment.',
    noPhoto: (name: string) => `${name}, photo coming soon`,
    /** Credit for photos whose licence asks for it: "Photo: name, licence, resized." */
    photoBy: 'Photo:',
    resized: 'resized',
    taste: 'Taste',
    serve: 'Serve it',
    details: 'Details',
    wear: 'Wear it',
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
      button: 'Help me choose',
    },
    ask: {
      title: 'Looking for something else?',
      button: 'Ask the shop',
    },
    shop: {
      title: 'There is more in the shop',
      button: 'Browse the shop',
    },
  },
  basket: {
    title: 'My list',
    close: 'Close',
    empty: 'Your list is empty.',
    loading: 'Loading your list.',
    failed: 'We could not load your list. Check your connection and try again.',
    gone: 'Something on your list is no longer available, so we took it off.',
    total: 'Total',
    unknownPrices: 'We will tell you the missing prices when we reply.',
    name: 'Your name',
    nameMissing: 'Please type your name.',
    how: 'How will you get it?',
    collect: 'I will collect it',
    rider: 'I will send a rider',
    riderNote:
      'Book and pay for your own rider, after we confirm your order. The rider must be 18 or older.',
    findRider: 'Please find a rider for me',
    findRiderNote:
      'You pay the shop for your order first. Then we look for a rider and tell you the fare, which you pay when your order arrives. We cannot always promise a rider. Somebody aged 18 or older must receive any alcohol.',
    where: 'Where should the rider go? (area and landmark)',
    whereExample: 'Adum, near the post office',
    whereMissing: 'Please type the area and a landmark.',
    when: 'When do you want it?',
    day: 'Day',
    time: 'Time',
    today: 'Today',
    tomorrow: 'Tomorrow',
    between: (from: string, to: string) => `${from} to ${to}`,
    note: 'Anything else? (optional)',
    sendWhatsapp: 'Send order on WhatsApp',
    sendText: 'Send as a text message',
    final: 'Your order is final when we reply. You pay the shop, not this site.',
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
    heading: 'Wine and spirits in Bomso, Kumasi',
    lead: 'Check our prices and order on WhatsApp.',
    browse: 'Browse the shop',
    help: 'Help me choose',
    secondLine: 'Pick up, or ask us for a rider',
    secondLead: 'We tell you what is in stock before you pay.',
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
    pick: 'Help me pick one',
    hosting: 'How many people are coming?',
    hostingGuests: 'Guests',
    hostingButton: 'Choose the bottles',
    hostingInvite: 'Invite your guests',
    wall: 'What we sell',
    come: 'Find us in Bomso',
    questions: 'From the blog',
    readBlog: 'Read the blog',
    ordering: 'How to order',
  },
  shop: {
    title: 'Order drinks online in Kumasi: wine, whisky, beer, malt',
    description:
      "Wine, whisky, spirits, beer, soft drinks, snacks, kente and clothes at Joyce's Choice in Bomso, Kumasi. See prices in cedis and send us your list.",
    heading: 'The whole shop',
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
    nothing: 'Nothing found. Try a shorter word, or',
    askShop: 'ask the shop',
    /** The answer to the question at the end of a section, such as "How much is a beer in Ghana?". */
    answer: {
      singles: (low: string, cheapest: string, high: string, dearest: string) =>
        low === high
          ? `At our shop in Bomso, Kumasi: ${low}.`
          : `At our shop in Bomso, Kumasi: from ${low} (${cheapest}) to ${high} (${dearest}).`,
      packs: (low: string, cheapest: string, high: string, dearest: string) =>
        low === high
          ? `A full pack is ${low} (${cheapest}).`
          : `Full packs: from ${low} (${cheapest}) to ${high} (${dearest}).`,
    },
    /** Blog posts about what stands on these shelves. */
    posts: 'From the blog',
  },
  /** Every price on one page, to read, to print and to send. */
  prices: {
    title: 'Drinks price list in Ghana cedis: wine, whisky, beer',
    description:
      "Every price at Joyce's Choice in Bomso, Kumasi, on one page: wine, whisky, beer, soft drinks, water, chocolate, kente and clothes, in Ghana cedis.",
    heading: 'Price list',
    checked: (day: string) => `In Ghana cedis, checked on ${day}.`,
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
      sweet: { label: 'Sweet', hint: 'Fruity or honeyed' },
      dry: { label: 'Dry', hint: 'Red wine, not sugary' },
      rich: { label: 'Warm and rich', hint: 'Whisky, brandy and spiced rum' },
      fresh: { label: 'Light and fresh', hint: 'Good cold, or with a mixer' },
      bitter: { label: 'Bitter', hint: 'Herbal bitters and dark stout' },
      'alcohol-free': { label: 'No alcohol', hint: 'Malt, juice and soft drinks' },
    },
    budget: 'How much for one bottle?',
    upTo: (amount: string) => `Up to ${amount}`,
    anyPrice: 'Any price',
    submit: 'Show my drinks',
    found: 'Try one of these.',
    overBudget: 'Nothing at that price. These are the closest.',
    none: 'Nothing in stock like that. Try another taste.',
    noScript: 'This page needs JavaScript. You can still',
    noScriptLink: 'browse the whole shop',
  },
  party: {
    title: 'How many bottles do I need? Party drinks calculator',
    description:
      'Type your number of guests and see how many bottles of wine, spirits, soft drinks and water to buy for a wedding, funeral or party in Kumasi.',
    heading: 'How many bottles do I need?',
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
    choose: 'Choose the bottles',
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
    tooMany: (most: number) => `A list holds up to ${most} of each thing. For more, call us:`,
    how: 'How we count',
    howText: (glasses: number, measures: number) =>
      `A 750 ml bottle of wine pours ${glasses} glasses. A 750 ml bottle of spirits pours ${measures} measures of 30 ml. If you serve both, 3 in every 10 alcoholic drinks are spirits. Each guest gets one bottle of water and one soft drink, or two soft drinks without alcohol.`,
    guide: 'For a large order, call us first so we can check the stock.',
    examples: (percent: number, each: number) =>
      `If ${percent}% of your guests have ${each} alcoholic drinks each`,
    tips: 'More about wine for a party',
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
    heading: 'Make an invitation',
    lead: 'Free. You send it on WhatsApp, and the answers come back to you.',
    kind: 'What is it for?',
    names: 'Names, in big letters',
    date: 'Day',
    place: 'Place',
    placeExample: 'Hall or house, and the area',
    programme: 'Programme',
    programmeNote: 'Empty lines are left out.',
    time: (line: number) => `Time, line ${line}`,
    what: (line: number) => `What happens, line ${line}`,
    phone: 'Your WhatsApp number (optional)',
    phoneExample: '024 400 0111',
    phoneNote: 'For the answers. Anyone with the link can see it.',
    mistakes: {
      names: 'Please type the names, without web addresses or phone numbers.',
      date: 'Please choose a day that is still to come.',
      place: 'Please type the place, without web addresses or phone numbers.',
      programme: 'Please type what happens at each time, without web addresses or phone numbers.',
      phone: 'This is not a phone number. Check it, or leave it out.',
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
        title: 'Check it before you send it',
        text: 'A sent invitation cannot be changed. If something is wrong, make a new one.',
      },
      {
        title: 'Who has a copy?',
        text: 'Only you and your guests. What you type is in the link, and the shop never sees it.',
      },
      {
        title: 'Who can open it?',
        text: 'Anyone with the link, also when a guest passes it on.',
      },
    ],
    /**
     * One kind of event each. The names are examples, and "above" and "below" stand around them. "page" is
     * the title of the page that guests open, which WhatsApp shows beside the link.
     */
    kinds: {
      wedding: {
        name: 'Wedding',
        page: 'An invitation to a wedding',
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
        page: 'An invitation to an engagement',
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
        page: 'An invitation to an outdooring',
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
        page: 'An invitation to a birthday',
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
        page: 'An invitation to a funeral',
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
        page: 'An invitation to a party',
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
    answer: 'Your answer opens in WhatsApp. Press send there.',
    chooseHost: 'In WhatsApp, choose the person who invited you.',
    /** Two lines of the answer. */
    message: {
      chairs: (count: number) => `Chairs: ${count}`,
      name: (name: string) => `Name: ${name}`,
    },
    past: 'This day has passed.',
    broken: 'This link is not complete',
    brokenText: 'Ask the person who invited you to send it again.',
    credit: (shop: string) => `Written by the host. The page is from ${shop}.`,
    ownLink: 'Make your own invitation',
    noScript:
      'This invitation needs JavaScript, which is switched off in your browser. Ask the person who invited you for the day and the place.',
  },
  labels: {
    title: 'Free souvenir labels to print for a wedding or funeral',
    description:
      'Type the names and a thank-you, choose the colours and print the labels for soap, chocolate or water. Free, from our shop in Bomso, Kumasi.',
    heading: 'Labels for your souvenirs',
    lead: 'Free to print, for soap, chocolate or water.',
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
        text: 'Ask the printing shop for A4 sticker paper. Ordinary paper and glue work too.',
      },
      {
        title: 'Print it at full size',
        text: 'Choose "actual size" or 100%, or the labels may come out smaller.',
      },
      {
        title: 'Try one first',
        text: 'Print one sheet and hold a label against the soap or the bottle.',
      },
    ],
    choose: 'Choose the souvenirs',
    places: { soap: 'Soap', sweets: 'Chocolate and biscuits', water: 'Water' },
  },
  visit: {
    title: 'Visit us in Bomso, Kumasi: directions and hours',
    description: `Find Joyce's Choice in Sissanso (Susuanso), Bomso, Kumasi, close to the University Hotel and Accra Road. Open ${openingHours}.`,
    heading: 'Visit the shop',
    lead: `Sissanso, Bomso. Some maps write Susuanso. Ask your driver for the University Hotel: we are close by, ${neighbour}.`,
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
        answer: 'No. You pay the shop, after we confirm your order.',
      },
      {
        ask: 'Do you deliver?',
        answer:
          'We have no riders of our own, but we can try to find one. Choose "Please find a rider for me" when you send your list. You pay the shop for your order first, and the rider when it arrives. Somebody aged 18 or older must receive any alcohol.',
      },
      {
        ask: 'How do I know I am really talking to the shop?',
        answer:
          'Use the phone number shown on this site. We never ask for your mobile money PIN, a code sent to your phone or your card details. If somebody does, it is a scam: stop, and call us.',
      },
    ],
  },
  ordering: {
    title: 'How to order drinks from our shop in Kumasi',
    description:
      "Make a list, send it by WhatsApp or text message, and pay by mobile money or in cash. How ordering works at Joyce's Choice in Bomso, Kumasi.",
    heading: 'How to order',
    steps: [
      {
        title: 'Make your list',
        text: 'Press "Add to list" under what you want.',
      },
      {
        title: 'Send it to us',
        text: 'Choose a day and a time. WhatsApp opens with your list. Press send.',
      },
      {
        title: 'Wait for our reply',
        text: 'We check the stock and tell you the total.',
      },
      {
        title: 'Pay and get it',
        text: 'Mobile money, or cash at the shop. Pick it up, or a rider brings it.',
      },
    ],
    details: 'Good to know',
    facts: [
      {
        title: 'How you pay',
        points: [
          'By mobile money, after we confirm your order.',
          'In cash, at the shop.',
          'Never on this site.',
        ],
      },
      {
        title: 'How you get it',
        points: [
          `Come for it yourself. We are ${landmark}.`,
          'Send your own rider, after we confirm your order.',
          'Ask us to find a rider. You pay the shop for your order first, and the rider when it arrives. We cannot always promise one.',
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
    ready: 'Start your list',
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
      `${products} products in ${sections} sections.`,
    work: 'How we work',
    points: [
      {
        title: 'Prices',
        text: 'They are all on this site. If one is missing, ask us.',
      },
      {
        title: 'Orders',
        text: 'Send us your list on WhatsApp or by text message. We tell you what is in stock before you pay.',
      },
      {
        title: 'Riders',
        text: 'Send your own, or ask us to find one.',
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
    heading: 'Blog',
    posts: 'Posts',
    published: 'Published',
    updated: 'Updated',
    sources: 'Sources',
    more: 'More posts',
    beside: 'Contents and bottles',
    contents: 'In this post',
  },
  privacy: {
    title: 'Privacy',
    description:
      "What this site stores on your device, and what happens when you send an order to Joyce's Choice.",
    lead: 'This site has no accounts and no advertising trackers. We count how often a page is opened, and cannot see by whom.',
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
        text: 'If you make an invitation here, everything you type is written inside its link, after the # sign. Browsers do not send that part to us, so we never see it and cannot keep it. We only learn whether somebody opens a wedding, a funeral or another event. Everybody who has the link can read it, also your WhatsApp number if you gave one, so send it only to your guests. Their answers go to you on WhatsApp, not to us. Your browser may keep the link in its history. Labels are drawn on your own phone or computer, and nobody else sees them.',
      },
      {
        heading: 'Counting visits',
        text: 'Cloudflare, the company that hosts this site, counts for us how often each page is opened, in which country, on what kind of device and browser, how quickly it appeared, and which website led to it. It sets no cookies for this and does not try to recognise you. We see only totals, for the last six months. Pages that the guests of an invitation open are not counted.',
      },
      {
        heading: 'Your rights',
        text: "Under Ghana's Data Protection Act, 2012 (Act 843), you can ask what we hold about you and ask us to correct or delete it. Contact Joyce's Choice by phone, on WhatsApp or at the shop.",
      },
      {
        heading: 'Hosting',
        text: 'Cloudflare may also keep short-term technical logs, such as internet addresses, to keep it running and secure.',
      },
    ],
  },
  missing: {
    title: 'Page not found',
    description: 'This page does not exist.',
    heading: 'That shelf is empty',
    text: 'We could not find this page.',
    searchButton: 'Search the shop',
  },
  /** Kept on the visitor's device and shown when there is no connection. */
  offline: {
    title: 'No connection',
    heading: 'The line is down',
    text: 'You have no internet at the moment. Your list is still on this device, and you can call us.',
    retry: 'Try again',
  },
  /** Kept on the visitor's device and shown when the site itself has a problem. */
  broken: {
    title: 'Something went wrong',
    heading: 'We dropped a bottle',
    text: 'Something went wrong on our side. Try again in a moment, or call us.',
  },
};

export type Text = typeof en;
