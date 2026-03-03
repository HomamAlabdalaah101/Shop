const router = require('express').Router();
const Order  = require('../models/Order');
const User   = require('../models/User');
const auth   = require('../middleware/auth');

// POST /api/orders — Bestellung aus Warenkorb erstellen
router.post('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('cart.productId');
    if (!user.cart.length) return res.status(400).json({ msg: 'Warenkorb ist leer' });

    const items = user.cart
      .filter(i => i.productId)
      .map(i => ({
        product:  i.productId._id,
        quantity: i.quantity,
        price:    i.productId.price
      }));

    if (!items.length) return res.status(400).json({ msg: 'Produkte im Warenkorb nicht gefunden' });

    const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    // Order erstellen
    const order = await Order.create({ user: user._id, items, total });

    // Warenkorb leeren — bei Fehler Order rückgängig machen (Kompensation)
    try {
      user.cart = [];
      await user.save();
    } catch (cartErr) {
      await Order.findByIdAndDelete(order._id);
      return res.status(500).json({ msg: 'Bestellung konnte nicht abgeschlossen werden' });
    }

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// GET /api/orders — Eigene Bestellungen
router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate('items.product')
      .sort('-createdAt');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;
