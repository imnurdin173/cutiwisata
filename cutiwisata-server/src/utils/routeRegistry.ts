import { type Express, Router } from 'express';

export interface EndPointDoc {
  method: string;
  path: string;
  tag: string;
}

interface RegistryEntry {
  prefix: string;
  tag: string;
  router: Router;
}

const registry: RegistryEntry[] = [];

function joinPath(prefix: string, path: string): string {
  const base = prefix.endsWith('/') ? prefix.slice(0, -1) : prefix;
  const full = base + path;
  return full.length > 1 && full.endsWith('/') ? full.slice(0, -1) : full || '/';
}

export function mountRouter(app: Express, prefix: string, tag: string, router: Router): void {
  app.use(prefix, router);                  
  registry.push({ prefix, tag, router });  
}

export function listAllEndpoints(): EndPointDoc[] {
  const docs: EndPointDoc[] = [];

  for (const { prefix, tag, router } of registry) {
    const stack: any[] = (router as any).stack ?? [];

    for (const layer of stack) {
      if (!layer.route) continue;
      const methods: string[] = Object.keys(layer.route.methods ?? {})
        .filter((m) => m !== '_all')
        .map((m) => m.toUpperCase());

      for (const method of methods) {
        docs.push({ method, path: joinPath(prefix, layer.route.path), tag });
      }
    }
  }

  return docs;
}