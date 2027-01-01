import { site } from '../constants/index.ts';
import type { Text } from './en.ts';

const clock = (hour: number, minutes = 0) =>
  `${hour} h${minutes ? ` ${String(minutes).padStart(2, '0')}` : ''}`;
const openingHours = `du lundi au samedi, de ${clock(site.hours.opens)} à ${clock(site.hours.closes)}`;

/** La boutique telle que les gens du quartier la connaissent. */
const neighbour = "à côté d'Africamy";
const landmark = `${neighbour} et tout près de l'University Hotel`;

/** Tous les mots affichés, en français. */
export const fr: Text = {
  locale: 'fr',
  formatLocale: 'fr-FR',
  languageName: 'Français',
  descriptor: 'Vins et spiritueux',
  tagline: 'De bonnes bouteilles, tout près de chez vous.',
  description: `Joyce's Choice, vins et spiritueux à Sissanso, Bomso, Kumasi. Voyez les prix, faites votre liste et envoyez-la-nous. Ouvert ${openingHours}.`,
  landmark,
  streets: "Juste au sud d'Accra Road (N6), près de J.K. Acheampong Avenue",
  hours: {
    label: openingHours.replace('du', 'Du'),
    closedDay: 'Fermé le dimanche.',
    days: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'],
    clock,
    open: (until) => `Ouvert maintenant, jusqu'à ${until}`,
    opensToday: (time) => `Fermé pour le moment, ouvre à ${time} aujourd'hui`,
    opensTomorrow: (time) => `Fermé pour le moment, ouvre à ${time} demain`,
    opensOn: (time, day) => `Fermé pour le moment, ouvre à ${time} ${day}`,
    closed: 'Fermé',
  },
  healthWarnings: [
    'Buvez avec modération.',
    'Vente interdite aux moins de 18 ans.',
    'Déconseillé aux femmes enceintes et allaitantes.',
    'Ne conduisez pas après avoir bu.',
  ],
  noScript:
    'Ce site est réservé aux personnes de 18 ans et plus. La liste a besoin de JavaScript, qui est désactivé, mais vous pouvez voir nos prix. Pour commander, appelez ou écrivez au',
  shared: {
    front: "La devanture de Joyce's Choice, avec un auvent rouge au-dessus de la porte",
    window: (goods) => `${goods} dans la vitrine de Joyce's Choice`,
    send: 'Partager sur WhatsApp',
    message: (title, address) => `${title} : ${address}`,
    product: (name) => `${name} chez Joyce's Choice à Bomso, Kumasi`,
    prices: "Les prix de Joyce's Choice à Bomso, Kumasi",
  },
  nav: {
    skip: 'Aller au contenu',
    main: 'Principal',
    home: 'Accueil',
    stripLabel: 'Horaires et langue',
    strip: 'Venez chercher votre commande, ou demandez-nous un livreur.',
    shop: 'Boutique',
    finder: 'Trouver ma boisson',
    finderShort: 'Me guider',
    party: 'Fête',
    blog: 'Blog',
    visit: 'Venir',
    order: 'Commander',
    list: 'Ma liste',
    breadcrumb: "Fil d'Ariane",
  },
  footer: {
    sections: 'Rayons de la boutique',
    help: 'Aide',
    findUs: 'Nous trouver',
    call: (phone) => `Appeler le ${phone}`,
    directions: "Voir l'itinéraire",
    prices: 'Liste des prix',
    party: 'Combien de bouteilles',
    invitation: 'Créer une invitation',
    labels: 'Étiquettes souvenir',
    about: 'La boutique',
    privacy: 'Confidentialité',
    top: 'Haut de la page',
  },
  arriving: 'Nous sortons les bouteilles',
  trouble: {
    text: 'Quelque chose ne marche pas sur cette page.',
    help: 'Rechargez-la, ou appelez-nous au',
    reload: 'Recharger',
    close: 'Fermer',
  },
  age: {
    question: 'Avez-vous 18 ans ou plus ?',
    why: "Nous vendons de l'alcool, nous devons donc vous le demander.",
    yes: "Oui, j'ai 18 ans ou plus",
    no: "Non, j'ai moins de 18 ans",
    refused:
      'Désolé, ce site est réservé aux personnes de 18 ans et plus. Vous pouvez fermer cette page.',
  },
  price: { ask: 'Prix sur demande', from: 'Dès' },
  product: {
    add: 'Ajouter à ma liste',
    added: 'Ajouté',
    addedStatus: 'Ajouté à votre liste.',
    choices: (count) => `${count} choix`,
    outOfStock: 'En rupture',
    outOfStockLong: 'En rupture de stock pour le moment.',
    noPhoto: (name) => `${name}, photo à venir`,
    photoBy: 'Photo :',
    resized: 'redimensionnée',
    taste: 'Quel goût ?',
    serve: 'Comment le servir',
    details: 'En détail',
    wear: 'Idées de tenue',
    ask: 'Poser une question sur WhatsApp',
    more: (category) => `Dans le même rayon : ${category.toLowerCase()}`,
    title: (name) => `${name} à Kumasi, Ghana`,
    titleWithPrice: (name, price) => `${name}, prix au Ghana : ${price}`,
    askForPrice: 'Prix sur demande',
    description: (name, price, summary) =>
      `${name} : ${price} chez Joyce's Choice, Bomso, Kumasi. ${summary}`,
    prices: (count) => (count < 2 ? 'Notre prix en cedis ghanéens' : 'Nos prix en cedis ghanéens'),
  },
  signs: {
    finder: {
      title: 'Vous hésitez ?',
      text: "Dites-nous l'occasion, le goût et votre budget.",
      button: 'Aidez-moi à choisir',
    },
    ask: {
      title: 'Vous cherchez autre chose ?',
      text: "Demandez-nous, et nous vous disons si nous l'avons.",
      button: 'Demander à la boutique',
    },
    shop: {
      title: 'Il y a encore des rayons',
      text: 'Voyez toute la boutique, du vin au kente.',
      button: 'Voir la boutique',
    },
  },
  basket: {
    title: 'Ma liste',
    close: 'Fermer',
    empty: 'Votre liste est vide. Ajoutez un article de la boutique et il apparaîtra ici.',
    loading: 'Chargement de votre liste.',
    failed: 'Impossible de charger votre liste. Vérifiez votre connexion et ouvrez-la de nouveau.',
    gone: 'Un ou plusieurs articles de votre liste ne sont plus disponibles. Nous les avons retirés.',
    total: 'Total',
    unknownPrices: 'Certains prix manquent encore. Nous les confirmerons dans notre réponse.',
    name: 'Votre nom',
    nameMissing: 'Veuillez écrire votre nom.',
    how: 'Comment voulez-vous recevoir votre commande ?',
    collect: 'Je viens la chercher',
    rider: "J'envoie un livreur",
    riderNote:
      'Réservez et payez votre propre livreur, mais attendez que nous confirmions la commande. La personne qui vient doit avoir 18 ans ou plus.',
    findRider: 'Merci de me trouver un livreur',
    findRiderNote:
      "Vous payez d'abord votre commande à la boutique. Ensuite nous cherchons un livreur et vous donnons le prix de la course, que vous payez au livreur quand votre commande arrive. Nous n'avons pas nos propres livreurs, nous ne pouvons donc pas toujours en promettre un. Une personne de 18 ans ou plus doit recevoir l'alcool.",
    where: 'Où doit aller le livreur ? (quartier et point de repère)',
    whereExample: 'Adum, près de la poste',
    whereMissing:
      'Indiquez le quartier et un point de repère, pour que le livreur puisse vous trouver.',
    when: 'Pour quand ?',
    day: 'Jour',
    time: 'Heure',
    today: "Aujourd'hui",
    tomorrow: 'Demain',
    between: (from, to) => `${from} à ${to}`,
    note: 'Autre chose ? (facultatif)',
    sendWhatsapp: 'Envoyer la commande sur WhatsApp',
    sendText: 'Envoyer par SMS',
    final:
      "Votre commande n'est définitive qu'après notre réponse. Vous réglez directement auprès de la boutique, pas sur ce site.",
    call: 'Vous préférez parler ? Appelez le',
    english: 'Votre message est écrit en anglais, car la boutique travaille en anglais.',
    addOne: (name) => `Ajouter un : ${name}`,
    removeOne: (name) => `Retirer un : ${name}`,
    remove: 'Retirer',
    removeAll: (name) => `Retirer : ${name}`,
    changed: (name, quantity, total) => `${name} : ${quantity}. Total ${total}.`,
    removed: (name) => `Retiré : ${name}.`,
  },
  home: {
    title: "Vins et spiritueux à Bomso, Kumasi | Joyce's Choice",
    heading: 'Vins et spiritueux, tout près de vous à Kumasi',
    lead: 'Voyez tous les prix, faites votre liste et venez la chercher à Sissanso, Bomso.',
    browse: 'Voir la boutique',
    help: 'Me guider',
    secondLine: 'Connaissez le prix avant de sortir de chez vous.',
    secondLead:
      'Envoyez-nous votre liste et nous vous disons ce qui est en stock. Ensuite, venez, ou demandez-nous un livreur.',
    shelves: 'Dans nos rayons',
    chooseShelf: 'Choisir un rayon',
    earlier: 'Voir les produits précédents',
    later: 'Voir plus de produits',
    tabs: {
      popular: 'Favoris',
      fresh: 'Nouveautés',
      wine: 'Vins',
      whisky: 'Whiskies',
      beer: 'Bières et cidre',
      clothes: 'Kente et vêtements',
    },
    occasions: 'Une boisson pour chaque occasion',
    need: 'Il me faut une bouteille pour',
    scenes: {
      home: 'Un bon verre, beaucoup de glace et nulle part où aller.',
      party:
        'Une bassine de glace, des bouteilles bien fraîches, et de quoi boire sans alcool pour ceux qui conduisent.',
      dinner: 'Un rouge qui tient tête au jollof, à la chèvre et au light soup.',
      wedding: 'Des bulles pour le toast, et assez pour la belle-famille.',
      gift: "Une bouteille qui dit merci mieux qu'une carte.",
    },
    pick: 'Aidez-moi à en choisir une',
    hosting: 'Combien de personnes viennent ?',
    hostingLead:
      'Déplacez le curseur et regardez les casiers monter. Choisissez les bouteilles à la page suivante, et votre liste se remplit toute seule.',
    hostingGuests: 'Invités',
    hostingButton: 'Faire le calcul complet',
    hostingInvite: 'Inviter vos proches',
    wall: 'Ce que nous vendons',
    come: 'Passez en rentrant chez vous',
    comeLead: `La lumière reste allumée jusqu'à ${clock(site.hours.closes)}.`,
    questions: 'Les questions que vous nous posez',
    readBlog: 'Lire le blog',
    ordering: 'Voir comment commander',
  },
  shop: {
    title: 'Commander des boissons à Kumasi : vin, whisky, bière, malt',
    description:
      "Vins, whiskies, spiritueux, bières, sodas, biscuits, kente et vêtements chez Joyce's Choice à Bomso, Kumasi. Prix en cedis. Envoyez-nous votre liste.",
    heading: 'Toute la boutique',
    lead: 'Tous les prix sont en cedis ghanéens. Ajoutez ce qui vous plaît à votre liste, puis envoyez-la-nous.',
    categories: 'Rayons',
    everything: 'Tout',
    search: 'Rechercher',
    searchExample: 'Nom ou marque',
    sort: 'Trier par',
    sortOurs: 'Notre ordre',
    sortLow: 'Prix croissant',
    sortHigh: 'Prix décroissant',
    products: 'Produits',
    count: (count) => `${count} ${count < 2 ? 'produit' : 'produits'}`,
    nothing: 'Aucun résultat. Essayez un mot plus court, ou',
    askShop: 'demandez à la boutique',
    answer: {
      singles: (low, cheapest, high, dearest) =>
        low === high
          ? `Dans notre boutique de Bomso, à Kumasi, vous payez ${low}.`
          : `Dans notre boutique de Bomso, à Kumasi, vous payez de ${low} pour ${cheapest}, jusqu'à ${high} pour ${dearest}.`,
      packs: (low, cheapest, high, dearest) =>
        low === high
          ? `Un pack complet coûte ${low} (${cheapest}).`
          : `Les packs complets vont de ${low} pour ${cheapest}, à ${high} pour ${dearest}.`,
    },
    posts: "À lire avant d'acheter",
  },
  prices: {
    title: 'Prix des boissons au Ghana en cedis : vin, whisky, bière',
    description:
      "Tous les prix de Joyce's Choice à Bomso, Kumasi, sur une page : vin, whisky, bière, sodas, eau, chocolat, kente et vêtements, en cedis ghanéens.",
    heading: 'Liste des prix',
    lead: "Toutes les tailles et tous les prix en cedis ghanéens. Appuyez sur « Ajouter » et l'article va sur votre liste.",
    checked: (day) => `Prix vérifiés le ${day}.`,
    see: 'Voir la liste des prix',
    goods: 'Article',
    size: 'Taille',
    price: 'Prix',
    add: 'Ajouter',
    print: "L'imprimer",
  },
  finder: {
    title: 'Trouver ma boisson : bien choisir un vin ou un spiritueux',
    description:
      "Vous hésitez ? Trois questions sur l'occasion, le goût et le budget, et voici des boissons en stock dans notre boutique de Bomso, Kumasi.",
    lead: "Trois questions. Pas besoin de s'y connaître en vin.",
    occasion: "C'est pour quoi ?",
    occasions: {
      gift: 'un cadeau',
      wedding: 'un mariage',
      dinner: 'le déjeuner du dimanche',
      party: 'une fête',
      home: 'une soirée tranquille',
    },
    taste: "Qu'est-ce qui vous tente ?",
    tastes: {
      sweet: { label: 'Doux', hint: 'Fruité ou miellé, facile à aimer' },
      dry: { label: 'Sec', hint: 'Vin rouge sans goût sucré' },
      rich: { label: 'Chaud et riche', hint: 'Whisky, brandy et rhum épicé' },
      fresh: { label: 'Léger et frais', hint: 'Bien froid, ou allongé' },
      bitter: { label: 'Amer', hint: 'Bitters aux herbes et bière brune' },
      'alcohol-free': { label: 'Sans alcool', hint: 'Malt, jus et sodas' },
    },
    budget: 'Combien pour une bouteille ?',
    upTo: (amount) => `Jusqu'à ${amount}`,
    anyPrice: 'Peu importe',
    submit: 'Voir mes boissons',
    found: 'Commencez par celles-ci.',
    overBudget: 'Rien ne correspond à ce budget, voici donc les prix les plus proches.',
    none: "Nous n'avons rien en stock qui corresponde. Essayez un autre goût.",
    noScript: 'Cette page a besoin de JavaScript. Vous pouvez quand même',
    noScriptLink: 'voir toute la boutique',
  },
  party: {
    title: 'Combien de bouteilles ? Calculateur de boissons pour une fête',
    description:
      "Indiquez le nombre d'invités et voyez combien de vin, de spiritueux, de sodas et d'eau acheter pour un mariage, des funérailles ou une fête à Kumasi.",
    heading: 'Combien de bouteilles me faut-il ?',
    lead: 'Changez les chiffres et la liste suit.',
    guests: 'Invités',
    drinkers: "Invités qui boivent de l'alcool :",
    each: "Verres d'alcool pour chacun d'eux",
    spirits: 'Servir aussi des spiritueux',
    // French writes none and one without an s.
    lines: {
      wine: (count) => `${count < 2 ? 'bouteille' : 'bouteilles'} de vin`,
      spirits: (count) => `${count < 2 ? 'bouteille' : 'bouteilles'} de spiritueux`,
      soft: (count) => (count < 2 ? 'malt ou soda' : 'malts et sodas'),
      water: (count) => `${count < 2 ? 'bouteille' : 'bouteilles'} d'eau`,
    },
    choose: 'Choisissez les bouteilles, et votre liste se remplit toute seule',
    kinds: {
      wine: 'Vin',
      spirits: 'Spiritueux',
      soft: 'Malts et sodas',
      water: 'Eau',
    },
    leaveOut: 'Ne pas en prendre',
    together: 'En tout',
    fill: 'Tout mettre sur ma liste',
    tooMany: (most) =>
      `Une liste contient au plus ${most} articles de chaque sorte. Pour une fête aussi grande, appelez-nous et nous préparons la commande avec vous :`,
    how: 'Comment nous calculons',
    howText: (glasses, measures) =>
      `Une bouteille de vin de 750 ml donne ${glasses} verres, et une bouteille de spiritueux de 750 ml donne ${measures} doses de 30 ml. Si vous servez les deux, nous comptons 3 verres d'alcool sur 10 en spiritueux. Chacun reçoit une bouteille d'eau et un soda, et ceux qui ne boivent pas d'alcool reçoivent un deuxième soda.`,
    guide:
      "C'est une estimation, pas une promesse. Pour une grosse commande, appelez-nous d'abord afin que nous vérifiions le stock.",
    examples: (percent, each) =>
      `Si ${percent} % de vos invités prennent ${each} verres d'alcool chacun`,
    tips: "D'autres conseils sur le vin pour une fête",
    chooseWine: 'Choisir le vin',
    chooseSoft: 'Choisir les sodas',
  },
  planning: {
    label: 'Préparer un événement',
    bottles: 'Bouteilles',
    invitation: 'Invitation',
    labels: 'Souvenirs',
  },
  invitation: {
    title: 'Invitation gratuite pour un mariage, des funérailles ou une fête',
    description:
      "Écrivez les noms, le jour, le lieu et le programme, puis envoyez l'invitation sur WhatsApp. Vos invités y répondent aussi. Gratuit, par notre boutique de Kumasi.",
    heading: 'Invitez tout votre monde',
    lead: "Remplissez ceci et vos invités reçoivent une page rien que pour eux. Vous l'envoyez sur WhatsApp, et ils y répondent. C'est gratuit.",
    kind: 'Que préparez-vous ?',
    names: 'Les noms, en grandes lettres',
    date: 'Jour',
    place: 'Lieu',
    placeExample: 'Salle ou maison, et le quartier',
    programme: 'Programme',
    programmeNote: "Changez ce que vous voulez. Les lignes laissées vides n'apparaissent pas.",
    time: (line) => `Heure, ligne ${line}`,
    what: (line) => `Ce qui se passe, ligne ${line}`,
    phone: 'Votre numéro WhatsApp (facultatif)',
    phoneExample: '024 400 0111',
    phoneNote:
      'Les réponses arrivent alors directement chez vous. Toute personne qui a le lien peut voir ce numéro.',
    mistakes: {
      names: "Écrivez les noms. Une adresse web ou un numéro de téléphone n'a pas sa place ici.",
      date: 'Choisissez un jour à venir.',
      place: "Écrivez le lieu. Une adresse web ou un numéro de téléphone n'a pas sa place ici.",
      programme:
        "Écrivez ce qui se passe à chaque heure. Une adresse web ou un numéro de téléphone n'a pas sa place ici.",
      phone:
        'Cela ne ressemble pas à un numéro de téléphone. Vérifiez-le, ou laissez le champ vide.',
    },
    preview: 'Ce que voient vos invités',
    send: "L'envoyer sur WhatsApp",
    copy: 'Copier le lien',
    copied: 'Copié',
    see: "L'ouvrir comme un invité",
    message: (what, names, day) =>
      `${what} : ${names}, ${day}.\nVoyez les détails et dites-nous si vous venez :`,
    notes: [
      {
        title: 'Relisez une dernière fois',
        text: "Une invitation partie ne peut plus être corrigée. S'il y a une erreur, faites-en une nouvelle et envoyez celle-là.",
      },
      {
        title: 'Nous ne gardons rien',
        text: 'Tout ce que vous écrivez se trouve dans le lien lui-même. Rien ne nous parvient, seuls vous et vos invités le savez.',
      },
      {
        title: 'Le lien ouvre tout',
        text: "Toute personne qui a le lien peut ouvrir l'invitation, même si un invité le fait suivre.",
      },
    ],
    kinds: {
      wedding: {
        name: 'Mariage',
        above: 'Nous vous invitons',
        example: 'Esi et Kwame',
        below: 'se marient',
        programme: {
          '10:00': 'Cérémonie',
          '12:30': 'Photos',
          '13:00': 'Réception',
          '17:00': 'Fin',
        },
      },
      engagement: {
        name: 'Fiançailles',
        above: 'Nous vous invitons',
        example: 'Akua et Yaw',
        below: 'se fiancent',
        programme: {
          '09:00': 'Arrivée des familles',
          '09:30': 'Présentations',
          '10:30': 'Remise des cadeaux',
          '12:00': 'Déjeuner',
        },
      },
      outdooring: {
        name: 'Cérémonie du nom',
        above: 'Nous vous invitons',
        example: 'Bébé Nhyira',
        below: 'reçoit son nom',
        programme: {
          '07:00': 'Annonce du nom',
          '09:00': 'Prières et remerciements',
          '10:00': 'Repas et photos',
        },
      },
      birthday: {
        name: 'Anniversaire',
        above: 'Anniversaire',
        example: 'Les 40 ans de Mawuli',
        below: 'Venez faire la fête avec nous',
        programme: {
          '16:00': 'Arrivée des invités',
          '17:00': 'Repas',
          '18:00': 'Gâteau',
          '19:00': 'Danse',
        },
      },
      funeral: {
        name: 'Funérailles',
        above: 'En hommage à sa vie',
        example: 'Nana Adwoa',
        below: 'Venez lui dire adieu avec nous',
        programme: {
          '07:00': 'Recueillement',
          '09:00': 'Office religieux',
          '11:00': 'Inhumation',
          '12:30': 'Réception',
        },
      },
      party: {
        name: 'Fête',
        above: 'Nous vous invitons',
        example: "Notre fête de fin d'année",
        below: 'Venez faire la fête avec nous',
        programme: {
          '17:00': 'Arrivée des invités',
          '18:00': 'Repas',
          '19:00': 'Musique',
        },
      },
    },
  },
  invited: {
    title: 'Une invitation pour vous',
    description: 'Ouvrez-la pour voir qui, quand et où, et pour dire si vous venez.',
    starts: (time) => `À partir de ${time}`,
    map: 'Voir sur une carte',
    programme: 'Programme',
    chairs: 'Combien de chaises vous gardons-nous ?',
    fewer: 'Une chaise de moins',
    more: 'Une chaise de plus',
    name: 'Votre nom (facultatif)',
    coming: (people) => (people === 1 ? 'Je viens' : 'Nous venons'),
    notComing: (people) =>
      people === 1 ? 'Désolé, je ne peux pas venir' : 'Désolés, nous ne pouvons pas venir',
    answer: "Votre réponse s'ouvre dans WhatsApp, déjà écrite. Vous appuyez sur envoyer.",
    chooseHost: 'WhatsApp demande à qui la donner : choisissez la personne qui vous a invité.',
    message: {
      chairs: (count) => `Chaises : ${count}`,
      name: (name) => `Nom : ${name}`,
    },
    past: 'Ce jour est passé.',
    broken: "Ce lien n'est pas complet",
    brokenText:
      "Une partie s'est perdue en route. Demandez à la personne qui vous a invité de l'envoyer encore une fois.",
    credit: (shop) => `L'hôte a écrit cette invitation. ${shop} ne fait que prêter la page.`,
    own: 'Vous préparez aussi un événement ?',
    ownLink: 'Créez votre invitation, gratuitement',
    noScript:
      'Cette invitation a besoin de JavaScript, qui est désactivé dans votre navigateur. Demandez le jour et le lieu à la personne qui vous a invité.',
  },
  labels: {
    title: 'Étiquettes souvenir à imprimer, gratuites',
    description:
      "Écrivez les noms et un merci, choisissez les couleurs et imprimez les étiquettes pour du savon, du chocolat ou de l'eau. Gratuit, par notre boutique de Kumasi.",
    heading: 'Des étiquettes pour vos souvenirs',
    lead: "Écrivez les noms, choisissez les couleurs et imprimez la feuille. Puis collez les étiquettes sur du savon, du chocolat ou de l'eau.",
    names: 'Les noms, en grandes lettres',
    namesMissing: 'Écrivez les noms.',
    date: 'Jour (facultatif)',
    message: 'Message',
    thanks: 'Merci de votre présence',
    shape: 'Pour quoi faire ?',
    shapes: {
      sticker: { name: 'Savon, chocolat et biscuits', size: 'Étiquettes de 8 sur 5 cm' },
      band: { name: "Bouteilles d'eau", size: 'Bandes de 19 sur 4,4 cm' },
    },
    look: 'Couleurs',
    looks: {
      petal: 'Pétales rouges',
      arch: 'Arches bleues',
      diamond: 'Losanges verts',
      sun: 'Soleils jaunes',
    },
    guests: 'Invités',
    each: 'Qui en reçoit un ?',
    half: 'Un invité sur deux',
    whole: 'Chaque invité',
    preview: "L'étiquette",
    need: (labels, fit, sheets) =>
      `Il vous faut ${labels} ${labels === 1 ? 'étiquette' : 'étiquettes'}. Une feuille A4 en contient ${fit}, imprimez-la donc ${sheets} fois.`,
    make: 'Préparer la feuille',
    making: 'Nous dessinons les étiquettes',
    ready:
      "Votre feuille est prête. Si rien ne s'enregistre, ouvrez cette page dans Chrome ou Safari.",
    save: "L'enregistrer (PDF)",
    share: "L'envoyer à quelqu'un",
    failed: "Votre téléphone n'a pas pu dessiner la feuille. Essayez sur un ordinateur.",
    file: 'etiquettes',
    tips: [
      {
        title: 'Le papier autocollant est le plus simple',
        text: "Demandez du papier autocollant A4 à l'imprimerie. Le papier ordinaire va aussi, avec de la colle ou du ruban adhésif transparent.",
      },
      {
        title: 'Imprimez en taille réelle',
        text: "Choisissez « taille réelle » ou 100 %. Sinon l'imprimante peut réduire les étiquettes.",
      },
      {
        title: "Essayez d'abord avec une seule",
        text: 'Imprimez une feuille, découpez une étiquette et posez-la sur le savon ou la bouteille. Puis imprimez le reste.',
      },
    ],
    choose: 'Choisissez les souvenirs, et votre liste se remplit toute seule',
    places: { soap: 'Savon', sweets: 'Chocolat et biscuits', water: 'Eau' },
  },
  visit: {
    title: 'Nous trouver à Bomso, Kumasi : itinéraire et horaires',
    description: `Joyce's Choice se trouve à Sissanso (Susuanso), Bomso, Kumasi, près de l'University Hotel et d'Accra Road. Ouvert ${openingHours}.`,
    heading: 'Venir à la boutique',
    lead: `Nous sommes à Sissanso, que certaines cartes écrivent Susuanso, dans le quartier de Bomso à Kumasi. Demandez l'University Hotel à votre chauffeur : la boutique est tout près, ${neighbour}.`,
    where: 'Où',
    open: 'Horaires',
    call: 'Téléphone',
    digital: 'Adresse numérique',
    plusCode: 'Plus code',
    plusCodeHint: '(à saisir dans Google Maps)',
    directions: "Voir l'itinéraire",
    map: "Plan dessiné : la boutique est à une rue au sud d'Accra Road, tout près de l'University Hotel, entre J.K. Acheampong Avenue et Owusu Diaka Avenue.",
    neighbour,
    mapData: "Données cartographiques d'OpenStreetMap",
    good: 'Bon à savoir',
    questions: [
      {
        ask: 'Quel âge faut-il avoir ?',
        answer: "Il faut avoir 18 ans ou plus pour acheter de l'alcool.",
      },
      {
        ask: 'Puis-je payer sur ce site ?',
        answer:
          'Non. Envoyez-nous votre liste, puis réglez directement auprès de la boutique une fois la commande confirmée.',
      },
      {
        ask: 'Livrez-vous ?',
        answer:
          "Nous n'avons pas nos propres livreurs, mais nous pouvons essayer d'en trouver un pour vous. Choisissez « Merci de me trouver un livreur » en envoyant votre liste. Vous payez d'abord votre commande à la boutique. Ensuite nous cherchons un livreur et vous donnons le prix de la course, que vous payez au livreur quand votre commande arrive. Vous pouvez aussi venir vous-même ou envoyer votre propre livreur. Une personne de 18 ans ou plus doit recevoir l'alcool.",
      },
      {
        ask: 'Comment savoir que je parle bien à la boutique ?',
        answer:
          "Utilisez le numéro affiché sur ce site. Vous réglez directement auprès de la boutique, jamais sur ce site. Nous ne demanderons jamais votre code PIN mobile money, un code reçu par téléphone ni les informations de votre carte bancaire. Si quelqu'un le fait, c'est une arnaque : ne répondez pas et appelez-nous.",
      },
    ],
  },
  ordering: {
    title: 'Comment commander dans notre boutique à Kumasi',
    description:
      "Faites une liste, envoyez-la par WhatsApp ou SMS, et payez par mobile money ou en espèces. Comment commander chez Joyce's Choice à Bomso, Kumasi.",
    heading: 'Comment commander',
    lead: 'Cinq étapes, et vous ne payez rien sur ce site.',
    steps: [
      {
        title: 'Trouvez vos bouteilles',
        text: 'Parcourez les rayons, ou cherchez un nom. Le prix est affiché sous chaque produit.',
      },
      {
        title: 'Faites votre liste',
        text: 'Appuyez sur « Ajouter à ma liste ». Elle vous attend en haut de chaque page, même si vous revenez demain.',
      },
      {
        title: 'Envoyez-la-nous',
        text: "Choisissez un jour et une heure. La liste s'ouvre dans WhatsApp ou en SMS, déjà écrite. Vous appuyez sur envoyer.",
      },
      {
        title: 'Attendez notre réponse',
        text: "Nous vérifions le stock et vous donnons le total. Votre commande n'est définitive qu'après notre réponse.",
      },
      {
        title: 'Payez et recevez',
        text: 'Payez la boutique par mobile money, ou en espèces sur place. Puis emportez votre commande ou confiez-la à un livreur.',
      },
    ],
    details: 'Bon à savoir',
    facts: [
      {
        title: 'Comment payer',
        points: [
          'Par mobile money, une fois la commande confirmée.',
          'En espèces, quand vous venez à la boutique.',
          'Jamais sur ce site.',
        ],
      },
      {
        title: 'Comment recevoir',
        points: [
          `Venez chercher votre commande. Nous sommes ${landmark}.`,
          'Envoyez votre propre livreur. Réservez-le et payez-le après notre confirmation.',
          "Demandez-nous de trouver un livreur. Vous payez d'abord votre commande à la boutique, puis le livreur à l'arrivée. Nous n'avons pas nos propres livreurs, nous ne pouvons donc pas toujours en promettre un.",
        ],
      },
      {
        title: 'Est-ce bien nous ?',
        points: [
          "Ne vous fiez qu'au numéro affiché sur ce site.",
          'Nous ne demandons jamais votre code PIN mobile money, un code reçu par téléphone ni les informations de votre carte bancaire.',
          "Si quelqu'un le fait, c'est une arnaque. Ne répondez pas et appelez-nous.",
        ],
      },
      {
        title: 'Réservé aux adultes',
        points: [
          "Il faut avoir 18 ans ou plus pour acheter de l'alcool.",
          'La personne qui vient le chercher ou qui le reçoit aussi.',
        ],
      },
    ],
    ready: 'À vous de jouer',
    talk: 'Vous préférez parler ? Appelez le',
  },
  about: {
    title: 'Notre boutique de vins et spiritueux à Bomso, Kumasi',
    description:
      "Joyce's Choice vend du vin, du whisky, des spiritueux, des boissons fraîches, des biscuits, du kente tissé main et des vêtements à Bomso, Kumasi.",
    heading: 'La boutique',
    lead: 'Vins, spiritueux, boissons fraîches, biscuits, kente tissé main et vêtements à Sissanso, Bomso.',
    shelvesPhoto:
      'Étagères de la boutique avec du vin, du whisky, des gaufrettes, du jus et des chips',
    photos: {
      wine: 'Deux bouteilles de vin blanc doux sur une étagère',
      cloth: 'Des paquets de pagne kente turquoise, brun, doré et rose',
      chocolate: 'Des tablettes de chocolat Golden Tree debout sur leur boîte',
      beer: 'Des bouteilles de stout Guinness sur une étagère',
    },
    shelves: 'Ce que vous trouverez en rayon',
    shelvesText: (products, sections) =>
      `${products} produits dans ${sections} rayons. Sur chaque page, vous trouvez le prix, les tailles et ce qu'il faut savoir.`,
    work: 'Comment nous travaillons',
    points: [
      {
        title: 'Des prix affichés',
        text: "Vous savez ce que coûte une bouteille avant de sortir de chez vous. S'il manque un prix, demandez-nous.",
      },
      {
        title: 'Une liste, une réponse',
        text: 'Votre liste nous arrive par WhatsApp ou par SMS. Nous vous disons ce qui est en stock avant que vous payiez.',
      },
      {
        title: 'À emporter ou apporté',
        text: "Venez chercher votre commande, envoyez votre livreur, ou demandez-nous d'en trouver un.",
      },
      {
        title: 'Réservé aux adultes',
        text: "Nous ne vendons de l'alcool qu'aux personnes de 18 ans et plus.",
      },
    ],
  },
  blog: {
    title: 'Blog : vos questions sur le vin et les spiritueux',
    description:
      "Des réponses simples aux questions courantes sur le vin, le whisky, le gin et la vodka, par Joyce's Choice, boutique à Bomso, Kumasi.",
    heading: 'Vos questions, nos réponses',
    lead: "Des réponses courtes et simples à ce que l'on demande sur le vin et les spiritueux.",
    posts: 'Articles',
    published: 'Publié le',
    updated: 'Mis à jour le',
    sources: 'Sources',
    more: "D'autres questions",
    beside: 'Sommaire et bouteilles',
    contents: 'Dans cet article',
  },
  privacy: {
    title: 'Confidentialité',
    description:
      "Ce que ce site garde sur votre appareil, et ce qui se passe quand vous envoyez une commande à Joyce's Choice.",
    lead: "Ce site n'a ni comptes, ni traceurs publicitaires, ni mesure d'audience.",
    sections: [
      {
        heading: 'Sur votre appareil',
        text: "Votre navigateur retient que vous avez déclaré avoir 18 ans ou plus, le contenu de votre liste et l'heure de votre dernier passage, pour ne pas remontrer l'image d'arrivée à chaque fois. Il garde aussi une copie de deux petites pages, pour afficher notre numéro quand vous n'avez pas de connexion ou que notre site est en panne. Nous ne voyons rien de tout cela, sauf si vous nous envoyez votre liste. Effacer les données du navigateur supprime tout.",
      },
      {
        heading: 'Quand vous nous contactez',
        text: "Si vous nous appelez, ou si vous nous envoyez votre liste ou une question par WhatsApp ou par SMS, nous voyons votre numéro et votre message. Une commande contient votre nom, l'heure, la façon de la recevoir, et l'adresse ou la remarque que vous avez écrite. Ce site n'en garde rien. WhatsApp et votre opérateur traitent les messages selon leurs propres conditions. Nous utilisons ce que vous envoyez pour vous répondre et préparer votre commande. Si vous nous demandez de trouver un livreur, nous lui donnons votre nom, votre numéro et votre adresse.",
      },
      {
        heading: 'Invitations et étiquettes',
        text: "Si vous créez une invitation ici, tout ce que vous écrivez est inscrit dans son lien, après le signe #. Les navigateurs ne nous envoient pas cette partie : nous ne la voyons donc jamais et ne pouvons pas la garder. Toute personne qui a le lien peut la lire, ainsi que votre numéro WhatsApp si vous l'avez donné. Ne l'envoyez donc qu'à vos invités. Leurs réponses vous parviennent sur WhatsApp, elles ne passent pas par nous. Votre navigateur peut garder le lien dans son historique. Les étiquettes sont dessinées sur votre propre téléphone ou ordinateur, et personne d'autre ne les voit.",
      },
      {
        heading: 'Vos droits',
        text: "La loi ghanéenne sur la protection des données (Data Protection Act, 2012, Act 843) vous permet de demander ce que nous détenons sur vous, et de le faire corriger ou supprimer. Contactez Joyce's Choice par téléphone, sur WhatsApp ou à la boutique.",
      },
      {
        heading: 'Hébergement',
        text: 'La société qui héberge ce site peut garder pendant une courte durée des journaux techniques, comme les adresses IP, pour assurer son fonctionnement et sa sécurité.',
      },
    ],
  },
  missing: {
    title: 'Page introuvable',
    description: "Cette page n'existe pas.",
    heading: 'Cette étagère est vide',
    text: "La page a été déplacée ou n'a jamais existé. Tout ce que nous vendons est dans la boutique.",
    searchButton: 'Chercher dans la boutique',
  },
  offline: {
    title: 'Pas de connexion',
    heading: 'La ligne est coupée',
    text: "Votre téléphone n'arrive pas à joindre notre site pour le moment. Votre liste est gardée sur cet appareil, et un appel ou un SMS passe toujours.",
    retry: 'Réessayer',
  },
  broken: {
    title: 'Un problème est survenu',
    heading: 'Une bouteille nous a échappé',
    text: 'Le problème vient de chez nous, pas de chez vous. Réessayez dans un instant. Si vous êtes pressé, un appel passe toujours.',
  },
};
