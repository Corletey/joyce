import { readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { extname, join } from 'node:path';

const TYPES: Record<string, string> = {
  '.css': 'text/css',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
};

/** public/_headers as a list: the start of the address, and the headers that belong to it. */
const rules = readFileSync('public/_headers', 'utf8')
  .split(/^(?=\S)/m)
  .filter((block) => block.startsWith('/'))
  .map((block) => {
    const [address = '', ...lines] = block.trim().split(/\r?\n/);
    // A line that starts with ! takes away a header that only Cloudflare adds.
    const headers = lines
      .filter((text) => !text.trim().startsWith('!'))
      .map((text) => {
        const colon = text.indexOf(':');
        return [text.slice(0, colon).trim(), text.slice(colon + 1).trim()];
      });
    return { start: address.replace('*', ''), headers };
  });
/** All rules for an address count. Cloudflare puts a comma between two values of the same header. */
const headersFor = (path: string) => {
  const sent: Record<string, string> = {};
  for (const { start, headers } of rules)
    if (path.startsWith(start))
      for (const [name, value] of headers)
        sent[name!] = [sent[name!], value].filter(Boolean).join(', ');
  return sent;
};

/**
 * A small copy of our host. The preview server does not send the headers in public/_headers, and this
 * one does. A test can also make it fail or switch it off, and read everything that arrived here.
 */
export async function startHost() {
  let broken = false;
  const received: string[] = [];
  const server = createServer(async (request, response) => {
    const { method, url, headers } = request;
    received.push(`${method} ${url} ${JSON.stringify(headers)}`);
    const { pathname } = new URL(url!, 'http://localhost');
    const file = pathname.endsWith('/') ? `${pathname}index.html` : pathname;
    const send = (status: number, type: string, body: string | Buffer) =>
      response.writeHead(status, { ...headersFor(pathname), 'Content-Type': type }).end(body);
    if (broken) return send(500, 'text/plain', 'FIXTURE fault');
    try {
      const type = TYPES[extname(file)] ?? 'application/octet-stream';
      send(200, type, await readFile(join('dist', file)));
    } catch {
      send(404, TYPES['.html']!, await readFile('dist/404.html'));
    }
  });
  await new Promise<void>((done) => server.listen(0, 'localhost', done));
  return {
    address: `http://localhost:${(server.address() as AddressInfo).port}`,
    received,
    fail: () => (broken = true),
    stop: () => {
      server.close();
      server.closeAllConnections();
    },
  };
}
