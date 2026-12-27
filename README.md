# Cafe website template

A static cafe website using HTML, CSS and JavaScript. No backend or installation is required. SENJA COFFEE and its content are fictional examples. Contact and map links are intentionally empty.

## Get started

1. Copy the project folder for your client.
2. Open `config.js` in a text editor.
3. Change the name, tagline, hero, about text, menu, gallery, location, hours and footer notice. Keep quotes, commas and brackets in place.
4. Open `index.html` in a browser. Refresh after saving changes.

The page reads client content from `config.js`. `content.js` renders it and `script.js` provides navigation and the gallery viewer. The layout and colors live in `styles.css`. JavaScript must be enabled for client content to appear.

## Text and branding

- `name` controls the brand name in the header, footer, page title and seal. The first word is displayed on the first logo line.
- `tagline` appears in the information strip and page title.
- `hero` and `about` contain section text and images. Use `headline` or `heading` for the regular text and `accent` for the italic text.
- Text can use `{name}`, `{shortName}`, `{shortNameLower}`, `{city}`, `{cityUpper}` and `{country}` to reuse the configured values.
- Update the remaining example copy in `config.js` to match the client.

## Images

1. Put client-owned or appropriately licensed images in `assets/`.
2. Change `logo` to the logo file path, for example `assets/client-logo.svg`.
3. Change each image's `src` and descriptive `alt` text. Set `width` and `height` to the original pixel dimensions.
4. Add or remove objects in `menu` and `gallery` as needed. Menu entries contain an `image` object. Gallery entries also include a `caption`.

The included photos are illustrative stock images from Unsplash. Replace them with approved client photos when appropriate.

## Location and contact links

- Set `location.city`, `country` and the address lines in `location.address`.
- Paste the client's full Google Maps HTTPS URL into `location.mapsUrl`.
- Set `hoursSummary` and edit the `hours` rows.
- Set `contact.email` to the client's email address.
- Set `contact.whatsapp` to international digits only, including the country code, without a plus sign or spaces.
- Set `contact.instagramUrl` to the client's full HTTPS profile URL.
- Change `footer.notice` to the desired footer text. The copyright year updates automatically.

Empty contact values show an unavailable message or omit the corresponding link. Verify all details and remove the demo notice before publishing. Test each external link with the client.
