# Shahid Collection
Local preview with React, Tailwind, Motion, Express and SQLite. Use Node 22.14+ with node:sqlite. In this folder run npm ci then npm start and open http://127.0.0.1:4173. Chrome smoke test via node test.cjs creates a test order in the running database. npm test uses isolated memory storage. Screenshots are desktop.png and mobile.png.

For admin access restart with ADMIN_PASSWORD set to a unique random secret (10–128 characters) in the server environment. Sign in as admin. Set WHATSAPP to international digits, ADDRESS to the public address and INSTAGRAM to the account handle. Restart after changes. Keep secrets and shop.db out of Git. Product image fields accept a public filename or HTTPS URL. Separate sizes with commas. Stock is shared across sizes. Set stock to zero to mark sold out. Offer text does not change price.

This is a local demonstration. Use fictional information only. Generated sample images, prices and products require replacement. No real payments, customer endorsements or carrier connections. Before launch implement production sessions and rate limiting, password recovery, review security and privacy, verify inventory and variant stock, shipping, taxes and return terms. Use HTTPS, persistent storage and backups. Static hosting alone cannot run the order API.

Design references
- https://www.zara.com/in/ and https://www2.hm.com/en_in/index.html inspired short department navigation and seasonal storytelling.
- https://www.myntra.com/ inspired prominent search and wishlist access.
- https://www.manyavar.com/ inspired occasion-led merchandising alongside everyday categories.
