# Manual test checklist

Use a running MongoDB service and follow the README startup steps. Use fictional guest data only.

| Test | Expected result |
| --- | --- |
| Seed | At least 10 properties exist in the stays collection |
| Home light/dark | Theme changes; 4 API-driven featured cards load |
| FAQ | Each answer opens and closes |
| Testimonials/destinations | Next and previous buttons change content |
| Listing | All stays appear, and type filter changes the results |
| Details | Clicking a card opens the correct property and amenities |
| Add | New valid property is visible in Manage and Explore |
| Edit | Name/price change appears on current listing |
| Delete | Confirmation followed by removal from listing |
| Booking | Valid request saved and shown in Manage |
| Invalid booking | Invalid date order, missing fields or excessive guests produce 400 |
| Invalid ID | /api/stays/not-an-id returns 400 |
| Missing ID | /api/stays/000000000000000000000000 returns 404 |
| Restart | Created data is still in MongoDB after stopping and restarting Node |
| Mobile | Pages work at narrow widths without horizontal overflow (tables can scroll) |

## Verification performed

- Real MongoDB 7.0.16: successfully ran the seed twice (10 inserted, then 0 inserted).
- All API routes responded with expected status codes in an automated HTTP check, including malformed IDs, missing records, negative price, invalid filters, invalid dates and excess guests.
- Chromium: API-driven home cards and location controls, FAQ, testimonial navigation, property type filter, details, booking submission, add/edit/delete through the Manage page, and mobile-width layout checks.
- Captured all five main pages in both light and dark themes from the running application.
- Restarted Node and verified a newly created booking remained in MongoDB.
- Updated desktop landing-page screenshots: 1280 × 4889 px in both themes. All eight supplied component dimensions and all supplied element coordinates match the measured DOM rectangles, including the intentionally clipped carousel. See FIGMA_DIMENSIONS.md.
- Regression check following the dimension update: API routes, CRUD, booking, filtering, FAQ, review and location navigation, both themes, screenshots and mobile overflow checks all passed.
