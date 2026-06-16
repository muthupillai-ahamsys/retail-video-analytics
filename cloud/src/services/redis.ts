import { createClient } from "redis";
import { logger } from "../utils/logger";

const REDIS_URL = process.env.REDIS_URL || "redis://localhost:6379";

export const redis = createClient({
  url: REDIS_URL,
});

redis.on("error", (err) => {
  logger.error("Redis client error", err);
});

redis.on("connect", () => {
  logger.info("Redis client connected");
});

export async function initializeRedis() {
  await redis.connect();
}
