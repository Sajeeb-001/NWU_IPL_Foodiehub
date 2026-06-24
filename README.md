# FoodieHub

FoodieHub is a food delivery project with a React frontend and Node.js Express backend.

## Project Structure

```text
FoodieHub/
  frontend/   React website
  backend/    Express API
```

## Run Everything From One Location

Use this from the main project folder:

```bash
cd C:\Users\USER\Documents\FoodieHub
npm install
npm run install:all
npm run dev
```

Frontend:

```text
http://127.0.0.1:5173
```

Backend:

```text
http://localhost:5000
```

## Run One Server For Showing Project

This builds the frontend and serves it from the backend server:

```bash
cd C:\Users\USER\Documents\FoodieHub
npm start
```

Open:

```text
http://localhost:5000
```

## Run Backend Only

```bash
cd C:\Users\USER\Documents\FoodieHub\backend
npm install
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

## Run Frontend Only

Open a second terminal:

```bash
cd C:\Users\USER\Documents\FoodieHub\frontend
npm install
npm run dev
```

Frontend URL:

```text
http://127.0.0.1:5173
```

## Main API Routes

```text
GET    /api/health
GET    /api/menu
GET    /api/menu?group=Drinks
POST   /api/orders
GET    /api/orders
PATCH  /api/orders/:id/status
GET    /api/rider/orders
PATCH  /api/rider/orders/:id/status
```
