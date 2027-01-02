/**
 * Where we tell search engines which pages have changed. Bing, Yandex, Naver and others share what arrives
 * there. The key is not a secret: it stands in a file on the site, and shows that the site is ours.
 */
export const INDEX_NOW = {
  service: 'https://api.indexnow.org/indexnow',
  key: '4b58961f3df24c34923811e47d8fd66e',
} as const;

/**
 * Nobody may train AI on this site. This name stands for that use, not for one robot. Google and
 * Microsoft follow it from early 2027, and OpenAI and Anthropic have announced the same.
 * https://datatracker.ietf.org/doc/draft-kelley-aipref-training-preference-signal/
 */
export const AI_TRAINING = '__usage_ai-training';

/**
 * Robots that copy websites to train AI or to resell the content, for those that only look for their
 * own name. Search engines, link previews, and the AI tools that send customers to us, are not on
 * this list. robots.txt is only a request: Cloudflare does the actual blocking. See docs/security.md.
 * New names appear in https://github.com/ai-robots-txt/ai.robots.txt (last read in January 2027).
 */
export const UNWANTED_CRAWLERS = [
  'AhrefsBot',
  'AI2Bot',
  'Ai2Bot-Dolma',
  'Amazonbot',
  'anthropic-ai',
  'Applebot-Extended',
  'Bytespider',
  'CCBot',
  'ChatGLM-Spider',
  'ClaudeBot',
  'cohere-ai',
  'cohere-training-data-crawler',
  'Cotoyogi',
  'DeepSeekBot',
  'Diffbot',
  'DoubaoBot',
  'ERNIEBot',
  'FacebookBot',
  'FriendlyCrawler',
  'Google-Extended',
  'GoogleOther',
  'GoogleOther-Image',
  'GoogleOther-Video',
  'GPTBot',
  'Hunyuan',
  'ICC-Crawler',
  'ImagesiftBot',
  'img2dataset',
  'KimiBot',
  'laion-huggingface-processor',
  'LAIONDownloader',
  'Meta-ExternalAgent',
  'MistralAI-Training',
  'MJ12bot',
  'MoonshotBot',
  'omgili',
  'omgilibot',
  'PanguBot',
  'QwenBot',
  'SBIntuitionsBot',
  'Scrapy',
  'SemrushBot',
  'Timpibot',
  'VelenPublicWebCrawler',
  'Webzio-Extended',
  'xAI-Grok',
  'YandexAdditional',
  'YandexAdditionalBot',
  'YiBot',
] as const;
