import { pool } from "./database";
import { redis } from "./redis";
import { logger } from "../utils/logger";

export async function getStoreMetrics(storeId: string) {
  try {
    // Check cache first
    const cached = await redis.get(`metrics:${storeId}`);
    if (cached) {
      return JSON.parse(cached);
    }

    // Query current metrics from database
    const query = `
      SELECT 
        store_id,
        camera_id,
        occupancy_count,
        queue_length,
        avg_dwell_time,
        timestamp
      FROM metrics
      WHERE store_id = $1
      ORDER BY timestamp DESC
      LIMIT 1
    `;

    const result = await pool.query(query, [storeId]);
    const metrics = result.rows[0] || {};

    // Cache for 5 seconds
    await redis.setex(`metrics:${storeId}`, 5, JSON.stringify(metrics));

    return metrics;
  } catch (err) {
    logger.error(`Error fetching metrics for store ${storeId}:`, err);
    throw err;
  }
}

export async function getOccupancyHistory(storeId: string, timeRange: string) {
  try {
    const interval = timeRange === "1h" ? "1 minute" : timeRange === "6h" ? "10 minute" : "1 hour";

    const query = `
      SELECT 
        time_bucket($1, timestamp) AS bucket,
        store_id,
        AVG(occupancy_count) as avg_occupancy,
        MAX(occupancy_count) as max_occupancy,
        MIN(occupancy_count) as min_occupancy
      FROM metrics
      WHERE store_id = $2 AND timestamp > now() - interval $3
      GROUP BY bucket, store_id
      ORDER BY bucket DESC
    `;

    const result = await pool.query(query, [interval, storeId, timeRange]);
    return result.rows;
  } catch (err) {
    logger.error(`Error fetching occupancy history for store ${storeId}:`, err);
    throw err;
  }
}

export async function getQueueStatus(storeId: string) {
  try {
    const query = `
      SELECT 
        camera_id,
        queue_length,
        estimated_wait_time_sec,
        timestamp
      FROM queue_metrics
      WHERE store_id = $1
      ORDER BY timestamp DESC
      LIMIT 10
    `;

    const result = await pool.query(query, [storeId]);
    return result.rows;
  } catch (err) {
    logger.error(`Error fetching queue status for store ${storeId}:`, err);
    throw err;
  }
}
