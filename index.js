const { Hono } = require('hono');
const { serve } = require('@hono/node-server');

const app = new Hono();
const port = parseInt(process.env.PORT || '3000');

app.get('/', (c) => c.json({ app: 'quikdb-test-hono', status: 'ok' }));
app.get('/health', (c) => c.json({ status: 'ok' }));

serve({ fetch: app.fetch, port }, () => console.log(`Hono listening on :${port}`));
