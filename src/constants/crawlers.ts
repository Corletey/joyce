/**
 * Robots that copy websites to train AI or to resell the content. Search engines, and the AI tools
 * that send customers to us, are not on this list. robots.txt is only a request: Cloudflare does
 * the actual blocking. See docs/security.md.
 */
export const UNWANTED_CRAWLERS = [
  'AhrefsBot',
  'Amazonbot',
  'anthropic-ai',
  'Applebot-Extended',
  'Bytespider',
  'CCBot',
  'ClaudeBot',
  'cohere-ai',
  'Diffbot',
  'Google-Extended',
  'GPTBot',
  'ImagesiftBot',
  'Meta-ExternalAgent',
  'MJ12bot',
  'omgili',
  'SemrushBot',
] as const;
