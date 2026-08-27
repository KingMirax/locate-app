# LOCATE

**Everywhere has an address.**

A Nigerian address and delivery platform combining a portable personal digital address layer with flexible peer-to-peer and marketplace delivery.

## Stack
- React + Vite + Tailwind CSS (frontend)
- Supabase (auth, database, storage)
- Netlify (hosting)

## User types
- **Customers** — send packages, shop from local stores, track deliveries
- **Riders** — accept delivery jobs (requires ID verification)
- **Businesses** — list stores, manage orders (requires document verification)

## Local development
```bash
npm install
npm run dev
```

Requires a `.env` file with:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```
