import { pool } from "./database";
import { logger } from "../utils/logger";

export async function getAllStores() {
  try {
    const query = "SELECT * FROM stores ORDER BY created_at DESC";
    const result = await pool.query(query);
    return result.rows;
  } catch (err) {
    logger.error("Error fetching stores:", err);
    throw err;
  }
}

export async function getStoreById(storeId: string) {
  try {
    const query = "SELECT * FROM stores WHERE store_id = $1";
    const result = await pool.query(query, [storeId]);
    return result.rows[0];
  } catch (err) {
    logger.error(`Error fetching store ${storeId}:`, err);
    throw err;
  }
}

export async function createStore(storeData: any) {
  try {
    const { name, location, timezone } = storeData;
    const query = `
      INSERT INTO stores (store_id, name, location, timezone, created_at)
      VALUES (gen_random_uuid(), $1, $2, $3, NOW())
      RETURNING *
    `;
    const result = await pool.query(query, [name, location, timezone]);
    return result.rows[0];
  } catch (err) {
    logger.error("Error creating store:", err);
    throw err;
  }
}
