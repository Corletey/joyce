/**
 * What customers send to the shop. It is always in English, whatever language the customer reads,
 * because the shop works in English. That is why these words are not in en.ts and fr.ts, which hold
 * the words on screen.
 */
export const shopMessages = {
  hello: "Hello Joyce's Choice",
  question: (name: string) => `Hello Joyce's Choice, is ${name} available?`,
  order: {
    hello: "Hello Joyce's Choice, I would like to order:",
    item: (quantity: number, name: string, price: string) => `- ${quantity} x ${name}: ${price}`,
    unknown: 'price?',
    total: (amount: string) => `Total: ${amount}`,
    totalSoFar: (amount: string) => `Total so far: ${amount}. Please confirm the missing prices.`,
    name: 'Name:',
    collect: 'I will collect it myself',
    rider: 'I will send my own rider',
    findRider:
      'Please find a rider for me. I pay for my order first, and I pay the rider when they arrive.',
    where: 'Bring it to:',
    when: (day: string, from: string, to: string) => `When: ${day}, between ${from} and ${to}`,
    note: 'Note:',
    confirm: 'Please confirm what is in stock before anybody sets off.',
  },
};
