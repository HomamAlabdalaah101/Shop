# Shop

Kleiner Online-Shop zum Ausprobieren: Express/MongoDB-Backend mit JWT-Auth, Warenkorb und Bestellungen, dazu ein Single-File-Frontend (Vanilla JS).

## Struktur

```
.
├── backend/            Express-API
│   ├── models/          Mongoose-Schemas (User, Product, Order)
│   ├── routes/          auth, products, cart, orders
│   ├── middleware/       auth (JWT), adminAuth, tokenBlacklist
│   ├── seed.js           Demo-Produkte + Admin-User anlegen
│   └── server.js         Einstiegspunkt
└── frontend/
    └── index.html        Shop-UI (HTML/CSS/JS in einer Datei)
```

## Setup

```bash
cd backend
npm install
cp .env.example .env   # JWT_SECRET setzen
npm run dev             # oder: npm start
```

Der Server nutzt eine **In-Memory-MongoDB** (`mongodb-memory-server`) — kein separater Datenbank-Server nötig, aber die Daten sind bei jedem Neustart wieder auf dem Seed-Stand.

Danach `frontend/index.html` im Browser öffnen (Backend muss unter `http://localhost:5000` laufen).

**Demo-Admin-Login:** `admin@shop.de` / `admin123`

## API

| Methode | Route | Beschreibung |
|---|---|---|
| GET | `/api/products` | Produkte auflisten (`?category=&search=`) |
| GET | `/api/products/:id` | Einzelnes Produkt |
| POST/PUT/DELETE | `/api/products/:id` | Nur Admin |
| POST | `/api/auth/register` `/login` `/logout` | Auth |
| GET/POST/DELETE | `/api/cart` | Warenkorb (eingeloggt) |
| GET/POST | `/api/orders` | Bestellungen (eingeloggt) |

## Tech-Stack

Express, Mongoose, JWT, bcryptjs · Vanilla JS/CSS im Frontend
