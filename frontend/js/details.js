const stayDetails = document.querySelector('#stay-details');
async function loadDetails() {
  const id = new URLSearchParams(location.search).get('id');
  if (!id) return showMessage(stayDetails, 'Choose a stay from the listing page.', true);
  try {
    const stay = await api('/api/stays/' + encodeURIComponent(id));
    stayDetails.innerHTML = `
      <img src="${escapeHtml(stay.image)}" alt="${escapeHtml(stay.name)}">
      <div class="detail-body"><span class="tag">${escapeHtml(stay.type)} · ${escapeHtml(stay.location)}</span>
        <h1>${escapeHtml(stay.name)}</h1>
        <p>${escapeHtml(stay.description)}</p>
        <p>Up to ${stay.guests} guests</p><h3>Available amenities</h3>
        <div class="amenity-list">${stay.amenities.split(',').map(item => '<span>' + escapeHtml(item.trim()) + '</span>').join('')}</div>
        <p class="price">${money(stay.price)} / night</p>
        <a class="button primary" href="booking.html?id=${encodeURIComponent(stay._id)}">Request reservation</a>
      </div>`;
  } catch (error) { showMessage(stayDetails, error.message, true); }
}
loadDetails();
