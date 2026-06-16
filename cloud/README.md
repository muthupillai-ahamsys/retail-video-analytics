# Cloud Analytics Platform

Node.js-based real-time analytics platform for retail video metrics.

## Architecture

- **API**: Fastify REST + WebSocket for real-time dashboards
- **Message Queue**: Kafka for event ingestion from edge devices
- **Time-Series DB**: TimescaleDB (PostgreSQL extension) for metrics
- **Event Store**: MongoDB for detailed event logs
- **Cache**: Redis for real-time aggregations

## Setup

```bash
npm install
npm run build
npm start
```

## Environment Variables

```
PORT=3000
KAFKA_BROKERS=kafka:9092
DATABASE_URL=postgresql://user:password@postgres:5432/analytics
REDIS_URL=redis://redis:6379
```

## API Endpoints

- `GET /api/stores/:storeId/metrics` - Real-time store metrics
- `GET /api/stores/:storeId/occupancy` - Occupancy history
- `GET /api/stores/:storeId/queues` - Queue status
- `WS /ws/stores/:storeId` - WebSocket for real-time updates

## Dashboard

Open http://localhost:3000 for real-time dashboard.
