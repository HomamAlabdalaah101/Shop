const router  = require('express').Router();
const User    = require('../models/User');
const Product = require('../models/Product');
const auth    = require('../middleware/auth');

// GET /api/cart
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('cart.productId');
    res.json(user.cart);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// POST /api/cart  — { productId, quantity }
router.post('/', auth, async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    // Eingabe-Validierung
    if (!productId) return res.status(400).json({ msg: 'productId ist erforderlich' });
    if (!quantity || !Number.isInteger(quantity) || quantity < 1)
      return res.status(400).json({ msg: 'quantity muss eine ganze Zahl ≥ 1 sein' });

    // Produkt muss existieren und genug Bestand haben
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ msg: 'Produkt nicht gefunden' });
    if (product.stock < quantity)
      return res.status(400).json({ msg: `Nur noch ${product.stock} Stück auf Lager` });

    const user = await User.findById(req.user.id);
    // .equals() statt toString()-Vergleich für ObjectId
    const item = user.cart.find(i => i.productId.equals(productId));
    if (item) item.quantity += quantity;
    else user.cart.push({ productId, quantity });
    await user.save();
    res.json(user.cart);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// DELETE /api/cart/:productId
router.delete('/:productId', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    user.cart  = user.cart.filter(i => !i.productId.equals(req.params.productId));
    await user.save();
    res.json(user.cart);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;
