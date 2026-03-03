const jwt        = require('jsonwebtoken');
const blacklist   = require('./tokenBlacklist');

module.exports = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '').trim();
  if (!token) return res.status(401).json({ msg: 'Kein Token, Zugriff verweigert' });
  if (blacklist.has(token)) return res.status(401).json({ msg: 'Token ungültig' });
  try {
    req.user  = jwt.verify(token, process.env.JWT_SECRET);
    req.token = token; // für Logout benötigt
    next();
  } catch {
    res.status(401).json({ msg: 'Token ungültig' });
  }
};
