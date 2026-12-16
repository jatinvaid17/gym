# ReBrand Co. Gym Website Template (Template 2)

A fixed-design, single-page gym website. Layout, type and motion never change; only `js/business-data.js` and `assets/` are replaced.

## Run it
Unzip and open `gym-template/index.html` in Chrome. For app install and offline caching, serve it over HTTPS or `localhost` (for example `python -m http.server` inside the folder, then open `http://localhost:8000`). Service workers do not run from `file://`. Google Fonts and the Maps embed need internet; system-font fallbacks are built in.

## What to change (all in `js/business-data.js` unless noted)
| Task | Field |
|---|---|
| Business name, tagline, category | `businessName`, `tagline`, `businessCategory` |
| Phone, WhatsApp, email | `phone`, `whatsapp`, `email` (format `+91XXXXXXXXXX`) |
| Address | `address`, `city`, `state`, `postalCode` |
| About text and highlights | `aboutDescription`, `aboutPhilosophy`, `highlights` |
| Training programs | `trainingPrograms` (add `interest` to preselect a form option) |
| Membership options in the form | `enquiryOptions` |
| Membership plans and prices | `membershipPlans` (`interest` must match an `enquiryOptions` entry) |
| Facilities, trainers | `facilities`, `trainers` |
| Gallery photos | `galleryImages` (`size`: `"tall"`, `"wide"` or `""`) |
| Testimonials | `testimonials`. Use only genuine, permitted member reviews. Remove or reword `testimonialsNote` |
| Logo | replace `assets/icons/logo.svg` or change `logo` |
| Hero video / poster | `heroVideo` (MP4, ideally under 8 MB), `heroPoster` |
| Google Review link + drawer QR | `googleReviewUrl` (the QR is generated from it) |
| Google Maps | `googleMapsUrl`, `googleMapsEmbedUrl` |
| Instagram, Facebook | `instagramUrl`, `facebookUrl` |
| Hours, colours | `openingHours`, `brandColors` |

Also update the static `<head>` tags in `index.html` (title, description, Open Graph), `manifest.json` (name, colours), `apple-mobile-web-app-title`, `siteUrl`, `robots.txt`, `sitemap.xml`, and the app icons in `assets/icons/`. Bump `VERSION` in `sw.js` whenever deployed files change.

## Notes
- The form has no backend. It validates, then opens WhatsApp with the enquiry pre-filled; the visitor must press Send.
- "Download App" uses the browser install prompt on Android/desktop Chrome, and shows Safari "Add to Home Screen" steps on iOS. It installs a web app, not a native Play Store or App Store app.
- Gym photography and the cinematic hero video are included as AI-generated demonstration assets. Replace them with the actual gym's licensed photographs/video before publishing for a real client. Prices, trainer profiles and testimonials are demonstration content and must be replaced or removed before real use.
- QR generation uses `qrcode-generator` (MIT, Kazuhiko Arase), bundled in `js/qr-code.js`.
- The hero video is not loaded on screens under 768px, with reduced motion, or in data-saver mode; the poster shows instead.
