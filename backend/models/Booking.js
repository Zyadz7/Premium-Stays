const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  stay: { type: mongoose.Schema.Types.ObjectId, ref: 'Stay', required: true },
  stayName: { type: String, required: true },
  guestName: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true, match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
  checkIn: { type: Date, required: true },
  checkOut: { type: Date, required: true },
  guests: { type: Number, required: true, min: 1, max: 20, validate: Number.isInteger }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
