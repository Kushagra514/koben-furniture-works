# Koben Furniture Works — Client Review Storefront

Contemporary Scandinavian architectural furniture storefront built with **React 19, TypeScript, Tailwind CSS v4, and Vite 6**.

## 3 Ways to Share with Your Freelance Client

### Option 1: Zero-Hosting Single-File Preview (`koben-client-review.html`)
Send [`koben-client-review.html`](./koben-client-review.html) (~2.9 MB) directly via email, WhatsApp, Slack, or Google Drive.
- Every React component, stylesheet, and all 16 high-resolution studio & room photographs are inlined into this single `.html` file.
- Your client simply double-clicks `koben-client-review.html` on any Mac, Windows PC, or tablet to interact with the full storefront offline—zero server setup required.

### Option 2: Instant Public URL (Vercel / Netlify / Cloudflare Pages)
Upload the pre-built [`dist/`](./dist) folder directly to **Netlify Drop** (`app.netlify.com/drop`) or run:
```bash
npx vercel --prod
```

### Option 3: Local Development & Customization
```bash
npm install
npm run dev          # Start hot-reloading dev server
npm run build        # Build multi-asset production bundle into dist/
npm run build:single # Rebuild standalone single-file HTML into dist-shareable/index.html
```

## Key Interactive Capabilities to Highlight During Client Review
1. **Interactive Shoppable Rooms (`#rooms`)**: Switch between *Aarhus Timber Pavilion* and *Frederiksberg Architect Study* and click numbered spatial pins placed on each piece in the photograph to inspect live studio finishes, lead times, and dimensions.
2. **Global Metric/Imperial (`cm` / `in`) & Currency (`EUR €` / `USD $`) Reactivity**: Every dimension triplet, technical SVG CAD drawing, weight, and price converts dynamically across the entire site.
3. **Asymmetric Collection Exhibition (`#collection`)**: Category filtering, instant search, *Ready to ship* toggle, and live material swatch switching right on the product tiles.
4. **Vester Lounge Chair Custom Studio (`#studio`)**: Interactive timber & Kvadrat textile configurator with toggleable **Technical SVG CAD Elevation** and **Serviceable Spare-Parts Map**.
5. **Printable Architect & Client FF&E Spec Schedule**: Pre-loaded specification drawer with room-zone assignment, 18% registered architect trade discount preview toggle, and `@media print` PDF export.
6. **Full Shopping Bag & Checkout Flow**: Insured free-freight threshold tracker, two-person room assembly option, and order confirmation receipt.
