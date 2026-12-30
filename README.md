# Wonder Bloom Nursery Website

Static responsive landing page built with HTML, CSS and vanilla JavaScript.

## Run
Open `index.html` in a browser. No build step or package installation is required.

## WhatsApp setup
The numbers live in `script.js`, in international format (digits only, without `+` or spaces). Every button on the site opens the nursery's admin number, 01029383852 (`201029383852`):
- `general`: main nursery WhatsApp number
- `branch1`: first branch WhatsApp number
- `branch2`: second branch WhatsApp number

Each button keeps its own prefilled message in its `data-message` attribute. No booking links or booking forms are included.

## Before publishing
1. Replace the sample branch titles and addresses in `index.html`.
2. Replace the sample remote photos with real, approved Wonder Bloom photos.
3. Confirm the daily schedule, program descriptions, and FAQ answers with the nursery.
4. Add the real WhatsApp numbers to `script.js`.

## Notes
- Fonts: Cairo and Baloo Bhaijaan 2 (Google Fonts).
- Animations: scroll reveal, hover lift, image zoom, floating decorative elements.
- Respects `prefers-reduced-motion`.
- Images currently load from Unsplash URLs and require an internet connection.
