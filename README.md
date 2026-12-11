# AEROTRIP — Travel & Tourism Campaign Website

Website 02 of the BINI Template Library: a premium, fully static promotional campaign site for travel agencies, tourism companies and holiday businesses. It is a campaign page, not a booking app.

## Technology stack

- HTML5, CSS3, vanilla JavaScript (no frameworks, no build step, no backend)
- Google Fonts: Bricolage Grotesque (headings) and Figtree (body). System-font fallbacks are included.
- Icons: an inline SVG sprite (Lucide-style outlines) inside `index.html`, so no icon CDN is needed.
- Artwork: original illustrated SVG scenes in `assets/images/`.

## Features

- Announcement bar, sticky header with active-section highlighting, accessible hamburger menu (Esc / outside-click to close)
- Full-height hero with staged entrance, asymmetric editorial intro with an arch and circle image composition
- Six equal-size destination cards (3 columns on desktop, 2 on tablet, 1 on phone); **Explore Destination** opens a details dialog (best time, ideal for, highlights)
- Footer region links and experience links **highlight matching destinations** (Asia, Europe, Islands, Adventure, Mountain, Tropical)
- Three experiences, each with its own layout; full-width seasonal campaign banner
- Benefits, sample traveller stories (labelled as illustrative), varied-size gallery with hover effects
- Privacy / Terms dialogs, back-to-top button, scroll reveal, `prefers-reduced-motion` support
- Responsive from phones to large desktops, no horizontal overflow, keyboard-accessible with visible focus
- No `innerHTML`: all config content is inserted as text nodes

## Folder structure

```
aerotrip-travel/
├── index.html
├── css/
│   ├── style.css          design system + components
│   └── responsive.css     breakpoints (1500 / 1100 / 900 / 640)
├── js/
│   ├── config.js          ALL campaign content: edit this file
│   └── script.js          rendering + interactions
├── assets/
│   ├── images/            destination, experience, gallery and OG artwork
│   └── icons/             favicon + logo mark
├── README.md
└── .gitignore
```

## Run locally

No install needed. Either double-click `index.html`, or serve the folder:

```bash
cd aerotrip-travel
python3 -m http.server 8080     # then open http://localhost:8080
```

## Customize brand content

Open `js/config.js`. It controls:

| Key | Controls |
| --- | --- |
| `brand`, `colors` | name, logo text, footer copy, the six palette colours (applied as CSS variables) |
| `seo` | page title and meta description |
| `announcement`, `hero`, `intro`, `campaign` | headline copy, CTAs, images |
| `destinations` | cards **and** the details dialog (name, country, summary, details, best time, tags, image) |
| `experiences`, `benefits`, `testimonials`, `gallery` | the matching sections |
| `contact`, `social`, `legal` | footer contact details, social links, Privacy / Terms text |

To add or remove a destination, edit the `destinations` array. The cards are equal-size and flow automatically into the grid, so any number of destinations works.

Edit these by hand in `index.html` (they are static markup): the `<title>`, meta description and Open Graph tags in `<head>`. `config.js` also sets the title/description at runtime, but crawlers that don't run JavaScript read the HTML.

## Replace destination images

1. Put your photos in `assets/images/` (use `.jpg` or `.webp`, around 1600 × 1000 px, under ~250 KB each; compress them).
2. In `js/config.js`, change the matching `image` path and the `alt` text, e.g.
   `image: "assets/images/dest-bali.jpg", alt: "Rice terraces at sunrise in Ubud"`.
3. Cards use `object-fit: cover`, so keep the main subject near the centre of the frame.

The same applies to `hero.image`, `intro.image`, `campaign.image`, every `experiences[].image` and `gallery[].image`.

**Social preview:** replace `assets/images/og-image.png` (1200 × 630) and set `og:image` and `og:url` in `index.html` to **absolute URLs** of your live site after deploying.

## Deploy with Netlify

- **Drag and drop:** log in to Netlify, open *Sites*, and drop the `aerotrip-travel` folder onto the deploy area.
- **From GitHub:** push the folder to a repository, choose *Add new site → Import an existing project*, then leave the build command empty and set the publish directory to `/` (the repo root).
- Optionally set a custom domain, then update the Open Graph URLs.

## Static website limitations

- No booking, payments, accounts, admin or database.
- Footer social links point to the platforms' home pages; set your real profile URLs in `config.js`.
- Contact details, Privacy and Terms text are sample content and must be replaced before launch.
- Google Fonts load from Google's CDN; self-host the font files if you need to avoid third-party requests.
- Config-driven sections render with JavaScript. The hero, intro and campaign copy also exist in the HTML as a no-JS fallback.
