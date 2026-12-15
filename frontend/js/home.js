const featuredGrid = document.querySelector('#featured-stays');
const locationSlide = document.querySelector('#location-slide');

async function loadFeatured() {
  try {
    const stays = await api('/api/stays?featured=true');
    if (!stays.length) {
      featuredGrid.textContent = 'No featured stays yet.';
      return;
    }
    // The first four featured properties occupy the four Figma cards.
    featuredGrid.innerHTML = stays.slice(0, 4).map(stay => `
      <a class="feature-card" href="details.html?id=${encodeURIComponent(stay._id)}">
        <img src="${escapeHtml(stay.image)}" alt="${escapeHtml(stay.name)}">
        <span>${escapeHtml(stay.highlight || stay.name)}</span>
      </a>`).join('');
  } catch (error) {
    showMessage(featuredGrid, 'Could not load stays: ' + error.message, true);
  }
}

let destinations = [];
let currentLocation = 0;
function showLocation() {
  if (!destinations.length) {
    locationSlide.textContent = 'No destinations available.';
    return;
  }
  const count = destinations.length;
  const stay = destinations[currentLocation];
  const previous = destinations[(currentLocation - 1 + count) % count];
  const next = destinations[(currentLocation + 1) % count];
  locationSlide.innerHTML = `
    <img src="${escapeHtml(previous.image)}" alt="">
    <a class="location-center" href="details.html?id=${encodeURIComponent(stay._id)}">
      <img src="${escapeHtml(stay.image)}" alt="${escapeHtml(stay.name)}">
      <h3>${escapeHtml(stay.location)}</h3>
    </a>
    <img src="${escapeHtml(next.image)}" alt="">`;
}
async function loadLocations() {
  try {
    const stays = await api('/api/stays');
    destinations = stays.filter((stay, index) =>
      stays.findIndex(item => item.location === stay.location) === index);
    // Use a distinctive exterior as the first destination when available.
    const first = destinations.findIndex(stay => stay.location === 'El Gouna');
    currentLocation = Math.max(0, first);
    showLocation();
  } catch (error) {
    showMessage(locationSlide, 'Could not load locations.', true);
  }
}
function moveLocation(direction) {
  if (!destinations.length) return;
  currentLocation = (currentLocation + direction + destinations.length) % destinations.length;
  showLocation();
}
document.querySelector('#prev-location').addEventListener('click', () => moveLocation(-1));
document.querySelector('#next-location').addEventListener('click', () => moveLocation(1));

const reviews = [...document.querySelectorAll('.review')];
const dots = [...document.querySelectorAll('.dots span')];
let reviewPage = 0;
function changeReviews() {
  reviewPage = 1 - reviewPage;
  reviews.forEach((review, index) => { review.hidden = Math.floor(index / 2) !== reviewPage; });
  dots.forEach((dot, index) => dot.classList.toggle('active', index === reviewPage));
}
document.querySelector('#prev-review').addEventListener('click', changeReviews);
document.querySelector('#next-review').addEventListener('click', changeReviews);
loadFeatured();
loadLocations();
