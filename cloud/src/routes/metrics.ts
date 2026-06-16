import { FastifyInstance } from "fastify";
import { getStoreMetrics, getOccupancyHistory, getQueueStatus } from "../services/analytics";
import { logger } from "../utils/logger";

export default async function metricsRoute(fastify: FastifyInstance) {
  // Get current store metrics
  fastify.get("/:storeId", async (request, reply) => {
    try {
      const storeId = request.params.storeId;
      const metrics = await getStoreMetrics(storeId);
      return { success: true, data: metrics };
    } catch (err) {
      logger.error(err);
      reply.status(500).send({ success: false, error: "Failed to fetch metrics" });
    }
  });

  // Get occupancy history
  fastify.get("/:storeId/occupancy", async (request, reply) => {
    try {
      const storeId = request.params.storeId;
      const timeRange = request.query.range || "1h"; // 1h, 6h, 24h
      const history = await getOccupancyHistory(storeId, timeRange);
      return { success: true, data: history };
    } catch (err) {
      logger.error(err);
      reply.status(500).send({ success: false, error: "Failed to fetch occupancy history" });
    }
  });

  // Get queue status
  fastify.get("/:storeId/queues", async (request, reply) => {
    try {
      const storeId = request.params.storeId;
      const queues = await getQueueStatus(storeId);
      return { success: true, data: queues };
    } catch (err) {
      logger.error(err);
      reply.status(500).send({ success: false, error: "Failed to fetch queue status" });
    }
  });
}
