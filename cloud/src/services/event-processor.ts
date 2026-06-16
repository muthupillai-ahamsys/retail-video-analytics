import { pool } from "./database";
import { redis } from "./redis";
import { logger } from "../utils/logger";

export async function processEdgeEvent(event: any) {
  try {
    const { timestamp_ms, event_type, occupancy_count, queue_length, store_id, camera_id } = event;

    if (event_type === "occupancy") {
      // Store occupancy metric
      const query = `
        INSERT INTO metrics (store_id, camera_id, occupancy_count, timestamp)
        VALUES ($1, $2, $3, to_timestamp($4::bigint / 1000.0))
      `;

      await pool.query(query, [store_id, camera_id, occupancy_count, timestamp_ms]);

      // Update Redis cache for real-time dashboard
      await redis.setex(`occupancy:${store_id}`, 60, occupancy_count.toString());

      // Publish to WebSocket subscribers
      await redis.publish(`store:${store_id}:updates`, JSON.stringify({
        type: "occupancy",
        occupancy_count,
        timestamp: new Date().toISOString(),
      }));

      logger.debug(`Processed occupancy event: store=${store_id}, count=${occupancy_count}`);
    }

    // TODO: Handle queue alerts
    // TODO: Handle suspicious behavior alerts
    // TODO: Implement alerting workflows
  } catch (err) {
    logger.error(`Error processing event:`, err);
  }
}
