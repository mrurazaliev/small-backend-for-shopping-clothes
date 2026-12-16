# Clothing store API

Express 5 + pino. Data lives in `data/*.json`.

    npm install
    npm run dev        # http://localhost:5000

Import `clothing-store.postman_collection.json` into Postman (Import button).

## Endpoints

| Method | URL | What |
|---|---|---|
| GET | /api/health | check |
| GET | /api/products | list: `category`, `q`, `minPrice`, `maxPrice`, `sort` (price_asc, price_desc), `page`, `limit` |
| GET | /api/products/:id | one product |
| POST | /api/products | create (JSON) |
| PUT | /api/products/:id | replace (JSON) |
| PATCH | /api/products/:id | change some fields (JSON) |
| DELETE | /api/products/:id | delete, 204 |
| GET | /api/orders, /api/orders/:id | read orders |
| POST | /api/orders | create order, stock goes down |
| PATCH | /api/orders/:id/status | new, paid, shipped, delivered, cancelled |

Errors: `{ "error": { "code", "message" } }`
