import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3002;
const CLIENT_DIST = path.join(__dirname, '..', 'dist');

if (fs.existsSync(CLIENT_DIST)) {
  app.use(express.static(CLIENT_DIST));
  app.get('*', (req, res) => {
    if (path.extname(req.path)) {
      return res.status(404).end();
    }
    return res.sendFile(path.join(CLIENT_DIST, 'index.html'));
  });
} else {
  app.get('*', (_req, res) => {
    res.status(503).send('Site not built. Run npm run build first.');
  });
}

app.listen(PORT, () => {
  console.log(`Pacific Tavern running on port ${PORT}`);
});
