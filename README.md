# Premium Stays

A student hotel and resort booking website. Visitors can browse and filter fictional accommodations in Egyptian destinations, open details and submit a reservation request. The management page demonstrates creating, editing and deleting properties and viewing booking requests.

## Team members

**Replace the placeholders below with your actual names, IDs and contributions before submission.** The roles are suggested splits for a seven-person team; adapt them to your real work and team size.

| Full name | Student ID | Main contribution |
| --- | --- | --- |
| Zyad Aly Youssef | 2406242482| Landing page markup and layout, MongoDB models, demo data and seeding |
| Rashad Mohamed Rashad | 2406243156 | Light/dark theme and responsive CSS |
| Mina Emad Shehata | 2402248742 | Listing and details pages and fetch integration |
| Adham Alaa Morsy | 2403269668 | Booking page and form integration |
| Mosaab Ahmed | 2406258166 |  Express API, CRUD and error handling | 
| Noor Eldin Wael Khamis | 2403266298 |  Manage page, testing and documentation | 


## Tech stack

- Frontend: HTML5, CSS3, vanilla JavaScript (no framework or page builder).
- Backend: Node.js, Express 5, MongoDB, Mongoose, dotenv.
- Local static image assets: original AI-generated illustrative accommodation photos.
- Figma reference: [Premium Stays Website Template](https://www.figma.com/design/WzLfmx2oVEO1WPInGR5ZkZ/Premium-Stays-website-Template--Community-?node-id=0-1) (free Community template supplied in the assignment), light and dark landing-page versions. Layout was reconstructed from the supplied screenshots. The updated desktop implementation renders at 1280 × 4889 pixels. All supplied component dimensions and coordinates were verified in Chromium against the Figma Properties measurements for both themes (see [FIGMA_DIMENSIONS.md](FIGMA_DIMENSIONS.md)). The complete Figma frame height and unmeasured visual details are inferred, not claimed to be pixel-identical.

## Project structure

```
Premium-Stays/
  backend/
    models/
      Stay.js
      Booking.js
    data.js
    seed.js
    server.js
    package.json
    package-lock.json
    .env.example
  frontend/
    index.html
    stays.html
    details.html
    booking.html
    manage.html
    css/style.css
    js/
    images/
  screenshots/
  README.md
  FIGMA_DIMENSIONS.md
  STUDY_GUIDE.md
  TESTING.md
  .gitignore
```

## Run locally

1. Install Node.js 20+ (Node.js 22 LTS recommended) and MongoDB Community Server. Start the MongoDB service. MongoDB Compass is optional.
2. Open the project folder in VS Code and open the terminal.
3. Run the commands below from the project folder (PowerShell):

```powershell
cd backend
Copy-Item .env.example .env
npm install
npm run seed
npm run dev
```

For macOS/Linux, use `cp .env.example .env` instead of `Copy-Item`.

The local defaults in `.env.example` are:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/premium_stays
PORT=3000
```

Change the URI only if your MongoDB is hosted elsewhere or uses another port. You can also use an Atlas MongoDB connection URI. Never commit your real `.env` or database credentials to GitHub.

Open **http://localhost:3000** from your browser. Express serves both the website and API on the same origin. Do not double-click the HTML files because the pages use live API requests.

`npm run seed` adds the ten demo properties if they are missing; it does not delete existing bookings or overwrite edited properties. Run it initially to populate the database. Changes remain in MongoDB when the server stops.

## Database

| Collection | Main fields |
| --- | --- |
| stays | name, location, type, price, guests, description, amenities, image, featured, highlight |
| bookings | stay (reference), stayName (snapshot), guestName, email, checkIn, checkOut, guests |

Each model uses required fields and validation. The booking request must refer to an existing stay, have valid dates and respect the stay's guest capacity.

## API routes

All success and error responses under `/api` are JSON.

| Method | Route | Description |
| --- | --- | --- |
| GET | /api/stays | List all properties |
| GET | /api/stays?type=Hotel | List properties by type (Hotel, Resort, Villa, Apartment) |
| GET | /api/stays?featured=true | List featured properties for landing page |
| GET | /api/stays/:id | Get the details of one property |
| POST | /api/stays | Create a property |
| PUT | /api/stays/:id | Update an existing property |
| DELETE | /api/stays/:id | Delete a property |
| GET | /api/bookings | List all reservation requests |
| POST | /api/bookings | Create a reservation request |

Status codes: 200 successful retrieval/update/deletion, 201 created, 400 invalid request or malformed ID, 404 resource or endpoint not found, 500 unexpected server error.

## Pages and screenshots

- Home: landing page, API-driven featured cards and destinations, FAQs, theme switch.
- Explore Stays: data from MongoDB, property-type filter.
- Details: one property loaded using its URL ID.
- Booking: validated reservation form that saves to MongoDB.
- Manage: add, edit and delete properties, display booking requests.

### Home (light and dark)

![Home light theme](screenshots/home-light.jpg)

![Home dark theme](screenshots/home-dark.jpg)

### Explore stays

![Explore stays light](screenshots/stays-light.jpg)

![Explore stays dark](screenshots/stays-dark.jpg)

### Details

![Details light](screenshots/details-light.jpg)

![Details dark](screenshots/details-dark.jpg)

### Reservation

![Booking light](screenshots/booking-light.jpg)

![Booking dark](screenshots/booking-dark.jpg)

### Manage stays

![Manage light](screenshots/manage-light.jpg)

![Manage dark](screenshots/manage-dark.jpg)

## Verification

Tested with Node.js, Express, MongoDB 7.0.16 and Chromium. The seed, all seven API methods/endpoints, status-code validation, browser-based CRUD, booking creation, light/dark pages, mobile overflow checks and data persistence after a server restart passed. See TESTING.md. The updated 1280px layout matches all supplied component dimensions and coordinates in both color themes; the geometry checks and known limitations are documented in [FIGMA_DIMENSIONS.md](FIGMA_DIMENSIONS.md). API/browser smoke tests, CRUD, filtering, booking and mobile overflow checks passed again after the CSS update.

## Coursework scope and limitations

This is a classroom demonstration, not a live commercial booking system. Property names, pricing, photos and testimonials are fictional examples; contact and social design elements are illustrative. Reservations are requests only: no payment, login, inventory locking, availability conflict checking or email delivery. The manage page and booking listing have no access control, so use only local/demo data, never real customer information. These features were intentionally kept outside the assignment scope to keep the code understandable. A real deployment would need authentication, role-based authorization, secure booking and privacy controls.

## Submission checklist

- Fill the real team names, student IDs and actual contribution entries above.
- Check the component comparison in FIGMA_DIMENSIONS.md. Verify the remaining unmeasured full-frame height, typography, icons and visual details if exact pixel fidelity is required.
- Test on your computer with a running MongoDB instance.
- Push the entire project to a public GitHub repository (do not upload node_modules or .env).
- Open the GitHub repository in an incognito window to confirm it is public.
- Submit the required team and repository information through the [Google Form in the Phase 2 brief](https://docs.google.com/forms/d/e/1FAIpQLSe_oR88VVyswNS7s6JZDDEw2eqldyk_WB1rQN5q_fLrpnbSxw/viewform?usp=dialog).
- Deadline from the provided brief: 16 December 2026, 10:00 PM.
