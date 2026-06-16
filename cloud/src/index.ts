import Fastify from "fastify";
import websocket from "@fastify/websocket";
import cors from "@fastify/cors";
import dotenv from "dotenv";
import { logger } from "./utils/logger";
import metricsRoute from "./routes/metrics";
import storesRoute from "./routes/stores";
import { initializeDatabase } from "./services/database";
import { initializeKafka } from "./services/kafka";
import { initializeRedis } from "./services/redis";

dotenv.config();

const PORT = parseInt(process.env.PORT || "3000");
const HOST = process.env.HOST || "0.0.0.0";

const fastify = Fastify({
  logger: true,
});

// Register plugins
fastify.register(cors);
fastify.register(websocket);

// Health check
fastify.get("/health", async () => {
  return { status: "ok" };
});

// API routes
fastify.register(metricsRoute, { prefix: "/api/metrics" });
fastify.register(storesRoute, { prefix: "/api/stores" });

// WebSocket route for real-time updates
fastify.get("/ws/stores/:storeId", { websocket: true }, (socket, req) => {
  const storeId = req.params.storeId;
  logger.info(`WebSocket connected for store: ${storeId}`);

  // TODO: Subscribe to Redis pub/sub for this store
  // TODO: Send real-time metrics updates to client

  socket.send(JSON.stringify({ message: "Connected to store metrics", storeId }));

  socket.on("message", (message) => {
    logger.debug(`Received: ${message}`);
  });

  socket.on("close", () => {
    logger.info(`WebSocket disconnected for store: ${storeId}`);
  });
});

// Serve static dashboard (if available)
fastify.static = async (path: string) => {
  // TODO: Serve static dashboard files
};

// Initialize services
const start = async () => {
  try {
    logger.info("[Cloud API] Initializing services...");

    // Initialize database
    await initializeDatabase();
    logger.info("[Cloud API] Database connected");

    // Initialize Kafka consumer
    await initializeKafka();
    logger.info("[Cloud API] Kafka consumer started");

    // Initialize Redis
    await initializeRedis();
    logger.info("[Cloud API] Redis connected");

    // Start Fastify server
    await fastify.listen({ port: PORT, host: HOST });
    logger.info(`[Cloud API] Server listening on ${HOST}:${PORT}`);
  } catch (err) {
    logger.error(err);
    process.exit(1);
  }
};

start();

// Graceful shutdown
process.on("SIGINT", async () => {
  logger.info("[Cloud API] Shutting down...");
  await fastify.close();
  process.exit(0);
});
