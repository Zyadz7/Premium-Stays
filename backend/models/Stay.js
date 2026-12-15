const mongoose = require('mongoose');

const staySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  location: { type: String, required: true, trim: true },
  type: { type: String, required: true, enum: ['Hotel', 'Resort', 'Villa', 'Apartment'] },
  price: { type: Number, required: true, min: 1 },
  guests: { type: Number, required: true, min: 1, max: 20, validate: Number.isInteger },
  description: { type: String, required: true, trim: true },
  amenities: { type: String, required: true, trim: true },
  image: { type: String, required: true, match: /^(\/images\/[\w-]+\.webp|https:\/\/[^\s]+)$/ },
  featured: { type: Boolean, default: false },
  highlight: { type: String, trim: true, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Stay', staySchema);
