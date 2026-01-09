const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();
app.use(express.static('.')); // Serve HTML files
app.use(express.json());
app.use(cors());

const DB_FILE = 'monsters.json';

function loadMonsters() {
  try { return JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); } catch { return []; }
}
function saveMonsters(data) { fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2)); }

app.get('/api/monsters', (req, res) => res.json(loadMonsters()));
app.post('/api/monsters', (req, res) => {
  const { name, period, imageUrl } = req.body;
  if (!name || !period || !imageUrl) return res.status(400).json({ error: 'Missing fields' });
  const monsters = loadMonsters();
  const monster = { id: Date.now(), name, period, imageUrl };
  monsters.push(monster);
  saveMonsters(monsters);
  res.json(monster);
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Running on port ${port}`));
