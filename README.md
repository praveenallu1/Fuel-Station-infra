# Fuel Supply Platform

A comprehensive B2B fuel supply management system for Australian companies supplying fuel to retail chains like 7-Eleven and BP.

## Features

- **Supplier Management**: Register and manage fuel suppliers with inventory tracking
- **Retailer Management**: Manage retail locations and fuel demand
- **Order Management**: Create, track, and fulfill fuel orders
- **Logistics**: Track deliveries and driver assignments
- **Billing**: Invoice generation and payment tracking
- **Analytics**: Real-time dashboards and performance metrics
- **Real-time Updates**: Socket.io integration for live order tracking

## Tech Stack

- **Backend**: Node.js + Express
- **Database**: PostgreSQL
- **Frontend**: React + Vite
- **Deployment**: Docker + Kubernetes

## Quick Start

### Local Development

1. Clone the repository
2. Copy `.env.example` to `.env`
3. Install dependencies:
   ```bash
   npm install
   cd client && npm install
   ```
4. Start with Docker Compose:
   ```bash
   docker-compose up
   ```
5. Run migrations:
   ```bash
   npm run db:migrate
   ```
6. Access the app at `http://localhost:3000`

### Docker

```bash
npm run docker:build
npm run docker:up
```

### Kubernetes

1. Create secrets:
   ```bash
   kubectl create secret generic db-secret --from-literal=username=postgres --from-literal=password=postgres
   kubectl create secret generic app-secret --from-literal=jwt-secret=your-secret-key
   ```

2. Deploy:
   ```bash
   kubectl apply -f k8s/postgres.yaml
   kubectl apply -f k8s/deployment.yaml
   ```

## API Endpoints

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/suppliers` - List suppliers
- `GET /api/retailers` - List retailers
- `GET /api/orders` - List orders
- `POST /api/orders` - Create order
- `GET /api/inventory/supplier/:id` - Get supplier inventory
- `GET /api/billing` - List invoices
- `GET /api/analytics/dashboard` - Dashboard stats

## Project Structure

```
├── server/
│   ├── routes/
│   ├── config/
│   ├── migrations/
│   └── index.js
├── client/
│   ├── src/
│   │   ├── pages/
│   │   ├── store/
│   │   └── App.jsx
│   └── vite.config.js
├── k8s/
├── docker-compose.yml
└── Dockerfile
```

## Environment Variables

See `.env.example` for all available configuration options.

## License

MIT
