const form = document.querySelector('#booking-form');
const select = document.querySelector('#stay-select');
const message = document.querySelector('#booking-message');
const checkIn = document.querySelector('#check-in');
const checkOut = document.querySelector('#check-out');
const guests = document.querySelector('#guest-count');
const submit = document.querySelector('#submit-booking');
const estimate = document.querySelector('#booking-price');
let choices = [];
submit.disabled = true;

// Use date-only fields, and allow check-in from today.
checkIn.min = new Date().toISOString().slice(0, 10);
checkOut.min = checkIn.min;
function updateBooking() {
  const stay = choices.find(item => item._id === select.value);
  if (stay) {
    guests.max = stay.guests;
    if (Number(guests.value) > stay.guests) guests.value = stay.guests;
  }
  if (checkIn.value) checkOut.min = checkIn.value;
  const nights = (new Date(checkOut.value) - new Date(checkIn.value)) / 86400000;
  estimate.textContent = stay && nights > 0
    ? nights + ' night(s): ' + money(nights * stay.price)
    : stay ? money(stay.price) + ' / night' : '';
}
async function loadChoices() {
  try {
    choices = await api('/api/stays');
    select.innerHTML = '<option value="">Choose a stay</option>' + choices.map(stay =>
      '<option value="' + escapeHtml(stay._id) + '">' + escapeHtml(stay.name + ' — ' + stay.location) + '</option>').join('');
    const id = new URLSearchParams(location.search).get('id');
    if (choices.some(stay => stay._id === id)) select.value = id;
    submit.disabled = choices.length === 0;
    updateBooking();
  } catch (error) { showMessage(message, error.message, true); }
}
form.addEventListener('change', updateBooking);
form.addEventListener('submit', async event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  data.guests = Number(data.guests);
  submit.disabled = true;
  try {
    const booking = await api('/api/bookings', { method: 'POST', body: JSON.stringify(data) });
    showMessage(message, 'Reservation saved for ' + booking.stayName + '. Reference: ' + booking._id);
    form.reset();
    updateBooking();
  } catch (error) { showMessage(message, error.message, true); }
  finally { submit.disabled = false; }
});
loadChoices();
