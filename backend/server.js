require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const Stay = require('./models/Stay');
const Booking = require('./models/Booking');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// Reject malformed MongoDB IDs before querying.
function validId(req, res, next) {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) {
    return res.status(400).json({ message: 'Invalid stay ID.' });
  }
  next();
}

// Select only editable stay fields.
function stayData(body = {}) {
  const fields = ['name', 'location', 'type', 'price', 'guests', 'description', 'amenities', 'image', 'featured', 'highlight'];
  const result = {};
  for (const field of fields) {
    if (body[field] !== undefined) result[field] = body[field];
  }
  return result;
}

app.get('/api/stays', async (req, res) => {
  const filter = {};
  if (req.query.type) {
    if (!['Hotel', 'Resort', 'Villa', 'Apartment'].includes(req.query.type)) {
      return res.status(400).json({ message: 'Invalid stay type.' });
    }
    filter.type = req.query.type;
  }
  if (req.query.featured === 'true') filter.featured = true;
  res.json(await Stay.find(filter).sort({ createdAt: 1 }));
});

app.get('/api/stays/:id', validId, async (req, res) => {
  const stay = await Stay.findById(req.params.id);
  if (!stay) return res.status(404).json({ message: 'Stay not found.' });
  res.json(stay);
});

app.post('/api/stays', async (req, res) => {
  const data = stayData(req.body);
  if (!Object.keys(data).length) return res.status(400).json({ message: 'Stay data is required.' });
  const stay = await Stay.create(data);
  res.status(201).json(stay);
});

app.put('/api/stays/:id', validId, async (req, res) => {
  const data = stayData(req.body);
  if (!Object.keys(data).length) return res.status(400).json({ message: 'At least one stay field is required.' });
  const stay = await Stay.findByIdAndUpdate(req.params.id, data, {
    new: true, runValidators: true
  });
  if (!stay) return res.status(404).json({ message: 'Stay not found.' });
  res.json(stay);
});

app.delete('/api/stays/:id', validId, async (req, res) => {
  const stay = await Stay.findByIdAndDelete(req.params.id);
  if (!stay) return res.status(404).json({ message: 'Stay not found.' });
  res.json({ message: 'Stay deleted.' });
});

// Booking records keep a copy of the stay name for reference after deletion.
app.get('/api/bookings', async (req, res) => {
  res.json(await Booking.find().sort({ createdAt: -1 }));
});

app.post('/api/bookings', async (req, res) => {
  const { stay, guestName, email, checkIn, checkOut, guests } = req.body || {};
  if (!stay || !guestName || !email || !checkIn || !checkOut || guests === undefined) {
    return res.status(400).json({ message: 'All booking fields are required.' });
  }
  if (!mongoose.isObjectIdOrHexString(stay)) {
    return res.status(400).json({ message: 'Invalid stay ID.' });
  }
  const property = await Stay.findById(stay);
  if (!property) return res.status(404).json({ message: 'Stay not found.' });
  const arrival = new Date(checkIn);
  const departure = new Date(checkOut);
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  if (isNaN(arrival.getTime()) || isNaN(departure.getTime()) || arrival < today || departure <= arrival) {
    return res.status(400).json({ message: 'Choose valid dates: check-in today or later and check-out after check-in.' });
  }
  if (!Number.isInteger(Number(guests)) || Number(guests) < 1 || Number(guests) > property.guests) {
    return res.status(400).json({ message: 'Guest count must be within this stay’s capacity.' });
  }
  const booking = await Booking.create({
    stay, stayName: property.name, guestName, email, checkIn, checkOut, guests
  });
  res.status(201).json(booking);
});

app.use('/api', (req, res) => res.status(404).json({ message: 'API route not found.' }));

// Express 5 forwards errors from async route handlers here.
app.use((error, req, res, next) => {
  if (error.name === 'ValidationError' || error.name === 'CastError' || error.status === 400) {
    return res.status(400).json({ message: error.message });
  }
  console.error(error.message);
  res.status(500).json({ message: 'Something went wrong on the server.' });
});

async function start() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/premium_stays', {
      serverSelectionTimeoutMS: 5000
    });
    app.listen(port, () => console.log('Premium Stays: http://localhost:' + port));
  } catch (error) {
    console.error('MongoDB connection failed. Check MONGODB_URI and start MongoDB.', error.message);
    process.exitCode = 1;
  }
}
start();
