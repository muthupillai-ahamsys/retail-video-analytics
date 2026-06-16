import { Pool } from "pg";
import { logger } from "../utils/logger";

const DATABASE_URL = process.env.DATABASE_URL || "postgresql://localhost/analytics";

export const pool = new Pool({
  connectionString: DATABASE_URL,
});

pool.on("error", (err) => {
  logger.error("Unexpected error on idle client", err);
});

export async function initializeDatabase() {
  try {
    // Test connection
    const client = await pool.connect();
    const result = await client.query("SELECT NOW()");
    logger.info(`Database connected at ${result.rows[0].now}`);
    client.release();

    // TODO: Run migrations
    // TODO: Create tables if not exist:
    // - metrics (time-series: store_id, camera_id, occupancy_count, timestamp)
    // - queue_metrics (time-series: store_id, camera_id, queue_length, timestamp)
    // - events (events: store_id, event_type, payload, timestamp)
    // - stores (dimension: store_id, name, location, created_at)
  } catch (err) {
    logger.error("Failed to initialize database", err);
    throw err;
  }
}
