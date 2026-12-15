const form = document.querySelector('#stay-form');
const table = document.querySelector('#stay-table');
const bookingTable = document.querySelector('#booking-table');
const message = document.querySelector('#manage-message');
const title = document.querySelector('#form-title');
const save = document.querySelector('#save-stay');
const cancel = document.querySelector('#cancel-edit');
let editingId = null;
let stays = [];

async function loadTable() {
  try {
    stays = await api('/api/stays');
    table.innerHTML = stays.map(stay => `
      <tr><td>${escapeHtml(stay.name)}</td><td>${escapeHtml(stay.location)}</td><td>${escapeHtml(stay.type)}</td>
      <td>${money(stay.price)}</td><td>${stay.guests}</td><td>
      <button type="button" data-action="edit" data-id="${stay._id}">Edit</button>
      <button type="button" class="delete" data-action="delete" data-id="${stay._id}">Delete</button></td></tr>`).join('')
      || '<tr><td colspan="6">No properties yet.</td></tr>';
  } catch (error) { showMessage(message, error.message, true); }
}
async function loadBookings() {
  try {
    const bookings = await api('/api/bookings');
    bookingTable.innerHTML = bookings.map(booking => `
      <tr><td>${escapeHtml(booking.stayName)}</td><td>${escapeHtml(booking.guestName)}</td>
      <td>${escapeHtml(booking.email)}</td><td>${booking.checkIn.slice(0, 10)}</td>
      <td>${booking.checkOut.slice(0, 10)}</td><td>${booking.guests}</td></tr>`).join('')
      || '<tr><td colspan="6">No booking requests yet.</td></tr>';
  } catch (error) { showMessage(message, error.message, true); }
}
function resetForm() {
  form.reset(); editingId = null; title.textContent = 'Add a new stay';
  save.textContent = 'Add stay'; cancel.hidden = true;
}
function editStay(id) {
  const stay = stays.find(item => item._id === id);
  if (!stay) return;
  editingId = id;
  for (const field of ['name', 'location', 'type', 'price', 'guests', 'image', 'description', 'amenities', 'highlight']) {
    form.elements[field].value = stay[field] || '';
  }
  form.elements.featured.checked = stay.featured;
  title.textContent = 'Edit stay'; save.textContent = 'Save changes'; cancel.hidden = false;
  form.scrollIntoView({ behavior: 'smooth' });
}
cancel.addEventListener('click', resetForm);
form.addEventListener('submit', async event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  data.price = Number(data.price); data.guests = Number(data.guests);
  data.featured = form.elements.featured.checked;
  save.disabled = true;
  try {
    const method = editingId ? 'PUT' : 'POST';
    const url = editingId ? '/api/stays/' + editingId : '/api/stays';
    await api(url, { method, body: JSON.stringify(data) });
    showMessage(message, editingId ? 'Stay updated successfully.' : 'Stay added successfully.');
    resetForm(); await loadTable();
  } catch (error) { showMessage(message, error.message, true); }
  finally { save.disabled = false; }
});
table.addEventListener('click', async event => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const id = button.dataset.id;
  if (button.dataset.action === 'edit') return editStay(id);
  if (!confirm('Delete this stay permanently?')) return;
  try {
    await api('/api/stays/' + id, { method: 'DELETE' });
    if (editingId === id) resetForm();
    showMessage(message, 'Stay deleted successfully.');
    await loadTable();
  } catch (error) { showMessage(message, error.message, true); }
});
loadTable();
loadBookings();
