# Requirements checklist

## Phase 1

| Requirement | Implementation |
| --- | --- |
| Real-world app concept | Hotel and accommodation reservation project |
| HTML/CSS/JavaScript only | All frontend files are vanilla HTML, CSS and JS |
| Landing light and dark | index.html and shared CSS theme variables, theme button |
| Reproduce Figma layout | All supplied component measurements and coordinates verified in both themes; unprovided full-frame height and visual details inferred (FIGMA_DIMENSIONS.md) |
| At least 3 extra meaningful pages | Listing, details, booking, manage (4 extra) |
| Team contribution | Suggested allocation in README; replace names and IDs with actual contributions |

## Phase 2

| Requirement | Implementation |
| --- | --- |
| One folder with backend and frontend | Project root contains both |
| Node.js, Express, MongoDB | backend/server.js, Mongoose models |
| Required npm commands | npm install, npm run seed, npm run dev from backend |
| 2 collections, 5+ fields each | Stay (10 fields) and Booking (7 fields), plus timestamps |
| 10 realistic seed documents | backend/data.js and seed.js |
| GET all with filter | GET /api/stays?type=Hotel |
| GET one | GET /api/stays/:id |
| POST main | POST /api/stays |
| PUT main | PUT /api/stays/:id |
| DELETE main | DELETE /api/stays/:id |
| GET and POST second | GET and POST /api/bookings |
| Error codes | 400 invalid inputs/IDs, 404 missing items |
| Landing data from API | Featured and destination cards |
| Listing and Details from API | stays.js and details.js |
| Manage page CRUD | manage.html and manage.js |
| Second collection form | booking.html and booking.js |
| Persistence | MongoDB; tested after restarting Node |
| README and screenshot pairs | Included, actual team name/ID entries must be added |
| Public GitHub & form | Students must upload, verify public access and submit |
| No node_modules or .env | Excluded from zip and Git via .gitignore |
