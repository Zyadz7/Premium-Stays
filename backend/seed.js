require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const mongoose = require('mongoose');
const Stay = require('./models/Stay');
const stays = require('./data');

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/premium_stays');
    // Only add missing demo stays. Do not erase the team's existing edits or bookings.
    let added = 0;
    for (const stay of stays) {
      if (!(await Stay.exists({ name: stay.name }))) {
        await Stay.create(stay);
        added++;
      }
    }
    console.log('Seed complete:', added, 'new stays added.');
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}
seed();
