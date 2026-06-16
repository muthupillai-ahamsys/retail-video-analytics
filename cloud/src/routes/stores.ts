import { FastifyInstance } from "fastify";
import { getAllStores, getStoreById, createStore } from "../services/store";
import { logger } from "../utils/logger";

export default async function storesRoute(fastify: FastifyInstance) {
  // Get all stores
  fastify.get("/", async (request, reply) => {
    try {
      const stores = await getAllStores();
      return { success: true, data: stores };
    } catch (err) {
      logger.error(err);
      reply.status(500).send({ success: false, error: "Failed to fetch stores" });
    }
  });

  // Get store by ID
  fastify.get("/:storeId", async (request, reply) => {
    try {
      const storeId = request.params.storeId;
      const store = await getStoreById(storeId);
      if (!store) {
        reply.status(404).send({ success: false, error: "Store not found" });
        return;
      }
      return { success: true, data: store };
    } catch (err) {
      logger.error(err);
      reply.status(500).send({ success: false, error: "Failed to fetch store" });
    }
  });

  // Create new store
  fastify.post("/", async (request, reply) => {
    try {
      // TODO: Validate request body
      const store = await createStore(request.body);
      reply.status(201).send({ success: true, data: store });
    } catch (err) {
      logger.error(err);
      reply.status(500).send({ success: false, error: "Failed to create store" });
    }
  });
}
