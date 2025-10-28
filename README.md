# NextJS Assignment — Product Catalog

    ## Quick start

    1. Copy files
    2. `npm install`
    3. Create `.env` from `.env.example` and set `NEXT_ADMIN_KEY`
    4. `npm run dev`

    ## Rendering choices

    - `/` (Home) — SSG (static build) because catalog landing is read-heavy.
    - `/products/[slug]` — ISR (revalidate = 60) to keep product pages mostly static but updated.
    - `/dashboard` — SSR (dynamic) to always show fresh inventory.
    - `/admin` — CSR (client-side fetch & forms) for interactive admin tasks.
    - `/recommendations` — Server Component for server-side fetch + client interactive widget.

    ## API

- `GET /api/products`
- `GET /api/products/slug/:slug`
- `POST /api/products` (requires `x-admin-key` header)
- `PUT /api/products/:id` (requires `x-admin-key` header)

## Notes

- Uses `data/products.json` as the data store for simplicity.
- To use a real DB replace `lib/db.ts` functions with MongoDB client calls.