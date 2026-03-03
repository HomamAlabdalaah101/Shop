const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name:        { type: String, required: true, trim: true },
  description: { type: String, trim: true },
  price:       { type: Number, required: true, min: [0, 'Preis darf nicht negativ sein'] },
  category:    { type: String, enum: ['Kleidung', 'Elektronik', 'Zubehör', ''], default: '' },
  image:       { type: String },
  stock:       { type: Number, default: 0, min: [0, 'Bestand darf nicht negativ sein'] }
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);
