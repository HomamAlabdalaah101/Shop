const bcrypt  = require('bcryptjs');
const Product = require('./models/Product');
const User    = require('./models/User');

module.exports = async function seed() {
  const products = [
    { name: 'Premium T-Shirt', description: 'Hochwertiges Bio-Baumwoll T-Shirt in verschiedenen Farben.', price: 29.99, category: 'Kleidung', stock: 50, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80' },
    { name: 'Slim Fit Jeans',  description: 'Zeitlose Jeans mit modernem Schnitt.', price: 59.99, category: 'Kleidung', stock: 35, image: 'https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=400&q=80' },
    { name: 'Sneaker Classic', description: 'Alltagsschuhe mit Komfort-Innensohle.', price: 89.99, category: 'Kleidung', stock: 20, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80' },
    { name: 'Wireless Earbuds',description: 'Kabellose In-Ear-Kopfhörer, 30h Akkulaufzeit.', price: 79.99, category: 'Elektronik', stock: 40, image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400&q=80' },
    { name: 'Mechanical Keyboard', description: 'Taktile Tasten, RGB-Beleuchtung, USB-C.', price: 129.99, category: 'Elektronik', stock: 15, image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400&q=80' },
    { name: 'USB-C Hub 7-in-1', description: 'HDMI, USB-A, SD-Karte, Ethernet und mehr.', price: 49.99, category: 'Elektronik', stock: 60, image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=400&q=80' },
    { name: 'Laptop Backpack',  description: 'Wasserabweisender Rucksack für 15" Laptops.', price: 69.99, category: 'Zubehör', stock: 25, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80' },
    { name: 'Desk Lamp LED',   description: 'Stufenlos dimmbare LED-Schreibtischlampe.', price: 39.99, category: 'Zubehör', stock: 30, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80' },
    { name: 'Phone Stand',     description: 'Verstellbarer Alu-Handyhalter für Schreibtisch.', price: 19.99, category: 'Zubehör', stock: 80, image: 'https://images.unsplash.com/photo-1586495777744-4e6232bf2263?w=400&q=80' },
  ];

  await Product.insertMany(products);
  console.log(`🌱 ${products.length} Demo-Produkte eingefügt`);

  // Standard Admin-User anlegen (Login: admin@shop.de / admin123)
  const hashed = await bcrypt.hash('admin123', 10);
  await User.create({ name: 'Admin', email: 'admin@shop.de', password: hashed, role: 'admin' });
  console.log('👤 Admin-User: admin@shop.de / admin123');
};
