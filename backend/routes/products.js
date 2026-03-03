const router    = require('express').Router();
const Product   = require('../models/Product');
const adminAuth = require('../middleware/adminAuth');

// GET /api/products  (?category=&search=)
router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (search)   filter.name = { $regex: search, $options: 'i' };
    res.json(await Product.find(filter));
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ msg: 'Produkt nicht gefunden' });
    res.json(product);
  } catch (err) {
    // CastError bei ungültiger MongoDB-ID
    res.status(400).json({ msg: 'Ungültige Produkt-ID' });
  }
});

// POST /api/products  (nur Admin)
router.post('/', adminAuth, async (req, res) => {
  try {
    const { name, price, category, stock, image, description } = req.body;
    res.status(201).json(await Product.create({ name, price, category, stock, image, description }));
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
});

// PUT /api/products/:id  (nur Admin)
router.put('/:id', adminAuth, async (req, res) => {
  try {
    // Nur erlaubte Felder übernehmen → kein Mass Assignment
    const { name, price, category, stock, image, description } = req.body;
    const updates = Object.fromEntries(
      Object.entries({ name, price, category, stock, image, description })
        .filter(([, v]) => v !== undefined)
    );
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }  // runValidators: min:0 auch bei Updates prüfen
    );
    if (!product) return res.status(404).json({ msg: 'Produkt nicht gefunden' });
    res.json(product);
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
});

// DELETE /api/products/:id  (nur Admin)
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ msg: 'Produkt nicht gefunden' });
    res.json({ msg: 'Produkt gelöscht' });
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
});

module.exports = router;
