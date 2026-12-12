const express = require('express');

const app = express();
app.use(express.json());

let nextId = 2;
const items = new Map([[1, { id: 1, name: 'AutoPilot Node Item', status: 'ACTIVE' }]]);

app.get('/', (_req, res) => {
  res.json({ service: 'autopilot-node-api', status: 'UP', timestamp: new Date().toISOString() });
});

app.get('/api/hello', (_req, res) => {
  res.json({ message: 'Hello from AutoPilot Node API!' });
});

app.get('/api/status', (_req, res) => {
  res.json({ status: 'UP', itemsCount: items.size, timestamp: new Date().toISOString() });
});

app.get('/health', (_req, res) => {
  res.json({ status: 'UP' });
});

app.get('/api/items', (_req, res) => {
  res.json(Array.from(items.values()));
});

app.post('/api/items', (req, res) => {
  const id = nextId++;
  const item = { id, name: req.body?.name || 'Untitled', status: req.body?.status || 'ACTIVE' };
  items.set(id, item);
  res.status(201).json(item);
});

app.delete('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!items.delete(id)) return res.status(404).json({ error: 'Not found' });
  return res.status(204).send();
});

if (require.main === module) {
  const port = Number(process.env.PORT || 8080);
  app.listen(port, '0.0.0.0', () => {
    console.log(`autopilot-node-api listening on ${port}`);
  });
}

module.exports = app;
