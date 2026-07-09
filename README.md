# Room Homepage

A responsive furniture storefront landing page with an accessible content slider, adaptive imagery, and a mobile navigation experience.

![Room homepage preview](./screenshot.png)

## Live links

- [View the live site](https://meligavincent.github.io/room-homepage/)
- [Browse the source code](https://github.com/meligavincent/room-homepage)
- [View the Frontend Mentor challenge](https://www.frontendmentor.io/challenges/room-homepage-BtdBY_ENq)

## Overview

This project recreates the Room homepage challenge across desktop and mobile layouts. The interface combines a full-width editorial grid with a three-slide product story and a compact off-canvas navigation pattern for smaller screens.

Users can:

- Move through all three hero slides with pointer or keyboard controls.
- See responsive hero imagery selected for the current viewport.
- Open and close the mobile navigation with the menu button, overlay, or `Escape`.
- Navigate the mobile menu without focus escaping behind the overlay.
- Use visible focus states and a skip link throughout the page.
- Browse a layout optimized from narrow mobile screens to wide desktops.

## Built with

- Semantic HTML5
- Modern CSS Grid and Flexbox
- Mobile-first responsive media queries
- Responsive `<picture>` sources
- Vanilla JavaScript
- ARIA live regions and focus management
- Local static assets and a version-pinned League Spartan webfont

## Implementation highlights

### Data-driven slider

The slide content lives in a small JavaScript data model. One rendering function updates the heading, description, alternative text, and desktop/mobile image sources together, which keeps every slide state synchronized.

The controls support clicks as well as `ArrowLeft` and `ArrowRight`. Images for the remaining slides are preloaded after the first render to avoid visible delays during navigation.

### Accessible mobile navigation

The menu button exposes its state with `aria-expanded` and points to the controlled navigation. When the menu is open, keyboard focus remains inside its interactive controls. `Escape`, overlay clicks, navigation selection, and desktop breakpoint changes all close the menu cleanly.

### Responsive editorial layout

The desktop composition uses two coordinated CSS grids: one for the hero and another for the about section. Below the mobile breakpoint, those grids become a natural document flow while the slider controls move onto the hero image.

Motion is reduced automatically when the visitor enables `prefers-reduced-motion`.

## Project structure

```text
.
├── design/          # Frontend Mentor reference designs
├── images/          # Optimized image and icon assets
├── index.html       # Semantic page structure
├── script.js        # Slider and mobile menu behavior
├── style.css        # Responsive layout and interaction states
└── screenshot.png   # Final desktop preview
```

## Run locally

No build step or package installation is required.

```bash
git clone https://github.com/meligavincent/room-homepage.git
cd room-homepage
python3 -m http.server 4173
```

Then open [http://localhost:4173](http://localhost:4173).

## Quality checks

The finished page was validated with:

- Prettier formatting checks for HTML, CSS, and JavaScript.
- JavaScript syntax validation with Node.js.
- Desktop browser QA at `1440 × 800`.
- Mobile browser QA at `375 × 812`.
- Click and keyboard navigation across the slider.
- Mobile menu focus, overlay, and `Escape` behavior.
- Console, runtime exception, failed request, and font-loading checks.

## What I learned

The most useful part of this build was treating responsive behavior as more than a layout concern. The same slider has two visual control positions, but both versions share one state and one rendering path. The mobile menu also showed why visual visibility, keyboard focus, and assistive-technology state need to change together.

## Continued development

With production product URLs, the placeholder navigation and call-to-action links would be connected to real catalogue routes. The slider could also be extended with direct slide indicators if the content set grows beyond three items.

## Author

- GitHub: [@meligavincent](https://github.com/meligavincent)
- Frontend Mentor: [@meligavincent](https://www.frontendmentor.io/profile/meligavincent)
