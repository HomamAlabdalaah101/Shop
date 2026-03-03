const auth = require('./auth');

// Stellt sicher: gültiger JWT UND role === 'admin'
module.exports = (req, res, next) => {
  auth(req, res, () => {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ msg: 'Kein Zugriff – Admin-Rechte erforderlich' });
    }
    next();
  });
};
