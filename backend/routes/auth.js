const router    = require('express').Router();
const bcrypt    = require('bcryptjs');
const jwt       = require('jsonwebtoken');
const User      = require('../models/User');
const auth      = require('../middleware/auth');
const blacklist = require('../middleware/tokenBlacklist');

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ msg: 'Alle Felder sind Pflichtfelder' });
    if (password.length < 6)
      return res.status(400).json({ msg: 'Passwort muss mindestens 6 Zeichen haben' });
    if (await User.findOne({ email }))
      return res.status(400).json({ msg: 'E-Mail bereits registriert' });

    const hashed = await bcrypt.hash(password, 10);
    const user   = await User.create({ name, email, password: hashed });
    const token  = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    res.status(201).json({ token, user: { id: user._id, name, email, role: user.role } });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user  = await User.findOne({ email });
    const match = user && await bcrypt.compare(password, user.password);

    // Gleiche Fehlermeldung für "User nicht gefunden" und "Falsches Passwort"
    // → verhindert User-Enumeration (Angreifer kann nicht herausfinden welche E-Mails existieren)
    if (!match) return res.status(400).json({ msg: 'Ungültige Anmeldedaten' });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    res.json({ token, user: { id: user._id, name: user.name, email, role: user.role } });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// POST /api/auth/logout  (Token in Blacklist aufnehmen)
router.post('/logout', auth, (req, res) => {
  blacklist.add(req.token);
  res.json({ msg: 'Erfolgreich ausgeloggt' });
});

module.exports = router;
