import { AngularAppEngine, createRequestHandler } from '@angular/ssr';
import { getContext } from '@netlify/angular-runtime/app-engine.js';

const angularAppEngine = new AngularAppEngine({ allowedHosts: ['*'] });

export async function netlifyAppEngineHandler(request: Request): Promise<Response> {
  const context = getContext();

  // Example API endpoints can be defined here.
  // Uncomment and define endpoints as necessary.
  // const pathname = new URL(request.url).pathname;
  // if (pathname === '/api/hello') {
  //   return Response.json({ message: 'Hello from the API' });
  // }

  const result = await angularAppEngine.handle(request, context);
  return result || new Response('Not found', { status: 404 });
}

/**
 * The request handler used by the Angular CLI (dev-server and during build).
 */
export const reqHandler = createRequestHandler(netlifyAppEngineHandler);

/**
 * Start a Node Express server when executed directly (e.g. Cloud Run / Node SSR).
 * Uses dynamic imports so Edge runtimes (such as Netlify Edge) do not load Node-only modules.
 */
async function startNodeServerIfMain(): Promise<void> {
  if (typeof (globalThis as { Deno?: unknown }).Deno !== 'undefined' || typeof process === 'undefined') {
    return;
  }

  const [{ isMainModule, AngularNodeAppEngine, writeResponseToNodeResponse }, { default: express }, { join }] =
    await Promise.all([import('@angular/ssr/node'), import('express'), import('node:path')]);

  if (!isMainModule(import.meta.url) && !process.env['pm_id']) {
    return;
  }

  process.env['NG_ALLOWED_HOSTS'] = '*';

  const browserDistFolder = join(import.meta.dirname, '../browser');
  const app = express();
  app.set('trust proxy', true);
  const angularNodeApp = new AngularNodeAppEngine({ allowedHosts: ['*'] });

  app.use(
    express.static(browserDistFolder, {
      maxAge: '1y',
      index: false,
      redirect: false,
    }),
  );

  app.use((req, res, next) => {
    angularNodeApp
      .handle(req)
      .then((response) => (response ? writeResponseToNodeResponse(response, res) : next()))
      .catch(next);
  });

  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

void startNodeServerIfMain();
