const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json({ limit: '10mb' }));
app.use(express.static(path.join(__dirname, 'public')));

const DB = path.join(__dirname, 'data.json');

const INITIAL_DB = {
  users: [
    { id: 1, name: "Administrator",  role: "gestionar", active: true },
    { id: 2, name: "Gestionar PAFS", role: "gestionar", active: true },
    { id: 3, name: "Gestionar PP-C", role: "gestionar", active: true },
    { id: 4, name: "Operator 1",     role: "operator",  active: true }
  ],
  mats: {
    pafs: [
      { id: 1, denumire: "Corecombomat 300",                   categorie: "Armare", um: "m²", sectie: "Hala 1 - RTM Light", stoc: 0,   stocMin: 0, producator: "", furnizor: "C-L Composites", timpLivrare: "", cantMin: "", tipPlata: "La termen", note: "Produs in China" },
      { id: 2, denumire: "Rasina alimentara CLRX",             categorie: "Rasina", um: "kg", sectie: "Hala 1 - RTM Light", stoc: 0,   stocMin: 0, producator: "", furnizor: "C-L Composites", timpLivrare: "", cantMin: "", tipPlata: "La termen", note: "Produsa in Italia" },
      { id: 3, denumire: "Pasta fibra de sticla (kit lipire)", categorie: "Adeziv", um: "kg", sectie: "Hala 1 - RTM Light", stoc: 0,   stocMin: 0, producator: "", furnizor: "C-L Composites", timpLivrare: "", cantMin: "", tipPlata: "La termen", note: "Produsa in Italia" }
    ],
    ppc: [
      { id: 101, denumire: "Electrod de sudura rotund O4mm PP-C gri cu suport",   categorie: "Electrozi",  um: "kg",     sectie: "Gestiune PP-C", stoc: 0.8, stocMin: 0, producator: "", furnizor: "", timpLivrare: "", cantMin: "", tipPlata: "La termen", note: "Stoc initial 10/05/2026" },
      { id: 102, denumire: "Electrod de sudura rotund O4mm PP-C gri fara suport", categorie: "Electrozi",  um: "kg",     sectie: "Gestiune PP-C", stoc: 50,  stocMin: 0, producator: "", furnizor: "", timpLivrare: "", cantMin: "", tipPlata: "La termen", note: "Stoc initial 10/05/2026" },
      { id: 103, denumire: "Placa PP-C gri 4.5X1500X2510 mm",                    categorie: "Placi PP-C", um: "bucata", sectie: "Gestiune PP-C", stoc: 358, stocMin: 0, producator: "", furnizor: "", timpLivrare: "", cantMin: "", tipPlata: "La termen", note: "Stoc initial 10/05/2026" },
      { id: 104, denumire: "Placa PP-C gri 4.5x1500x3000 mm",                    categorie: "Placi PP-C", um: "bucata", sectie: "Gestiune PP-C", stoc: 50,  stocMin: 0, producator: "", furnizor: "", timpLivrare: "", cantMin: "", tipPlata: "La termen", note: "Stoc initial 10/05/2026" },
      { id: 105, denumire: "Placa PP-C gri 4.5X1500X3200 mm",                    categorie: "Placi PP-C", um: "bucata", sectie: "Gestiune PP-C", stoc: 100, stocMin: 0, producator: "", furnizor: "", timpLivrare: "", cantMin: "", tipPlata: "La termen", note: "Stoc initial 10/05/2026" }
    ]
  },
  movs: { pafs: [], ppc: [] }
};

function readDB() {
  if (!fs.existsSync(DB)) { fs.writeFileSync(DB, JSON.stringify(INITIAL_DB, null, 2)); return INITIAL_DB; }
  try {
    const d = JSON.parse(fs.readFileSync(DB, 'utf8'));
    if (!d.users) d.users = INITIAL_DB.users;
    return d;
  } catch(e) { return INITIAL_DB; }
}

function writeDB(data) { fs.writeFileSync(DB, JSON.stringify(data, null, 2)); }

app.get('/api/data', (req, res) => res.json(readDB()));
app.post('/api/data', (req, res) => {
  try { writeDB(req.body); res.json({ ok: true, ts: Date.now() }); }
  catch(e) { res.status(500).json({ error: e.message }); }
});
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => console.log(`FIBROMAR pornit pe portul ${PORT}`));
