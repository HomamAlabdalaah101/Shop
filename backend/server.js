require('dotenv').config();
const express  = require('express');
const cors     = require('cors');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const app = express();

// CORS: In Production origin auf deine Domain einschränken, z.B.:
// cors({ origin: 'https://deindomain.de' })
app.use(cors());
app.use(express.json({ limit: '10kb' })); // Request-Body auf 10kb begrenzen

app.use('/api/auth',     require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders',   require('./routes/orders'));
app.use('/api/cart',     require('./routes/cart'));

// Globaler Error-Handler — fängt alle unbehandelten Fehler aus Middleware/Routen
app.use((err, req, res, next) => {
  console.error('Unbehandelter Fehler:', err);
  res.status(500).json({ msg: 'Interner Serverfehler' });
});

async function start() {
  console.log('⏳ Starte MongoDB (in-memory)...');
  const mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
  console.log('✅ MongoDB verbunden');

  const Product = require('./models/Product');
  if (await Product.countDocuments() === 0) {
    await require('./seed')();
  }

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`\n🚀 Server läuft auf http://localhost:${PORT}`);
    console.log('📦 API bereit – öffne das Frontend!\n');
  });
}

start().catch(err => { console.error(err); process.exit(1); });
