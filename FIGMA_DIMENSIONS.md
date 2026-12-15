# Figma dimension verification

The supplied Figma Properties screenshots show the original desktop components
at a page width of 1,280 pixels. Coordinates below are relative to the landing
page's top-left corner. The CSS uses a 1,280px desktop design frame; the
responsive design remains fluid at narrower widths.

## Reference measurements and actual browser results

Verified at a 1,280px viewport using Chromium after the featured stays and
destination cards loaded from MongoDB, in **both light and dark themes**.

| Component | Figma width × height (px) | Figma left / top (px), where supplied | Rendered width × height (px) | Rendered left / top (px) |
| --- | --- | --- | --- | --- |
| Hero image/section | 1280 × 785 | 0 / 0 (page start) | 1280 × 785 | 0 / 0 |
| Featured card (fourth) | 254 × 373 | 951 / 1263 | 254 × 373 | 951 / 1263 |
| First service row (three services) | 846 × 137 | 357 / 1748 | 846 × 137 | 357 / 1748 |
| Third service row (four services) | 1139 × 137 | 70 / 2221 | 1139 × 137 | 70 / 2221 |
| Why Choose Us image | 471 × 438 | 70 / 2491 | 471 × 438 | 70 / 2491 |
| Second testimonial card | 542 × 229 | 658 / 3146 | 542 × 229 | 658 / 3146 |
| Locations carousel group | 2180 × 545 | -344 / 3782 | 2180 × 545 | -344 / 3782 |
| Footer component | 1280 × 276 | Not provided for landing page | 1280 × 276 | 0 / 4613 |

The hero's black overlay is set to 58% opacity, as indicated in the Figma
image properties. The locations carousel deliberately extends beyond the page
frame and is clipped inside the page, instead of creating horizontal scrolling.

The complete implementation renders at **1280 × 4889 px** with its default
FAQ state and seeded data. The full Figma frame's height and the footer's
position within that frame were not visible in the supplied Properties panels;
the page height, footer position, and other unmeasured spacing were inferred
from the screenshots. The documented component measurements above do match.
Fonts, original icons, original photographs, and unmeasured visual details
are not claimed to be pixel-identical. The project uses its own illustrative
images and the same light/dark layout, with responsive adaptations and a
working theme switch.

## How to check the dimensions in the browser

1. Start MongoDB, seed the database and run the project (see README.md).
2. Open the home page in Chromium/Chrome and DevTools (F12).
3. Use the device toolbar to select a 1280px viewport width.
4. Run the following in the Console once the API-loaded cards are visible:

```js
for (const selector of [
  '.hero',
  '.feature-card:last-child',
  '.service-row-first',
  '.service-row-full:last-child',
  '.why > img',
  '.review:nth-child(2)',
  '.location-slide',
  'footer'
]) {
  const rectangle = document.querySelector(selector).getBoundingClientRect();
  console.log(selector, {
    width: Math.round(rectangle.width),
    height: Math.round(rectangle.height),
    left: Math.round(rectangle.left + window.scrollX),
    top: Math.round(rectangle.top + window.scrollY)
  });
}
```

Use the default FAQ state for baseline measurements: only the last answer is
open. Expanding FAQs can change the height of later sections so their text
remains visible. The desktop measurements are not intended to be forced on
phone screens.
