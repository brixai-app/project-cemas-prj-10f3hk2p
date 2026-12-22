import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { auth } from './auth';
import { initDb, inspectTables, getTableData } from './db';

const index = new Hono();

const jsonError = (message: string, status = 400) =>
  ((__d: any, __s?: any, __h?: any) => new Response(JSON.stringify(__d), typeof __s === 'object' && __s !== null ? { ...__s, headers: { 'Content-Type': 'application/json', ...(__s.headers || {}) } } : { status: typeof __s === 'number' ? __s : 200, headers: { 'Content-Type': 'application/json', ...(__h || {}) } }))({ ok: false, data: null, error: message, message }, status);

const parseLimit = (value: string | undefined, fallback: number) => {
  const parsed = Number.parseInt(value ?? '', 10);
  if (Number.isNaN(parsed) || parsed <= 0) return fallback;
  return Math.min(parsed, 100);
};

const normalizeText = (value: unknown) => String(value ?? '').trim();

const allowedTables = new Set(['studies', 'op_studies', 'archive', 'projects']);

index.use('/api/*', cors({
  origin: '*',
  allowHeaders: ['Content-Type', 'Authorization'],
  allowMethods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  exposeHeaders: ['Content-Length'],
  maxAge: 600,
}));

index.all('/api/auth/*', (c) => typeof auth !== 'undefined' && auth && auth.handler ? auth.handler(c.req.raw) : (typeof auth === 'function' ? auth(c.req.raw) : c.json({ error: 'Auth handler unavailable' }, 500)));

index.get('/api/health', (c) =>
  c.json({ ok: true, data: { status: 'ok', service: 'revolution-of-color' }, error: null, message: 'healthy' })
);

index.get('/api/studies', async (c) => {
  try {
    const category = normalizeText(c.req.query('category'));
    const channel = normalizeText(c.req.query('channel'));
    const query = normalizeText(c.req.query('query')).toLowerCase();
    const limit = parseLimit(c.req.query('limit'), 50);

    const rows = await getTableData('studies');
    const filtered = (Array.isArray(rows) ? rows : []).filter((row: any) => {
      const rowCategory = normalizeText(row?.category);
      const rowChannels = Array.isArray(row?.channels) ? row.channels : [];
      const haystack = `${normalizeText(row?.title)} ${normalizeText(row?.summary)} ${normalizeText(row?.description)} ${normalizeText(row?.category)}`.toLowerCase();
      const categoryMatch = !category || category === 'All' || rowCategory === category;
      const channelMatch = !channel || channel === 'All' || rowChannels.includes(channel);
      const queryMatch = !query || haystack.includes(query);
      return categoryMatch && channelMatch && queryMatch;
    }).slice(0, limit);

    return c.json({ ok: true, data: filtered, error: null, message: 'studies loaded' });
  } catch (error) {
    return c.json({ ok: false, data: [], error: 'Failed to load studies', message: (error as Error)?.message ?? 'Unknown error' }, 500);
  }
});

index.get('/api/studies/:slug', async (c) => {
  try {
    const slug = normalizeText(c.req.param('slug'));
    if (!slug) return c.json({ ok: false, data: null, error: 'Missing study slug', message: 'Missing study slug' }, 400);

    const rows = await getTableData('studies');
    const study = (Array.isArray(rows) ? rows : []).find((row: any) => normalizeText(row?.slug) === slug) ?? null;
    if (!study) return c.json({ ok: false, data: null, error: 'Study not found', message: 'Study not found' }, 404);

    return c.json({ ok: true, data: study, error: null, message: 'study loaded' });
  } catch (error) {
    return c.json({ ok: false, data: null, error: 'Failed to load study', message: (error as Error)?.message ?? 'Unknown error' }, 500);
  }
});

index.get('/api/admin/tables', async (c) => {
  try {
    const tables = await inspectTables();
    return c.json({ ok: true, data: tables, error: null, message: 'tables loaded' });
  } catch (error) {
    return c.json({ ok: false, data: [], error: 'Failed to inspect tables', message: (error as Error)?.message ?? 'Unknown error' }, 500);
  }
});

index.get('/api/admin/table/:name', async (c) => {
  try {
    const name = normalizeText(c.req.param('name'));
    if (!name) return c.json({ ok: false, data: null, error: 'Missing table name', message: 'Missing table name' }, 400);
    if (!allowedTables.has(name)) return c.json({ ok: false, data: null, error: 'Table not allowed', message: 'Table not allowed' }, 403);

    const rows = await getTableData(name);
    return c.json({ ok: true, data: rows, error: null, message: 'table data loaded' });
  } catch (error) {
    return c.json({ ok: false, data: null, error: 'Failed to load table data', message: (error as Error)?.message ?? 'Unknown error' }, 500);
  }
});

index.notFound((c) => c.json({ ok: false, data: null, error: 'Not found', message: 'Not found' }, 404));

const start = async () => {
  await initDb();
  const port = Number.parseInt(process.env.PORT ?? '5173', 10) || 5173;
  const server = Bun?.serve ? Bun.serve({ port, fetch: index.fetch }) : null;
  if (server) return server;
};

void start();

export default index;