# Shahid Collection

[**View the live Shahid Collection demo**](https://shahidcollection.pages.dev/)

Local preview with React, Tailwind, Motion, Express and SQLite. Use Node 22.14+ with node:sqlite. In this folder run npm ci then npm start and open http://127.0.0.1:4173. Chrome smoke test via node test.cjs creates a test order in the running database. npm test uses isolated memory storage. Screenshots are desktop.png and mobile.png.

For admin access restart with ADMIN_PASSWORD set to a unique random secret (10–128 characters) in the server environment. Sign in as admin. Set WHATSAPP to international digits, ADDRESS to the public address and INSTAGRAM to the account handle. Restart after changes. Keep secrets and shop.db out of Git. Product image fields accept a public filename or HTTPS URL. Separate sizes with commas. Stock is shared across sizes. Set stock to zero to mark sold out. Offer text does not change price.

This is a local demonstration. Use fictional information only. Generated sample images, prices and products require replacement. No real payments, customer endorsements or carrier connections. Before launch implement production sessions and rate limiting, password recovery, review security and privacy, verify inventory and variant stock, shipping, taxes and return terms. Use HTTPS, persistent storage and backups. Static hosting alone cannot run the order API.

Design references
- https://www.zara.com/in/ and https://www2.hm.com/en_in/index.html inspired short department navigation and seasonal storytelling.
- https://www.myntra.com/ inspired prominent search and wishlist access.
- https://www.manyavar.com/ inspired occasion-led merchandising alongside everyday categories.

## Virtual showroom
Click Enter the 3D showroom above the logo. Nila is a fictional sleeveless sample, not a replica of any stock. Peacock and Garnet share one Blender mesh and use procedural embroidery. Spring animation approximates sway. These are not measurements or fit predictions. The other items keep their original single image until more views are supplied.

For a real item, use Admin → Inventory → product. Add verified gallery URLs separated by commas. Choose a self-contained GLB 2.0 under 12 MB with embedded PNG, JPEG or WebP textures. Use uncompressed geometry or Meshopt, no Draco. Save after upload. Use mesh names starting with Mannequin or Finial for removable display parts. Check the scale, drape, colour and all angles against the physical item. Upload each actual variant as a separate product with its own image, price and stock. Retain uploads/ with shop.db. Only upload trusted assets. The format checks are not a full model validation service.

The ready-made GLB is included. Optional rebuild uses Python 3.11, bpy 4.3.0 and numpy 1.26.4. Run python atelier.py then node compress.mjs. The gold pattern is added by viewer.jsx for the built-in sample. For browser checks set PORT to the running server's port in a separate shell and run node check.cjs, node touch.cjs and node test.cjs with Chrome installed. npm test also exercises upload and association using an in-memory DB.
