# Shahid Collection

[Open the live showroom](https://shahidcollection.pages.dev/) · [Visit information](https://shahidcollection.pages.dev/#visit) · [3D sample](https://shahidcollection.pages.dev/#look/nila)

![Shahid Collection showroom](Showroom.webp)

An English and Hindi style lookbook for Kalamuddin’s shop in Shikarganj, Chakia, Chandauli, Uttar Pradesh 232103. The Banaras setting is an artistic inspiration. Directions use the supplied address at locality level. The shop reports opening hours of 6 am to 10 pm.

## Run locally

Use Node 22.14 or newer and run `npm ci` followed by `npm start`. Visit [the local preview](http://127.0.0.1:4173/). Run `npm test` with Chrome installed to exercise desktop and mobile flows. The editor test uses an in-memory substitute for the native folder chooser. Contact checks inspect link destinations and message text without contacting the shop.

## Owner guide

1. Run `npm run manage`. Open [the local editor](http://127.0.0.1:4188/) in Chrome or Edge. Choose the project folder containing `showroom.json` and allow local edits. The public site has no management endpoint.
2. Add confirmed products with a unique lowercase ID, category, English and Hindi details, and approved photos. Put the main photo first. Select multiple files in one go. Use WebP or AVIF if possible. Check the preview for order. The editor copies your files into `public/` under new names.
3. Choose **season**, **wedding** or **new** as appropriate. The seasonal banner uses the last tagged design and the two seasonal titles. Empty filters stay hidden. Publishing the first verified design replaces the demonstration grid. Removing the last one restores the inspiration gallery. The editorial campaign and Nila demonstration stay labelled separately.
4. Add store photos or customer stories only with permission to publish. Empty sections stay hidden. Remove any private location or camera metadata before upload. Avoid uploading private files to the repository.
5. Choose **Save showroom.json**. Restart `npm start` to verify photos, translations, links and details. The alternative is to edit [showroom.json](showroom.json) directly. See [inspiration.json](inspiration.json) for the field layout.
6. Commit the updated JSON and the corresponding approved files in `public/` to GitHub. Review the diff, then push to `main`. Cloudflare Pages builds `dist` with `npm run build`. The older command `npm run build && node catalogue.cjs` also works. Never publish the project root. Local drafts, unused files and removed images can remain in the source repository even when omitted from the website.

## Images and 3D

Campaign and inspiration images are generated illustrations. They are separate from the supplied owner photograph. No shop photography or reviews are included by default. Search and favourites work in the browser. WhatsApp opens a draft containing the item name, ID, colour, fabric, details and deep link.

Nila is a fictional model with two colourways. It illustrates the viewer controls and approximate fabric sway. It does not predict fit. A real garment uses its gallery unless a matching GLB is attached. Inspect each model against the physical piece, including its back, sides, stitching, texture, colour and drape. Use a trusted self-contained GLB 2.0 under 12 MB, embedded textures, uncompressed or Meshopt geometry and no Draco. Set `mannequin` to true in the product JSON for detachable meshes named with the Mannequin or Finial prefix. The supplied sample can optionally be rebuilt using `atelier.py` with Python 3.11, bpy 4.3 and numpy 1.26, then `node compress.mjs`.

## Design and delivery

[Trevox by Mahmoud Baghagho](https://dribbble.com/shots/24036547-Trevox-Clothing-Store) informed the full-width photography, light navigation, restrained filters and thumbnail rail. This version pairs a lotus mark and Cormorant Garamond with DM Sans and Noto Devanagari, warm ivory, gold, maroon and emerald. Motion includes a silk reveal, scroll parallax and manual slides with a reduced-motion option. Fonts and their licenses ship locally. React, Motion, Three.js, React Three Fiber and Drei are bundled with esbuild. The 3D code loads on demand.
