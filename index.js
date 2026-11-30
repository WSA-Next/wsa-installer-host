import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const root = path.dirname(fileURLToPath(import.meta.url));

app.disable('x-powered-by');
app.use(express.static(path.join(root, 'public'), { extensions: ['html'] }));
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, app: 'taimur-ahmad-portfolio', runtime: 'nodejs' });
});

export default app;

if (!process.env.VERCEL) {
  const port = Number(process.env.PORT || 3000);
  app.listen(port, () => console.log('Portfolio running at http://localhost:' + port));
}
