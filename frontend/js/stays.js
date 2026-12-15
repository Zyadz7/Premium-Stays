const listing = document.querySelector('#stay-list');
const filter = document.querySelector('#type-filter');
const count = document.querySelector('#stay-count');

async function loadStays() {
  try {
    const type = filter.value;
    const stays = await api('/api/stays' + (type ? '?type=' + encodeURIComponent(type) : ''));
    count.textContent = stays.length + ' stays found';
    listing.innerHTML = stays.map(stay => `
      <article class="stay-card">
        <img src="${escapeHtml(stay.image)}" alt="${escapeHtml(stay.name)}">
        <div class="stay-card-body"><span class="tag">${escapeHtml(stay.type)} · ${escapeHtml(stay.location)}</span>
        <h2 style="font-size:25px">${escapeHtml(stay.name)}</h2>
        <p>Up to ${stay.guests} guests</p>
        <p class="price">${money(stay.price)} / night</p>
        <a class="button primary" href="details.html?id=${encodeURIComponent(stay._id)}">View details</a></div>
      </article>`).join('') || '<p>No stays match this filter.</p>';
  } catch (error) {
    showMessage(listing, error.message, true);
  }
}
filter.addEventListener('change', loadStays);
loadStays();
