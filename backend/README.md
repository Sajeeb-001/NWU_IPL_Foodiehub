# FoodieHub Backend

Node.js and Express backend API for FoodieHub.

## Run Backend

```bash
cd C:\Users\USER\Documents\FoodieHub\backend
npm install
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

## API Routes

```text
GET    /api/health
GET    /api/menu
GET    /api/menu?category=Drinks
POST   /api/orders
GET    /api/orders
PATCH  /api/orders/:id/status
GET    /api/rider/orders
PATCH  /api/rider/orders/:id/status
```
